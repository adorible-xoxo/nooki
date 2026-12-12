import React from 'react';
import { DEFAULT_MOST_LIKELY_ROUNDS, QUESTIONS_PER_ROUND } from '../data/packs';
import { useLanguage } from '../i18n/LanguageContext';
import { localizeQuestion } from '../i18n/packsId';
import { ReactionBubble, RoomData } from '../types/nooki';
import { NookiIcon } from './Icons';
import { PlayerAvatar, RoomTopBar } from './TopBar';

const REACTION_BUTTONS: {
  id: ReactionBubble['type'];
  bg: string;
}[] = [
  { id: 'heart', bg: '#E9A69A' },
  { id: 'sparkles', bg: '#F4D991' },
  { id: 'laugh', bg: '#BED0BD' },
  { id: 'shock', bg: '#DCEAF6' },
];

const ReactionBar: React.FC<{ onSendReaction: (type: ReactionBubble['type']) => void }> = ({
  onSendReaction,
}) => {
  const { t } = useLanguage();
  return (
    <div className="flex items-center gap-2" role="group" aria-label="Reaction">
      {REACTION_BUTTONS.map((r) => {
        const label = t.reactions[r.id];
        return (
          <button
            key={r.id}
            type="button"
            onClick={() => onSendReaction(r.id)}
            aria-label={label}
            style={{ backgroundColor: r.bg }}
            className="min-h-[44px] min-w-[44px] px-3 rounded-xl border border-ink/12 shadow-[0_6px_16px_rgba(48,59,73,0.06)] hover:-translate-y-0.5 active:translate-y-0.5 transition-transform flex items-center justify-center gap-1.5 text-xs font-bold text-ink cursor-pointer"
          >
            <NookiIcon name={r.id} />
            <span className="hidden sm:inline">{label}</span>
          </button>
        );
      })}
    </div>
  );
};

interface GuessingScreenProps {
  room: RoomData;
  uid: string;
  onCopyCode: () => void;
  onLeaveRoom: () => void;
  onSubmitGuess: (authorId: string) => void;
  onForceQuoteReveal: () => void;
}

