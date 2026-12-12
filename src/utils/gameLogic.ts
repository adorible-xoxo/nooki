import { QUESTION_PACKS } from '../data/packs';
import { AppLang } from '../i18n/translations';
import {
  DeckQuestion,
  NookiGameMode,
  PackId,
  PlayerRecord,
  RoomData,
  ShuffledQuote,
} from '../types/nooki';
import { IconName } from '../components/Icons';

export function generateRoomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 5; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildQuestionDeck(
  selectedPackIds: PackId[],
  totalQuestionsNeeded: number,
  gameMode: NookiGameMode = 'this_or_that'
): DeckQuestion[] {
  let pool: DeckQuestion[] = [];
  const isMostLikely = gameMode === 'most_likely';
  const isSameBrain = gameMode === 'same_brain';
  const isWhoSaidThat = gameMode === 'who_said_that';

  for (const packId of selectedPackIds) {
    const pack = QUESTION_PACKS[packId];
    if (!pack) continue;

    if (isMostLikely) {
      for (const promptText of pack.mostLikely || []) {
        pool.push({
          packId: pack.id,
          packLabel: pack.label,
          packColor: pack.color,
          prompt: promptText,
          options: [],
        });
      }
    } else if (isWhoSaidThat) {
      for (const item of pack.whoSaidThat || []) {
        pool.push({
          packId: pack.id,
          packLabel: pack.label,
          packColor: pack.color,
          prompt: item.q,
          botSamples: item.botSamples || [],
          options: [],
        });
      }
    } else if (isSameBrain) {
      for (const item of pack.sameBrain || []) {
        pool.push({
          packId: pack.id,
          packLabel: pack.label,
          packColor: pack.color,
          prompt: item.q,
          options: item.options,
        });
      }
    } else {
      for (const item of pack.questions || []) {
        pool.push({
          packId: pack.id,
          packLabel: pack.label,
          packColor: pack.color,
          prompt: item.q,
          options: item.options,
        });
      }
    }
  }

  if (pool.length === 0) {
    const r = QUESTION_PACKS.random;
    if (isMostLikely) {
      pool = r.mostLikely.map((promptText) => ({
        packId: 'random',
        packLabel: 'Random Little Things',
        packColor: '#F0DCE8',
        prompt: promptText,
        options: [],
      }));
    } else if (isWhoSaidThat) {
      pool = r.whoSaidThat.map((item) => ({
        packId: 'random',
        packLabel: 'Random Little Things',
        packColor: '#F0DCE8',
        prompt: item.q,
        botSamples: item.botSamples || [],
        options: [],
      }));
    } else if (isSameBrain) {
      pool = r.sameBrain.map((item) => ({
        packId: 'random',
        packLabel: 'Random Little Things',
        packColor: '#F0DCE8',
        prompt: item.q,
        options: item.options,
      }));
    } else {
      pool = r.questions.map((item) => ({
        packId: 'random',
        packLabel: 'Random Little Things',
        packColor: '#F0DCE8',
        prompt: item.q,
        options: item.options,
      }));
    }
  }

  const deck: DeckQuestion[] = [];
  while (deck.length < totalQuestionsNeeded) {
    deck.push(...shuffleArray(pool));
  }
  return deck.slice(0, totalQuestionsNeeded);
}

export interface SuperlativeAward {
  title: string;
  winner: string;
  detail: string;
  bg: string;
  icon: IconName;
}

