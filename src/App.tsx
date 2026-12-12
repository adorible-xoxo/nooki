import { useCallback, useEffect, useRef, useState } from 'react';
import { AnsweringScreen } from './components/AnsweringScreen';
import { DoodleBackdrop } from './components/DoodleBackdrop';
import { FinishedScreen } from './components/FinishedScreen';
import {
  GuessingScreen,
  LiveRevealScreen,
  QuoteRevealScreen,
} from './components/GuessingAndRevealScreens';
import { NookiIcon } from './components/Icons';
import { LandingScreen } from './components/LandingScreen';
import { LobbyScreen } from './components/LobbyScreen';
import {
  AVATAR_MAP,
  CUTE_AVATARS,
  getSavedAvatarId,
  saveAvatarId,
} from './data/avatars';
import {
  AVATAR_COLORS,
  BOT_NAMES,
  DEFAULT_MOST_LIKELY_ROUNDS,
  QUESTION_PACKS,
  QUESTIONS_PER_ROUND,
} from './data/packs';
import { useLanguage } from './i18n/LanguageContext';
import { localizeQuestion } from './i18n/packsId';
import { AvatarId, NookiGameMode, PackId, PlayerRecord, ReactionBubble, RoomData } from './types/nooki';
import {
  buildQuestionDeck,
  buildQuestionRevealPatch,
  buildQuoteRevealPatch,
  buildShuffledQuotesPatch,
  generateRoomCode,
  shuffleArray,
} from './utils/gameLogic';
import {
  getOrCreateSessionUserId,
  patchRoom,
  readRoom,
  subscribeToRoom,
  writeRoom,
} from './utils/roomSync';
import {
  playClick,
  playError,
  playJoin,
  playLockIn,
  playReaction,
  playReveal,
  playTick,
  playVictory,
} from './utils/sound';

interface ToastItem {
  id: string;
  message: string;
  tone: 'info' | 'success' | 'error';
}

interface FloatingReactionItem extends ReactionBubble {
  renderKey: string;
}

const REACTION_BG: Record<ReactionBubble['type'], string> = {
  heart: '#E9A69A',
  sparkles: '#F4D991',
  laugh: '#BED0BD',
  shock: '#DCEAF6',
};

