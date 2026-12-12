import React from 'react';

export const DoodleBackdrop: React.FC = React.memo(() => (
  <div
    id="doodle-backdrop"
    className="fixed inset-0 pointer-events-none select-none overflow-hidden z-0"
    aria-hidden="true"
  >
    {/* Soft Pastel Watercolor Washes in All 4 Corners */}
    <div
      className="absolute -top-24 -left-24 w-[420px] h-[420px] sm:w-[540px] sm:h-[540px] rounded-full opacity-70 blur-3xl"
      style={{
        background:
          'radial-gradient(circle at 42% 45%, rgba(188, 219, 246, 0.78) 0%, rgba(214, 232, 248, 0.45) 48%, rgba(250, 248, 243, 0) 76%)',
      }}
    />
    <div
      className="absolute -top-20 -right-24 w-[400px] h-[400px] sm:w-[520px] sm:h-[520px] rounded-full opacity-65 blur-3xl"
      style={{
        background:
          'radial-gradient(circle at 55% 42%, rgba(246, 206, 222, 0.78) 0%, rgba(248, 223, 233, 0.42) 50%, rgba(250, 248, 243, 0) 76%)',
      }}
    />
    <div
      className="absolute -bottom-28 -left-24 w-[440px] h-[440px] sm:w-[580px] sm:h-[580px] rounded-full opacity-75 blur-3xl"
      style={{
        background:
          'radial-gradient(circle at 42% 60%, rgba(196, 198, 242, 0.78) 0%, rgba(217, 216, 246, 0.45) 50%, rgba(250, 248, 243, 0) 76%)',
      }}
    />
    <div
      className="absolute -bottom-28 -right-24 w-[440px] h-[440px] sm:w-[580px] sm:h-[580px] rounded-full opacity-75 blur-3xl"
      style={{
        background:
          'radial-gradient(circle at 60% 60%, rgba(249, 222, 146, 0.75) 0%, rgba(250, 234, 184, 0.42) 52%, rgba(250, 248, 243, 0) 78%)',
      }}
    />

    {/* Top-Left: Sleepy Kawaii Cloud + Tiny Golden Star & Sparkles */}
    <svg
      className="doodle-float-a absolute top-4 left-4 sm:top-8 sm:left-10 w-24 h-24 sm:w-32 sm:h-32 opacity-80"
      viewBox="0 0 150 140"
      fill="none"
    >
      <path
        d="M36 74C24.5 74 17 66.5 17 56.5C17 47 24 40 33 39.5C37 26.5 49 18 63 18C79.5 18 93 29.5 95.5 45C104 46 111 53 111 61.5C111 69 104 74 95 74H36Z"
        fill="#DCEAF6"
        stroke="#303B49"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path d="M51 50C51 53 56 53 56 50" stroke="#303B49" strokeWidth="2" strokeLinecap="round" />
      <path d="M72 50C72 53 77 53 77 50" stroke="#303B49" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="47" cy="56" rx="3.4" ry="1.8" fill="#F0A899" />
      <ellipse cx="81" cy="56" rx="3.4" ry="1.8" fill="#F0A899" />
      <path d="M61 56C63 58.5 66 58.5 68 56" stroke="#303B49" strokeWidth="2" strokeLinecap="round" />
      {/* Tiny Yellow Star */}
      <path
        d="M119 14L122 21.5L130 22.5L124 27.5L125.8 35.5L119 31.5L112.2 35.5L114 27.5L108 22.5L116 21.5L119 14Z"
        fill="#F9E3A6"
        stroke="#303B49"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      {/* Four-Point Sparkles */}
      <path
        d="M132 45L134 50L139 52L134 54L132 59L130 54L125 52L130 50L132 45Z"
        fill="#FFFFFF"
        stroke="#303B49"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M28 96L30.5 103L37.5 105.5L30.5 108L28 115L25.5 108L18.5 105.5L25.5 103L28 96Z"
        fill="#FFFFFF"
        stroke="#303B49"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>

    {/* Top-Right: Cute Pastel Speech Bubbles & Tiny Leaves */}
    <svg
      className="doodle-float-b absolute top-4 right-4 sm:top-8 sm:right-10 w-24 h-24 sm:w-32 sm:h-32 opacity-80"
      viewBox="0 0 150 140"
      fill="none"
    >
      {/* Motion rays */}
      <path d="M35 28L28 21M42 23L39 14M28 36L20 35" stroke="#303B49" strokeWidth="1.8" strokeLinecap="round" />
      {/* Blue Speech Bubble */}
      <path
        d="M44 46C44 35 55 27 69 27C83 27 94 35 94 46C94 57 83 65 69 65C64.5 65 60 64.1 56.5 62.6L46 67L49.5 57.5C46 54.5 44 50.5 44 46Z"
        fill="#C9DBF0"
        stroke="#303B49"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <circle cx="60" cy="46" r="2.2" fill="#303B49" />
      <circle cx="69" cy="46" r="2.2" fill="#303B49" />
      <circle cx="78" cy="46" r="2.2" fill="#303B49" />
      {/* Yellow Speech Bubble */}
      <path
        d="M84 80C84 71.5 93 65 104 65C115 65 124 71.5 124 80C124 88.5 115 95 104 95C100.5 95 97 94.3 94.2 93.1L86 96.5L88.8 89.2C85.8 86.8 84 83.6 84 80Z"
        fill="#F9E3A6"
        stroke="#303B49"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="97" cy="80" r="1.9" fill="#303B49" />
      <circle cx="104" cy="80" r="1.9" fill="#303B49" />
      <circle cx="111" cy="80" r="1.9" fill="#303B49" />
      {/* Tiny Sage Leaf Sprouts */}
      <path
        d="M114 39C114 31 120 26 125 26C125 32 121 39 114 39Z"
        fill="#CBE3CF"
        stroke="#303B49"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M124 47C126 41 132 39 136 41C134 46 129 49 124 47Z"
        fill="#CBE3CF"
        stroke="#303B49"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>

    {/* Bottom-Left: Overlapping Pastel Blue & Coral Mini Game Controllers */}
    <svg
      className="doodle-float-b absolute bottom-3 left-4 sm:bottom-8 sm:left-10 w-24 h-24 sm:w-32 sm:h-32 opacity-80"
      viewBox="0 0 150 140"
      fill="none"
    >
      {/* Sparkle above controllers */}
      <path
        d="M36 24L38.5 31.5L46 34L38.5 36.5L36 44L33.5 36.5L26 34L33.5 31.5L36 24Z"
        fill="#F9E3A6"
        stroke="#303B49"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Blue Controller */}
      <g transform="rotate(-14 58 76)">
        <rect x="20" y="54" width="76" height="40" rx="20" fill="#C9DBF0" stroke="#303B49" strokeWidth="2.1" />
        <path d="M37 68V80M31 74H43" stroke="#303B49" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="76" cy="69" r="2.5" fill="#FFFFFF" stroke="#303B49" strokeWidth="1.5" />
        <circle cx="82" cy="75" r="2.5" fill="#F0A899" stroke="#303B49" strokeWidth="1.5" />
        <circle cx="70" cy="75" r="2.5" fill="#F9E3A6" stroke="#303B49" strokeWidth="1.5" />
        <circle cx="76" cy="81" r="2.5" fill="#CBE3CF" stroke="#303B49" strokeWidth="1.5" />
      </g>
      {/* Coral Controller */}
      <g transform="rotate(14 92 98)">
        <rect x="54" y="78" width="72" height="38" rx="19" fill="#F0A899" stroke="#303B49" strokeWidth="2.1" />
        <path d="M70 91V103M64 97H76" stroke="#303B49" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="107" cy="92" r="2.4" fill="#FFFFFF" stroke="#303B49" strokeWidth="1.5" />
        <circle cx="113" cy="98" r="2.4" fill="#F9E3A6" stroke="#303B49" strokeWidth="1.5" />
        <circle cx="101" cy="98" r="2.4" fill="#C9DBF0" stroke="#303B49" strokeWidth="1.5" />
        <circle cx="107" cy="104" r="2.4" fill="#FFFFFF" stroke="#303B49" strokeWidth="1.5" />
      </g>
    </svg>

    {/* Bottom-Right: Trio of Floating Pastel Hearts */}
    <svg
      className="doodle-float-a absolute bottom-4 right-4 sm:bottom-8 sm:right-12 w-20 h-20 sm:w-28 sm:h-28 opacity-80"
      viewBox="0 0 120 120"
      fill="none"
    >
      {/* Sky Blue Heart */}
      <path
        d="M42 35C42 30 48 28 51.5 32.5C55 28 61 30 61 35C61 42 51.5 47.5 51.5 47.5C51.5 47.5 42 42 42 35Z"
        fill="#C9DBF0"
        stroke="#303B49"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Lavender Heart */}
      <path
        d="M78 48C78 43 84.5 41 88 45.5C91.5 41 98 43 98 48C98 55.5 88 61 88 61C88 61 78 55.5 78 48Z"
        fill="#DDD7F4"
        stroke="#303B49"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Coral Pink Heart */}
      <path
        d="M36 73C36 65.5 45 62.5 50.5 69C56 62.5 65 65.5 65 73C65 84 50.5 92.5 50.5 92.5C50.5 92.5 36 84 36 73Z"
        fill="#F0A899"
        stroke="#303B49"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
    </svg>
  </div>
));