export function computeSuperlatives(
  players: PlayerRecord[],
  gameMode: NookiGameMode = 'this_or_that',
  lang: AppLang = 'en'
): SuperlativeAward[] {
  if (!players || players.length < 2) return [];
  const awards: SuperlativeAward[] = [];
  const isId = lang === 'id';

  if (gameMode === 'who_said_that') {
    const detective = [...players].sort((a, b) => {
      const accA = (a.totalGuesses || 0) > 0 ? (a.correctGuesses || 0) / a.totalGuesses : 0;
      const accB = (b.totalGuesses || 0) > 0 ? (b.correctGuesses || 0) / b.totalGuesses : 0;
      return accB - accA || (b.correctGuesses || 0) - (a.correctGuesses || 0);
    })[0];
    if (detective) {
      const pct =
        (detective.totalGuesses || 0) > 0
          ? Math.round(((detective.correctGuesses || 0) / detective.totalGuesses) * 100)
          : 0;
      awards.push({
        title: isId ? 'Detektor Jujur' : 'Human Lie Detector',
        winner: detective.nickname,
        detail: isId ? `Menebak tepat ${pct}% penulis anonim` : `Identified ${pct}% of anonymous authors`,
        bg: '#E9A69A',
        icon: 'eye',
      });
    }

    const chameleon = [...players].sort(
      (a, b) => (b.unpredictableCount || 0) - (a.unpredictableCount || 0) || (b.score || 0) - (a.score || 0)
    )[0];
    if (chameleon) {
      const count = chameleon.unpredictableCount || 0;
      awards.push({
        title: isId ? 'Ahli Menyamar' : 'Master of Disguise',
        winner: chameleon.nickname,
        detail: isId
          ? count > 0
            ? `Mengecoh semua orang ${count} kali (+${count} bonus)`
            : 'Selalu bikin teman menebak-nebak gayanya'
          : count > 0
          ? `Fooled everyone ${count} ${count === 1 ? 'time' : 'times'} (+${count} bonus)`
          : 'Kept everyone guessing their style',
        bg: '#F4D991',
        icon: 'quote',
      });
    }

    const openBook = [...players].sort(
      (a, b) => (b.timesGuessedRightAsSubject || 0) - (a.timesGuessedRightAsSubject || 0)
    )[0];
    if (openBook && openBook.id !== chameleon?.id) {
      awards.push({
        title: isId ? 'Gaya Khas Banget' : 'Signature Voice',
        winner: openBook.nickname,
        detail: isId
          ? `Ketahuan teman ${openBook.timesGuessedRightAsSubject || 0} kali`
          : `Caught by friends ${openBook.timesGuessedRightAsSubject || 0} times`,
        bg: '#BED0BD',
        icon: 'sparkles',
      });
    }
    return awards;
  }

  if (gameMode === 'same_brain') {
    const twin = [...players].sort((a, b) => {
      const accA = (a.totalGuesses || 0) > 0 ? (a.correctGuesses || 0) / a.totalGuesses : 0;
      const accB = (b.totalGuesses || 0) > 0 ? (b.correctGuesses || 0) / b.totalGuesses : 0;
      return accB - accA || (b.score || 0) - (a.score || 0);
    })[0];
    if (twin) {
      const pct =
        (twin.totalGuesses || 0) > 0
          ? Math.round(((twin.correctGuesses || 0) / twin.totalGuesses) * 100)
          : 0;
      awards.push({
        title: isId ? 'Kembar Telepati' : 'Telepathic Twin',
        winner: twin.nickname,
        detail: isId ? `Sepikiran di ${pct}% prompt` : `Matched brains in ${pct}% of prompts`,
        bg: '#E9A69A',
        icon: 'brain',
      });
    }

    const magnet = [...players].sort(
      (a, b) => (b.timesGuessedRightAsSubject || 0) - (a.timesGuessedRightAsSubject || 0)
    )[0];
    if (magnet) {
      awards.push({
        title: isId ? 'Magnet Kompak' : 'Crowd Magnet',
        winner: magnet.nickname,
        detail: isId
          ? `Cocok dengan ${magnet.timesGuessedRightAsSubject || 0} total pilihan teman`
          : `Synced with ${magnet.timesGuessedRightAsSubject || 0} total player picks`,
        bg: '#BED0BD',
        icon: 'users',
      });
    }

    const loneWolf = [...players].sort(
      (a, b) => (a.timesGuessedRightAsSubject || 0) - (b.timesGuessedRightAsSubject || 0)
    )[0];
    if (loneWolf && loneWolf.id !== magnet?.id) {
      awards.push({
        title: isId ? 'Pemikir Orisinal' : 'Original Thinker',
        winner: loneWolf.nickname,
        detail: isId ? 'Punya jalan pikiran unik sendiri' : 'Walked their own unique path',
        bg: '#DCEAF6',
        icon: 'sparkles',
      });
    }
    return awards;
  }

  if (gameMode === 'most_likely') {
    const mainChar = [...players].sort(
      (a, b) => (b.timesGuessedRightAsSubject || 0) - (a.timesGuessedRightAsSubject || 0)
    )[0];
    if (mainChar) {
      awards.push({
        title: isId ? 'Bintang Utama' : 'Main Character',
        winner: mainChar.nickname,
        detail: isId
          ? `Mengumpulkan ${mainChar.timesGuessedRightAsSubject || 0} total suara grup`
          : `Collected ${mainChar.timesGuessedRightAsSubject || 0} total group votes`,
        bg: '#E9A69A',
        icon: 'crown',
      });
    }

    const hiveMind = [...players].sort((a, b) => {
      const accA = (a.totalGuesses || 0) > 0 ? (a.correctGuesses || 0) / a.totalGuesses : 0;
      const accB = (b.totalGuesses || 0) > 0 ? (b.correctGuesses || 0) / b.totalGuesses : 0;
      return accB - accA || (b.score || 0) - (a.score || 0);
    })[0];
    if (hiveMind) {
      const pct =
        (hiveMind.totalGuesses || 0) > 0
          ? Math.round(((hiveMind.correctGuesses || 0) / hiveMind.totalGuesses) * 100)
          : 0;
      awards.push({
        title: isId ? 'Pembaca Suasana' : 'Hive Mind',
        winner: hiveMind.nickname,
        detail: isId
          ? `Menebak hasil voting grup ${pct}% tepat`
          : `Predicted the room verdict ${pct}% of the time`,
        bg: '#BED0BD',
        icon: 'eye',
      });
    }

    const stealth = [...players].sort(
      (a, b) => (a.timesGuessedRightAsSubject || 0) - (b.timesGuessedRightAsSubject || 0)
    )[0];
    if (stealth && stealth.id !== mainChar?.id) {
      awards.push({
        title: isId ? 'Anti Sorotan' : 'Under the Radar',
        winner: stealth.nickname,
        detail: isId ? 'Lolos dari sorotan sepanjang game' : 'Dodged the spotlight all game',
        bg: '#DCEAF6',
        icon: 'help',
      });
    }
    return awards;
  }

  // This or That awards
  const soulmate = [...players].sort((a, b) => {
    const accA = (a.totalGuesses || 0) > 0 ? (a.correctGuesses || 0) / a.totalGuesses : 0;
    const accB = (b.totalGuesses || 0) > 0 ? (b.correctGuesses || 0) / b.totalGuesses : 0;
    return accB - accA || (b.score || 0) - (a.score || 0);
  })[0];
  if (soulmate) {
    const pct =
      (soulmate.totalGuesses || 0) > 0
        ? Math.round(((soulmate.correctGuesses || 0) / soulmate.totalGuesses) * 100)
        : 0;
    awards.push({
      title: isId ? 'Status Belahan Jiwa' : 'Soulmate Status',
      winner: soulmate.nickname,
      detail: isId ? `Menebak tepat ${pct}% pilihan teman` : `Nailed ${pct}% of friend guesses`,
      bg: '#E9A69A',
      icon: 'heart',
    });
  }

  const openBook = [...players].sort(
    (a, b) => (b.timesGuessedRightAsSubject || 0) - (a.timesGuessedRightAsSubject || 0)
  )[0];
  if (openBook) {
    awards.push({
      title: isId ? 'Buku Terbuka' : 'Open Book',
      winner: openBook.nickname,
      detail: isId
        ? `Ditebak benar oleh teman ${openBook.timesGuessedRightAsSubject || 0} kali`
        : `Friends guessed right ${openBook.timesGuessedRightAsSubject || 0} times`,
      bg: '#BED0BD',
      icon: 'eye',
    });
  }

  const enigma = [...players].sort(
    (a, b) => (a.timesGuessedRightAsSubject || 0) - (b.timesGuessedRightAsSubject || 0)
  )[0];
  if (enigma && enigma.id !== openBook?.id) {
    awards.push({
      title: isId ? 'Misteri Penuh' : 'Total Enigma',
      winner: enigma.nickname,
      detail: isId ? 'Membuat semua orang terus menebak' : 'Kept everyone guessing in the spotlight',
      bg: '#DCEAF6',
      icon: 'help',
    });
  }
  return awards;
}