export default function App() {
  const { lang, t } = useLanguage();
  const [uid] = useState<string>(() => getOrCreateSessionUserId());
  const [nickname, setNickname] = useState<string>('');
  const [avatarInput, setAvatarInput] = useState<AvatarId>(() => getSavedAvatarId());
  const [roomCodeInput, setRoomCodeInput] = useState<string>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const code = params.get('room');
      return code ? code.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5) : '';
    } catch {
      return '';
    }
  });
  const [gameModeInput, setGameModeInput] = useState<NookiGameMode>('this_or_that');
  const [maxPlayersInput, setMaxPlayersInput] = useState<number>(6);
  const [quoteAnswerInput, setQuoteAnswerInput] = useState<string>('');
  const [busy, setBusy] = useState<boolean>(false);

  const [activeRoomCode, setActiveRoomCode] = useState<string | null>(null);
  const [roomData, setRoomData] = useState<RoomData | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [floatingReactions, setFloatingReactions] = useState<FloatingReactionItem[]>([]);

  const seenReactionIdsRef = useRef<Set<string>>(new Set());
  const botTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latestRoomRef = useRef<RoomData | null>(null);
  const langRef = useRef(lang);
  const advancingKeyRef = useRef<string>('');
  const prevStatusRef = useRef<string | null>(null);
  const prevLockCountRef = useRef<number>(0);

  useEffect(() => {
    latestRoomRef.current = roomData;
  }, [roomData]);

  useEffect(() => {
    langRef.current = lang;
  }, [lang]);

  const showToast = useCallback((message: string, tone: 'info' | 'success' | 'error' = 'info') => {
    if (tone === 'error') {
      playError();
    }
    const id = 'toast_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
    setToasts((prev) => [...prev.slice(-3), { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const copyTextFallback = useCallback(
    async (text: string, label: string) => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
          showToast(label, 'success');
          return;
        }
      } catch {
        // Fallback below
      }
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast(label, 'success');
      } catch {
        showToast(t.copyFailed, 'error');
      }
      document.body.removeChild(ta);
    },
    [showToast, t.copyFailed]
  );

  const leaveRoomLocal = useCallback(() => {
    playClick();
    if (botTimerRef.current) {
      clearTimeout(botTimerRef.current);
      botTimerRef.current = null;
    }
    advancingKeyRef.current = '';
    prevStatusRef.current = null;
    prevLockCountRef.current = 0;
    setActiveRoomCode(null);
    setRoomData(null);
    latestRoomRef.current = null;
    seenReactionIdsRef.current.clear();
    setQuoteAnswerInput('');
  }, []);

  const spawnReactionBubble = useCallback((reaction: ReactionBubble) => {
    const renderKey = reaction.id + '_' + Math.random().toString(36).slice(2, 5);
    setFloatingReactions((prev) => [...prev.slice(-14), { ...reaction, renderKey }]);
    setTimeout(() => {
      setFloatingReactions((prev) => prev.filter((item) => item.renderKey !== renderKey));
    }, 2500);
  }, []);

  // Host transition helpers
  const startGuessingPhase = useCallback(async (room: RoomData) => {
    const patch = buildShuffledQuotesPatch(room);
    if (!patch) return;
    await patchRoom(room.code, patch);
  }, []);

  const revealCurrentQuote = useCallback(async (room: RoomData) => {
    const patch = buildQuoteRevealPatch(room);
    if (!patch) return;
    await patchRoom(room.code, patch);
  }, []);

  const revealCurrentQuestion = useCallback(async (room: RoomData) => {
    const patch = buildQuestionRevealPatch(room);
    await patchRoom(room.code, patch);
  }, []);

  // Room real-time subscription
  useEffect(() => {
    if (!activeRoomCode) return;
    const unsubscribe = subscribeToRoom(activeRoomCode, (room) => {
      const prevStatus = prevStatusRef.current;
      if (prevStatus && prevStatus !== room.status) {
        if (room.status === 'reveal' || room.status === 'quote_reveal') {
          playReveal();
        } else if (room.status === 'finished') {
          playVictory();
        }
        prevLockCountRef.current = 0;
      } else if (room.status === 'answering' || room.status === 'guessing') {
        const map = room.status === 'guessing' ? room.guesses || {} : room.answers || {};
        const othersLockCount = Object.keys(map).filter((id) => id !== uid).length;
        if (prevStatus === room.status && othersLockCount > prevLockCountRef.current) {
          playTick();
        }
        prevLockCountRef.current = othersLockCount;
      }
      prevStatusRef.current = room.status;

      setRoomData(room);
      latestRoomRef.current = room;

      if (Array.isArray(room.reactions)) {
        for (const r of room.reactions) {
          if (r && r.id && !seenReactionIdsRef.current.has(r.id)) {
            seenReactionIdsRef.current.add(r.id);
            spawnReactionBubble(r);
            playReaction(r.type);
          }
        }
      }
    });

    return () => {
      unsubscribe();
    };
  }, [activeRoomCode, spawnReactionBubble]);

  // Host Bot Automation & Auto-Advance Engine
  useEffect(() => {
    const room = roomData;
    if (!room || room.hostId !== uid) return;

    const players = Object.values(room.players || {});

    if (room.status === 'answering') {
      const answers = room.answers || {};
      const unansweredBots = players.filter(
        (p) => p.isBot && (answers[p.id] === undefined || answers[p.id] === null)
      );

      if (unansweredBots.length > 0 && !botTimerRef.current) {
        botTimerRef.current = setTimeout(async () => {
          botTimerRef.current = null;
          const fresh = latestRoomRef.current;
          if (!fresh || fresh.status !== 'answering') return;

          const freshAnswers = fresh.answers || {};
          const usedSamples = new Set(Object.values(freshAnswers).map((v) => String(v)));
          const patch: Record<string, unknown> = {};

          for (const p of Object.values(fresh.players || {})) {
            if (p.isBot && (freshAnswers[p.id] === undefined || freshAnswers[p.id] === null)) {
              if (fresh.gameMode === 'most_likely') {
                const allIds = Object.keys(fresh.players || {});
                patch[`answers.${p.id}`] = allIds[Math.floor(Math.random() * allIds.length)];
              } else if (fresh.gameMode === 'same_brain') {
                patch[`answers.${p.id}`] = Math.floor(Math.random() * 3);
              } else if (fresh.gameMode === 'who_said_that') {
                const curLang = langRef.current;
                const localizedQ = localizeQuestion(fresh.currentQuestion, curLang);
                const fallbackSamples =
                  curLang === 'id'
                    ? [
                        'Jujur aku pilih bungkam soal yang satu ini.',
                        'Sudah mikir keras banget tapi tetap bingung jawabannya.',
                        'Info ini masih rahasia sampai camilan datang.',
                      ]
                    : [
                        'Honestly, I plead the fifth on this one.',
                        'I thought about this way too hard and still cannot decide.',
                        'This is classified information until snacks arrive.',
                      ];
                const samples = localizedQ?.botSamples?.length ? localizedQ.botSamples : fallbackSamples;
                const unused = samples.filter((s) => !usedSamples.has(s));
                const picked =
                  unused.length > 0
                    ? unused[Math.floor(Math.random() * unused.length)]
                    : `${samples[Math.floor(Math.random() * samples.length)]} (${p.nickname})`;
                usedSamples.add(picked);
                patch[`answers.${p.id}`] = picked;
              } else {
                patch[`answers.${p.id}`] = Math.random() < 0.5 ? 0 : 1;
              }
            }
          }

          if (Object.keys(patch).length > 0) {
            await patchRoom(fresh.code, patch);
          }
        }, 850);
      }

      const allAnswered =
        players.length >= 2 &&
        players.every((p) => answers[p.id] !== undefined && answers[p.id] !== null);

      const phaseKey = `answering_${room.currentRoundIndex}_${room.currentQuestionIndex}`;
      if (allAnswered && advancingKeyRef.current !== phaseKey) {
        advancingKeyRef.current = phaseKey;
        if (room.gameMode === 'who_said_that') {
          startGuessingPhase(room);
        } else {
          revealCurrentQuestion(room);
        }
      }
      return;
    }

    if (room.status === 'guessing' && room.gameMode === 'who_said_that') {
      const shuffledQuotes = room.shuffledQuotes || [];
      const quote = shuffledQuotes[room.currentQuoteIndex || 0];
      const guesses = room.guesses || {};
      const eligibleGuessers = players.filter((p) => p.id !== quote?.authorId);
      const unguessedBots = eligibleGuessers.filter((p) => p.isBot && !guesses[p.id]);

      if (unguessedBots.length > 0 && !botTimerRef.current) {
        botTimerRef.current = setTimeout(async () => {
          botTimerRef.current = null;
          const fresh = latestRoomRef.current;
          if (!fresh || fresh.status !== 'guessing') return;
          const freshQuote = (fresh.shuffledQuotes || [])[fresh.currentQuoteIndex || 0];
          const freshGuesses = fresh.guesses || {};
          const allPlayers = Object.values(fresh.players || {});
          const patch: Record<string, unknown> = {};

          for (const p of allPlayers) {
            if (p.isBot && p.id !== freshQuote?.authorId && !freshGuesses[p.id]) {
              const candidates = allPlayers.filter((c) => c.id !== p.id);
              if (candidates.length > 0) {
                patch[`guesses.${p.id}`] =
                  candidates[Math.floor(Math.random() * candidates.length)].id;
              }
            }
          }

          if (Object.keys(patch).length > 0) {
            await patchRoom(fresh.code, patch);
          }
        }, 850);
      }

      const allGuessed =
        eligibleGuessers.length > 0 && eligibleGuessers.every((p) => Boolean(guesses[p.id]));
      const guessKey = `guessing_${room.currentRoundIndex}_${room.currentQuoteIndex}`;
      if (allGuessed && advancingKeyRef.current !== guessKey) {
        advancingKeyRef.current = guessKey;
        revealCurrentQuote(room);
      }
      return;
    }

    // Reset advancing key when in lobby/reveal/finished so future phases advance smoothly
    advancingKeyRef.current = '';
  }, [roomData, uid, startGuessingPhase, revealCurrentQuestion, revealCurrentQuote]);

  // Clear pending bot timer on unmount
  useEffect(() => {
    return () => {
      if (botTimerRef.current) {
        clearTimeout(botTimerRef.current);
      }
    };
  }, []);

  // Room & Game Actions
  const createRoom = async () => {
    const cleanName = nickname.trim();
    if (!cleanName) {
      showToast(t.enterNicknameFirst, 'error');
      return;
    }
    setBusy(true);
    try {
      let code = generateRoomCode();
      for (let tries = 0; tries < 4; tries++) {
        const existing = await readRoom(code);
        if (!existing) break;
        code = generateRoomCode();
      }

      const newRoom: RoomData = {
        code,
        hostId: uid,
        status: 'lobby',
        gameMode: gameModeInput || 'this_or_that',
        maxPlayers: maxPlayersInput || 6,
        mostLikelyTotalRounds: DEFAULT_MOST_LIKELY_ROUNDS,
        selectedPacks: Object.keys(QUESTION_PACKS) as PackId[],
        players: {
          [uid]: {
            id: uid,
            nickname: cleanName,
            color: AVATAR_MAP[avatarInput]?.bg || AVATAR_COLORS[0],
            avatar: avatarInput,
            isBot: false,
            joinedAt: Date.now(),
            score: 0,
            lastRoundDelta: 0,
            lastStreakBonus: 0,
            streak: 0,
            correctGuesses: 0,
            totalGuesses: 0,
            unpredictableCount: 0,
            timesGuessedRightAsSubject: 0,
          },
        },
        turnOrder: [],
        totalRounds: 0,
        questionsPerRound: QUESTIONS_PER_ROUND,
        questionDeck: [],
        currentRoundIndex: 0,
        currentQuestionIndex: 0,
        currentQuoteIndex: 0,
        currentQuestion: null,
        answers: {},
        shuffledQuotes: [],
        guesses: {},
        lastQuoteResult: null,
        lastOptionCounts: {},
        pairMatches: {},
        lastVoteWinnerIds: [],
        lastVoteCounts: {},
        lastTotalVotes: 0,
        reactions: [],
      };

      await writeRoom(code, newRoom);
      prevStatusRef.current = 'lobby';
      playJoin();
      setRoomData(newRoom);
      setActiveRoomCode(code);
      showToast(t.roomCreated(code), 'success');
    } finally {
      setBusy(false);
    }
  };

  const joinRoom = async () => {
    const cleanName = nickname.trim();
    const code = roomCodeInput.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!cleanName) {
      showToast(t.enterNicknameFirst, 'error');
      return;
    }
    if (code.length < 4) {
      showToast(t.enterValidCode, 'error');
      return;
    }

    setBusy(true);
    try {
      const room = await readRoom(code);
      if (!room) {
        showToast(t.roomNotFound(code), 'error');
        return;
      }

      const players = room.players || {};
      if (!players[uid]) {
        if (room.status !== 'lobby') {
          showToast(t.gameAlreadyStarted, 'error');
          return;
        }
        const count = Object.keys(players).length;
        if (count >= (room.maxPlayers || 6)) {
          showToast(t.roomFull, 'error');
          return;
        }
        const newPlayer: PlayerRecord = {
          id: uid,
          nickname: cleanName,
          color: AVATAR_MAP[avatarInput]?.bg || AVATAR_COLORS[count % AVATAR_COLORS.length],
          avatar: avatarInput,
          isBot: false,
          joinedAt: Date.now(),
          score: 0,
          lastRoundDelta: 0,
          lastStreakBonus: 0,
          streak: 0,
          correctGuesses: 0,
          totalGuesses: 0,
          unpredictableCount: 0,
          timesGuessedRightAsSubject: 0,
        };
        await patchRoom(code, {
          [`players.${uid}`]: newPlayer,
        });
      }

      prevStatusRef.current = room.status;
      playJoin();
      setRoomData(room);
      setActiveRoomCode(code);
      showToast(t.roomJoined(code), 'success');
    } finally {
      setBusy(false);
    }
  };

  const handleSelectAvatar = (nextAvatar: AvatarId) => {
    playClick();
    setAvatarInput(nextAvatar);
    saveAvatarId(nextAvatar);
  };

  const changeMyRoomAvatar = async (nextAvatar: AvatarId) => {
    handleSelectAvatar(nextAvatar);
    if (!roomData || !roomData.players?.[uid]) return;
    await patchRoom(roomData.code, {
      [`players.${uid}.avatar`]: nextAvatar,
      [`players.${uid}.color`]: AVATAR_MAP[nextAvatar]?.bg || AVATAR_COLORS[0],
    });
  };

  const addBotFriend = async () => {
    if (!roomData || roomData.hostId !== uid) return;
    const players = Object.values(roomData.players || {});
    if (players.length >= (roomData.maxPlayers || 6)) {
      showToast(t.roomAtMax, 'info');
      return;
    }
    const usedNames = new Set(players.map((p) => p.nickname));
    const usedAvatars = new Set(players.map((p) => p.avatar).filter(Boolean));
    const nextAvatar =
      CUTE_AVATARS.find((a) => !usedAvatars.has(a.id)) ||
      CUTE_AVATARS[players.length % CUTE_AVATARS.length];
    const nextName = BOT_NAMES.find((n) => !usedNames.has(n)) || `Bot ${players.length + 1}`;
    const botId = 'bot_' + Math.random().toString(36).slice(2, 8);
    playClick();
    await patchRoom(roomData.code, {
      [`players.${botId}`]: {
        id: botId,
        nickname: nextName,
        color: nextAvatar.bg,
        avatar: nextAvatar.id,
        isBot: true,
        joinedAt: Date.now(),
        score: 0,
        lastRoundDelta: 0,
        lastStreakBonus: 0,
        streak: 0,
        correctGuesses: 0,
        totalGuesses: 0,
        unpredictableCount: 0,
        timesGuessedRightAsSubject: 0,
      },
    });
  };

  const removePlayer = async (playerId: string) => {
    if (!roomData || roomData.hostId !== uid || playerId === roomData.hostId) return;
    playClick();
    const updatedPlayers = { ...(roomData.players || {}) };
    delete updatedPlayers[playerId];
    await patchRoom(roomData.code, { players: updatedPlayers });
  };

  const adjustRoomMaxPlayers = async (delta: number) => {
    if (!roomData || roomData.hostId !== uid) return;
    const currentCount = Object.keys(roomData.players || {}).length;
    const minAllowed = Math.max(2, currentCount);
    const nextMax = Math.min(8, Math.max(minAllowed, (roomData.maxPlayers || 6) + delta));
    if (nextMax === roomData.maxPlayers) return;
    playClick();
    await patchRoom(roomData.code, { maxPlayers: nextMax });
  };

  const adjustMostLikelyRounds = async (delta: number) => {
    if (!roomData || roomData.hostId !== uid) return;
    const cur = roomData.mostLikelyTotalRounds || DEFAULT_MOST_LIKELY_ROUNDS;
    const next = Math.min(15, Math.max(3, cur + delta));
    if (next === cur) return;
    playClick();
    await patchRoom(roomData.code, { mostLikelyTotalRounds: next });
  };

  const setRoomGameMode = async (mode: NookiGameMode) => {
    if (!roomData || roomData.hostId !== uid) return;
    playClick();
    await patchRoom(roomData.code, { gameMode: mode });
  };

  const togglePack = async (packId: PackId) => {
    if (!roomData || roomData.hostId !== uid) return;
    playClick();
    const selected = new Set(roomData.selectedPacks || []);
    if (selected.has(packId)) {
      selected.delete(packId);
    } else {
      selected.add(packId);
    }
    await patchRoom(roomData.code, { selectedPacks: Array.from(selected) });
  };

  const toggleAllPacks = async () => {
    if (!roomData || roomData.hostId !== uid) return;
    playClick();
    const allIds = Object.keys(QUESTION_PACKS) as PackId[];
    const current = roomData.selectedPacks || [];
    const next = current.length === allIds.length ? [allIds[0]] : allIds;
    await patchRoom(roomData.code, { selectedPacks: next });
  };

  const startGame = async () => {
    if (!roomData || roomData.hostId !== uid) return;
    const players = Object.values(roomData.players || {});
    if (players.length < 2 || (roomData.selectedPacks || []).length === 0) return;

    const gameMode = roomData.gameMode || 'this_or_that';
    const isGroupPromptMode =
      gameMode === 'most_likely' || gameMode === 'same_brain' || gameMode === 'who_said_that';
    const totalRounds = isGroupPromptMode
      ? roomData.mostLikelyTotalRounds || DEFAULT_MOST_LIKELY_ROUNDS
      : players.length;
    const questionsPerRound = isGroupPromptMode ? 1 : QUESTIONS_PER_ROUND;
    const turnOrder = isGroupPromptMode ? [] : shuffleArray(players.map((p) => p.id));
    const totalNeeded = totalRounds * questionsPerRound;
    const questionDeck = buildQuestionDeck(roomData.selectedPacks, totalNeeded, gameMode);

    const resetPlayers: Record<string, PlayerRecord> = {};
    for (const p of players) {
      resetPlayers[p.id] = {
        ...p,
        score: 0,
        lastRoundDelta: 0,
        lastStreakBonus: 0,
        streak: 0,
        correctGuesses: 0,
        totalGuesses: 0,
        unpredictableCount: 0,
        timesGuessedRightAsSubject: 0,
      };
    }

    setQuoteAnswerInput('');
    advancingKeyRef.current = '';
    playJoin();

    await patchRoom(roomData.code, {
      status: 'answering',
      gameMode,
      players: resetPlayers,
      turnOrder,
      totalRounds,
      questionsPerRound,
      questionDeck,
      currentRoundIndex: 0,
      currentQuestionIndex: 0,
      currentQuoteIndex: 0,
      currentQuestion: questionDeck[0],
      answers: {},
      shuffledQuotes: [],
      guesses: {},
      lastQuoteResult: null,
      lastOptionCounts: {},
      pairMatches: {},
      lastVoteWinnerIds: [],
      lastVoteCounts: {},
      lastTotalVotes: 0,
      reactions: [],
    });
  };

  const submitAnswer = async (choiceValue: number | string) => {
    if (!roomData || roomData.status !== 'answering') return;
    if (roomData.answers && roomData.answers[uid] !== undefined && roomData.answers[uid] !== null) return;

    if (roomData.gameMode === 'who_said_that') {
      const cleanText = String(choiceValue ?? '').trim().slice(0, 140);
      if (!cleanText) {
        showToast(t.writeAnswerFirst, 'error');
        return;
      }
      playLockIn();
      setQuoteAnswerInput('');
      await patchRoom(roomData.code, {
        [`answers.${uid}`]: cleanText,
      });
      return;
    }

    if (roomData.gameMode === 'most_likely') {
      if (typeof choiceValue !== 'string' || !roomData.players?.[choiceValue]) return;
      playLockIn();
      await patchRoom(roomData.code, {
        [`answers.${uid}`]: choiceValue,
      });
      return;
    }

    if (roomData.gameMode === 'same_brain') {
      if (choiceValue !== 0 && choiceValue !== 1 && choiceValue !== 2) return;
      playLockIn();
      await patchRoom(roomData.code, {
        [`answers.${uid}`]: choiceValue,
      });
      return;
    }

    if (choiceValue !== 0 && choiceValue !== 1) return;
    playLockIn();
    await patchRoom(roomData.code, {
      [`answers.${uid}`]: choiceValue,
    });
  };

  const submitGuess = async (guessedAuthorId: string) => {
    if (!roomData || roomData.status !== 'guessing' || roomData.gameMode !== 'who_said_that') return;
    const quote = (roomData.shuffledQuotes || [])[roomData.currentQuoteIndex || 0];
    if (!quote || quote.authorId === uid) return;
    if (roomData.guesses && roomData.guesses[uid]) return;
    if (!guessedAuthorId || !roomData.players?.[guessedAuthorId]) return;

    playLockIn();
    await patchRoom(roomData.code, {
      [`guesses.${uid}`]: guessedAuthorId,
    });
  };

  const nextRoundOrFinish = async () => {
    if (!roomData || roomData.hostId !== uid) return;
    playClick();
    advancingKeyRef.current = '';

    if (roomData.gameMode === 'who_said_that') {
      const shuffledQuotes = roomData.shuffledQuotes || [];
      const curQuoteIdx = roomData.currentQuoteIndex || 0;
      if (curQuoteIdx + 1 < shuffledQuotes.length) {
        await patchRoom(roomData.code, {
          status: 'guessing',
          currentQuoteIndex: curQuoteIdx + 1,
          guesses: {},
          lastQuoteResult: null,
        });
        return;
      }

      const nextRound = (roomData.currentRoundIndex || 0) + 1;
      const totalRounds =
        roomData.totalRounds || roomData.mostLikelyTotalRounds || DEFAULT_MOST_LIKELY_ROUNDS;
      if (nextRound >= totalRounds) {
        await patchRoom(roomData.code, { status: 'finished' });
        return;
      }

      const nextQuestionObj =
        (roomData.questionDeck && roomData.questionDeck[nextRound]) ||
        buildQuestionDeck(roomData.selectedPacks || ['random'], 1, 'who_said_that')[0];
      setQuoteAnswerInput('');
      await patchRoom(roomData.code, {
        status: 'answering',
        currentRoundIndex: nextRound,
        currentQuestionIndex: 0,
        currentQuoteIndex: 0,
        currentQuestion: nextQuestionObj,
        answers: {},
        shuffledQuotes: [],
        guesses: {},
        lastQuoteResult: null,
      });
      return;
    }

    const isGroupPromptMode =
      roomData.gameMode === 'most_likely' || roomData.gameMode === 'same_brain';
    const questionsPerRound = isGroupPromptMode ? 1 : roomData.questionsPerRound || QUESTIONS_PER_ROUND;
    const curRound = roomData.currentRoundIndex || 0;
    const curQ = roomData.currentQuestionIndex || 0;
    const totalRounds = isGroupPromptMode
      ? roomData.totalRounds || roomData.mostLikelyTotalRounds || DEFAULT_MOST_LIKELY_ROUNDS
      : (roomData.turnOrder || []).length;

    let nextRound = curRound;
    let nextQ = curQ + 1;
    if (nextQ >= questionsPerRound) {
      nextRound = curRound + 1;
      nextQ = 0;
    }

    if (nextRound >= totalRounds) {
      await patchRoom(roomData.code, { status: 'finished' });
      return;
    }

    const flatIdx = nextRound * questionsPerRound + nextQ;
    const nextQuestionObj =
      (roomData.questionDeck && roomData.questionDeck[flatIdx]) ||
      buildQuestionDeck(roomData.selectedPacks || ['random'], 1, roomData.gameMode || 'this_or_that')[0];

    await patchRoom(roomData.code, {
      status: 'answering',
      currentRoundIndex: nextRound,
      currentQuestionIndex: nextQ,
      currentQuestion: nextQuestionObj,
      answers: {},
      lastOptionCounts: {},
      lastVoteWinnerIds: [],
      lastVoteCounts: {},
      lastTotalVotes: 0,
    });
  };

  const returnToLobby = async () => {
    if (!roomData || roomData.hostId !== uid) return;
    playClick();
    setQuoteAnswerInput('');
    advancingKeyRef.current = '';
    await patchRoom(roomData.code, {
      status: 'lobby',
      answers: {},
      shuffledQuotes: [],
      guesses: {},
      lastQuoteResult: null,
      currentRoundIndex: 0,
      currentQuestionIndex: 0,
      currentQuoteIndex: 0,
      currentQuestion: null,
      lastOptionCounts: {},
      pairMatches: {},
      lastVoteWinnerIds: [],
      lastVoteCounts: {},
      lastTotalVotes: 0,
    });
  };

  const sendReaction = async (reactionType: ReactionBubble['type']) => {
    if (!roomData || !roomData.players?.[uid]) return;
    const sender = roomData.players[uid].nickname;
    const newReaction: ReactionBubble = {
      id: 'rx_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      type: reactionType,
      sender,
      x: 15 + Math.floor(Math.random() * 70),
    };
    const existing = Array.isArray(roomData.reactions) ? roomData.reactions.slice(-10) : [];
    await patchRoom(roomData.code, {
      reactions: [...existing, newReaction],
    });
  };

  const handleCopyCode = () => {
    if (roomData?.code) {
      playClick();
      copyTextFallback(roomData.code, t.copiedCode(roomData.code));
    }
  };

  const handleCopyLink = () => {
    if (roomData?.code) {
      playClick();
      const shareUrl = `${window.location.origin}${window.location.pathname}?room=${roomData.code}`;
      copyTextFallback(shareUrl, t.copiedLink);
    }
  };

  const renderScreen = () => {
    if (!roomData) {
      return (
        <LandingScreen
          nickname={nickname}
          avatarInput={avatarInput}
          roomCodeInput={roomCodeInput}
          gameModeInput={gameModeInput}
          maxPlayersInput={maxPlayersInput}
          busy={busy}
          onNicknameChange={setNickname}
          onSelectAvatar={handleSelectAvatar}
          onRoomCodeChange={setRoomCodeInput}
          onSelectMode={(mode) => {
            playClick();
            setGameModeInput(mode);
          }}
          onAdjustMaxPlayers={(delta) => {
            playClick();
            setMaxPlayersInput((prev) => Math.min(8, Math.max(2, prev + delta)));
          }}
          onCreateRoom={createRoom}
          onJoinRoom={joinRoom}
        />
      );
    }

    switch (roomData.status) {
      case 'lobby':
        return (
          <LobbyScreen
            room={roomData}
            uid={uid}
            onCopyCode={handleCopyCode}
            onCopyLink={handleCopyLink}
            onLeaveRoom={leaveRoomLocal}
            onAdjustMaxPlayers={adjustRoomMaxPlayers}
            onAdjustMostLikelyRounds={adjustMostLikelyRounds}
            onSetGameMode={setRoomGameMode}
            onChangeMyAvatar={changeMyRoomAvatar}
            onAddBot={addBotFriend}
            onRemovePlayer={removePlayer}
            onTogglePack={togglePack}
            onToggleAllPacks={toggleAllPacks}
            onStartGame={startGame}
          />
        );
      case 'answering':
        return (
          <AnsweringScreen
            room={roomData}
            uid={uid}
            quoteAnswerInput={quoteAnswerInput}
            onQuoteAnswerChange={setQuoteAnswerInput}
            onCopyCode={handleCopyCode}
            onLeaveRoom={leaveRoomLocal}
            onSubmitAnswer={submitAnswer}
            onForceShuffleQuotes={() => {
              if (roomData.hostId === uid) startGuessingPhase(roomData);
            }}
            onForceReveal={() => {
              if (roomData.hostId === uid) revealCurrentQuestion(roomData);
            }}
          />
        );
      case 'guessing':
        return (
          <GuessingScreen
            room={roomData}
            uid={uid}
            onCopyCode={handleCopyCode}
            onLeaveRoom={leaveRoomLocal}
            onSubmitGuess={submitGuess}
            onForceQuoteReveal={() => {
              if (roomData.hostId === uid) revealCurrentQuote(roomData);
            }}
          />
        );
      case 'quote_reveal':
        return (
          <QuoteRevealScreen
            room={roomData}
            uid={uid}
            onCopyCode={handleCopyCode}
            onLeaveRoom={leaveRoomLocal}
            onNextRound={nextRoundOrFinish}
            onSendReaction={sendReaction}
          />
        );
      case 'reveal':
        return (
          <LiveRevealScreen
            room={roomData}
            uid={uid}
            onCopyCode={handleCopyCode}
            onLeaveRoom={leaveRoomLocal}
            onNextRound={nextRoundOrFinish}
            onSendReaction={sendReaction}
          />
        );
      case 'finished':
        return (
          <FinishedScreen
            room={roomData}
            uid={uid}
            onCopyCode={handleCopyCode}
            onLeaveRoom={leaveRoomLocal}
            onPlayAgain={returnToLobby}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <DoodleBackdrop />

      {/* Floating Reactions Layer */}
      <div id="reaction-layer" className="fixed inset-0 pointer-events-none z-40 overflow-hidden" aria-hidden="true">
        {floatingReactions.map((rx) => (
          <div
            key={rx.renderKey}
            style={{
              left: `${rx.x || 50}%`,
              bottom: '84px',
              backgroundColor: REACTION_BG[rx.type] || '#F9E3A6',
            }}
            className="fixed -translate-x-1/2 px-3.5 py-1.5 rounded-full border border-ink/15 shadow-[0_8px_20px_rgba(48,59,73,0.12)] flex items-center gap-1.5 text-xs font-bold text-ink reaction-float"
          >
            <NookiIcon name={rx.type || 'heart'} />
            <span>{rx.sender}</span>
          </div>
        ))}
      </div>

      {/* Non-Blocking Toast Container */}
      <div
        id="toast-container"
        className="fixed top-4 right-4 z-50 flex flex-col gap-2 pointer-events-none max-w-xs"
        aria-live="polite"
      >
        {toasts.map((t) => {
          const toneClasses =
            t.tone === 'error' ? 'bg-coral text-ink' : t.tone === 'success' ? 'bg-sage text-ink' : 'bg-butter text-ink';
          return (
            <div
              key={t.id}
              className={`pointer-events-auto px-4 py-3 rounded-2xl border border-ink/12 shadow-[0_10px_24px_rgba(48,59,73,0.12)] font-semibold text-sm flex items-center gap-2 ${toneClasses}`}
            >
              <span>{t.message}</span>
            </div>
          );
        })}
      </div>

      <div id="app" className="min-h-screen flex flex-col relative z-10">
        {renderScreen()}
      </div>
    </>
  );
}
