import React from 'react';
import { AtmosphericTheme } from '../types';

export const Footer: React.FC<{ theme?: AtmosphericTheme }> = ({ theme }) => {
  const isWinter = theme?.weatherEffect === 'snow';
  const isWinterDay = isWinter && theme?.isDaytime;
  const isWinterNight = isWinter && !theme?.isDaytime;

  return (
    <footer
      className="relative z-10 mt-12 overflow-hidden transition-colors duration-500 border-t"
      style={{
        backgroundColor: isWinterDay
          ? '#D6E8F8'
          : isWinterNight
          ? '#0B172E'
          : theme?.cardBg || '#FAF6EE',
        borderColor: isWinterDay
          ? '#B2CDE8'
          : isWinterNight
          ? '#233D6B'
          : theme?.borderTint || '#E7E5E4',
      }}
    >
      {/* Winter Day: Sunlit Glacial Alpine Ridge (NO dark aurora or night cabin windows) */}
      {isWinterDay && (
        <div className="pointer-events-none w-full overflow-hidden relative" aria-hidden="true">
          <svg
            className="w-full h-24 sm:h-28 block"
            preserveAspectRatio="none"
            viewBox="0 0 1200 130"
            fill="none"
          >
            <defs>
              <linearGradient id="footerDayGlow" x1="0" y1="0" x2="1200" y2="60" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.1" />
                <stop offset="45%" stopColor="#FFFBE6" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <path
              d="M0 45 C 240 5, 480 68, 760 22 C 940 -5, 1080 44, 1200 18 L 1200 85 L 0 85 Z"
              fill="url(#footerDayGlow)"
            />
            <path
              d="M0 130 L0 86 L140 48 L290 90 L460 36 L640 82 L830 40 L1020 84 L1200 46 L1200 130 Z"
              fill="#B9D5EE"
            />
            <path
              d="M0 130 L0 100 L185 72 L365 104 L550 68 L745 102 L935 66 L1115 96 L1200 76 L1200 130 Z"
              fill="#D6E8F8"
            />
            {/* Sunlit Crisp Snow Caps */}
            <path
              d="M140 48 L116 62 L162 62 Z M460 36 L432 54 L488 54 Z M830 40 L805 56 L856 56 Z"
              fill="#FFFFFF"
              fillOpacity="0.92"
            />
            {/* Daylight Evergreen Pine Silhouettes */}
            <path
              d="M84 114 L96 78 L108 114 Z M105 114 L115 86 L125 114 Z M312 118 L325 80 L338 118 Z M675 114 L689 74 L703 114 Z M700 114 L711 84 L722 114 Z M1045 114 L1059 76 L1073 114 Z"
              fill="#355E8C"
              fillOpacity="0.58"
            />
          </svg>
        </div>
      )}

      {/* Winter Night: Alpine Aurora, Snowy Pine Forest & Warm Cozy Cabin Horizon */}
      {isWinterNight && (
        <div className="pointer-events-none w-full overflow-hidden relative" aria-hidden="true">
          <svg
            className="w-full h-24 sm:h-28 block"
            preserveAspectRatio="none"
            viewBox="0 0 1200 130"
            fill="none"
          >
            <defs>
              <linearGradient id="footerAurora" x1="0" y1="0" x2="1200" y2="60" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
                <stop offset="30%" stopColor="#5EEAD4" stopOpacity="0.25" />
                <stop offset="65%" stopColor="#7DD3FC" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#818CF8" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* Aurora Curve */}
            <path
              d="M0 45 C 240 5, 480 68, 760 22 C 940 -5, 1080 44, 1200 18 L 1200 85 L 0 85 Z"
              fill="url(#footerAurora)"
            />
            {/* Distant & Foreground Snowy Ridges */}
            <path
              d="M0 130 L0 86 L140 48 L290 90 L460 36 L640 82 L830 40 L1020 84 L1200 46 L1200 130 Z"
              fill="#17335E"
            />
            <path
              d="M0 130 L0 100 L185 72 L365 104 L550 68 L745 102 L935 66 L1115 96 L1200 76 L1200 130 Z"
              fill="#0B172E"
            />
            {/* Snow Caps */}
            <path
              d="M140 48 L116 62 L162 62 Z M460 36 L432 54 L488 54 Z M830 40 L805 56 L856 56 Z"
              fill="#E0F2FE"
              fillOpacity="0.65"
            />
            {/* Snow-Dusted Pine Trees */}
            <path
              d="M84 114 L96 78 L108 114 Z M105 114 L115 86 L125 114 Z M312 118 L325 80 L338 118 Z M675 114 L689 74 L703 114 Z M700 114 L711 84 L722 114 Z M1045 114 L1059 76 L1073 114 Z"
              fill="#1E4073"
            />
            {/* Cozy Winter Cabins with Warm Glowing Windows */}
            <path d="M510 108 L532 89 L554 108 L554 126 L510 126 Z" fill="#13264A" />
            <rect x="522" y="109" width="7" height="7" rx="1" fill="#FCD34D" />
            <rect x="534" y="109" width="7" height="7" rx="1" fill="#FBBF24" />
            <path d="M902 108 L920 93 L938 108 L938 124 L902 124 Z" fill="#13264A" />
            <rect x="916" y="109" width="6" height="6" rx="1" fill="#FDE68A" />
          </svg>
        </div>
      )}

      <div
        className={`max-w-6xl mx-auto px-4 sm:px-6 ${
          isWinterDay
            ? 'py-7 text-[#1E3B62]'
            : isWinterNight
            ? 'py-7 text-sky-100/90'
            : 'py-8 text-stone-600'
        } flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-center sm:text-left`}
      >
        <div className="break-keep">
          <span
            className={`font-extrabold mr-2 ${
              isWinterDay ? 'text-[#0F2342]' : isWinterNight ? 'text-white' : 'text-stone-900'
            }`}
          >
            OndoFit (온도핏)
          </span>
          <span>날씨 맞춤 옷차림 큐레이션 &amp; 쇼핑 가이드</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5">
          <span>기상 데이터: Open-Meteo API</span>
          <span aria-hidden="true">·</span>
          <span>AI 코디: Google Gemini</span>
          <span aria-hidden="true">·</span>
          <span>쇼핑 연동 15곳 (할인 정보는 예시)</span>
          <span aria-hidden="true">·</span>
          <span>© {new Date().getFullYear()} OndoFit</span>
        </div>
      </div>
    </footer>
  );
};
