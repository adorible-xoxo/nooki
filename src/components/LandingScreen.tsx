import React, { useState } from 'react';
import { AVATAR_MAP } from '../data/avatars';
import { LANDING_MODES } from '../data/packs';
import { LanguageToggle, useLanguage } from '../i18n/LanguageContext';
import { AvatarId, NookiGameMode } from '../types/nooki';
import { AvatarArt } from './AvatarArt';
import { AvatarPicker } from './AvatarPicker';
import { NookiIcon } from './Icons';
import { NookiLogo } from './TopBar';

interface LandingScreenProps {
  nickname: string;
  avatarInput: AvatarId;
  roomCodeInput: string;
  gameModeInput: NookiGameMode;
  maxPlayersInput: number;
  busy: boolean;
  onNicknameChange: (val: string) => void;
  onSelectAvatar: (avatarId: AvatarId) => void;
  onRoomCodeChange: (val: string) => void;
  onSelectMode: (mode: NookiGameMode) => void;
  onAdjustMaxPlayers: (delta: number) => void;
  onCreateRoom: () => void;
  onJoinRoom: () => void;
}

const MODE_VISUALS: Record<
  NookiGameMode,
  {
    icon: 'sparkles' | 'brain' | 'users' | 'quote';
    iconBg: string;
    cardTint: string;
  }
> = {
  this_or_that: {
    icon: 'sparkles',
    iconBg: '#F0A899',
    cardTint: 'bg-butter/60',
  },
  same_brain: {
    icon: 'brain',
    iconBg: '#CBE3CF',
    cardTint: 'bg-sage/60',
  },
  most_likely: {
    icon: 'users',
    iconBg: '#F4E0EC',
    cardTint: 'bg-powder/70',
  },
  who_said_that: {
    icon: 'quote',
    iconBg: '#DCEAF6',
    cardTint: 'bg-sky/65',
  },
};