export function buildShuffledQuotesPatch(room: RoomData): Record<string, unknown> | null {
  const players = Object.values(room.players || {}).sort(
    (a, b) => (a.joinedAt || 0) - (b.joinedAt || 0)
  );
  const answers = room.answers || {};
  const entries: ShuffledQuote[] = [];

  for (const p of players) {
    const text = typeof answers[p.id] === 'string' ? String(answers[p.id]).trim() : '';
    if (text.length > 0) {
      entries.push({
        quoteId: 'q_' + p.id + '_' + Math.random().toString(36).slice(2, 6),
        authorId: p.id,
        text,
      });
    }
  }
  if (entries.length === 0) return null;
  return {
    status: 'guessing',
    shuffledQuotes: shuffleArray(entries),
    currentQuoteIndex: 0,
    guesses: {},
    lastQuoteResult: null,
  };
}

export function buildQuoteRevealPatch(room: RoomData): Record<string, unknown> | null {
  const players = Object.values(room.players || {});
  const shuffledQuotes = room.shuffledQuotes || [];
  const quote = shuffledQuotes[room.currentQuoteIndex || 0];
  if (!quote) return null;

  const authorId = quote.authorId;
  const guesses = room.guesses || {};
  const eligibleGuessers = players.filter((p) => p.id !== authorId);
  const correctGuesserIds = eligibleGuessers
    .filter((p) => guesses[p.id] === authorId)
    .map((p) => p.id);

  const unpredictableBonus =
    eligibleGuessers.length >= 1 && correctGuesserIds.length === 0 ? 1 : 0;

  const updatedPlayers: Record<string, PlayerRecord> = {};
  for (const p of players) {
    if (p.id === authorId) {
      updatedPlayers[p.id] = {
        ...p,
        score: (p.score || 0) + unpredictableBonus,
        lastRoundDelta: unpredictableBonus,
        lastStreakBonus: 0,
        unpredictableCount: (p.unpredictableCount || 0) + unpredictableBonus,
        timesGuessedRightAsSubject:
          (p.timesGuessedRightAsSubject || 0) + correctGuesserIds.length,
      };
    } else {
      const guessedId = guesses[p.id];
      const hasGuessed = Boolean(guessedId);
      const isRight = hasGuessed && guessedId === authorId;
      const delta = isRight ? 1 : 0;
      const streak = isRight ? (p.streak || 0) + 1 : 0;
      updatedPlayers[p.id] = {
        ...p,
        score: (p.score || 0) + delta,
        lastRoundDelta: delta,
        lastStreakBonus: 0,
        streak,
        correctGuesses: (p.correctGuesses || 0) + (isRight ? 1 : 0),
        totalGuesses: (p.totalGuesses || 0) + (hasGuessed ? 1 : 0),
      };
    }
  }

  return {
    status: 'quote_reveal',
    lastQuoteResult: {
      authorId,
      text: quote.text,
      correctGuesserIds,
      unpredictableBonus,
    },
    players: updatedPlayers,
  };
}

