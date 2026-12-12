import React from 'react';
import { DEFAULT_MOST_LIKELY_ROUNDS, QUESTIONS_PER_ROUND } from '../data/packs';
import { useLanguage } from '../i18n/LanguageContext';
import { localizeQuestion } from '../i18n/packsId';
import { RoomData } from '../types/nooki';
import { NookiIcon } from './Icons';
import { PlayerAvatar, RoomTopBar } from './TopBar';

interface AnsweringScreenProps {
  room: RoomData;
  uid: string;
  quoteAnswerInput: string;
  onQuoteAnswerChange: (val: string) => void;
  onCopyCode: () => void;
  onLeaveRoom: () => void;
  onSubmitAnswer: (val: number | string) => void;
  onForceShuffleQuotes: () => void;
  onForceReveal: () => void;
}

export const AnsweringScreen: React.FC<AnsweringScreenProps> = ({
  room,
  uid,
  quoteAnswerInput,
  onQuoteAnswerChange,
  onCopyCode,
  onLeaveRoom,
  onSubmitAnswer,
  onForceShuffleQuotes,
  onForceReveal,
}) => {
  const { lang, t } = useLanguage();
  const isHost = room.hostId === uid;
  const players = Object.values(room.players || {}).sort(
    (a, b) => (a.joinedAt || 0) - (b.joinedAt || 0)
  );
  const isMostLikely = room.gameMode === 'most_likely';
  const isSameBrain = room.gameMode === 'same_brain';
  const isWhoSaidThat = room.gameMode === 'who_said_that';
  const q = localizeQuestion(room.currentQuestion, lang);
  const answers = room.answers || {};
  const myAnswer = answers[uid];
  const hasSubmitted = myAnswer !== undefined && myAnswer !== null;
  const submittedCount = Object.keys(answers).length;

  // Mode D: Who Said That? (Step 1: Private Answer Submission)
  if (isWhoSaidThat) {
    const totalPrompts = room.totalRounds || room.mostLikelyTotalRounds || DEFAULT_MOST_LIKELY_ROUNDS;
    const promptNum = (room.currentRoundIndex || 0) + 1;

    return (
      <>
        <RoomTopBar room={room} onCopyCode={onCopyCode} onLeaveRoom={onLeaveRoom} />
        <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-6 sm:py-8 space-y-6 screen-enter">
          {/* Top Progress & Pack Pill */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-coral border border-ink/12 font-mono text-xs sm:text-sm font-bold text-ink shadow-[0_6px_18px_rgba(48,59,73,0.06)]">
              <NookiIcon name="quote" />
              <span>{t.whoSaidThatProgress(promptNum, totalPrompts)}</span>
            </div>
            <div
              style={{ backgroundColor: q?.packColor || '#F0DCE8' }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-ink/12 text-xs sm:text-sm font-bold text-ink"
            >
              <NookiIcon name={q?.packId || 'random'} />
              <span>{q?.packLabel || ''}</span>
            </div>
          </div>

          {/* Private Answer Card */}
          <section className="nooki-card p-5 sm:p-7 bg-powder/55">
            <div className="text-center mb-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white border border-ink/12">
                <NookiIcon name="quote" />
                <span>{t.step1WritePrivately}</span>
              </span>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-ink/12 shadow-[0_8px_22px_rgba(48,59,73,0.06)] text-center space-y-1.5">
              <h1 className="font-display text-xl sm:text-2xl md:text-[28px] font-bold text-ink leading-snug">
                {q?.prompt || ''}
              </h1>
              <p className="text-xs sm:text-sm font-medium text-ink">{t.whoSaidThatHint}</p>
            </div>

            {hasSubmitted ? (
              <div className="mt-5 p-4 rounded-2xl bg-white border border-ink/12 shadow-[0_8px_22px_rgba(48,59,73,0.06)] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-sage border border-ink/12">
                    <NookiIcon name="check" />
                    <span>{t.privateAnswerLocked}</span>
                  </span>
                  <span className="font-mono text-xs font-bold text-ink">{t.hiddenFromOthers}</span>
                </div>
                <p className="font-display text-base sm:text-lg font-bold text-ink italic">
                  &quot;{String(myAnswer)}&quot;
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-3">
                <label
                  htmlFor="quote-answer-input"
                  className="block text-xs font-bold uppercase tracking-wider text-ink"
                >
                  {t.yourAnswerMax140}
                </label>
                <textarea
                  id="quote-answer-input"
                  rows={3}
                  maxLength={140}
                  placeholder={t.quotePlaceholder}
                  value={quoteAnswerInput}
                  onChange={(e) => onQuoteAnswerChange(e.target.value.slice(0, 140))}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      onSubmitAnswer(quoteAnswerInput);
                    }
                  }}
                  className="nooki-input text-base resize-none"
                />
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-bold text-ink">{quoteAnswerInput.length}/140</span>
                  <button
                    type="button"
                    onClick={() => onSubmitAnswer(quoteAnswerInput)}
                    className="nooki-btn nooki-btn-primary text-base px-6"
                  >
                    <NookiIcon name="send" />
                    <span>{t.lockInAnswer}</span>
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* Live Submission Status Pills */}
          <section className="nooki-card-soft p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-ink">{t.liveWritingStatus}</h2>
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-bold text-ink">
                  {t.submittedCount(submittedCount, players.length)}
                </span>
                {isHost && submittedCount >= 2 && (
                  <button
                    type="button"
                    onClick={onForceShuffleQuotes}
                    className="min-h-[44px] px-3 py-1.5 rounded-xl bg-butter border border-ink/12 text-xs font-bold text-ink hover:bg-coral transition-colors cursor-pointer"
                  >
                    {t.shuffleNow}
                  </button>
                )}
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {players.map((p) => {
                const done = answers[p.id] !== undefined && answers[p.id] !== null;
                return (
                  <div
                    key={p.id}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-ink/12 text-xs font-bold ${
                      done ? 'bg-sage' : 'bg-softblue'
                    }`}
                  >
                    <span>{p.nickname}</span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-ink/12 text-[11px]">
                      {done ? (
                        <>
                          <NookiIcon name="check" /> {t.submitted}
                        </>
                      ) : (
                        <>
                          <NookiIcon name="clock" /> {t.writing}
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
  }

  // Mode C: Same Brain (3 Options, Secret Submission Until Everyone Locks In)
  if (isSameBrain) {
    const totalPrompts = room.totalRounds || room.mostLikelyTotalRounds || DEFAULT_MOST_LIKELY_ROUNDS;
    const promptNum = (room.currentRoundIndex || 0) + 1;
    const optionTags = t.optionTags;
    const optionColors = ['bg-sky', 'bg-butter', 'bg-powder'];
    const keyCaps = ['A', 'B', 'C'];

    return (
      <>
        <RoomTopBar room={room} onCopyCode={onCopyCode} onLeaveRoom={onLeaveRoom} />
        <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-6 sm:py-8 space-y-6 screen-enter">
          {/* Top Progress & Pack Pill */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sage border border-ink/12 font-mono text-xs sm:text-sm font-bold text-ink shadow-[0_6px_18px_rgba(48,59,73,0.06)]">
              <NookiIcon name="brain" />
              <span>{t.sameBrainProgress(promptNum, totalPrompts)}</span>
            </div>
            <div
              style={{ backgroundColor: q?.packColor || '#BED0BD' }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-ink/12 text-xs sm:text-sm font-bold text-ink"
            >
              <NookiIcon name={q?.packId || 'random'} />
              <span>{q?.packLabel || ''}</span>
            </div>
          </div>

          {/* Same Brain Prompt Card */}
          <section className="nooki-card p-5 sm:p-7 bg-sage/55">
            <div className="text-center mb-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white border border-ink/12">
                <NookiIcon name="brain" />
                <span>{t.thinkAlikeSub}</span>
              </span>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-ink/12 shadow-[0_8px_22px_rgba(48,59,73,0.06)] text-center space-y-1.5">
              <h1 className="font-display text-xl sm:text-2xl md:text-[28px] font-bold text-ink leading-snug">
                {q?.prompt || ''}
              </h1>
              <p className="text-xs sm:text-sm font-medium text-ink">
                {t.sameBrainScoringShort}{' '}
                <span className="font-mono font-bold">2 = +1</span> ·{' '}
                <span className="font-mono font-bold">3 = +2</span> ·{' '}
                <span className="font-mono font-bold">4+ = +3</span>
              </p>
            </div>

            {/* 3 Tactile Arcade Choice Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 mt-5" role="group" aria-label={t.modes.same_brain.title}>
              {(q?.options || []).slice(0, 3).map((opt, idx) => {
                const isSelected = myAnswer === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onSubmitAnswer(idx)}
                    disabled={hasSubmitted}
                    aria-pressed={isSelected}
                    className={`nooki-choice p-4 sm:p-5 flex flex-col items-center justify-center text-center gap-3 cursor-pointer ${
                      isSelected ? 'selected' : ''
                    } ${hasSubmitted && !isSelected ? 'opacity-65' : ''}`}
                  >
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-ink/12 ${
                        isSelected ? 'bg-coral' : optionColors[idx]
                      } font-mono font-bold text-xs tracking-wider`}
                    >
                      <span className="w-4 h-4 rounded-full bg-white border border-ink/12 text-[10px] flex items-center justify-center">
                        {keyCaps[idx]}
                      </span>
                      <span>{isSelected ? t.locked : optionTags[idx]}</span>
                    </span>
                    <span className="font-display font-bold text-base sm:text-lg text-ink leading-snug">
                      {opt}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Live Submission Status Pills */}
          <section className="nooki-card-soft p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-ink">{t.liveLockInStatus}</h2>
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-bold text-ink">
                  {t.lockedInCount(submittedCount, players.length)}
                </span>
                {isHost && submittedCount >= 1 && (
                  <button
                    type="button"
                    onClick={onForceReveal}
                    className="min-h-[44px] px-3 py-1.5 rounded-xl bg-butter border border-ink/12 text-xs font-bold text-ink hover:bg-coral transition-colors cursor-pointer"
                  >
                    {t.forceReveal}
                  </button>
                )}
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {players.map((p) => {
                const done = answers[p.id] !== undefined && answers[p.id] !== null;
                return (
                  <div
                    key={p.id}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-ink/12 text-xs font-bold ${
                      done ? 'bg-sage' : 'bg-softblue'
                    }`}
                  >
                    <span>{p.nickname}</span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-ink/12 text-[11px]">
                      {done ? (
                        <>
                          <NookiIcon name="check" /> {t.lockedIn}
                        </>
                      ) : (
                        <>
                          <NookiIcon name="clock" /> {t.thinking}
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
  }

  // Mode B: Who's Most Likely To (Voting Screen)
  if (isMostLikely) {
    const totalPrompts = room.totalRounds || room.mostLikelyTotalRounds || DEFAULT_MOST_LIKELY_ROUNDS;
    const promptNum = (room.currentRoundIndex || 0) + 1;

    return (
      <>
        <RoomTopBar room={room} onCopyCode={onCopyCode} onLeaveRoom={onLeaveRoom} />
        <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-6 sm:py-8 space-y-6 screen-enter">
          {/* Top Progress & Pack Pill */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-butter border border-ink/12 font-mono text-xs sm:text-sm font-bold text-ink shadow-[0_6px_18px_rgba(48,59,73,0.06)]">
              <NookiIcon name="users" />
              <span>{t.voteProgress(promptNum, totalPrompts)}</span>
            </div>
            <div
              style={{ backgroundColor: q?.packColor || '#F0DCE8' }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-ink/12 text-xs sm:text-sm font-bold text-ink"
            >
              <NookiIcon name={q?.packId || 'random'} />
              <span>{q?.packLabel || ''}</span>
            </div>
          </div>

          {/* Voting Prompt Card */}
          <section className="nooki-card p-5 sm:p-7 bg-powder/55">
            <div className="text-center mb-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white border border-ink/12">
                <NookiIcon name="sparkles" />
                <span>{t.secretBallotSub}</span>
              </span>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-ink/12 shadow-[0_8px_22px_rgba(48,59,73,0.06)] text-center space-y-1">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-ink">
                {t.whosMostLikelyTo}
              </p>
              <h1 className="font-display text-xl sm:text-2xl md:text-[28px] font-bold text-ink leading-snug">
                {q?.prompt || ''}
              </h1>
            </div>

            {/* Player Vote Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-5" role="group" aria-label={t.secretBallotSub}>
              {players.map((targetPlayer) => {
                const isSelected = myAnswer === targetPlayer.id;
                return (
                  <button
                    key={targetPlayer.id}
                    type="button"
                    onClick={() => onSubmitAnswer(targetPlayer.id)}
                    disabled={hasSubmitted}
                    aria-pressed={isSelected}
                    className={`nooki-choice p-3.5 sm:p-4 flex items-center justify-between gap-3 text-left cursor-pointer ${
                      isSelected ? 'selected' : ''
                    } ${hasSubmitted && !isSelected ? 'opacity-65' : ''}`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <PlayerAvatar player={targetPlayer} sizeClass="w-11 h-11 text-sm" />
                      <div className="min-w-0">
                        <p className="font-display font-bold text-base sm:text-lg text-ink truncate">
                          {targetPlayer.nickname}
                        </p>
                        <p className="text-xs font-medium text-ink">
                          {targetPlayer.id === uid ? t.voteYourself : t.tapToVote}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full border border-ink/12 font-mono text-xs font-bold shrink-0 ${
                        isSelected ? 'bg-coral' : 'bg-canvas'
                      }`}
                    >
                      {isSelected ? t.voted : t.pick}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Live Voter Status Pills */}
          <section className="nooki-card-soft p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-ink">{t.liveBallotStatus}</h2>
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-bold text-ink">
                  {t.votedCount(submittedCount, players.length)}
                </span>
                {isHost && submittedCount >= 1 && (
                  <button
                    type="button"
                    onClick={onForceReveal}
                    className="min-h-[44px] px-3 py-1.5 rounded-xl bg-butter border border-ink/12 text-xs font-bold text-ink hover:bg-coral transition-colors cursor-pointer"
                  >
                    {t.forceReveal}
                  </button>
                )}
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {players.map((p) => {
                const done = answers[p.id] !== undefined && answers[p.id] !== null;
                return (
                  <div
                    key={p.id}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-ink/12 text-xs font-bold ${
                      done ? 'bg-sage' : 'bg-softblue'
                    }`}
                  >
                    <span>{p.nickname}</span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-ink/12 text-[11px]">
                      {done ? (
                        <>
                          <NookiIcon name="check" /> {t.voted}
                        </>
                      ) : (
                        <>
                          <NookiIcon name="clock" /> {t.voting}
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
  }

  // Mode A: This or That (2 Options, 5 Questions per Round)
  const turnOrder = room.turnOrder || [];
  const roundIdx = room.currentRoundIndex || 0;
  const qIdx = room.currentQuestionIndex || 0;
  const questionsPerRound = room.questionsPerRound || QUESTIONS_PER_ROUND;
  const subjectId = turnOrder[roundIdx];
  const subject = room.players?.[subjectId] || players[0];
  const isSubject = subject?.id === uid;
  const optThis = q?.options?.[0] || t.thisLabel;
  const optThat = q?.options?.[1] || t.thatLabel;

  return (
    <>
      <RoomTopBar room={room} onCopyCode={onCopyCode} onLeaveRoom={onLeaveRoom} />
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-6 sm:py-8 space-y-6 screen-enter">
        {/* Top Progress & Pack Pill */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-butter border border-ink/12 font-mono text-xs sm:text-sm font-bold text-ink shadow-[0_6px_18px_rgba(48,59,73,0.06)]">
              <span>{t.roundProgress(roundIdx + 1, turnOrder.length)}</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-ink/12 font-mono text-xs sm:text-sm font-bold text-ink">
              <span>
                {qIdx + 1}/{questionsPerRound}
              </span>
              <span className="flex items-center gap-1 ml-1" aria-hidden="true">
                {Array.from({ length: questionsPerRound }).map((_, dotIdx) => (
                  <span
                    key={dotIdx}
                    className={`w-2 h-2 rounded-full border border-ink/12 ${
                      dotIdx <= qIdx ? 'bg-coral' : 'bg-canvas'
                    }`}
                  />
                ))}
              </span>
            </div>
          </div>

          <div
            style={{ backgroundColor: q?.packColor || '#DCEAF6' }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-ink/12 text-xs sm:text-sm font-bold text-ink"
          >
            <NookiIcon name={q?.packId || 'random'} />
            <span>{q?.packLabel || ''}</span>
          </div>
        </div>

        {/* Subject Spotlight Card */}
        <section className={`nooki-card p-5 sm:p-7 ${isSubject ? 'bg-butter/65' : 'bg-sky/60'}`}>
          <div className="flex items-center gap-3.5 mb-5">
            {subject && <PlayerAvatar player={subject} sizeClass="w-12 h-12 sm:w-14 sm:h-14 text-base sm:text-lg" />}
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white border border-ink/12">
                {isSubject ? t.yourSpotlightTurn : t.inTheSpotlight}
              </span>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-ink mt-1">
                {isSubject
                  ? t.pickThisOrThatSubject
                  : t.whichWouldPick(subject?.nickname || t.playerTag)}
              </h1>
            </div>
          </div>

          {/* Question Prompt */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-ink/12 shadow-[0_8px_22px_rgba(48,59,73,0.06)] mb-5 text-center">
            <p className="font-display text-xl sm:text-2xl md:text-[26px] font-bold text-ink leading-snug">
              {q?.prompt || ''}
            </p>
          </div>

          {/* 2-Option "This or That" Arcade Buttons */}
          <div
            className="relative grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 items-stretch"
            role="group"
            aria-label={t.modes.this_or_that.title}
          >
            <button
              type="button"
              onClick={() => onSubmitAnswer(0)}
              disabled={hasSubmitted}
              aria-pressed={myAnswer === 0}
              className={`nooki-choice p-5 sm:p-6 flex flex-col items-center justify-center text-center gap-3 cursor-pointer ${
                myAnswer === 0 ? 'selected' : ''
              } ${hasSubmitted && myAnswer !== 0 ? 'opacity-65' : ''}`}
            >
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-ink/12 ${
                  myAnswer === 0 ? 'bg-coral' : 'bg-sky'
                } font-mono font-bold text-xs tracking-widest`}
              >
                <span className="w-4 h-4 rounded-full bg-white border border-ink/12 text-[10px] flex items-center justify-center">
                  A
                </span>
                <span>{t.thisLabel}</span>
              </span>
              <span className="font-display font-bold text-lg sm:text-xl text-ink leading-snug">{optThis}</span>
            </button>

            {/* Center OR Badge */}
            <div className="hidden sm:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-powder border border-ink/15 shadow-[0_6px_18px_rgba(48,59,73,0.06)] font-display font-bold text-xs text-ink items-center justify-center pointer-events-none">
              {t.orLabel}
            </div>

            <button
              type="button"
              onClick={() => onSubmitAnswer(1)}
              disabled={hasSubmitted}
              aria-pressed={myAnswer === 1}
              className={`nooki-choice p-5 sm:p-6 flex flex-col items-center justify-center text-center gap-3 cursor-pointer ${
                myAnswer === 1 ? 'selected' : ''
              } ${hasSubmitted && myAnswer !== 1 ? 'opacity-65' : ''}`}
            >
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-ink/12 ${
                  myAnswer === 1 ? 'bg-coral' : 'bg-sage'
                } font-mono font-bold text-xs tracking-widest`}
              >
                <span className="w-4 h-4 rounded-full bg-white border border-ink/12 text-[10px] flex items-center justify-center">
                  B
                </span>
                <span>{t.thatLabel}</span>
              </span>
              <span className="font-display font-bold text-lg sm:text-xl text-ink leading-snug">{optThat}</span>
            </button>
          </div>
        </section>

        {/* Live Submission Status Pills */}
        <section className="nooki-card-soft p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-ink">{t.liveRoomStatus}</h2>
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-bold text-ink">
                {t.lockedInCount(submittedCount, players.length)}
              </span>
              {isHost && submittedCount >= 1 && (
                <button
                  type="button"
                  onClick={onForceReveal}
                  className="min-h-[44px] px-3 py-1.5 rounded-xl bg-butter border border-ink/12 text-xs font-bold text-ink hover:bg-coral transition-colors cursor-pointer"
                >
                  {t.forceReveal}
                </button>
              )}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {players.map((p) => {
              const done = answers[p.id] !== undefined && answers[p.id] !== null;
              return (
                <div
                  key={p.id}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-ink/12 text-xs font-bold ${
                    done ? 'bg-sage' : 'bg-softblue'
                  }`}
                >
                  <span>{p.nickname}</span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-ink/12 text-[11px]">
                    {done ? (
                      <>
                        <NookiIcon name="check" /> {t.ready}
                      </>
                    ) : (
                      <>
                        <NookiIcon name="clock" /> {t.thinking}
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