export const LandingScreen: React.FC<LandingScreenProps> = ({
  nickname,
  avatarInput,
  roomCodeInput,
  gameModeInput,
  maxPlayersInput,
  busy,
  onNicknameChange,
  onSelectAvatar,
  onRoomCodeChange,
  onSelectMode,
  onAdjustMaxPlayers,
  onCreateRoom,
  onJoinRoom,
}) => {
  const { t } = useLanguage();
  const [avatarModalOpen, setAvatarModalOpen] = useState(false);
  const activeAvatar = AVATAR_MAP[avatarInput];
  const activeAvatarName = t.avatars[avatarInput] || activeAvatar?.label || 'Kitty';
  const activeModeCopy = t.modes[gameModeInput];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, source: 'nickname' | 'code') => {
    if (e.key !== 'Enter') return;
    if (source === 'code') {
      onJoinRoom();
    } else if (roomCodeInput.trim().length >= 4) {
      onJoinRoom();
    } else {
      onCreateRoom();
    }
  };

  return (
    <main className="flex-1 flex flex-col items-center justify-center px-4 py-6 sm:py-10 screen-enter">
      <div className="w-full max-w-3xl space-y-5">
        {/* Compact Hero Header with Top-Right Language Switcher */}
        <div className="text-center space-y-2 relative">
          <div className="flex justify-end sm:absolute sm:right-0 sm:top-0">
            <LanguageToggle />
          </div>

          <div className="flex items-center justify-center">
            <NookiLogo size="lg" />
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            {t.heroQuestion}
          </h1>

          <p className="text-sm sm:text-base font-medium text-ink/75 max-w-lg mx-auto">
            {t.heroSub}
          </p>
        </div>

        {/* Main Frosted Watercolor Console Shell */}
        <section className="nooki-shell p-3 sm:p-4 space-y-3.5">
          {/* Compact Player Row (Nickname + Avatar Button Only — Picker Hidden Until Clicked) */}
          <div className="nooki-card px-4 py-3 sm:px-5 sm:py-3.5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setAvatarModalOpen(true)}
                aria-label={`${t.pickAvatarTitle} (${activeAvatarName})`}
                className="group relative flex items-center gap-2.5 pr-3.5 pl-1.5 py-1.5 rounded-full bg-canvas border border-ink/15 hover:bg-butter/60 transition-colors cursor-pointer shadow-xs"
              >
                <div
                  style={{ backgroundColor: activeAvatar?.bg || '#D8D2F2' }}
                  className="w-10 h-10 rounded-full p-1 border border-ink/15 flex items-center justify-center shrink-0 transition-transform group-hover:scale-105"
                >
                  <AvatarArt avatarId={avatarInput} />
                </div>
                <div className="text-left">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-ink/60 leading-none">
                    {t.avatarLabel}
                  </span>
                  <span className="block text-xs font-bold text-ink leading-tight mt-0.5">
                    {activeAvatarName} · {t.changeLabel}
                  </span>
                </div>
              </button>
            </div>

            <div className="flex-1 flex items-center gap-2">
              <label htmlFor="nickname-input" className="sr-only">
                {t.nicknamePlaceholder}
              </label>
              <input
                id="nickname-input"
                type="text"
                maxLength={16}
                placeholder={t.nicknamePlaceholder}
                value={nickname}
                onChange={(e) => onNicknameChange(e.target.value)}
                onKeyDown={(e) => handleKeyDown(e, 'nickname')}
                className="nooki-input text-sm sm:text-base"
              />
            </div>
          </div>

          {/* MAIN CHARACTER: Game Mode Showcase Card */}
          <div className="nooki-card p-5 sm:p-6 space-y-5 bg-white/95">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-ink leading-tight">
                  {t.chooseModeTitle}
                </h2>
                <p className="text-xs sm:text-sm font-medium text-ink/65">
                  {t.chooseModeSub}
                </p>
              </div>

              {/* Cabinet Capacity Stepper */}
              <div
                className="inline-flex items-center gap-1.5 bg-canvas px-2.5 py-1.5 rounded-full border border-ink/10"
                role="group"
                aria-label={t.maxPlayersLabel}
              >
                <span className="text-[11px] font-bold text-ink/70 pl-1 pr-0.5">{t.playersShort}</span>
                <button
                  type="button"
                  onClick={() => onAdjustMaxPlayers(-1)}
                  aria-label="-"
                  className="w-7 h-7 rounded-full bg-white border border-ink/12 flex items-center justify-center hover:bg-butter/70 transition-colors cursor-pointer"
                >
                  <NookiIcon name="minus" className="w-3.5 h-3.5" />
                </button>
                <span className="font-mono text-xs font-bold px-2 min-w-[52px] text-center text-ink">
                  {maxPlayersInput} {t.maxShort}
                </span>
                <button
                  type="button"
                  onClick={() => onAdjustMaxPlayers(1)}
                  aria-label="+"
                  className="w-7 h-7 rounded-full bg-white border border-ink/12 flex items-center justify-center hover:bg-butter/70 transition-colors cursor-pointer"
                >
                  <NookiIcon name="plus" className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Prominent 2x2 Game Mode Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5" role="group" aria-label={t.chooseModeTitle}>
              {LANDING_MODES.map((m) => {
                const isSelected = gameModeInput === m.id;
                const vis = MODE_VISUALS[m.id];
                const modeCopy = t.modes[m.id];
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onSelectMode(m.id)}
                    aria-pressed={isSelected}
                    className={`arcade-cartridge p-4 sm:p-5 text-left flex flex-col justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? `${vis.cardTint} ring-2 ring-[#E58A75] shadow-[0_10px_24px_rgba(229,138,117,0.18)]`
                        : 'bg-canvas/75 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 w-full">
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          style={{ backgroundColor: vis.iconBg }}
                          className="w-11 h-11 rounded-2xl border border-ink/15 flex items-center justify-center shrink-0 shadow-xs"
                        >
                          <NookiIcon name={vis.icon} className="w-5 h-5 text-ink" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-display font-bold text-lg text-ink leading-tight">
                            {modeCopy.title}
                          </h3>
                          <span className="font-mono text-[11px] font-bold text-ink/65">
                            {modeCopy.subtitle}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`font-mono text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 ${
                          isSelected
                            ? 'bg-[#E58A75] text-white shadow-xs'
                            : 'bg-white/90 border border-ink/12 text-ink/75'
                        }`}
                      >
                        {isSelected ? t.selectedBadge : modeCopy.tag}
                      </span>
                    </div>

                    <p className="text-xs sm:text-[13px] font-medium text-ink/80 leading-relaxed">
                      {modeCopy.detail}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Primary Start Room CTA */}
            <button
              type="button"
              onClick={onCreateRoom}
              disabled={busy}
              className="nooki-btn nooki-btn-primary w-full text-base sm:text-lg py-3.5"
            >
              <NookiIcon name="play" />
              <span>{t.startModeRoom(activeModeCopy.title)}</span>
            </button>
          </div>

          {/* Compact Join Existing Room Strip */}
          <div className="nooki-card-soft px-4 py-3 sm:px-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-ink/80">
              <span className="w-7 h-7 rounded-full bg-powder border border-ink/12 flex items-center justify-center shrink-0">
                <NookiIcon name="users" className="w-3.5 h-3.5" />
              </span>
              <span>{t.gotRoomCode}</span>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="room-code-input" className="sr-only">
                {t.codePlaceholder}
              </label>
              <input
                id="room-code-input"
                type="text"
                maxLength={5}
                placeholder={t.codePlaceholder}
                value={roomCodeInput}
                onChange={(e) =>
                  onRoomCodeChange(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5))
                }
                onKeyDown={(e) => handleKeyDown(e, 'code')}
                className="nooki-input !min-h-[44px] w-28 sm:w-32 font-mono text-center text-sm uppercase tracking-[0.2em]"
              />
              <button
                type="button"
                onClick={onJoinRoom}
                disabled={busy}
                className="nooki-btn !min-h-[44px] bg-butter hover:bg-butter/90 px-5 text-sm whitespace-nowrap shrink-0"
              >
                <NookiIcon name="arrowRight" />
                <span>{t.joinRoom}</span>
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Hidden-by-default Avatar Picker Modal */}
      {avatarModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/25 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={t.pickAvatarTitle}
          onClick={() => setAvatarModalOpen(false)}
        >
          <div
            className="nooki-card w-full max-w-md p-5 sm:p-6 space-y-4 screen-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-ink/10">
              <div>
                <h2 className="font-display text-xl font-bold text-ink">{t.pickAvatarTitle}</h2>
                <p className="text-xs font-medium text-ink/65">{t.pickAvatarSub}</p>
              </div>
              <button
                type="button"
                onClick={() => setAvatarModalOpen(false)}
                aria-label={t.done}
                className="w-8 h-8 rounded-full bg-canvas border border-ink/15 text-sm font-bold text-ink hover:bg-coral/60 transition-colors cursor-pointer"
              >
                ×
              </button>
            </div>

            <AvatarPicker
              selected={avatarInput}
              onSelect={(id) => {
                onSelectAvatar(id);
                setAvatarModalOpen(false);
              }}
            />

            <button
              type="button"
              onClick={() => setAvatarModalOpen(false)}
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