export function buildQuestionRevealPatch(room: RoomData): Record<string, unknown> {
  const players = Object.values(room.players || {});
  const answers = room.answers || {};
  const gameMode = room.gameMode || 'this_or_that';

  if (gameMode === 'same_brain') {
    const optionCounts: Record<number, number> = { 0: 0, 1: 0, 2: 0 };
    for (const p of players) {
      const pick = answers[p.id];
      if (pick === 0 || pick === 1 || pick === 2) {
        optionCounts[pick] = (optionCounts[pick] || 0) + 1;
      }
    }

    const getMatchPoints = (count: number) => {
      if (count >= 4) return 3;
      if (count === 3) return 2;
      if (count === 2) return 1;
      return 0;
    };

    const updatedPlayers: Record<string, PlayerRecord> = {};
    for (const p of players) {
      const pick = answers[p.id];
      const hasAnswered = pick === 0 || pick === 1 || pick === 2;
      const groupSize = hasAnswered ? optionCounts[pick as number] || 0 : 0;
      const delta = getMatchPoints(groupSize);
      const matchedOthers = hasAnswered && groupSize >= 2 ? groupSize - 1 : 0;
      const didMatch = matchedOthers >= 1;
      const streak = didMatch ? (p.streak || 0) + 1 : 0;
      updatedPlayers[p.id] = {
        ...p,
        score: (p.score || 0) + delta,
        lastRoundDelta: delta,
        lastStreakBonus: 0,
        streak,
        correctGuesses: (p.correctGuesses || 0) + (didMatch ? 1 : 0),
        totalGuesses: (p.totalGuesses || 0) + (hasAnswered ? 1 : 0),
        timesGuessedRightAsSubject: (p.timesGuessedRightAsSubject || 0) + matchedOthers,
      };
    }

    const pairMatches = { ...(room.pairMatches || {}) };
    for (let i = 0; i < players.length; i++) {
      for (let j = i + 1; j < players.length; j++) {
        const pA = players[i];
        const pB = players[j];
        const ansA = answers[pA.id];
        const ansB = answers[pB.id];
        const bothAnswered =
          (ansA === 0 || ansA === 1 || ansA === 2) &&
          (ansB === 0 || ansB === 1 || ansB === 2);
        if (bothAnswered) {
          const pairKey = [pA.id, pB.id].sort().join('__');
          const prev = pairMatches[pairKey] || { matched: 0, together: 0 };
          pairMatches[pairKey] = {
            matched: prev.matched + (ansA === ansB ? 1 : 0),
            together: prev.together + 1,
          };
        }
      }
    }

    return {
      status: 'reveal',
      lastOptionCounts: optionCounts,
      pairMatches,
      players: updatedPlayers,
    };
  }

  if (gameMode === 'most_likely') {
    const voteCounts: Record<string, number> = {};
    let totalVotes = 0;
    for (const p of players) {
      const targetId = answers[p.id];
      if (typeof targetId === 'string' && room.players?.[targetId]) {
        voteCounts[targetId] = (voteCounts[targetId] || 0) + 1;
        totalVotes += 1;
      }
    }

    const maxVotes = Math.max(0, ...Object.values(voteCounts));
    const winnerIds =
      maxVotes > 0 ? Object.keys(voteCounts).filter((id) => voteCounts[id] === maxVotes) : [];

    const updatedPlayers: Record<string, PlayerRecord> = {};
    for (const p of players) {
      const votedFor = answers[p.id];
      const hasVoted = typeof votedFor === 'string' && Boolean(room.players?.[votedFor]);
      const matchedConsensus = hasVoted && winnerIds.includes(votedFor as string);
      const isWinner = winnerIds.includes(p.id);
      const streak = matchedConsensus ? (p.streak || 0) + 1 : 0;
      const streakBonus = matchedConsensus && streak >= 2 ? (streak - 1) * 25 : 0;
      const delta = (matchedConsensus ? 100 + streakBonus : 0) + (isWinner ? 50 : 0);

      updatedPlayers[p.id] = {
        ...p,
        score: (p.score || 0) + delta,
        lastRoundDelta: delta,
        lastStreakBonus: streakBonus,
        streak,
        correctGuesses: (p.correctGuesses || 0) + (matchedConsensus ? 1 : 0),
        totalGuesses: (p.totalGuesses || 0) + (hasVoted ? 1 : 0),
        timesGuessedRightAsSubject:
          (p.timesGuessedRightAsSubject || 0) + (voteCounts[p.id] || 0),
      };
    }

    return {
      status: 'reveal',
      lastVoteWinnerIds: winnerIds,
      lastVoteCounts: voteCounts,
      lastTotalVotes: totalVotes,
      players: updatedPlayers,
    };
  }

  // Default Mode: This or That (2 options)
  const turnOrder = room.turnOrder || [];
  const subjectId = turnOrder[room.currentRoundIndex || 0] || players[0]?.id;
  const subjectChoice =
    answers[subjectId] === 0 || answers[subjectId] === 1 ? (answers[subjectId] as number) : 0;
  const optionCounts: Record<number, number> = { 0: 0, 1: 0 };
  let rightGuessersCount = 0;

  for (const p of players) {
    const pick = p.id === subjectId ? subjectChoice : answers[p.id];
    if (pick === 0 || pick === 1) {
      optionCounts[pick] = (optionCounts[pick] || 0) + 1;
    }
    if (p.id !== subjectId && pick === subjectChoice) {
      rightGuessersCount += 1;
    }
  }

  const updatedPlayers: Record<string, PlayerRecord> = {};
  for (const p of players) {
    if (p.id === subjectId) {
      const subjectDelta = rightGuessersCount * 50;
      updatedPlayers[p.id] = {
        ...p,
        score: (p.score || 0) + subjectDelta,
        lastRoundDelta: subjectDelta,
        lastStreakBonus: 0,
        timesGuessedRightAsSubject: (p.timesGuessedRightAsSubject || 0) + rightGuessersCount,
      };
    } else {
      const pick = answers[p.id];
      const hasGuessed = pick === 0 || pick === 1;
      const isRight = hasGuessed && pick === subjectChoice;
      const streak = isRight ? (p.streak || 0) + 1 : 0;
      const streakBonus = isRight && streak >= 2 ? (streak - 1) * 25 : 0;
      const delta = isRight ? 100 + streakBonus : 0;
      updatedPlayers[p.id] = {
        ...p,
        score: (p.score || 0) + delta,
        lastRoundDelta: delta,
        lastStreakBonus: streakBonus,
        streak,
        correctGuesses: (p.correctGuesses || 0) + (isRight ? 1 : 0),
        totalGuesses: (p.totalGuesses || 0) + (hasGuessed ? 1 : 0),
      };
    }
  }

  return {
    status: 'reveal',
    lastOptionCounts: optionCounts,
    players: updatedPlayers,
  };
}