export const GuessingScreen: React.FC<GuessingScreenProps> = ({
  room,
  uid,
  onCopyCode,
  onLeaveRoom,
  onSubmitGuess,
  onForceQuoteReveal,
}) => {
  const { lang, t } = useLanguage();
  const isHost = room.hostId === uid;
  const players = Object.values(room.players || {}).sort(
    (a, b) => (a.joinedAt || 0) - (b.joinedAt || 0)
  );
  const q = localizeQuestion(room.currentQuestion, lang);
  const shuffledQuotes = room.shuffledQuotes || [];
  const quoteIdx = room.currentQuoteIndex || 0;
  const currentQuote = shuffledQuotes[quoteIdx] || { quoteId: '', authorId: '', text: '' };
  const guesses = room.guesses || {};
  const isMyQuote = currentQuote.authorId === uid;
  const myGuess = guesses[uid];
  const hasGuessed = Boolean(myGuess);
  const eligibleGuessers = players.filter((p) => p.id !== currentQuote.authorId);
  const lockedInCount = eligibleGuessers.filter((p) => Boolean(guesses[p.id])).length;
  const totalPrompts = room.totalRounds || room.mostLikelyTotalRounds || DEFAULT_MOST_LIKELY_ROUNDS;
  const promptNum = (room.currentRoundIndex || 0) + 1;

  return (
    <>
      <RoomTopBar room={room} onCopyCode={onCopyCode} onLeaveRoom={onLeaveRoom} />
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-6 sm:py-8 space-y-6 screen-enter">
        {/* Top Progress & Shuffle Counter */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-coral border border-ink/12 font-mono text-xs sm:text-sm font-bold text-ink shadow-[0_6px_16px_rgba(48,59,73,0.06)]">
              <NookiIcon name="quote" />
              <span>{t.promptProgress(promptNum, totalPrompts)}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-ink/12 font-mono text-xs sm:text-sm font-bold text-ink">
              <span>{t.answerProgress(quoteIdx + 1, shuffledQuotes.length)}</span>
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-butter border border-ink/12 text-xs font-bold text-ink">
            <NookiIcon name="eye" />
            <span>{t.guessesHiddenNote}</span>
          </span>
        </div>

        {/* Anonymous Quote Spotlight */}
        <section className="nooki-card p-5 sm:p-7 bg-sky/60 space-y-5">
          <div className="text-center space-y-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white border border-ink/12">
              <NookiIcon name="quote" />
              <span>{t.anonymousAnswerNum(quoteIdx + 1)}</span>
            </span>
            <p className="text-xs sm:text-sm font-bold text-ink pt-1">
              {t.promptPrefix} &quot;{q?.prompt || ''}&quot;
            </p>
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-white border border-ink/12 shadow-[0_10px_26px_rgba(48,59,73,0.07)] text-center">
            <p className="font-display text-xl sm:text-2xl md:text-[28px] font-bold text-ink leading-snug">
              “{currentQuote.text}”
            </p>
          </div>

          {isMyQuote ? (
            <div className="p-4 sm:p-5 rounded-2xl bg-butter border border-ink/12 text-center space-y-1.5">
              <p className="font-display text-lg font-bold text-ink">{t.shhYouWroteThis}</p>
              <p className="text-xs sm:text-sm font-medium text-ink">{t.pokerFaceHint}</p>
            </div>
          ) : (
            <div className="space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-ink text-center">
                {t.whoWroteThisPrompt}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="group" aria-label={t.tapToPickAuthor}>
                {players
                  .filter((candidate) => candidate.id !== uid)
                  .map((candidate) => {
                    const isSelected = myGuess === candidate.id;
                    return (
                      <button
                        key={candidate.id}
                        type="button"
                        onClick={() => onSubmitGuess(candidate.id)}
                        disabled={hasGuessed}
                        aria-pressed={isSelected}
                        className={`nooki-choice p-3.5 sm:p-4 flex items-center justify-between gap-3 text-left cursor-pointer ${
                          isSelected ? 'selected' : ''
                        } ${hasGuessed && !isSelected ? 'opacity-65' : ''}`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <PlayerAvatar player={candidate} sizeClass="w-11 h-11 text-sm" />
                          <div className="min-w-0">
                            <p className="font-display font-bold text-base sm:text-lg text-ink truncate">
                              {candidate.nickname}
                            </p>
                            <p className="text-xs font-medium text-ink">
                              {isSelected ? t.yourSecretGuess : t.tapToPickAuthor}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-full border border-ink/12 font-mono text-xs font-bold shrink-0 ${
                            isSelected ? 'bg-coral' : 'bg-canvas'
                          }`}
                        >
                          {isSelected ? t.locked : t.guessBtn}
                        </span>
                      </button>
                    );
                  })}
              </div>
            </div>
          )}
        </section>

        {/* Live Guesser Lock-In Status */}
        <section className="nooki-card-soft p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-ink">{t.liveGuessLockIn}</h2>
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-bold text-ink">
                {t.guessersLockedIn(lockedInCount, eligibleGuessers.length)}
              </span>
              {isHost && lockedInCount >= 1 && (
                <button
                  type="button"
                  onClick={onForceQuoteReveal}
                  className="min-h-[44px] px-3 py-1.5 rounded-xl bg-butter border border-ink/12 text-xs font-bold text-ink hover:bg-coral transition-colors cursor-pointer"
                >
                  {t.revealAuthor}
                </button>
              )}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {players.map((p) => {
              const isAuthor = p.id === currentQuote.authorId;
              const done = Boolean(guesses[p.id]);
              return (
                <div
                  key={p.id}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-ink/12 text-xs font-bold ${
                    isAuthor ? 'bg-butter' : done ? 'bg-sage' : 'bg-softblue'
                  }`}
                >
                  <span>{p.nickname}</span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-ink/12 text-[11px]">
                    {isAuthor ? (
                      t.authorTag
                    ) : done ? (
                      <>
                        <NookiIcon name="check" /> {t.lockedIn}
                      </>
                    ) : (
                      <>
                        <NookiIcon name="clock" /> {t.guessing}
                      </>
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </>
  );
};

interface QuoteRevealScreenProps {
  room: RoomData;
  uid: string;
  onCopyCode: () => void;
  onLeaveRoom: () => void;
  onNextRound: () => void;
  onSendReaction: (type: ReactionBubble['type']) => void;
}

export const QuoteRevealScreen: React.FC<QuoteRevealScreenProps> = ({
  room,
  uid,
  onCopyCode,
  onLeaveRoom,
  onNextRound,
  onSendReaction,
}) => {
  const { lang, t } = useLanguage();
  const isHost = room.hostId === uid;
  const players = Object.values(room.players || {}).sort((a, b) => (b.score || 0) - (a.score || 0));
  const q = localizeQuestion(room.currentQuestion, lang);
  const shuffledQuotes = room.shuffledQuotes || [];
  const quoteIdx = room.currentQuoteIndex || 0;
  const result = room.lastQuoteResult || {
    authorId: '',
    text: '',
    correctGuesserIds: [],
    unpredictableBonus: 0,
  };
  const authorId = result.authorId || shuffledQuotes[quoteIdx]?.authorId || '';
  const author = room.players?.[authorId] || players[0];
  const quoteText = result.text || shuffledQuotes[quoteIdx]?.text || '';
  const guesses = room.guesses || {};
  const totalPrompts = room.totalRounds || room.mostLikelyTotalRounds || DEFAULT_MOST_LIKELY_ROUNDS;
  const promptNum = (room.currentRoundIndex || 0) + 1;
  const hasMoreQuotes = quoteIdx + 1 < shuffledQuotes.length;
  const isFinalPrompt = promptNum >= totalPrompts;
  const isFinalGameEnd = !hasMoreQuotes && isFinalPrompt;

  const nextBtnText = isFinalGameEnd
    ? t.seeFinalResults
    : hasMoreQuotes
    ? t.nextAnswer(quoteIdx + 2, shuffledQuotes.length)
    : t.nextPrompt(promptNum + 1, totalPrompts);

  const unpredictableBonus = result.unpredictableBonus || 0;

  return (
    <>
      <RoomTopBar room={room} onCopyCode={onCopyCode} onLeaveRoom={onLeaveRoom} />
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-6 sm:py-8 space-y-6 screen-enter">
        {/* Top Progress & Reaction Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="px-3.5 py-1.5 rounded-full bg-coral border border-ink/12 font-mono text-xs sm:text-sm font-bold text-ink">
            {t.answerRevealTag(promptNum, totalPrompts, quoteIdx + 1, shuffledQuotes.length)}
          </span>
          <ReactionBar onSendReaction={onSendReaction} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 7 Cols: Real Author Reveal & Guesses */}
          <section className="lg:col-span-7 nooki-card p-5 sm:p-6 space-y-5">
            <div className="p-5 rounded-2xl bg-butter border border-ink/12 shadow-[0_8px_22px_rgba(48,59,73,0.06)] space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-ink">{q?.prompt || ''}</p>
              <blockquote className="p-4 rounded-xl bg-white border border-ink/12 font-display text-lg sm:text-xl font-bold text-ink leading-snug">
                “{quoteText}”
              </blockquote>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-3">
                  {author && <PlayerAvatar player={author} sizeClass="w-12 h-12 text-base" />}
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-ink block">
                      {t.writtenBy}
                    </span>
                    <h1 className="font-display text-xl sm:text-2xl font-bold text-ink">
                      {author?.nickname} {author?.id === uid ? t.youParen : ''}
                    </h1>
                  </div>
                </div>
                {unpredictableBonus > 0 ? (
                  <span className="px-3 py-1.5 rounded-full bg-sage border border-ink/12 font-mono text-xs font-bold text-ink shadow-[0_6px_16px_rgba(48,59,73,0.06)]">
                    {t.unpredictableBonusBadge}
                  </span>
                ) : (
                  <span className="px-3 py-1.5 rounded-full bg-white border border-ink/12 font-mono text-xs font-bold text-ink">
                    {t.caughtThem((result.correctGuesserIds || []).length)}
                  </span>
                )}
              </div>
            </div>

            {/* Who Guessed What */}
            <div className="space-y-2.5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-ink">{t.howEveryoneGuessed}</h2>
              {players
                .filter((p) => p.id !== authorId)
                .map((p) => {
                  const guessedId = guesses[p.id];
                  const guessedPlayer = guessedId ? room.players?.[guessedId] : null;
                  const isRight = guessedId === authorId;
                  return (
                    <div
                      key={p.id}
                      className={`p-3.5 rounded-2xl border border-ink/12 flex items-center justify-between gap-3 ${
                        isRight ? 'bg-sage' : 'bg-powder'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <PlayerAvatar player={p} sizeClass="w-9 h-9 text-xs" />
                        <div className="min-w-0">
                          <p className="font-bold text-sm text-ink truncate">{p.nickname}</p>
                          <p className="text-xs font-medium text-ink truncate">
                            {t.guessedPrefix}{' '}
                            <span className="font-bold">
                              {guessedPlayer ? guessedPlayer.nickname : t.noGuess}
                            </span>
                          </p>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-white border border-ink/12 font-mono text-xs font-bold text-ink shrink-0">
                        {isRight ? `+1 ${t.ptsUnit}` : `0 ${t.ptsUnit}`}
                      </span>
                    </div>
                  );
                })}
            </div>

            {/* Host Next Answer / Prompt Control */}
            <div className="pt-1">
              {isHost ? (
                <button type="button" onClick={onNextRound} className="nooki-btn nooki-btn-primary w-full text-base">
                  <NookiIcon name={isFinalGameEnd ? 'trophy' : 'arrowRight'} />
                  <span>{nextBtnText}</span>
                </button>
              ) : (
                <div className="p-3.5 rounded-2xl bg-sky border border-ink/12 text-center text-sm font-bold text-ink">
                  {t.waitingHostAdvance(
                    isFinalGameEnd
                      ? t.finalResultsTarget
                      : hasMoreQuotes
                      ? t.answerTarget(quoteIdx + 2, shuffledQuotes.length)
                      : t.promptTarget(promptNum + 1, totalPrompts)
                  )}
                </div>
              )}
            </div>
          </section>

          {/* Right 5 Cols: Live Scoreboard */}
          <section className="lg:col-span-5 nooki-card p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-xl font-bold text-ink">{t.liveScoreboard}</h2>
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-butter border border-ink/12">
                  {t.standings}
                </span>
              </div>
              <ol className="space-y-2.5">
                {players.map((p, rankIdx) => {
                  const delta = p.lastRoundDelta || 0;
                  return (
                    <li
                      key={p.id}
                      className={`flex items-center justify-between gap-3 p-3 rounded-2xl border border-ink/12 ${
                        rankIdx === 0 ? 'bg-butter' : 'bg-canvas'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-7 h-7 rounded-lg bg-white border border-ink/12 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                          #{rankIdx + 1}
                        </span>
                        <PlayerAvatar player={p} sizeClass="w-9 h-9 text-xs" />
                        <div className="min-w-0">
                          <span className="font-bold text-sm text-ink truncate block">{p.nickname}</span>
                          {(p.unpredictableCount || 0) > 0 && (
                            <span className="text-[11px] font-mono font-bold text-ink">
                              {t.unpredictableCountLabel(p.unpredictableCount || 0)}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {delta > 0 && (
                          <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-full bg-sage border border-ink/12">
                            +{delta}
                          </span>
                        )}
                        <span className="font-mono text-base font-bold tabular-nums text-ink">
                          {p.score || 0}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="mt-6 p-3.5 rounded-2xl bg-canvas border border-ink/12 text-xs font-medium text-ink space-y-1">
              <p className="font-bold text-ink">{t.whoSaidThatScoringTitle}</p>
              <p>{t.whoSaidThatRule1}</p>
              <p>{t.whoSaidThatRule2}</p>
              <p>{t.whoSaidThatRule3}</p>
            </div>
          </section>
        </div>
      </main>
    </>
  );
};

interface LiveRevealScreenProps {
  room: RoomData;
  uid: string;
  onCopyCode: () => void;
  onLeaveRoom: () => void;
  onNextRound: () => void;
  onSendReaction: (type: ReactionBubble['type']) => void;
}

export const LiveRevealScreen: React.FC<LiveRevealScreenProps> = ({
  room,
  uid,
  onCopyCode,
  onLeaveRoom,
  onNextRound,
  onSendReaction,
}) => {
  const { lang, t } = useLanguage();
  const isHost = room.hostId === uid;
  const players = Object.values(room.players || {}).sort((a, b) => (b.score || 0) - (a.score || 0));
  const isMostLikely = room.gameMode === 'most_likely';
  const isSameBrain = room.gameMode === 'same_brain';
  const q = localizeQuestion(room.currentQuestion, lang);
  const answers = room.answers || {};

  // Mode C: Same Brain (All Submissions Unlocked Reveal)
  if (isSameBrain) {
    const totalPrompts = room.totalRounds || room.mostLikelyTotalRounds || DEFAULT_MOST_LIKELY_ROUNDS;
    const promptNum = (room.currentRoundIndex || 0) + 1;
    const isFinalPrompt = promptNum >= totalPrompts;
    const optionTags = ['A', 'B', 'C'];
    const getMatchPoints = (count: number) => {
      if (count >= 4) return 3;
      if (count === 3) return 2;
      if (count === 2) return 1;
      return 0;
    };

    const optionsList = (q?.options || []).slice(0, 3);
    const optionGroups = optionsList.map((opt, idx) => {
      const pickers = players.filter((p) => answers[p.id] === idx);
      const pts = getMatchPoints(pickers.length);
      return { opt, idx, pickers, pts };
    });

    const answeredPlayers = players.filter(
      (p) => answers[p.id] === 0 || answers[p.id] === 1 || answers[p.id] === 2
    );
    const matchedThisPromptCount = optionGroups.reduce(
      (sum, g) => sum + (g.pickers.length >= 2 ? g.pickers.length : 0),
      0
    );
    const promptGroupMatchPct =
      answeredPlayers.length > 0 ? Math.round((matchedThisPromptCount / answeredPlayers.length) * 100) : 0;

    const totalGroupMatches = players.reduce((sum, p) => sum + (p.correctGuesses || 0), 0);
    const totalGroupSubmissions = players.reduce((sum, p) => sum + (p.totalGuesses || 0), 0);
    const overallGroupMatchPct =
      totalGroupSubmissions > 0
        ? Math.round((totalGroupMatches / totalGroupSubmissions) * 100)
        : promptGroupMatchPct;

    const bestGroup = [...optionGroups].sort((a, b) => b.pickers.length - a.pickers.length)[0];
    let headlineText = t.noTwoBrainsMatched;
    if (bestGroup && bestGroup.pickers.length >= 2) {
      headlineText = t.playersMatchedOn(bestGroup.pickers.length, bestGroup.opt, bestGroup.pts);
    }

    return (
      <>
        <RoomTopBar room={room} onCopyCode={onCopyCode} onLeaveRoom={onLeaveRoom} />
        <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-6 sm:py-8 space-y-6 screen-enter">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3.5 py-1.5 rounded-full bg-sage border border-ink/12 font-mono text-xs sm:text-sm font-bold text-ink">
                {t.sameBrainUnlockedTag(promptNum, totalPrompts)}
              </span>
            </div>
            <ReactionBar onSendReaction={onSendReaction} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Bigger Section (7 Cols): Group Match Percentage & Option Breakdown */}
            <section className="lg:col-span-7 nooki-card p-5 sm:p-6 space-y-5">
              <div className="p-4 sm:p-5 rounded-2xl bg-butter border border-ink/12 shadow-[0_8px_22px_rgba(48,59,73,0.06)] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-ink/12 font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
                    <NookiIcon name="brain" />
                    <span>{t.groupMatchResult}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sage border border-ink/12 font-mono text-[11px] font-bold text-ink">
                    {t.overallGroupSync(overallGroupMatchPct)}
                  </span>
                </div>

                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <span className="font-display text-3xl sm:text-4xl font-bold tabular-nums text-ink">
                      {promptGroupMatchPct}%
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-ink ml-1.5">
                      {t.ofGroupMatched(matchedThisPromptCount, answeredPlayers.length)}
                    </span>
                  </div>
                </div>

                <div
                  className="w-full h-3.5 rounded-full bg-white border border-ink/12 overflow-hidden"
                  aria-label={`${promptGroupMatchPct}%`}
                >
                  <div
                    style={{ width: `${promptGroupMatchPct}%` }}
                    className="h-full bg-coral transition-all duration-300"
                  />
                </div>

                <div className="pt-1 border-t-2 border-ink/15 space-y-0.5">
                  <h1 className="font-display text-base sm:text-lg font-bold text-ink leading-snug">
                    {q?.prompt || ''}
                  </h1>
                  <p className="text-xs sm:text-sm font-bold text-ink">{headlineText}</p>
                </div>
              </div>

              {/* 3 Options Breakdown */}
              <div className="space-y-3">
                {optionGroups.map(({ opt, idx, pickers, pts }) => {
                  const isMatch = pickers.length >= 2;
                  const optSharePct =
                    answeredPlayers.length > 0 ? Math.round((pickers.length / answeredPlayers.length) * 100) : 0;
                  return (
                    <div
                      key={idx}
                      className={`p-4 rounded-2xl border border-ink/12 ${
                        isMatch ? 'bg-sage shadow-[0_8px_22px_rgba(48,59,73,0.06)]' : 'bg-canvas'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`w-8 h-8 rounded-xl border border-ink/12 ${
                              isMatch ? 'bg-butter' : 'bg-white'
                            } font-mono font-bold text-sm flex items-center justify-center shrink-0`}
                          >
                            {optionTags[idx]}
                          </span>
                          <div>
                            <span className="font-display font-bold text-base sm:text-lg text-ink block leading-tight">
                              {opt}
                            </span>
                            <span className="font-mono text-[11px] font-bold text-ink">
                              {t.pctOfGroup(optSharePct)}
                            </span>
                          </div>
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-full border border-ink/12 font-mono text-xs font-bold ${
                            pts >= 3
                              ? 'bg-coral'
                              : pts === 2
                              ? 'bg-butter'
                              : pts === 1
                              ? 'bg-sky'
                              : 'bg-white'
                          }`}
                        >
                          {isMatch
                            ? t.matchedPtsEach(pickers.length, pts)
                            : pickers.length === 1
                            ? t.onePickZeroPts
                            : t.zeroPicks}
                        </span>
                      </div>

                      <div className="mt-3 pt-2.5 border-t-2 border-ink/15 flex flex-wrap items-center gap-2">
                        {pickers.length === 0 ? (
                          <span className="text-xs font-medium text-ink italic">{t.nobodyPickedOption}</span>
                        ) : (
                          pickers.map((p) => (
                            <span
                              key={p.id}
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-ink/12 text-xs font-bold ${
                                isMatch ? 'bg-white' : 'bg-powder'
                              }`}
                            >
                              <span>{p.nickname}</span>
                              {pts > 0 && <span className="font-mono text-[11px] font-bold text-ink">+{pts}</span>}
                            </span>
                          ))
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Host Next Prompt Control */}
              <div className="pt-2">
                {isHost ? (
                  <button type="button" onClick={onNextRound} className="nooki-btn nooki-btn-primary w-full text-base">
                    <NookiIcon name={isFinalPrompt ? 'trophy' : 'arrowRight'} />
                    <span>
                      {isFinalPrompt
                        ? t.seeFinalResults
                        : t.nextPrompt(promptNum + 1, totalPrompts)}
                    </span>
                  </button>
                ) : (
                  <div className="p-3.5 rounded-2xl bg-sky border border-ink/12 text-center text-sm font-bold text-ink">
                    {t.waitingHostAdvance(
                      isFinalPrompt ? t.finalResultsTarget : t.promptTarget(promptNum + 1, totalPrompts)
                    )}
                  </div>
                )}
              </div>
            </section>

            {/* Smaller Section (5 Cols): Per-Player Match Percentage & Live Scoreboard */}
            <section className="lg:col-span-5 nooki-card p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h2 className="font-display text-xl font-bold text-ink">{t.perPlayerMatch}</h2>
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-butter border border-ink/12">
                    {t.matchPctPts}
                  </span>
                </div>
                <ol className="space-y-2.5">
                  {players.map((p, rankIdx) => {
                    const delta = p.lastRoundDelta || 0;
                    const streak = p.streak || 0;
                    const pTotal = p.totalGuesses || 0;
                    const pMatched = p.correctGuesses || 0;
                    const pMatchPct = pTotal > 0 ? Math.round((pMatched / pTotal) * 100) : 0;
                    return (
                      <li
                        key={p.id}
                        className={`flex items-center justify-between gap-2.5 p-3 rounded-2xl border border-ink/12 ${
                          rankIdx === 0 ? 'bg-butter' : 'bg-canvas'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-7 h-7 rounded-lg bg-white border border-ink/12 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                            #{rankIdx + 1}
                          </span>
                          <PlayerAvatar player={p} sizeClass="w-9 h-9 text-xs" />
                          <div className="min-w-0">
                            <span className="font-bold text-sm text-ink truncate block">{p.nickname}</span>
                            <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                              <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-full bg-sky border border-ink/12 text-ink">
                                {t.pctMatchedRatio(pMatchPct, pMatched, pTotal)}
                              </span>
                              {streak >= 2 && (
                                <span className="inline-flex items-center gap-0.5 text-[11px] font-mono font-bold text-ink">
                                  <NookiIcon name="flame" /> {streak}x
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {delta > 0 && (
                            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-full bg-sage border border-ink/12">
                              +{delta}
                            </span>
                          )}
                          <span className="font-mono text-base font-bold tabular-nums text-ink">
                            {p.score || 0}
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className="mt-6 p-3.5 rounded-2xl bg-canvas border border-ink/12 text-xs font-medium text-ink space-y-1">
                <p className="font-bold text-ink">{t.sameBrainScoringTitle}</p>
                <p>{t.sameBrainRule1}</p>
                <p>{t.sameBrainRule2}</p>
                <p>{t.sameBrainRule3}</p>
              </div>
            </section>
          </div>
        </main>
      </>
    );
  }

  // Mode B: Who's Most Likely To ("The group has voted..." Result Screen)
  if (isMostLikely) {
    const totalPrompts = room.totalRounds || room.mostLikelyTotalRounds || DEFAULT_MOST_LIKELY_ROUNDS;
    const promptNum = (room.currentRoundIndex || 0) + 1;
    const isFinalPrompt = promptNum >= totalPrompts;
    const voteCounts = room.lastVoteCounts || {};
    const totalVotes = Math.max(1, room.lastTotalVotes || Object.keys(answers).length || 1);
    const winnerIds = room.lastVoteWinnerIds || [];
    const primaryWinner = room.players?.[winnerIds[0]] || players[0];
    const winnerVotes = voteCounts[primaryWinner?.id] || 0;
    const pct = Math.round((winnerVotes / totalVotes) * 100);

    let verdictHeadline = '';
    if (winnerIds.length > 1) {
      const names = winnerIds
        .map((id) => (id === uid ? t.youTag.toLowerCase() : room.players?.[id]?.nickname || t.playerTag))
        .join(' & ');
      verdictHeadline = t.verdictTied(pct, names, q?.prompt || '');
    } else {
      const isMe = primaryWinner?.id === uid;
      verdictHeadline = t.verdictSingle(
        pct,
        primaryWinner?.nickname || t.playerTag,
        isMe,
        q?.prompt || ''
      );
    }

    const sortedCandidates = [...players].sort(
      (a, b) => (voteCounts[b.id] || 0) - (voteCounts[a.id] || 0)
    );

    return (
      <>
        <RoomTopBar room={room} onCopyCode={onCopyCode} onLeaveRoom={onLeaveRoom} />
        <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-6 sm:py-8 space-y-6 screen-enter">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="px-3.5 py-1.5 rounded-full bg-powder border border-ink/12 font-mono text-xs sm:text-sm font-bold text-ink">
              {t.groupVerdictTag(promptNum, totalPrompts)}
            </span>
            <ReactionBar onSendReaction={onSendReaction} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left 7 Cols: Group Verdict & Vote Breakdown */}
            <section className="lg:col-span-7 nooki-card p-5 sm:p-6 space-y-5">
              <div className="p-5 sm:p-6 rounded-2xl bg-butter border border-ink/12 shadow-[0_8px_22px_rgba(48,59,73,0.06)] text-center space-y-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-ink/12 font-mono text-xs font-bold uppercase tracking-wider text-ink">
                  <NookiIcon name="crown" />
                  <span>{t.theGroupHasVoted}</span>
                </span>
                <div className="flex justify-center">
                  {primaryWinner && <PlayerAvatar player={primaryWinner} sizeClass="w-16 h-16 text-xl" />}
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink leading-snug">
                  {verdictHeadline}
                </h1>
              </div>

              {/* Vote Distribution Bars */}
              <div className="space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-wider text-ink">{t.fullBallotBreakdown}</h2>
                {sortedCandidates.map((candidate) => {
                  const count = voteCounts[candidate.id] || 0;
                  const sharePct = Math.round((count / totalVotes) * 100);
                  const isWinner = winnerIds.includes(candidate.id);
                  const voters = players.filter((voter) => answers[voter.id] === candidate.id);
                  return (
                    <div
                      key={candidate.id}
                      className={`p-3.5 rounded-2xl border border-ink/12 ${
                        isWinner ? 'bg-sage shadow-[0_6px_16px_rgba(48,59,73,0.06)]' : 'bg-canvas'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <PlayerAvatar player={candidate} sizeClass="w-8 h-8 text-xs" />
                          <span className="font-bold text-sm text-ink truncate">{candidate.nickname}</span>
                          {isWinner && (
                            <span className="px-2 py-0.5 rounded-full bg-butter border border-ink/12 font-mono text-[10px] font-bold">
                              {t.topPick}
                            </span>
                          )}
                        </div>
                        <span className="font-mono text-xs font-bold text-ink shrink-0">
                          {t.votesRatio(sharePct, count)}
                        </span>
                      </div>

                      <div className="w-full h-3 rounded-full bg-white border border-ink/12 overflow-hidden">
                        <div
                          style={{ width: `${sharePct}%` }}
                          className={`h-full ${isWinner ? 'bg-coral' : 'bg-sky'}`}
                        />
                      </div>

                      {voters.length > 0 && (
                        <div className="mt-2 flex flex-wrap items-center gap-1.5">
                          <span className="text-[11px] font-bold text-ink">{t.votedByPrefix}</span>
                          {voters.map((v) => (
                            <span
                              key={v.id}
                              className="px-2 py-0.5 rounded-full bg-white border border-ink/12 text-[11px] font-bold text-ink"
                            >
                              {v.nickname}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Host Next Prompt Control */}
              <div className="pt-1">
                {isHost ? (
                  <button type="button" onClick={onNextRound} className="nooki-btn nooki-btn-primary w-full text-base">
                    <NookiIcon name={isFinalPrompt ? 'trophy' : 'arrowRight'} />
                    <span>
                      {isFinalPrompt
                        ? t.seeFinalResults
                        : t.nextPrompt(promptNum + 1, totalPrompts)}
                    </span>
                  </button>
                ) : (
                  <div className="p-3.5 rounded-2xl bg-sky border border-ink/12 text-center text-sm font-bold text-ink">
                    {t.waitingHostAdvance(
                      isFinalPrompt ? t.finalResultsTarget : t.promptTarget(promptNum + 1, totalPrompts)
                    )}
                  </div>
                )}
              </div>
            </section>

            {/* Right 5 Cols: Live Scoreboard */}
            <section className="lg:col-span-5 nooki-card p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display text-xl font-bold text-ink">{t.liveScoreboard}</h2>
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-butter border border-ink/12">
                    {t.standings}
                  </span>
                </div>
                <ol className="space-y-2.5">
                  {players.map((p, rankIdx) => {
                    const delta = p.lastRoundDelta || 0;
                    const streak = p.streak || 0;
                    return (
                      <li
                        key={p.id}
                        className={`flex items-center justify-between gap-3 p-3 rounded-2xl border border-ink/12 ${
                          rankIdx === 0 ? 'bg-butter' : 'bg-canvas'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-7 h-7 rounded-lg bg-white border border-ink/12 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                            #{rankIdx + 1}
                          </span>
                          <PlayerAvatar player={p} sizeClass="w-9 h-9 text-xs" />
                          <div className="min-w-0">
                            <span className="font-bold text-sm text-ink truncate block">{p.nickname}</span>
                            {streak >= 2 && (
                              <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-ink">
                                <NookiIcon name="flame" /> {t.roomReadStreak(streak)}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          {delta > 0 && (
                            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-full bg-sage border border-ink/12">
                              +{delta}
                            </span>
                          )}
                          <span className="font-mono text-base font-bold tabular-nums text-ink">
                            {p.score || 0}
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className="mt-6 p-3.5 rounded-2xl bg-canvas border border-ink/12 text-xs font-medium text-ink space-y-1">
                <p className="font-bold text-ink">{t.votingScoringTitle}</p>
                <p>{t.votingRule1}</p>
                <p>{t.votingRule2}</p>
              </div>
            </section>
          </div>
        </main>
      </>
    );
  }

  // Mode A: This or That Live Reveal
  const turnOrder = room.turnOrder || [];
  const roundIdx = room.currentRoundIndex || 0;
  const qIdx = room.currentQuestionIndex || 0;
  const questionsPerRound = room.questionsPerRound || QUESTIONS_PER_ROUND;
  const subjectId = turnOrder[roundIdx] || players[0]?.id;
  const subject = room.players?.[subjectId] || players[0];
  const subjectChoice = answers[subjectId] === 0 || answers[subjectId] === 1 ? (answers[subjectId] as number) : 0;
  const chosenLabel = q?.options?.[subjectChoice] || (subjectChoice === 0 ? t.thisLabel : t.thatLabel);
  const otherIdx = subjectChoice === 0 ? 1 : 0;
  const otherLabel = q?.options?.[otherIdx] || (otherIdx === 0 ? t.thisLabel : t.thatLabel);
  const isLastQuestionInRound = qIdx + 1 >= questionsPerRound;
  const isFinalGameEnd = isLastQuestionInRound && roundIdx + 1 >= turnOrder.length;
  const nextBtnText = isFinalGameEnd
    ? t.seeFinalResults
    : isLastQuestionInRound
    ? t.nextRound(roundIdx + 2, turnOrder.length)
    : t.nextQuestion(qIdx + 2, questionsPerRound);

  return (
    <>
      <RoomTopBar room={room} onCopyCode={onCopyCode} onLeaveRoom={onLeaveRoom} />
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-6 sm:py-8 space-y-6 screen-enter">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3.5 py-1.5 rounded-full bg-butter border border-ink/12 font-mono text-xs sm:text-sm font-bold text-ink">
              {t.roundRevealTag(roundIdx + 1, turnOrder.length, qIdx + 1, questionsPerRound)}
            </span>
          </div>
          <ReactionBar onSendReaction={onSendReaction} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 7 Cols: Subject Answer & Friend Guesses */}
          <section className="lg:col-span-7 nooki-card p-5 sm:p-6 space-y-5">
            <div className="p-5 rounded-2xl bg-sky border border-ink/12 shadow-[0_8px_22px_rgba(48,59,73,0.06)] space-y-3">
              <div className="flex items-center gap-3">
                {subject && <PlayerAvatar player={subject} sizeClass="w-12 h-12 text-base" />}
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-ink block">
                    {t.sPick(subject?.nickname || t.playerTag)}
                  </span>
                  <h1 className="font-display text-lg sm:text-xl font-bold text-ink leading-snug">
                    {q?.prompt || ''}
                  </h1>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-3.5 rounded-2xl bg-sage border border-ink/12 shadow-[0_6px_16px_rgba(48,59,73,0.06)]">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-ink/12 font-mono text-[10px] font-bold">
                    <NookiIcon name="check" /> {subjectChoice === 0 ? t.thisLabel : t.thatLabel} · {t.chosenTag}
                  </span>
                  <p className="font-display font-bold text-base sm:text-lg text-ink mt-1.5">{chosenLabel}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/80 border border-ink/12 opacity-70">
                  <span className="inline-block px-2 py-0.5 rounded-full bg-canvas border border-ink/12 font-mono text-[10px] font-bold">
                    {otherIdx === 0 ? t.thisLabel : t.thatLabel}
                  </span>
                  <p className="font-display font-bold text-base text-ink mt-1.5">{otherLabel}</p>
                </div>
              </div>
            </div>

            {/* Friend Guesses List */}
            <div className="space-y-2.5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-ink">{t.friendsGuesses}</h2>
              {players
                .filter((p) => p.id !== subjectId)
                .map((p) => {
                  const guessIdx = answers[p.id];
                  const hasGuessed = guessIdx === 0 || guessIdx === 1;
                  const isRight = hasGuessed && guessIdx === subjectChoice;
                  const guessLabel = hasGuessed ? q?.options?.[guessIdx as number] : t.noGuess;
                  const delta = p.lastRoundDelta || 0;
                  return (
                    <div
                      key={p.id}
                      className={`p-3.5 rounded-2xl border border-ink/12 flex items-center justify-between gap-3 ${
                        isRight ? 'bg-sage' : 'bg-powder'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <PlayerAvatar player={p} sizeClass="w-9 h-9 text-xs" />
                        <div className="min-w-0">
                          <p className="font-bold text-sm text-ink truncate">{p.nickname}</p>
                          <p className="text-xs font-medium text-ink truncate">
                            {t.pickedPrefix} <span className="font-bold">{guessLabel}</span>
                          </p>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-white border border-ink/12 font-mono text-xs font-bold text-ink shrink-0">
                        {isRight ? `+${delta} ${t.ptsUnit}` : `0 ${t.ptsUnit}`}
                      </span>
                    </div>
                  );
                })}
            </div>

            {/* Host Next Question / Round Control */}
            <div className="pt-1">
              {isHost ? (
                <button type="button" onClick={onNextRound} className="nooki-btn nooki-btn-primary w-full text-base">
                  <NookiIcon name={isFinalGameEnd ? 'trophy' : 'arrowRight'} />
                  <span>{nextBtnText}</span>
                </button>
              ) : (
                <div className="p-3.5 rounded-2xl bg-sky border border-ink/12 text-center text-sm font-bold text-ink">
                  {t.waitingHostAdvance(
                    isFinalGameEnd
                      ? t.finalResultsTarget
                      : isLastQuestionInRound
                      ? t.roundTarget(roundIdx + 2, turnOrder.length)
                      : t.questionTarget(qIdx + 2, questionsPerRound)
                  )}
                </div>
              )}
            </div>
          </section>

          {/* Right 5 Cols: Live Scoreboard */}
          <section className="lg:col-span-5 nooki-card p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-xl font-bold text-ink">{t.liveScoreboard}</h2>
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-butter border border-ink/12">
                  {t.standings}
                </span>
              </div>
              <ol className="space-y-2.5">
                {players.map((p, rankIdx) => {
                  const delta = p.lastRoundDelta || 0;
                  const streak = p.streak || 0;
                  return (
                    <li
                      key={p.id}
                      className={`flex items-center justify-between gap-3 p-3 rounded-2xl border border-ink/12 ${
                        rankIdx === 0 ? 'bg-butter' : 'bg-canvas'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-7 h-7 rounded-lg bg-white border border-ink/12 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                          #{rankIdx + 1}
                        </span>
                        <PlayerAvatar player={p} sizeClass="w-9 h-9 text-xs" />
                        <div className="min-w-0">
                          <span className="font-bold text-sm text-ink truncate block">{p.nickname}</span>
                          {streak >= 2 && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-ink">
                              <NookiIcon name="flame" /> {t.streakLabel(streak)}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {delta > 0 && (
                          <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-full bg-sage border border-ink/12">
                            +{delta}
                          </span>
                        )}
                        <span className="font-mono text-base font-bold tabular-nums text-ink">
                          {p.score || 0}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="mt-6 p-3.5 rounded-2xl bg-canvas border border-ink/12 text-xs font-medium text-ink space-y-1">
              <p className="font-bold text-ink">{t.thisOrThatScoringTitle}</p>
              <p>{t.thisOrThatRule1}</p>
              <p>{t.thisOrThatRule2}</p>
            </div>
          </section>
        </div>
      </main>
    </>
  );
};
