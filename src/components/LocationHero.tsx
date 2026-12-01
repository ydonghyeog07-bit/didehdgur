import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  MapPin,
  Navigation,
  Loader2,
  Palette,
  Sparkles,
  Snowflake,
  CloudRain,
  Sun,
  Moon,
  Leaf,
  Type,
} from 'lucide-react';
import { AtmosphericTheme, LocationInfo, SeasonType, Sensitivity } from '../types';
import type { FontScale, TimeOfDayMode } from '../App';
import { PRESET_LOCATIONS, searchLocations } from '../services/weatherService';

export interface MoodPreviewPreset {
  id: string;
  label: string;
  temp: number;
  condition: string;
  season: SeasonType;
}

export const MOOD_PREVIEW_PRESETS: MoodPreviewPreset[] = [
  { id: 'live', label: '실시간 날씨 자동', temp: 0, condition: '', season: 'late_autumn' },
  { id: 'winter-snow', label: '겨울 함박눈 · -2℃', temp: -2, condition: '눈', season: 'winter' },
  { id: 'winter-clear', label: '한겨울 맑음 · 2℃', temp: 2, condition: '맑음', season: 'winter' },
  { id: 'late-autumn-sun', label: '늦가을 노을 · 10℃', temp: 10, condition: '맑음', season: 'late_autumn' },
  { id: 'late-autumn-rain', label: '비·안개 · 8℃', temp: 8, condition: '비', season: 'late_autumn' },
  { id: 'spring-sun', label: '봄 맑음 · 19℃', temp: 19, condition: '맑음', season: 'spring' },
  { id: 'summer-sun', label: '여름 폭염 · 29℃', temp: 29, condition: '맑음', season: 'summer' },
];

const SNOW_PARTICLES = Array.from({ length: 22 }, (_, i) => ({
  left: `${(i * 4.5 + (i % 3) * 1.7) % 98}%`,
  size: i % 3 === 0 ? 7 : i % 2 === 0 ? 5 : 3.5,
  duration: `${7 + (i % 5) * 1.8}s`,
  delay: `-${(i * 1.3) % 8}s`,
  opacity: i % 3 === 0 ? 0.85 : 0.6,
}));

const RAIN_PARTICLES = Array.from({ length: 24 }, (_, i) => ({
  left: `${(i * 4.2 + 2) % 98}%`,
  height: i % 2 === 0 ? 34 : 22,
  duration: `${1.2 + (i % 4) * 0.35}s`,
  delay: `-${(i * 0.27) % 2}s`,
}));

