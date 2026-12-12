import React from 'react';
import { CUTE_AVATARS } from '../data/avatars';
import { useLanguage } from '../i18n/LanguageContext';
import { AvatarId } from '../types/nooki';
import { AvatarArt } from './AvatarArt';

interface AvatarPickerProps {
  selected: AvatarId;
  onSelect: (avatarId: AvatarId) => void;
  compact?: boolean;
}

export const AvatarPicker: React.FC<AvatarPickerProps> = ({
  selected,
  onSelect,
  compact = false,
}) => {
  const { t } = useLanguage();

  return (
    <div
      className={`grid ${
        compact ? 'grid-cols-5 gap-2' : 'grid-cols-5 gap-2.5 sm:gap-3'
      }`}
      role="radiogroup"
      aria-label={t.pickAvatarTitle}
    >
      {CUTE_AVATARS.map((item) => {
        const isSelected = selected === item.id;
        return (
          <button
            key={item.id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => onSelect(item.id)}
            className={`group flex flex-col items-center gap-1 p-1.5 rounded-2xl transition-all cursor-pointer ${
              isSelected
                ? 'bg-white shadow-[0_6px_16px_rgba(48,59,73,0.12)] ring-2 ring-[#E58A75] -translate-y-0.5'
                : 'hover:bg-white/75'
            }`}
          >
            <div
              style={{ backgroundColor: item.bg }}
              className={`${
                compact ? 'w-11 h-11' : 'w-12 h-12 sm:w-14 sm:h-14'
              } rounded-full p-1 border border-ink/15 shadow-sm flex items-center justify-center transition-transform group-hover:scale-105`}
            >
              <AvatarArt avatarId={item.id} />
            </div>
            <span
              className={`text-[11px] font-bold leading-none ${
                isSelected ? 'text-[#C95C44]' : 'text-ink/80'
              }`}
            >
              {t.avatars[item.id] || item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};
