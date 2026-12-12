import React, { useState } from 'react';
import { resolvePlayerAvatar } from '../data/avatars';
import { DEFAULT_MOST_LIKELY_ROUNDS, QUESTION_PACKS, QUESTIONS_PER_ROUND } from '../data/packs';
import { LanguageToggle, useLanguage } from '../i18n/LanguageContext';
import { AvatarId, NookiGameMode, PackId, RoomData } from '../types/nooki';
import { AvatarPicker } from './AvatarPicker';
import { NookiIcon } from './Icons';
import { NookiLogo, PlayerAvatar } from './TopBar';

interface LobbyScreenProps {
  room: RoomData;
  uid: string;
  onCopyCode: () => void;
  onCopyLink: () => void;
  onLeaveRoom: () => void;
  onAdjustMaxPlayers: (delta: number) => void;
  onAdjustMostLikelyRounds: (delta: number) => void;
  onSetGameMode: (mode: NookiGameMode) => void;
  onChangeMyAvatar: (avatarId: AvatarId) => void;
  onAddBot: () => void;
  onRemovePlayer: (playerId: string) => void;
  onTogglePack: (packId: PackId) => void;
  onToggleAllPacks: () => void;
  onStartGame: () => void;
}

const MODE_RAIL_ITEMS: {
  id: NookiGameMode;
  badgeColor: string;
  icon: 'sparkles' | 'users' | 'brain' | 'quote';
}[] = [
  { id: 'this_or_that', badgeColor: '#F0A899', icon: 'sparkles' },
  { id: 'most_likely', badgeColor: '#F4E0EC', icon: 'users' },
  { id: 'same_brain', badgeColor: '#CBE3CF', icon: 'brain' },
  { id: 'who_said_that', badgeColor: '#DCEAF6', icon: 'quote' },
];