const DRIFT_PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 7.1 + 3) % 95}%`,
  size: i % 2 === 0 ? 11 : 8,
  duration: `${9 + (i % 4) * 2.2}s`,
  delay: `-${(i * 1.7) % 10}s`,
}));

interface LocationHeroProps {
  currentLocation: LocationInfo;
  onSelectLocation: (loc: LocationInfo) => void;
  onUseCurrentGps: () => void;
  isGpsLoading: boolean;
  sensitivity: Sensitivity;
  onSensitivityChange: (s: Sensitivity) => void;
  theme?: AtmosphericTheme;
  activeMoodPresetId: string;
  onSelectMoodPreset: (presetId: string) => void;
  fontScale: FontScale;
  onFontScaleChange: (scale: FontScale) => void;
  timeOfDayMode: TimeOfDayMode;
  onTimeOfDayModeChange: (mode: TimeOfDayMode) => void;
  detectedIsDaytime: boolean;
}

const FONT_SCALE_OPTIONS: Array<{ id: FontScale; label: string }> = [
  { id: 'compact', label: '작게' },
  { id: 'normal', label: '보통' },
  { id: 'large', label: '크게' },
  { id: 'xlarge', label: '아주 크게' },
];

export const LocationHero: React.FC<LocationHeroProps> = ({
  currentLocation,
  onSelectLocation,
  onUseCurrentGps,
  isGpsLoading,
  sensitivity,
  onSensitivityChange,
  theme,
  activeMoodPresetId,
  onSelectMoodPreset,
  fontScale,
  onFontScaleChange,
  timeOfDayMode,
  onTimeOfDayModeChange,
  detectedIsDaytime,
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<LocationInfo[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setIsSearching(false);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      const searchRes = await searchLocations(query);
      setResults(searchRes);
      setIsSearching(false);
      setIsOpen(true);
    }, 250);

    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (loc: LocationInfo) => {
    onSelectLocation(loc);
    setQuery('');
    setIsOpen(false);
  };

  const handleKeyDown = async (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (results.length > 0) {
        handleSelect(results[0]);
        return;
      }
      if (query.trim()) {
        setIsSearching(true);
        const searchRes = await searchLocations(query);
        setResults(searchRes);
        setIsSearching(false);
        if (searchRes.length > 0) {
          handleSelect(searchRes[0]);
        } else {
          setIsOpen(true);
        }
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const renderWeatherBadgeIcon = () => {
    if (!theme) return <Sparkles className="w-4 h-4 shrink-0" />;
    if (theme.weatherEffect === 'snow') return <Snowflake className="w-4 h-4 shrink-0" />;
    if (theme.weatherEffect === 'rain') return <CloudRain className="w-4 h-4 shrink-0" />;
    if (theme.weatherEffect === 'leaves') return <Leaf className="w-4 h-4 shrink-0" />;
    return <Sun className="w-4 h-4 shrink-0" />;
  };

  const isDarkHero = theme?.heroIsDark ?? false;

  return (
    <div
      className="border-b pt-8 pb-10 px-4 sm:px-6 transition-all duration-700 relative"
      style={{
        background: theme
          ? `linear-gradient(175deg, ${theme.heroGradientFrom} 0%, ${theme.heroGradientMid} 54%, ${theme.heroGradientTo} 100%)`
          : 'linear-gradient(180deg, #3A2319 0%, #9B603F 100%)',
        borderColor: theme?.borderTint || '#D2C2AE',
      }}
    >
      {/* Dynamic Weather & Season Atmospheric Stage */}
      {theme && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          {/* Primary & Secondary Atmospheric Glows */}
          <div
            className="absolute -top-24 left-1/3 -translate-x-1/2 w-[660px] h-[320px] rounded-full blur-3xl transition-colors duration-700"
            style={{ backgroundColor: theme.glowColor }}
          />
          <div
            className="absolute -bottom-24 right-4 w-[440px] h-[260px] rounded-full blur-3xl transition-colors duration-700"
            style={{ backgroundColor: theme.secondaryGlowColor }}
          />

          {/* 1A. WINTER DAY: Sunlit Alpine Peaks, Crisp Snow Crystals & Radiant Winter Sun */}
          {theme.weatherEffect === 'snow' && theme.isDaytime && (
            <>
              {/* Radiant Winter Sun & Concentric Ice Halos */}
              <div
                className="hidden sm:block absolute -top-10 right-10 w-52 h-52 rounded-full opacity-90"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255, 253, 240, 0.95) 0%, rgba(254, 249, 195, 0.45) 40%, rgba(186, 230, 253, 0.1) 70%, transparent 100%)',
                }}
              />
              <svg
                className="hidden sm:block absolute top-2 right-14 w-36 h-36 opacity-55"
                viewBox="0 0 160 160"
                fill="none"
              >
                <circle cx="80" cy="80" r="24" fill="#FFFBEB" fillOpacity="0.85" />
                <circle cx="80" cy="80" r="42" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="4 6" />
                <circle cx="80" cy="80" r="64" stroke="#7DD3FC" strokeWidth="1" strokeDasharray="2 7" />
              </svg>

              {/* Sunlit Snowy Alpine Ridge & Frosted Daylight Evergreen Silhouettes */}
              <svg
                className="absolute bottom-0 left-0 right-0 w-full h-32 opacity-75"
                preserveAspectRatio="none"
                viewBox="0 0 1200 150"
                fill="none"
              >
                <path
                  d="M0 150 L0 100 L145 55 L310 102 L485 40 L670 98 L855 48 L1040 94 L1200 54 L1200 150 Z"
                  fill="#93C5FD"
                  fillOpacity="0.34"
                />
                <path
                  d="M0 150 L0 116 L210 82 L410 122 L620 74 L830 114 L1020 72 L1200 108 L1200 150 Z"
                  fill="#FFFFFF"
                  fillOpacity="0.58"
                />
                {/* Crisp Sunlit Mountain Snow Caps */}
                <path
                  d="M485 40 L446 66 L522 66 Z M855 48 L820 72 L890 72 Z M145 55 L116 74 L174 74 Z"
                  fill="#FFFFFF"
                  fillOpacity="0.88"
                />
                {/* Daylight Frosted Pine Silhouettes (No Night Lights) */}
                <path
                  d="M72 135 L86 92 L100 135 Z M96 135 L108 100 L120 135 Z M270 135 L284 95 L298 135 Z M920 135 L936 88 L952 135 Z M948 135 L960 98 L972 135 Z M1105 135 L1122 86 L1139 135 Z"
                  fill="#355E8C"
                  fillOpacity="0.45"
                />
              </svg>

              {/* Sparkling Daytime 6-Arm Ice Crystals & Diamond Dust */}
              {SNOW_PARTICLES.map((p, idx) =>
                idx % 3 === 0 ? (
                  <svg
                    key={idx}
                    viewBox="0 0 24 24"
                    className="absolute -top-5 text-sky-700/55 animate-snowfall"
                    style={
                      {
                        left: p.left,
                        width: `${p.size + 8}px`,
                        height: `${p.size + 8}px`,
                        opacity: p.opacity,
                        filter: 'drop-shadow(0 0 4px rgba(255, 255, 255, 0.95))',
                        '--fall-duration': p.duration,
                        '--fall-delay': p.delay,
                      } as React.CSSProperties
                    }
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  >
                    <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
                  </svg>
                ) : (
                  <span
                    key={idx}
                    className="absolute -top-4 rounded-full bg-white animate-snowfall"
                    style={
                      {
                        left: p.left,
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                        opacity: Math.min(0.95, p.opacity + 0.1),
                        boxShadow: '0 0 7px rgba(56, 189, 248, 0.45)',
                        '--fall-duration': p.duration,
                        '--fall-delay': p.delay,
                      } as React.CSSProperties
                    }
                  />
                )
              )}
            </>
          )}

          {/* 1B. WINTER NIGHT: Nordic Aurora, Starlight & Warm Cozy Cabin Windows */}
          {theme.weatherEffect === 'snow' && !theme.isDaytime && (
            <>
              {/* Shimmering Aurora Borealis Ribbon */}
              <svg
                className="absolute -top-6 left-0 right-0 w-full h-56 opacity-55 animate-aurora pointer-events-none"
                preserveAspectRatio="none"
                viewBox="0 0 1200 220"
                fill="none"
              >
                <defs>
                  <linearGradient id="heroAuroraA" x1="0" y1="0" x2="1200" y2="80" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
                    <stop offset="28%" stopColor="#5EEAD4" stopOpacity="0.34" />
                    <stop offset="56%" stopColor="#7DD3FC" stopOpacity="0.42" />
                    <stop offset="82%" stopColor="#A5B4FC" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="heroAuroraB" x1="1200" y1="0" x2="0" y2="120" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#818CF8" stopOpacity="0" />
                    <stop offset="35%" stopColor="#38BDF8" stopOpacity="0.26" />
                    <stop offset="70%" stopColor="#5EEAD4" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#818CF8" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 95 C 210 25, 390 140, 620 65 C 830 0, 1020 115, 1200 45 L 1200 135 C 990 180, 810 80, 610 140 C 400 205, 190 95, 0 165 Z"
                  fill="url(#heroAuroraA)"
                />
                <path
                  d="M0 60 C 260 120, 480 15, 760 85 C 940 130, 1090 50, 1200 75 L 1200 145 C 1020 115, 860 175, 670 125 C 430 60, 220 175, 0 115 Z"
                  fill="url(#heroAuroraB)"
                />
              </svg>

              {/* Delicate Winter Starlight */}
              {[
                { top: '12%', left: '9%', dur: '3.2s', delay: '-1s' },
                { top: '18%', left: '24%', dur: '4.4s', delay: '-2.1s' },
                { top: '10%', left: '42%', dur: '3.8s', delay: '-0.5s' },
                { top: '15%', left: '68%', dur: '4.1s', delay: '-1.8s' },
                { top: '22%', left: '84%', dur: '3.5s', delay: '-2.6s' },
                { top: '28%', left: '92%', dur: '4.8s', delay: '-0.9s' },
              ].map((star, idx) => (
                <span
                  key={`star-${idx}`}
                  className="absolute w-1 h-1 rounded-full bg-sky-100 animate-twinkle"
                  style={
                    {
                      top: star.top,
                      left: star.left,
                      boxShadow: '0 0 6px rgba(186, 230, 253, 0.95)',
                      '--twinkle-duration': star.dur,
                      '--twinkle-delay': star.delay,
                    } as React.CSSProperties
                  }
                />
              ))}

              {/* Alpine Ridge, Snow-Dusted Pine Trees & Warm Cabin Windows */}
              <svg
                className="absolute bottom-0 left-0 right-0 w-full h-32 opacity-45"
                preserveAspectRatio="none"
                viewBox="0 0 1200 150"
                fill="none"
              >
                <path
                  d="M0 150 L0 100 L145 55 L310 102 L485 40 L670 98 L855 48 L1040 94 L1200 54 L1200 150 Z"
                  fill="#93C5FD"
                  fillOpacity="0.18"
                />
                <path
                  d="M0 150 L0 116 L210 82 L410 122 L620 74 L830 114 L1020 72 L1200 108 L1200 150 Z"
                  fill="#FFFFFF"
                  fillOpacity="0.24"
                />
                {/* Stylized Pine Silhouettes */}
                <path
                  d="M72 135 L86 92 L100 135 Z M96 135 L108 100 L120 135 Z M270 135 L284 95 L298 135 Z M920 135 L936 88 L952 135 Z M948 135 L960 98 L972 135 Z M1105 135 L1122 86 L1139 135 Z"
                  fill="#0B1930"
                  fillOpacity="0.55"
                />
                {/* Cozy Cabin & Warm Golden Window Glow */}
                <path d="M518 128 L538 110 L558 128 L558 144 L518 144 Z" fill="#0B1930" fillOpacity="0.7" />
                <rect x="530" y="128" width="6" height="6" rx="1" fill="#FCD34D" fillOpacity="0.95" />
                <rect x="540" y="128" width="6" height="6" rx="1" fill="#FBBF24" fillOpacity="0.85" />
                <path d="M876 130 L892 116 L908 130 L908 144 L876 144 Z" fill="#0B1930" fillOpacity="0.7" />
                <rect x="888" y="130" width="6" height="5" rx="1" fill="#FCD34D" fillOpacity="0.9" />
              </svg>

              {/* Mix of Geometric 6-Arm Ice Crystals & Sparkling Frost Dust */}
              {SNOW_PARTICLES.map((p, idx) =>
                idx % 3 === 0 ? (
                  <svg
                    key={idx}
                    viewBox="0 0 24 24"
                    className="absolute -top-5 text-sky-100 animate-snowfall"
                    style={
                      {
                        left: p.left,
                        width: `${p.size + 8}px`,
                        height: `${p.size + 8}px`,
                        opacity: p.opacity,
                        '--fall-duration': p.duration,
                        '--fall-delay': p.delay,
                      } as React.CSSProperties
                    }
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  >
                    <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
                  </svg>
                ) : (
                  <span
                    key={idx}
                    className="absolute -top-4 rounded-full bg-white animate-snowfall"
                    style={
                      {
                        left: p.left,
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                        opacity: p.opacity,
                        boxShadow: '0 0 8px rgba(186, 230, 253, 0.9)',
                        '--fall-duration': p.duration,
                        '--fall-delay': p.delay,
                      } as React.CSSProperties
                    }
                  />
                )
              )}
            </>
          )}

          {/* 2. RAINY / CLOUDY ATMOSPHERE */}
          {theme.weatherEffect === 'rain' && (
            <>
              {RAIN_PARTICLES.map((p, idx) => (
                <span
                  key={idx}
                  className="absolute -top-8 w-[1.5px] rounded-full bg-sky-100/60 animate-rainfall"
                  style={
                    {
                      left: p.left,
                      height: `${p.height}px`,
                      transform: 'rotate(14deg)',
                      '--fall-duration': p.duration,
                      '--fall-delay': p.delay,
                    } as React.CSSProperties
                  }
                />
              ))}
            </>
          )}

          {/* 3. LATE AUTUMN / AUTUMN FLOATING LEAVES */}
          {theme.weatherEffect === 'leaves' && (
            <>
              {DRIFT_PARTICLES.map((p, idx) => (
                <span
                  key={idx}
                  className="absolute -top-6 rounded-tl-full rounded-br-full animate-drift"
                  style={
                    {
                      left: p.left,
                      width: `${p.size}px`,
                      height: `${p.size}px`,
                      backgroundColor: idx % 2 === 0 ? '#E07A5F' : '#DDBEA9',
                      opacity: 0.65,
                      '--fall-duration': p.duration,
                      '--fall-delay': p.delay,
                    } as React.CSSProperties
                  }
                />
              ))}
            </>
          )}

          {/* 4. SPRING BLOSSOM PETALS */}
          {theme.weatherEffect === 'petals' && (
            <>
              {DRIFT_PARTICLES.map((p, idx) => (
                <span
                  key={idx}
                  className="absolute -top-6 rounded-full animate-drift"
                  style={
                    {
                      left: p.left,
                      width: `${p.size - 1}px`,
                      height: `${p.size - 3}px`,
                      backgroundColor: idx % 2 === 0 ? '#F9BEC7' : '#FDE2E4',
                      opacity: 0.8,
                      '--fall-duration': p.duration,
                      '--fall-delay': p.delay,
                    } as React.CSSProperties
                  }
                />
              ))}
            </>
          )}

          {/* 5. SUNBEAMS (CLEAR MILD / SUMMER DAY) OR MOON & STARLIGHT (NON-WINTER NIGHT) */}
          {theme.weatherEffect === 'sunbeams' && theme.isDaytime && (
            <svg
              className="absolute top-0 right-4 sm:right-16 w-60 h-60 opacity-25"
              viewBox="0 0 200 200"
              fill="none"
            >
              <circle cx="110" cy="90" r="32" stroke="#FFE8D6" strokeWidth="1.6" />
              <circle cx="110" cy="90" r="58" stroke="#FFE8D6" strokeWidth="1" strokeDasharray="4 6" />
              <circle cx="110" cy="90" r="88" stroke="#FFE8D6" strokeWidth="0.8" strokeDasharray="2 8" />
            </svg>
          )}
          {!theme.isDaytime && theme.weatherEffect !== 'snow' && (
            <>
              <svg
                className="hidden sm:block absolute top-6 right-10 sm:right-20 w-24 h-24 opacity-45"
                viewBox="0 0 100 100"
                fill="none"
              >
                <path
                  d="M62 18C44 20 30 35 30 54c0 20 16 36 36 36 8 0 15-3 21-7-14-2-25-14-25-29 0-14 10-26 23-29-7-5-15-8-23-7z"
                  fill="#FEF3C7"
                  fillOpacity="0.8"
                />
              </svg>
              {[
                { top: '14%', left: '12%', dur: '3.4s', delay: '-0.8s' },
                { top: '20%', left: '34%', dur: '4.2s', delay: '-1.5s' },
                { top: '12%', left: '66%', dur: '3.9s', delay: '-2.2s' },
                { top: '24%', left: '88%', dur: '4.6s', delay: '-0.4s' },
              ].map((star, idx) => (
                <span
                  key={`nonwinter-star-${idx}`}
                  className="absolute w-1 h-1 rounded-full bg-amber-100 animate-twinkle"
                  style={
                    {
                      top: star.top,
                      left: star.left,
                      boxShadow: '0 0 5px rgba(254, 243, 199, 0.85)',
                      '--twinkle-duration': star.dur,
                      '--twinkle-delay': star.delay,
                    } as React.CSSProperties
                  }
                />
              ))}
            </>
          )}
        </div>
      )}

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Atmospheric Context Kicker */}
        <div className="text-center mb-5">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 text-xs font-semibold tracking-wide mb-2.5">
            {theme ? (
              <>
                <span
                  className="inline-flex items-center gap-1"
                  style={{ color: theme.heroAccentText }}
                >
                  {theme.isDaytime ? (
                    <Sun className="w-3.5 h-3.5 shrink-0" />
                  ) : (
                    <Moon className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span>
                    {theme.seasonKorean} · {theme.weatherMoodKorean} · {theme.tempTierKorean}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  style={{ color: isDarkHero ? 'rgba(255,255,255,0.35)' : '#A8A29E' }}
                >
                  |
                </span>
                <span style={{ color: theme.heroTextSecondary }} className="font-medium">
                  {theme.moodKeywords.join(' · ')}
                </span>
              </>
            ) : (
              <span className="text-stone-200">실시간 날씨 기반 스마트 코디 &amp; 쇼핑 커넥터</span>
            )}
          </div>
          <h1
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-tight text-balance break-keep"
            style={{ color: theme?.heroTextPrimary || '#FFFFFF' }}
          >
            오늘 이 옷 입으면 더울까, 추울까?
          </h1>
          <p
            className="mt-2.5 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed"
            style={{ color: theme?.heroTextSecondary || '#E7E5E4' }}
          >
            사는 지역을 입력하면 현재 날씨와 계절 분위기에 맞춰 화면 테마부터
            요즘 2030 트렌드 코디, 예산별 구매처까지 한 번에 연결해 드립니다.
          </p>
        </div>

        {/* Editorial Seasonal Mood & Texture Spotlight */}
        {theme && (
          <div
            className="max-w-2xl mx-auto mb-5 rounded-2xl border px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs transition-colors duration-500 shadow-md backdrop-blur-md"
            style={{
              backgroundColor: isDarkHero ? 'rgba(12, 20, 34, 0.56)' : theme.darkPanelBg,
              borderColor: isDarkHero ? 'rgba(255, 255, 255, 0.18)' : theme.darkPanelBorder,
            }}
          >
            <div className="min-w-0">
              <div
                className="flex items-center gap-1.5 font-semibold text-sm"
                style={{ color: theme.accentOnDark }}
              >
                {renderWeatherBadgeIcon()}
                <span>{theme.moodTitle}</span>
              </div>
              <p className="text-stone-200 text-xs mt-1 leading-relaxed">
                추천 소재·무드: {theme.seasonalTextureCue}
              </p>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <div className="flex items-center gap-1.5">
                <span
                  className="w-5 h-5 rounded-md border border-white/30 shrink-0"
                  style={{ backgroundColor: theme.baseSwatch.hex }}
                  title={theme.baseSwatch.name}
                />
                <span className="text-xs text-stone-100 font-mono">{theme.baseSwatch.hex}</span>
              </div>
              <span className="text-stone-400">/</span>
              <div className="flex items-center gap-1.5">
                <span
                  className="w-5 h-5 rounded-md border border-white/30 shrink-0"
                  style={{ backgroundColor: theme.accentSwatch.hex }}
                  title={theme.accentSwatch.name}
                />
                <span className="text-xs text-stone-100 font-mono">{theme.accentSwatch.hex}</span>
              </div>
            </div>
          </div>
        )}

        {/* Region Search Input Card */}
        <div className="relative max-w-2xl mx-auto mb-5" ref={dropdownRef}>
          <div
            className="flex items-center rounded-xl border shadow-md transition-all p-1.5 min-w-0"
            style={{
              backgroundColor: theme?.cardBg || '#FAFDFE',
              borderColor: isDarkHero ? 'rgba(255,255,255,0.22)' : theme?.borderTint || '#D2C2AE',
            }}
          >
            <div className="pl-2 sm:pl-3 pr-1.5 sm:pr-2 text-stone-400 shrink-0">
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsOpen(true);
              }}
              onKeyDown={handleKeyDown}
              onFocus={() => {
                if (query.trim()) setIsOpen(true);
              }}
              placeholder="지역이나 동네 입력 (예: 안산, 강남, 성수)"
              className="min-w-0 flex-1 py-2.5 text-sm text-stone-900 placeholder-stone-500 focus:outline-none bg-transparent"
            />
            {isSearching && (
              <div className="pr-2 text-stone-400 shrink-0">
                <Loader2 className="w-4 h-4 animate-spin" />
              </div>
            )}
            <button
              onClick={onUseCurrentGps}
              disabled={isGpsLoading}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors shrink-0 disabled:opacity-50 cursor-pointer whitespace-nowrap"
              style={{
                backgroundColor: theme?.accentSoftBg || '#DCEBFA',
                color: theme?.accentOnLight || '#134074',
              }}
              title="GPS로 현재 위치 날씨 감지"
            >
              <Navigation className={`w-3.5 h-3.5 ${isGpsLoading ? 'animate-spin' : ''}`} />
              <span>내 위치 감지</span>
            </button>
          </div>

          {/* Autocomplete Dropdown */}
          {isOpen && query.trim().length > 0 && (
            <div
              className="absolute top-full left-0 right-0 mt-2 rounded-xl border shadow-lg overflow-hidden z-50 py-1 max-h-72 overflow-y-auto"
              style={{
                backgroundColor: theme?.cardBg || '#FFFFFF',
                borderColor: theme?.borderTint || '#D2C2AE',
              }}
            >
              {results.length > 0 ? (
                results.map((loc, idx) => (
                  <button
                    key={`${loc.name}-${loc.lat}-${idx}`}
                    onClick={() => handleSelect(loc)}
                    className="w-full px-4 py-2.5 text-left text-sm hover:bg-black/5 flex items-center justify-between gap-2 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <MapPin className="w-4 h-4 text-stone-500 shrink-0" />
                      <div className="truncate">
                        <span className="font-semibold text-stone-900">{loc.displayName}</span>
                        {loc.district && loc.district !== loc.displayName && (
                          <span className="text-xs text-stone-500 ml-2">· {loc.district}</span>
                        )}
                      </div>
                    </div>
                    <span className="text-xs text-stone-400 shrink-0">선택</span>
                  </button>
                ))
              ) : !isSearching ? (
                <div className="px-4 py-3 text-xs text-stone-500">
                  일치하는 지역을 찾지 못했습니다. 시·구·동 이름(예: 안산, 수원, 강남구)으로 입력해 보세요.
                </div>
              ) : (
                <div className="px-4 py-3 text-xs text-stone-500 flex items-center gap-2">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>정확한 지역 위치를 검색 중입니다...</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Quick Regional Preset Chips (All 12 regions, zero omission) */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 max-w-3xl mx-auto mb-5">
          <span
            className="text-xs mr-1 font-medium"
            style={{ color: theme?.heroTextSecondary || '#E7E5E4' }}
          >
            주요 지역 바로가기:
          </span>
          {PRESET_LOCATIONS.map((loc) => {
            const isSelected = currentLocation.name === loc.name;
            return (
              <button
                key={loc.name}
                onClick={() => onSelectLocation(loc)}
                className="px-2.5 py-1.5 text-xs rounded-md transition-colors cursor-pointer border whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: isSelected
                    ? theme?.primaryBtnBg || '#16335B'
                    : isDarkHero
                    ? 'rgba(255, 255, 255, 0.14)'
                    : theme?.cardBg || '#FAF6EE',
                  color: isSelected
                    ? '#FFFFFF'
                    : isDarkHero
                    ? '#F8FAFC'
                    : '#44403C',
                  borderColor: isSelected
                    ? isDarkHero
                      ? 'rgba(255,255,255,0.45)'
                      : theme?.primaryBtnBg || '#1C1917'
                    : isDarkHero
                    ? 'rgba(255,255,255,0.22)'
                    : theme?.borderTint || '#D2C2AE',
                  fontWeight: isSelected ? 600 : 400,
                }}
              >
                {loc.displayName}
              </button>
            );
          })}
        </div>

        {/* Sensitivity & Active Location Bar */}
        <div
          className="rounded-xl border p-3 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm shadow-sm"
          style={{
            backgroundColor: theme?.cardBg || '#FAFDFE',
            borderColor: theme?.borderTint || '#C5D9EE',
          }}
        >
          <div className="flex items-center gap-2 text-stone-800">
            <MapPin className="w-4 h-4 shrink-0" style={{ color: theme?.accentOnLight || '#134074' }} />
            <span className="text-stone-600">현재 선택 지역:</span>
            <strong className="font-bold text-stone-950 text-sm sm:text-base">
              {currentLocation.displayName}
            </strong>
          </div>

          {/* Personal Thermal Sensitivity Toggle */}
          <div
            className="flex flex-wrap items-center justify-center gap-1 p-1 rounded-lg w-full sm:w-auto max-w-full"
            style={{ backgroundColor: theme?.surfaceTint || '#EDF4FC' }}
          >
            <span className="text-xs text-stone-600 px-2 font-medium whitespace-nowrap">내 체질:</span>
            <button
              onClick={() => onSensitivityChange('cold')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                sensitivity === 'cold'
                  ? 'bg-white text-blue-800 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
              title="체감온도를 2℃ 낮춰 더 따뜻하게 입도록 추천합니다"
            >
              추위 많이 탐 (-2℃)
            </button>
            <button
              onClick={() => onSensitivityChange('normal')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                sensitivity === 'normal'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              보통
            </button>
            <button
              onClick={() => onSensitivityChange('heat')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                sensitivity === 'heat'
                  ? 'bg-white text-amber-800 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
              title="체감온도를 2℃ 높여 더 가볍고 시원하게 추천합니다"
            >
              더위 많이 탐 (+2℃)
            </button>
          </div>
        </div>

        {/* Season & Weather Atmosphere Switcher + Time-of-Day + Font Size Adjuster */}
        <div className="mt-3 space-y-2.5">
          <div
            className="rounded-xl border px-3.5 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs shadow-sm"
            style={{
              backgroundColor: theme?.cardBg || '#FAFDFE',
              borderColor: theme?.borderTint || '#C5D9EE',
            }}
          >
            <div className="flex items-center gap-2 text-stone-700 shrink-0">
              <Palette className="w-4 h-4 shrink-0" style={{ color: theme?.accentOnLight || '#134074' }} />
              <span className="font-semibold">날씨·계절 테마:</span>
            </div>
            <div
              className="flex flex-wrap items-center justify-center gap-1 p-1 rounded-lg max-w-full"
              style={{ backgroundColor: theme?.surfaceTint || '#EDF4FC' }}
            >
              {MOOD_PREVIEW_PRESETS.map((preset) => {
                const isActive = activeMoodPresetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    onClick={() => onSelectMoodPreset(preset.id)}
                    className="px-2.5 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0"
                    style={{
                      backgroundColor: isActive ? theme?.primaryBtnBg || '#16335B' : 'transparent',
                      color: isActive ? '#FFFFFF' : '#44403C',
                    }}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-stretch">
            <div
              className="min-w-0 rounded-xl border px-3.5 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs shadow-sm"
              style={{
                backgroundColor: theme?.cardBg || '#FAFDFE',
                borderColor: theme?.borderTint || '#C5D9EE',
              }}
            >
              <div className="flex items-center gap-1.5 text-stone-700 shrink-0">
                {theme?.isDaytime !== false ? (
                  <Sun className="w-4 h-4 shrink-0" style={{ color: theme?.accentOnLight || '#134074' }} />
                ) : (
                  <Moon className="w-4 h-4 shrink-0" style={{ color: theme?.accentOnLight || '#134074' }} />
                )}
                <span className="font-semibold whitespace-nowrap">낮/밤 테마:</span>
              </div>
              <div
                className="flex flex-wrap items-center justify-center gap-1 p-1 rounded-lg max-w-full"
                style={{ backgroundColor: theme?.surfaceTint || '#EDF4FC' }}
              >
                {[
                  { id: 'auto' as const, label: `자동 (${detectedIsDaytime ? '현재 낮' : '현재 밤'})` },
                  { id: 'day' as const, label: '낮' },
                  { id: 'night' as const, label: '밤' },
                ].map((opt) => {
                  const isActive = timeOfDayMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => onTimeOfDayModeChange(opt.id)}
                      className="px-2.5 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0"
                      style={{
                        backgroundColor: isActive ? theme?.primaryBtnBg || '#16335B' : 'transparent',
                        color: isActive ? '#FFFFFF' : '#44403C',
                      }}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className="min-w-0 rounded-xl border px-3.5 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs shadow-sm"
              style={{
                backgroundColor: theme?.cardBg || '#FAFDFE',
                borderColor: theme?.borderTint || '#C5D9EE',
              }}
            >
              <div className="flex items-center gap-1.5 text-stone-700 shrink-0">
                <Type className="w-4 h-4 shrink-0" style={{ color: theme?.accentOnLight || '#134074' }} />
                <span className="font-semibold whitespace-nowrap">글자 크기:</span>
              </div>
              <div
                className="flex flex-wrap items-center justify-center gap-1 p-1 rounded-lg max-w-full"
                style={{ backgroundColor: theme?.surfaceTint || '#EDF4FC' }}
              >
                {FONT_SCALE_OPTIONS.map((opt) => {
                  const isActive = fontScale === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => onFontScaleChange(opt.id)}
                      className="px-2.5 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0"
                      style={{
                        backgroundColor: isActive ? theme?.primaryBtnBg || '#16335B' : 'transparent',
                        color: isActive ? '#FFFFFF' : '#44403C',
                      }}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
