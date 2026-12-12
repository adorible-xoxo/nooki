import React from 'react';
import { DEFAULT_MOST_LIKELY_ROUNDS } from '../data/packs';
import { useLanguage } from '../i18n/LanguageContext';
import { RoomData } from '../types/nooki';
import { computeSuperlatives } from '../utils/gameLogic';
import { NookiIcon } from './Icons';
import { PartyPopper } from './PartyPopper';
import { PlayerAvatar, RoomTopBar } from './TopBar';

interface FinishedScreenProps {
  room: RoomData;
  uid: string;
  onCopyCode: () => void;
  onLeaveRoom: () => void;
  onPlayAgain: () => void;
}

export const FinishedScreen: React.FC<FinishedScreenProps> = ({
  room,
  uid,
  onCopyCode,
  onLeaveRoom,
  onPlayAgain,
}) => {
  const { lang, t } = useLanguage();
  const isHost = room.hostId === uid;
  const isMostLikely = room.gameMode === 'most_likely';
  const isSameBrain = room.gameMode === 'same_brain';
  const isWhoSaidThat = room.gameMode === 'who_said_that';
  const players = Object.values(room.players || {}).sort((a, b) => (b.score || 0) - (a.score || 0));
  const champion = players[0];
  const awards = computeSuperlatives(players, room.gameMode || 'this_or_that', lang);

  const totalGroupMatches = players.reduce((sum, p) => sum + (p.correctGuesses || 0), 0);
  const totalGroupSubmissions = players.reduce((sum, p) => sum + (p.totalGuesses || 0), 0);
  const overallGroupMatchPct =
    totalGroupSubmissions > 0 ? Math.round((totalGroupMatches / totalGroupSubmissions) * 100) : 0;

  if (isSameBrain) {
    const orderedPlayers = Object.values(room.players || {}).sort(
      (a, b) => (a.joinedAt || 0) - (b.joinedAt || 0)
    );
    const pairMatches = room.pairMatches || {};
    const groupVerdictTitle =
      overallGroupMatchPct >= 80
        ? t.verdictTelepathic
        : overallGroupMatchPct >= 60
        ? t.verdictInSync
        : overallGroupMatchPct >= 40
        ? t.verdictHalfway
        : t.verdictChaotic;

    return (
      <>
        <PartyPopper burstKey={`${room.code}_same_brain`} />
        <RoomTopBar room={room} onCopyCode={onCopyCode} onLeaveRoom={onLeaveRoom} />
        <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-6 sm:py-10 space-y-6 screen-enter">
          {/* Bigger Section: Pure Group Result (No Individual Leader) */}
          <section className="nooki-card p-6 sm:p-8 bg-butter/65 text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-ink/12 font-mono text-xs font-bold uppercase tracking-wider shadow-[0_6px_16px_rgba(48,59,73,0.06)]">
              <NookiIcon name="brain" />
              <span>{t.sameBrainGroupResultTag(room.code)}</span>
            </div>

            <div className="max-w-xl mx-auto p-5 sm:p-6 rounded-2xl bg-sage border border-ink/12 shadow-[0_8px_24px_rgba(48,59,73,0.07)] space-y-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white border border-ink/12 font-mono text-xs font-bold uppercase tracking-wider text-ink">
                {t.groupBrainMatchRate}
              </span>
              <div className="font-display text-5xl sm:text-6xl font-bold tabular-nums text-ink">
                {overallGroupMatchPct}%
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">{groupVerdictTitle}</h1>
              <p className="text-xs sm:text-sm font-bold text-ink">
                {t.sameBrainSummary(
                  overallGroupMatchPct,
                  room.totalRounds || room.mostLikelyTotalRounds || DEFAULT_MOST_LIKELY_ROUNDS
                )}
              </p>
              <div
                className="w-full h-4 rounded-full bg-white border border-ink/12 overflow-hidden"
                aria-label={`${overallGroupMatchPct}%`}
              >
                <div style={{ width: `${overallGroupMatchPct}%` }} className="h-full bg-coral" />
              </div>
            </div>
          </section>

          {/* Smaller Section: Individual Pairwise Match Breakdown */}
          <section className="nooki-card p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-ink">{t.whoMatchedWithWho}</h2>
              <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-sky border border-ink/12">
                {t.pairwiseMatchPct}
              </span>
            </div>

            <div className="space-y-3">
              {orderedPlayers.map((person) => {
                const others = orderedPlayers.filter((other) => other.id !== person.id);
                return (
                  <div key={person.id} className="p-4 rounded-2xl bg-canvas border border-ink/12 space-y-3">
                    <div className="flex items-center gap-2.5">
                      <PlayerAvatar player={person} sizeClass="w-10 h-10 text-sm" />
                      <div>
                        <p className="font-display text-lg font-bold text-ink leading-tight">
                          {person.nickname}
                        </p>
                        <p className="text-xs font-medium text-ink">{t.brainSyncWithEach}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {others.map((other) => {
                        const pairKey = [person.id, other.id].sort().join('__');
                        const stat = pairMatches[pairKey] || { matched: 0, together: 0 };
                        const pct = stat.together > 0 ? Math.round((stat.matched / stat.together) * 100) : 0;
                        const pillBg = pct >= 75 ? 'bg-sage' : pct >= 40 ? 'bg-butter' : 'bg-powder';
                        return (
                          <div
                            key={other.id}
                            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-ink/12 ${pillBg} text-xs sm:text-sm font-bold text-ink`}
                          >
                            <PlayerAvatar player={other} sizeClass="w-6 h-6 text-[10px]" />
                            <span>{t.matchedPctWith(pct, other.nickname)}</span>
                            <span className="font-mono text-[11px] px-1.5 py-0.5 rounded-md bg-white border border-ink/12">
                              {stat.matched}/{stat.together}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 flex flex-col sm:flex-row gap-3">
              {isHost ? (
                <button type="button" onClick={onPlayAgain} className="nooki-btn nooki-btn-primary flex-1 text-base">
                  <NookiIcon name="play" />
                  <span>{t.playAgainLobby}</span>
                </button>
              ) : (
                <div className="flex-1 p-3.5 rounded-2xl bg-sky border border-ink/12 text-center text-sm font-bold text-ink">
                  {t.waitingHostNewGame}
                </div>
              )}
              <button type="button" onClick={onLeaveRoom} className="nooki-btn bg-canvas text-base">
                <NookiIcon name="leave" />
                <span>{t.exitRoom}</span>
              </button>
            </div>
          </section>
        </main>
      </>
    );
  }

  return (
    <>
      <PartyPopper burstKey={`${room.code}_${room.gameMode}`} />
      <RoomTopBar room={room} onCopyCode={onCopyCode} onLeaveRoom={onLeaveRoom} />
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-6 sm:py-10 space-y-6 screen-enter">
        {/* Champion Podium */}
        {champion && (
          <section className="nooki-card p-6 sm:p-8 bg-butter/65 text-center relative overflow-hidden">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-ink/12 font-mono text-xs font-bold uppercase tracking-wider mb-4 shadow-[0_6px_16px_rgba(48,59,73,0.06)]">
              <NookiIcon name="trophy" />
              <span>{t.finalPodiumTag(room.code)}</span>
            </div>
            <div className="flex justify-center mb-3">
              <PlayerAvatar player={champion} sizeClass="w-16 h-16 text-xl" />
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink">
              {isMostLikely
                ? t.championMostLikely(champion.nickname)
                : isWhoSaidThat
                ? t.championWhoSaidThat(champion.nickname)
                : t.championThisOrThat(champion.nickname)}
            </h1>
            <p className="font-mono text-lg font-bold text-ink mt-1">
              {t.pointsLabel(champion.score || 0)}
            </p>
          </section>
        )}

        {/* Superlative Awards Grid */}
        {awards.length > 0 && (
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {awards.map((a) => (
              <div
                key={a.title}
                style={{ backgroundColor: a.bg }}
                className="nooki-card p-4 text-center space-y-1.5"
              >
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-ink/12 text-[11px] font-bold uppercase tracking-wider">
                  <NookiIcon name={a.icon} />
                  <span>{a.title}</span>
                </span>
                <p className="font-display text-xl font-bold text-ink pt-1">{a.winner}</p>
                <p className="text-xs font-medium text-ink">{a.detail}</p>
              </div>
            ))}
          </section>
        )}

        {/* Complete Final Rankings */}
        <section className="nooki-card p-5 sm:p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-ink">{t.finalStandings}</h2>
          <ol className="space-y-3">
            {players.map((p, idx) => {
              const acc =
                (p.totalGuesses || 0) > 0
                  ? Math.round(((p.correctGuesses || 0) / p.totalGuesses) * 100)
                  : 0;
              return (
                <li
                  key={p.id}
                  className={`p-3.5 rounded-2xl border border-ink/12 flex flex-wrap items-center justify-between gap-3 ${
                    idx === 0 ? 'bg-sky' : 'bg-canvas'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-8 h-8 rounded-xl bg-white border border-ink/12 font-mono text-sm font-bold flex items-center justify-center shrink-0">
                      #{idx + 1}
                    </span>
                    <PlayerAvatar player={p} sizeClass="w-10 h-10 text-sm" />
                    <div className="min-w-0">
                      <p className="font-bold text-base text-ink truncate">{p.nickname}</p>
                      <p className="text-xs font-medium text-ink">
                        {isMostLikely
                          ? t.standingMostLikely(
                              p.correctGuesses || 0,
                              p.totalGuesses || 0,
                              acc,
                              p.timesGuessedRightAsSubject || 0
                            )
                          : isWhoSaidThat
                          ? t.standingWhoSaidThat(
                              p.correctGuesses || 0,
                              p.totalGuesses || 0,
                              acc,
                              p.unpredictableCount || 0
                            )
                          : t.standingThisOrThat(
                              p.correctGuesses || 0,
                              p.totalGuesses || 0,
                              acc,
                              p.timesGuessedRightAsSubject || 0
                            )}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-base sm:text-lg font-bold tabular-nums px-3.5 py-1 rounded-xl bg-white border border-ink/12">
                    {p.score || 0} {t.ptsUnit}
                  </span>
                </li>
              );
            })}
          </ol>

          <div className="pt-3 flex flex-col sm:flex-row gap-3">
            {isHost ? (
              <button type="button" onClick={onPlayAgain} className="nooki-btn nooki-btn-primary flex-1 text-base">
                <NookiIcon name="play" />
                <span>{t.playAgainLobby}</span>
              </button>
            ) : (
              <div className="flex-1 p-3.5 rounded-2xl bg-sky border border-ink/12 text-center text-sm font-bold text-ink">
                {t.waitingHostNewGame}
              </div>
            )}
            <button type="button" onClick={onLeaveRoom} className="nooki-btn bg-canvas text-base">
              <NookiIcon name="leave" />
              <span>{t.exitRoom}</span>
            </button>
          </div>
        </section>
      </main>
    </>
  );
};