export const LobbyScreen: React.FC<LobbyScreenProps> = ({
  room,
  uid,
  onCopyCode,
  onCopyLink,
  onLeaveRoom,
  onAdjustMaxPlayers,
  onAdjustMostLikelyRounds,
  onSetGameMode,
  onChangeMyAvatar,
  onAddBot,
  onRemovePlayer,
  onTogglePack,
  onToggleAllPacks,
  onStartGame,
}) => {
  const { t } = useLanguage();
  const [editingAvatar, setEditingAvatar] = useState(false);

  const isHost = room.hostId === uid;
  const gameMode = room.gameMode || 'this_or_that';
  const isMostLikely = gameMode === 'most_likely';
  const isSameBrain = gameMode === 'same_brain';
  const isWhoSaidThat = gameMode === 'who_said_that';
  const isGroupPromptMode = isMostLikely || isSameBrain || isWhoSaidThat;
  const mlRounds = room.mostLikelyTotalRounds || DEFAULT_MOST_LIKELY_ROUNDS;
  const players = Object.values(room.players || {}).sort(
    (a, b) => (a.joinedAt || 0) - (b.joinedAt || 0)
  );
  const myPlayer = room.players?.[uid];
  const myAvatarId: AvatarId = myPlayer ? resolvePlayerAvatar(myPlayer).id : 'cat';

  const selectedPacks = new Set(room.selectedPacks || []);
  const allPacksSelected = selectedPacks.size === Object.keys(QUESTION_PACKS).length;
  const canStart = isHost && players.length >= 2 && selectedPacks.size > 0;
  const maxPlayers = room.maxPlayers || 6;

  return (
    <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-6 sm:py-10 space-y-6 screen-enter">
      {/* Centered Header: Logo + Subtitle + Language/Exit Controls + Frosted Room Code Pill */}
      <header className="text-center space-y-2.5 relative">
        <div className="flex items-center justify-end gap-2 sm:absolute sm:right-0 sm:top-0">
          <LanguageToggle />
          <button
            type="button"
            onClick={onLeaveRoom}
            aria-label={t.exit}
            className="min-h-[40px] px-3.5 py-1.5 rounded-full bg-white/80 border border-ink/12 shadow-[0_4px_12px_rgba(48,59,73,0.06)] text-xs font-bold text-ink flex items-center gap-1.5 hover:bg-coral/50 transition-colors cursor-pointer"
          >
            <NookiIcon name="leave" />
            <span>{t.exit}</span>
          </button>
        </div>

        <div className="flex items-center justify-center pt-1">
          <NookiLogo size="lg" />
        </div>
        <p className="font-display text-lg sm:text-xl font-semibold text-ink">
          {t.heroQuestion}
        </p>

        {/* Room Code Capsule + Share Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          <button
            type="button"
            onClick={onCopyCode}
            aria-label={t.copyCodeAria(room.code)}
            className="px-5 py-2 rounded-full bg-white/85 backdrop-blur-md border border-ink/12 shadow-[0_6px_18px_rgba(48,59,73,0.07)] font-mono text-sm sm:text-base font-bold text-ink flex items-center gap-2 hover:bg-white transition-colors cursor-pointer"
          >
            <span className="text-ink/70 font-sans text-xs sm:text-sm font-semibold tracking-wide">
              {t.roomCodePrefix}
            </span>
            <span className="tracking-[0.16em]">{room.code}</span>
            <NookiIcon name="copy" className="w-3.5 h-3.5 text-ink/70" />
          </button>

          <button
            type="button"
            onClick={onCopyLink}
            className="min-h-[40px] px-3.5 py-1.5 rounded-full bg-white/80 border border-ink/12 shadow-[0_4px_12px_rgba(48,59,73,0.05)] text-xs font-bold text-ink flex items-center gap-1.5 hover:bg-butter/70 transition-colors cursor-pointer"
          >
            <NookiIcon name="link" />
            <span>{t.inviteLink}</span>
          </button>
        </div>
      </header>

      {/* Main Frosted Console Tray */}
      <section className="nooki-shell p-3 sm:p-4 relative">
        {/* Tiny decorative sprouts outside shell on desktop */}
        <svg
          className="hidden sm:block absolute -top-5 -left-5 w-10 h-10 text-ink/70 pointer-events-none"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M27 8L28.5 12L32.5 13.5L28.5 15L27 19L25.5 15L21.5 13.5L25.5 12L27 8Z"
            fill="#F9E3A6"
            stroke="#303B49"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M16 14L13 10M11 21L7 20" stroke="#303B49" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <svg
          className="hidden sm:block absolute -top-4 -right-5 w-10 h-10 pointer-events-none"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M11 24C11 16 17 11 22 11C22 17 18 24 11 24Z"
            fill="#CBE3CF"
            stroke="#303B49"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M21 29C23 23 29 21 33 23C31 28 26 31 21 29Z"
            fill="#CBE3CF"
            stroke="#303B49"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-0 items-stretch">
          {/* Left Rail: Game Mode Selector */}
          <nav
            aria-label={t.chooseModeTitle}
            className="md:col-span-4 flex flex-col justify-between py-2 md:pr-0 space-y-1.5"
          >
            <div className="space-y-1.5">
              {MODE_RAIL_ITEMS.map((item) => {
                const active = gameMode === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSetGameMode(item.id)}
                    disabled={!isHost}
                    aria-pressed={active}
                    className={`w-full px-3.5 py-3 text-left flex items-center gap-3 transition-all cursor-pointer ${
                      active
                        ? 'bg-white/95 rounded-2xl md:rounded-r-none shadow-[0_6px_18px_rgba(48,59,73,0.06)] text-ink font-bold'
                        : 'rounded-2xl text-ink/75 hover:bg-white/55 font-medium'
                    } ${!isHost && !active ? 'opacity-70 cursor-default' : ''}`}
                  >
                    <span
                      style={{ backgroundColor: item.badgeColor }}
                      className="w-8 h-8 rounded-xl border border-ink/15 flex items-center justify-center shrink-0 shadow-xs"
                    >
                      <NookiIcon name={item.icon} className="w-4 h-4 text-ink" />
                    </span>
                    <span className="font-display text-sm sm:text-[15px] leading-tight">
                      {t.modes[item.id].title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Subtle Mode Info & Capacity Controls */}
            <div className="px-3 pt-4 space-y-2.5">
              {isGroupPromptMode && isHost && (
                <div className="p-2.5 rounded-2xl bg-white/75 border border-ink/10 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-ink/80">{t.promptsLabel}</span>
                  <div className="inline-flex items-center gap-1" role="group" aria-label={t.promptsLabel}>
                    <button
                      type="button"
                      onClick={() => onAdjustMostLikelyRounds(-1)}
                      aria-label="-"
                      className="w-7 h-7 rounded-full bg-canvas border border-ink/12 flex items-center justify-center hover:bg-butter/70 cursor-pointer"
                    >
                      <NookiIcon name="minus" className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono text-xs font-bold px-2">{mlRounds}</span>
                    <button
                      type="button"
                      onClick={() => onAdjustMostLikelyRounds(1)}
                      aria-label="+"
                      className="w-7 h-7 rounded-full bg-canvas border border-ink/12 flex items-center justify-center hover:bg-butter/70 cursor-pointer"
                    >
                      <NookiIcon name="plus" className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {isHost && (
                <div className="p-2.5 rounded-2xl bg-white/75 border border-ink/10 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-ink/80">{t.maxPlayersLabel}</span>
                  <div className="inline-flex items-center gap-1" role="group" aria-label={t.maxPlayersLabel}>
                    <button
                      type="button"
                      onClick={() => onAdjustMaxPlayers(-1)}
                      aria-label="-"
                      className="w-7 h-7 rounded-full bg-canvas border border-ink/12 flex items-center justify-center hover:bg-sky/70 cursor-pointer"
                    >
                      <NookiIcon name="minus" className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono text-xs font-bold px-2">{maxPlayers}</span>
                    <button
                      type="button"
                      onClick={() => onAdjustMaxPlayers(1)}
                      aria-label="+"
                      className="w-7 h-7 rounded-full bg-canvas border border-ink/12 flex items-center justify-center hover:bg-sky/70 cursor-pointer"
                    >
                      <NookiIcon name="plus" className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Right White Inner Stage */}
          <div className="md:col-span-8 bg-white/95 rounded-[22px] p-5 sm:p-6 shadow-[0_10px_30px_rgba(48,59,73,0.06)] border border-ink/8 flex flex-col justify-between gap-5">
            <div className="space-y-5">
              {/* Featured Active Game Mode Banner */}
              <div className="p-3.5 rounded-2xl bg-canvas/90 border border-ink/10 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    style={{
                      backgroundColor:
                        MODE_RAIL_ITEMS.find((m) => m.id === gameMode)?.badgeColor || '#F0A899',
                    }}
                    className="w-9 h-9 rounded-xl border border-ink/15 flex items-center justify-center shrink-0"
                  >
                    <NookiIcon
                      name={MODE_RAIL_ITEMS.find((m) => m.id === gameMode)?.icon || 'sparkles'}
                      className="w-4 h-4 text-ink"
                    />
                  </span>
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-ink/60 leading-none">
                      {t.activeMode}
                    </span>
                    <span className="font-display text-base sm:text-lg font-bold text-ink leading-tight">
                      {t.modes[gameMode].title}
                    </span>
                  </div>
                </div>
                <span className="font-mono text-[11px] font-bold px-3 py-1 rounded-full bg-white border border-ink/12 text-ink/80">
                  {isGroupPromptMode
                    ? t.promptsCount(mlRounds)
                    : t.qsPerPlayer(QUESTIONS_PER_ROUND)}
                </span>
              </div>

              {/* Cute Circular Players Grid */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-bold text-ink flex items-center gap-2">
                    <span>{t.playersHeading}</span>
                    <span className="font-mono text-xs font-bold text-ink/60">
                      ({players.length}/{maxPlayers})
                    </span>
                  </h2>
                  {myPlayer && (
                    <button
                      type="button"
                      onClick={() => setEditingAvatar(true)}
                      className="min-h-[34px] px-3 py-1 rounded-full bg-canvas border border-ink/12 text-xs font-bold text-ink hover:bg-butter/70 transition-colors cursor-pointer"
                    >
                      {t.avatarLabel}
                    </button>
                  )}
                </div>

                {/* Avatar Circle Showcase */}
                <div className="flex flex-wrap items-center gap-4 sm:gap-5 pt-1">
                  {players.map((p) => {
                    const isMe = p.id === uid;
                    const isRoomHost = p.id === room.hostId;
                    return (
                      <div key={p.id} className="relative flex flex-col items-center gap-1.5 w-16 sm:w-[70px]">
                        <div className="relative">
                          {isMe ? (
                            <button
                              type="button"
                              onClick={() => setEditingAvatar((prev) => !prev)}
                              title={t.pickAvatarTitle}
                              className="rounded-full ring-2 ring-[#E58A75]/75 ring-offset-2 transition-transform hover:scale-105 cursor-pointer"
                            >
                              <PlayerAvatar player={p} sizeClass="w-14 h-14 sm:w-16 sm:h-16" />
                            </button>
                          ) : (
                            <PlayerAvatar player={p} sizeClass="w-14 h-14 sm:w-16 sm:h-16" />
                          )}

                          {isRoomHost && (
                            <span
                              title={t.hostTag}
                              className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-butter border border-ink/20 flex items-center justify-center shadow-xs"
                            >
                              <NookiIcon name="crown" className="w-3 h-3 text-ink" />
                            </span>
                          )}

                          {isHost && !isRoomHost && (
                            <button
                              type="button"
                              onClick={() => onRemovePlayer(p.id)}
                              aria-label={p.nickname}
                              className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-white border border-ink/20 text-[11px] font-bold text-ink flex items-center justify-center hover:bg-coral transition-colors cursor-pointer shadow-xs"
                            >
                              ×
                            </button>
                          )}
                        </div>

                        <div className="text-center w-full">
                          <p className="text-xs sm:text-[13px] font-semibold text-ink truncate leading-tight">
                            {p.nickname}
                          </p>
                          <p className="text-[10px] font-medium text-ink/55 leading-tight">
                            {isMe ? t.youTag : p.isBot ? t.botTag : isRoomHost ? t.hostTag : t.playerTag}
                          </p>
                        </div>
                      </div>
                    );
                  })}

                  {/* "+" Add Bot Friend Circle Button */}
                  {isHost && players.length < maxPlayers && (
                    <div className="flex flex-col items-center gap-1.5">
                      <button
                        type="button"
                        onClick={onAddBot}
                        aria-label={t.addBot}
                        title={t.addBot}
                        className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-canvas border border-ink/15 text-ink/55 hover:text-ink hover:bg-sage/45 flex items-center justify-center text-2xl font-light transition-colors cursor-pointer shadow-xs"
                      >
                        +
                      </button>
                      <span className="text-[11px] font-medium text-ink/60">{t.addBot}</span>
                    </div>
                  )}

                  {/* Waiting for Players Pill */}
                  <div className="px-4 py-2.5 rounded-full bg-canvas border border-ink/10 text-center shadow-xs">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-ink/75 leading-tight">
                      {t.waitingFor}
                    </span>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-ink/75 leading-tight">
                      {t.playersCount(players.length, maxPlayers)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Question Packs */}
              <div className="pt-3 border-t border-ink/10 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-base font-bold text-ink">{t.questionPacks}</h2>
                  {isHost && (
                    <button
                      type="button"
                      onClick={onToggleAllPacks}
                      className="min-h-[34px] px-3 py-1 rounded-full bg-canvas border border-ink/12 text-xs font-bold hover:bg-butter/70 transition-colors cursor-pointer"
                    >
                      {allPacksSelected ? t.pickOneOnly : t.selectAll6}
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {Object.values(QUESTION_PACKS).map((pack) => {
                    const active = selectedPacks.has(pack.id);
                    return (
                      <button
                        key={pack.id}
                        type="button"
                        onClick={() => onTogglePack(pack.id)}
                        disabled={!isHost}
                        aria-pressed={active}
                        style={{ backgroundColor: active ? pack.color : '#FAF8F3' }}
                        className={`nooki-chip px-2.5 py-2 flex items-center justify-between gap-1.5 text-left cursor-pointer ${
                          active ? 'shadow-xs' : 'opacity-60'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="w-6 h-6 rounded-full bg-white/90 border border-ink/12 flex items-center justify-center shrink-0">
                            <NookiIcon name={pack.id} className="w-3.5 h-3.5" />
                          </span>
                          <span className="font-bold text-xs text-ink truncate">
                            {t.packs[pack.id] || pack.label}
                          </span>
                        </div>
                        <span className="w-4 h-4 rounded-full bg-white/90 border border-ink/15 flex items-center justify-center shrink-0">
                          {active && <NookiIcon name="check" className="w-2.5 h-2.5" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Big Coral Start Round CTA */}
            <div className="pt-1">
              {isHost ? (
                <button
                  type="button"
                  onClick={onStartGame}
                  disabled={!canStart}
                  className="nooki-btn nooki-btn-primary w-full text-base uppercase tracking-wider"
                >
                  <NookiIcon name="play" />
                  <span>
                    {players.length < 2
                      ? t.waitingAtLeast2
                      : selectedPacks.size === 0
                      ? t.pickAtLeast1Pack
                      : isMostLikely
                      ? t.startRoundMostLikely(mlRounds)
                      : isSameBrain
                      ? t.startRoundSameBrain(mlRounds)
                      : isWhoSaidThat
                      ? t.startRoundWhoSaidThat(mlRounds)
                      : t.startRoundThisOrThat(players.length, QUESTIONS_PER_ROUND)}
                  </span>
                </button>
              ) : (
                <div className="p-3.5 rounded-full bg-sky/65 border border-ink/12 text-center text-sm font-bold text-ink">
                  {t.waitingHostStart}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Hidden-by-default Avatar Picker Modal */}
      {editingAvatar && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/25 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={t.pickAvatarTitle}
          onClick={() => setEditingAvatar(false)}
        >
          <div
            className="nooki-card w-full max-w-md p-5 sm:p-6 space-y-4 screen-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-ink/10">
              <div>
                <h2 className="font-display text-xl font-bold text-ink">{t.pickAvatarTitle}</h2>
                <p className="text-xs font-medium text-ink/65">{t.pickAvatarSubSync}</p>
              </div>
              <button
                type="button"
                onClick={() => setEditingAvatar(false)}
                aria-label={t.done}
                className="w-8 h-8 rounded-full bg-canvas border border-ink/15 text-sm font-bold text-ink hover:bg-coral/60 transition-colors cursor-pointer"
              >
                ×
              </button>
            </div>

            <AvatarPicker
              selected={myAvatarId}
              onSelect={(nextId) => {
                onChangeMyAvatar(nextId);
                setEditingAvatar(false);
              }}
            />

            <button
              type="button"
              onClick={() => setEditingAvatar(false)}
              className="nooki-btn w-full bg-canvas text-sm"
            >
              {t.done}
            </button>
          </div>
        </div>
      )}
    </main>
  );
};
