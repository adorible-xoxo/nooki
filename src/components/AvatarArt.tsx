import React from 'react';
import { AvatarId } from '../types/nooki';

export const AvatarArt: React.FC<{ avatarId: AvatarId; className?: string }> = ({
  avatarId,
  className = 'w-full h-full',
}) => {
  switch (avatarId) {
    case 'cat':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M17 26L15 13L26 20C28.5 19.2 35.5 19.2 38 20L49 13L47 26C50 29.5 51 34 50 39C48.5 47 41 51 32 51C23 51 15.5 47 14 39C13 34 14 29.5 17 26Z"
            fill="#FFFFFF"
            stroke="#303B49"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M18.5 22L17.8 16.2L23 19.8" fill="#F6D0DE" />
          <path d="M45.5 22L46.2 16.2L41 19.8" fill="#F6D0DE" />
          <path d="M22 33C22 30.8 26.5 30.8 26.5 33" stroke="#303B49" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M37.5 33C37.5 30.8 42 30.8 42 33" stroke="#303B49" strokeWidth="2.2" strokeLinecap="round" />
          <ellipse cx="21" cy="37.5" rx="3" ry="1.8" fill="#F0A899" />
          <ellipse cx="43" cy="37.5" rx="3" ry="1.8" fill="#F0A899" />
          <path d="M29 37C30 39 32 39 32 37C32 39 34 39 35 37" stroke="#303B49" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10 34H17M10 38.5H17M47 34H54M47 38.5H54" stroke="#303B49" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'dino':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M36 14C42 14 46 18 46 23.5C46 27 44 29.5 40 30.5L39 39C43 40 46 44 46 49H25C20 49 16 45 14 40C17 41 20 40.5 22 38.5C24 36 27 29 29 22C30.2 17 32.5 14 36 14Z"
            fill="#7AC18E"
            stroke="#303B49"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M27 20L24 18L26.5 23" fill="#FCE192" stroke="#303B49" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M25 26L21.5 25L24.5 29.5" fill="#FCE192" stroke="#303B49" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M23 32.5L19.5 32.5L22 36" fill="#FCE192" stroke="#303B49" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="38" cy="21" r="2" fill="#303B49" />
          <ellipse cx="40.5" cy="24.5" rx="2.2" ry="1.4" fill="#F0A899" />
          <path d="M35.5 26C37 27.5 39 27.5 40.5 26" stroke="#303B49" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M32 36C35 36 37 39 37 44" stroke="#303B49" strokeWidth="1.9" strokeLinecap="round" opacity="0.5" />
        </svg>
      );
    case 'mushroom':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 34V47C24 49.5 27 51 32 51C37 51 40 49.5 40 47V34"
            fill="#FFFDF8"
            stroke="#303B49"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path
            d="M12 34C12 21 20 14 32 14C44 14 52 21 52 34C52 36.2 48 37.5 32 37.5C16 37.5 12 36.2 12 34Z"
            fill="#E56F5B"
            stroke="#303B49"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="23" r="3.8" fill="#FFFDF8" />
          <circle cx="39" cy="21" r="3" fill="#FFFDF8" />
          <circle cx="34" cy="29.5" r="2.6" fill="#FFFDF8" />
          <circle cx="44" cy="29" r="2" fill="#FFFDF8" />
          <circle cx="28" cy="41.5" r="1.7" fill="#303B49" />
          <circle cx="36" cy="41.5" r="1.7" fill="#303B49" />
          <path d="M30.5 44.5C31.5 45.8 32.5 45.8 33.5 44.5" stroke="#303B49" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case 'spark':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M36 11L20 34H31L27 53L45 29H33.5L36 11Z"
            fill="#FFF6CC"
            stroke="#303B49"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="29" cy="31" r="1.6" fill="#303B49" />
          <circle cx="36" cy="31" r="1.6" fill="#303B49" />
          <path d="M31 34.5C32 35.8 33.5 35.8 34.5 34.5" stroke="#303B49" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'bear':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="19" cy="20" r="6.5" fill="#F3B888" stroke="#303B49" strokeWidth="2.3" />
          <circle cx="45" cy="20" r="6.5" fill="#F3B888" stroke="#303B49" strokeWidth="2.3" />
          <circle cx="19" cy="20" r="3" fill="#FFF2E5" />
          <circle cx="45" cy="20" r="3" fill="#FFF2E5" />
          <ellipse cx="32" cy="34.5" rx="18" ry="15.5" fill="#F3B888" stroke="#303B49" strokeWidth="2.3" />
          <ellipse cx="32" cy="38.5" rx="7.5" ry="5.5" fill="#FFF5EA" />
          <circle cx="24" cy="31.5" r="2" fill="#303B49" />
          <circle cx="40" cy="31.5" r="2" fill="#303B49" />
          <ellipse cx="20.5" cy="36" rx="2.6" ry="1.6" fill="#E98F7C" />
          <ellipse cx="43.5" cy="36" rx="2.6" ry="1.6" fill="#E98F7C" />
          <ellipse cx="32" cy="36.2" rx="2.3" ry="1.6" fill="#303B49" />
          <path d="M29.5 39.5C30.8 41 33.2 41 34.5 39.5" stroke="#303B49" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case 'cloud':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M19 45C13.5 45 10 41 10 36C10 31.3 13.5 27.6 18 27.2C20 20.5 26 16 33 16C41.2 16 48 22 49 29.8C53 30.6 55.5 34 55.5 38C55.5 42 52 45 47.5 45H19Z"
            fill="#FFFFFF"
            stroke="#303B49"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M23.5 33C23.5 31 27.5 31 27.5 33" stroke="#303B49" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M36.5 33C36.5 31 40.5 31 40.5 33" stroke="#303B49" strokeWidth="2.1" strokeLinecap="round" />
          <ellipse cx="21.5" cy="37" rx="2.6" ry="1.5" fill="#F0A899" />
          <ellipse cx="42.5" cy="37" rx="2.6" ry="1.5" fill="#F0A899" />
          <path d="M29.5 37C31 39 33 39 34.5 37" stroke="#303B49" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'bunny':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <ellipse cx="24" cy="18.5" rx="4.5" ry="10.5" transform="rotate(-8 24 18.5)" fill="#FFFFFF" stroke="#303B49" strokeWidth="2.3" />
          <ellipse cx="40" cy="18.5" rx="4.5" ry="10.5" transform="rotate(8 40 18.5)" fill="#FFFFFF" stroke="#303B49" strokeWidth="2.3" />
          <ellipse cx="24" cy="19" rx="2" ry="6" transform="rotate(-8 24 19)" fill="#F6D0DE" />
          <ellipse cx="40" cy="19" rx="2" ry="6" transform="rotate(8 40 19)" fill="#F6D0DE" />
          <ellipse cx="32" cy="38.5" rx="16.5" ry="13.5" fill="#FFFFFF" stroke="#303B49" strokeWidth="2.3" />
          <circle cx="25.5" cy="36.5" r="2" fill="#303B49" />
          <circle cx="38.5" cy="36.5" r="2" fill="#303B49" />
          <ellipse cx="21.5" cy="40.5" rx="2.8" ry="1.7" fill="#F0A899" />
          <ellipse cx="42.5" cy="40.5" rx="2.8" ry="1.7" fill="#F0A899" />
          <path d="M30 40.5C31 42 32 42 32 40.5C32 42 33 42 34 40.5" stroke="#303B49" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case 'frog':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="21.5" cy="23" r="6" fill="#A9D68A" stroke="#303B49" strokeWidth="2.3" />
          <circle cx="42.5" cy="23" r="6" fill="#A9D68A" stroke="#303B49" strokeWidth="2.3" />
          <ellipse cx="32" cy="36.5" rx="18" ry="13.5" fill="#A9D68A" stroke="#303B49" strokeWidth="2.3" />
          <circle cx="21.5" cy="23" r="2.2" fill="#303B49" />
          <circle cx="42.5" cy="23" r="2.2" fill="#303B49" />
          <ellipse cx="20.5" cy="36.5" rx="3" ry="1.8" fill="#F0A899" />
          <ellipse cx="43.5" cy="36.5" rx="3" ry="1.8" fill="#F0A899" />
          <path d="M26 37.5C29 41 35 41 38 37.5" stroke="#303B49" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );
    case 'boba':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M34 11L37 22" stroke="#E58A75" strokeWidth="3.5" strokeLinecap="round" />
          <path
            d="M20 22H44L41 48C40.7 50 39 51 37 51H27C25 51 23.3 50 23 48L20 22Z"
            fill="#FFFDF9"
            stroke="#303B49"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <rect x="18" y="19" width="28" height="5" rx="2.5" fill="#E58A75" stroke="#303B49" strokeWidth="2.2" />
          <circle cx="27" cy="45.5" r="2.3" fill="#303B49" />
          <circle cx="32.5" cy="46.5" r="2.3" fill="#303B49" />
          <circle cx="37.5" cy="45" r="2.3" fill="#303B49" />
          <circle cx="26.5" cy="33" r="1.8" fill="#303B49" />
          <circle cx="37.5" cy="33" r="1.8" fill="#303B49" />
          <path d="M30 36C31.2 37.5 32.8 37.5 34 36" stroke="#303B49" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case 'ghost':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M17 48V29C17 20.5 23.5 14 32 14C40.5 14 47 20.5 47 29V48L41.5 44L36.5 48L32 44L27.5 48L22.5 44L17 48Z"
            fill="#FFFFFF"
            stroke="#303B49"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <circle cx="26.5" cy="29.5" r="2.1" fill="#303B49" />
          <circle cx="37.5" cy="29.5" r="2.1" fill="#303B49" />
          <ellipse cx="22.5" cy="34" rx="2.6" ry="1.5" fill="#F0A899" />
          <ellipse cx="41.5" cy="34" rx="2.6" ry="1.5" fill="#F0A899" />
          <path d="M30 34C31 35.8 33 35.8 34 34" stroke="#303B49" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
};
