import React from 'react';
import { resolvePlayerAvatar } from '../data/avatars';
import { LanguageToggle, useLanguage } from '../i18n/LanguageContext';
import { PlayerRecord, RoomData } from '../types/nooki';
import { AvatarArt } from './AvatarArt';
import { NookiIcon } from './Icons';

export const NookiLogo: React.FC<{ size?: 'sm' | 'lg' }> = ({ size = 'sm' }) => {
  if (size === 'lg') {
    return (
      <img
        src="/assets/nooki-logo-transparent.png"
        alt="Nooki Logo"
        decoding="sync"
        className="h-20 sm:h-24 w-auto object-contain select-none pointer-events-none"
      />
    );
  }
  return (
    <img
      src="/assets/nooki-logo-transparent.png"
      alt="Nooki Logo"
      decoding="sync"
      className="h-9 sm:h-10 w-auto object-contain shrink-0 select-none"
    />
  );
};

export const PlayerAvatar: React.FC<{
  player: Pick<PlayerRecord, 'nickname' | 'color' | 'avatar'>;
  sizeClass?: string;
}> = ({ player, sizeClass = 'w-11 h-11 text-sm' }) => {
  const avatar = resolvePlayerAvatar(player);
  return (
    <div
      style={{ backgroundColor: avatar.bg }}
      className={`${sizeClass} rounded-full p-1 border-[1.5px] border-ink/15 shadow-[0_3px_10px_rgba(48,59,73,0.08)] flex items-center justify-center shrink-0 select-none overflow-hidden`}
      aria-hidden="true"
    >
      <AvatarArt avatarId={avatar.id} />
    </div>
  );
};

export const RoomTopBar: React.FC<{
  room: RoomData;
  onCopyCode: () => void;
  onLeaveRoom: () => void;
}> = ({ room, onCopyCode, onLeaveRoom }) => {
  const { t } = useLanguage();
  const modeKey = room.gameMode || 'this_or_that';
  const modeBadge = t.modes[modeKey].title.toUpperCase();

  return (
    <header className="w-full border-b border-ink/10 bg-white/65 backdrop-blur-md sticky top-0 z-30">
      <div className="max-w-4xl mx-auto px-4 py-2.5 flex items-center justify-between gap-2 sm:gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <NookiLogo size="sm" />
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 border border-ink/12 shadow-sm font-mono text-[11px] font-bold tracking-wider text-ink">
            <span className="arcade-led bg-sage" />
            <span>{modeBadge}</span>
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <LanguageToggle />

          <button
            type="button"
            onClick={onCopyCode}
            aria-label={t.copyCodeAria(room.code)}
            className="min-h-[42px] px-3 sm:px-3.5 py-1.5 rounded-full bg-white/90 border border-ink/12 shadow-[0_3px_10px_rgba(48,59,73,0.06)] font-mono text-xs sm:text-sm font-bold text-ink flex items-center gap-1.5 hover:bg-butter/70 transition-colors cursor-pointer"
          >
            <span className="hidden sm:inline text-ink/70 font-sans text-xs font-semibold">
              {t.roomCodePrefix}
            </span>
            <span className="tracking-wider">{room.code}</span>
            <NookiIcon name="copy" />
          </button>

          <button
            type="button"
            onClick={onLeaveRoom}
            aria-label={t.exit}
            className="min-h-[42px] min-w-[42px] px-3 sm:px-3.5 py-1.5 rounded-full bg-white/85 border border-ink/12 shadow-[0_3px_10px_rgba(48,59,73,0.05)] text-xs font-bold text-ink flex items-center justify-center gap-1.5 hover:bg-coral/60 transition-colors cursor-pointer"
          >
            <NookiIcon name="leave" />
            <span className="hidden sm:inline">{t.exit}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
