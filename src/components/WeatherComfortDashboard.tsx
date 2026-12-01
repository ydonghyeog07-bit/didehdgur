import React from 'react';
import {
  Sun,
  Cloud,
  CloudSun,
  CloudRain,
  CloudSnow,
  CloudFog,
  Wind,
  Droplets,
  Umbrella,
  Thermometer,
  CheckCircle2,
  Clock,
  Snowflake,
} from 'lucide-react';
import { AtmosphericTheme, Sensitivity, WeatherData } from '../types';
import { getAdjustedTemp, getBracketForTemp } from '../services/fashionData';

interface WeatherComfortDashboardProps {
  weather: WeatherData;
  sensitivity: Sensitivity;
  locationName: string;
  theme?: AtmosphericTheme;
}

export const WeatherComfortDashboard: React.FC<WeatherComfortDashboardProps> = ({
  weather,
  sensitivity,
  locationName,
  theme,
}) => {
  const effectiveTemp = getAdjustedTemp(weather.feelsLike, sensitivity);
  const activeBracket = getBracketForTemp(effectiveTemp);
  const isHighTempDiff = weather.tempDiff >= 10;

  const renderWeatherIcon = (condition: string, className: string = 'w-6 h-6') => {
    if (condition.includes('맑음')) return <Sun className={`${className} text-amber-500`} />;
    if (condition.includes('구름') || condition.includes('조금')) return <CloudSun className={`${className} text-stone-500`} />;
    if (condition.includes('흐림')) return <Cloud className={`${className} text-stone-500`} />;
    if (condition.includes('비') || condition.includes('소나기')) return <CloudRain className={`${className} text-blue-500`} />;
    if (condition.includes('눈')) return <CloudSnow className={`${className} text-sky-400`} />;
    if (condition.includes('안개')) return <CloudFog className={`${className} text-stone-400`} />;
    return <Sun className={`${className} text-amber-500`} />;
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-8">
      {/* 2-Column Split: Left = Weather & Key Metrics, Right = Hot/Cold Thermal Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Column: Real-time Weather Metrics (5 cols) */}
        <div
          className="lg:col-span-5 min-w-0 rounded-2xl border p-5 sm:p-6 flex flex-col justify-between transition-colors duration-500 shadow-xs"
          style={{
            backgroundColor: theme?.cardBg || '#FAF6EE',
            borderColor: theme?.borderTint || '#E7E5E4',
            boxShadow:
              theme?.weatherEffect === 'snow'
                ? 'inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 8px 24px -12px rgba(15, 35, 66, 0.16)'
                : undefined,
          }}
        >
          <div>
            <div
              className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b"
              style={{ borderColor: theme?.borderTint || '#F5F5F4' }}
            >
              <div className="min-w-0">
                <span className="text-xs font-semibold text-stone-500 tracking-wide">
                  실시간 기상 관측
                </span>
                <h2 className="text-lg font-bold text-stone-900 break-keep">{locationName}</h2>
              </div>
              <div
                className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium"
                style={{
                  backgroundColor: theme?.accentSoftBg || '#F5F5F4',
                  color: theme?.accentOnLight || '#44403C',
                }}
              >
                {renderWeatherIcon(weather.condition, 'w-4 h-4')}
                <span>{weather.condition}</span>
              </div>
            </div>

            {/* Big Temperature Hero */}
            <div className="my-6 flex items-baseline justify-between">
              <div>
                <div className="flex items-start">
                  <span className="text-5xl sm:text-6xl font-extrabold tracking-tight text-stone-900 tabular-nums">
                    {weather.temp}
                  </span>
                  <span className="text-2xl font-bold text-stone-500 ml-1">℃</span>
                </div>
                <div className="flex items-center gap-3 mt-2 text-xs text-stone-500">
                  <span>체감 {weather.feelsLike}℃</span>
                  <span aria-hidden="true">·</span>
                  <span>최저 {weather.minTemp}℃</span>
                  <span aria-hidden="true">·</span>
                  <span>최고 {weather.maxTemp}℃</span>
                </div>
              </div>

              {sensitivity !== 'normal' && (
                <div className="text-right text-xs">
                  <span className="text-stone-400 block">체질 맞춤 체감</span>
                  <span className="font-bold text-sm" style={{ color: theme?.accentOnLight || '#292524' }}>
                    {effectiveTemp}℃ 기준
                  </span>
                </div>
              )}
            </div>

            {/* 3 Secondary Environmental Factors */}
            <div
              className="grid grid-cols-3 gap-3 pt-4 border-t text-center"
              style={{ borderColor: theme?.borderTint || '#F5F5F4' }}
            >
              <div className="p-2.5 rounded-xl" style={{ backgroundColor: theme?.surfaceTint || '#FAFAF9' }}>
                <div className="flex items-center justify-center text-stone-500 mb-1">
                  <Umbrella className="w-4 h-4" />
                </div>
                <div className="text-xs text-stone-500">강수확률</div>
                <div className="text-sm font-bold text-stone-900 tabular-nums">{weather.pop}%</div>
              </div>
              <div className="p-2.5 rounded-xl" style={{ backgroundColor: theme?.surfaceTint || '#FAFAF9' }}>
                <div className="flex items-center justify-center text-stone-500 mb-1">
                  <Wind className="w-4 h-4" />
                </div>
                <div className="text-xs text-stone-500">바람</div>
                <div className="text-sm font-bold text-stone-900 tabular-nums">{weather.windSpeed}m/s</div>
              </div>
              <div className="p-2.5 rounded-xl" style={{ backgroundColor: theme?.surfaceTint || '#FAFAF9' }}>
                <div className="flex items-center justify-center text-stone-500 mb-1">
                  <Droplets className="w-4 h-4" />
                </div>
                <div className="text-xs text-stone-500">습도</div>
                <div className="text-sm font-bold text-stone-900 tabular-nums">{weather.humidity}%</div>
              </div>
            </div>
          </div>

          {/* Daily Temperature Range Alert */}
          <div
            className="mt-4 pt-4 border-t flex items-center justify-between text-xs"
            style={{ borderColor: theme?.borderTint || '#F5F5F4' }}
          >
            <span className="text-stone-500">오늘의 일교차</span>
            <div className="flex items-center gap-2 font-bold">
              <span
                className="tabular-nums"
                style={{ color: weather.tempDiff >= 10 ? theme?.accentOnLight || '#B45309' : '#292524' }}
              >
                {weather.tempDiff}℃ 차이
              </span>
              {weather.tempDiff >= 10 && (
                <span className="text-xs text-amber-700 font-semibold">
                  · 환절기 감기 주의
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Thermal Comfort Verdict ("더울까 추울까" 해결 카드) (7 cols) */}
        <div
          className="lg:col-span-7 min-w-0 text-stone-100 rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-colors duration-500 border relative overflow-hidden shadow-sm"
          style={{
            background: theme
              ? `linear-gradient(145deg, ${theme.darkPanelBg} 0%, ${theme.heroIsDark ? theme.heroGradientMid : theme.darkPanelBg} 100%)`
              : '#1C1917',
            borderColor: theme?.darkPanelBorder || '#292524',
          }}
        >
          {/* Dual subtle atmospheric glows + Winter Snowflakes */}
          {theme && (
            <>
              <div
                className="absolute -top-20 -right-20 w-72 h-72 rounded-full blur-3xl pointer-events-none transition-colors duration-700"
                style={{ backgroundColor: theme.glowColor }}
              />
              <div
                className="absolute -bottom-24 -left-16 w-64 h-64 rounded-full blur-3xl pointer-events-none transition-colors duration-700"
                style={{ backgroundColor: theme.secondaryGlowColor }}
              />
              {theme.weatherEffect === 'snow' && (
                <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                  <Snowflake className="absolute top-12 right-10 w-24 h-24 text-sky-200/10 rotate-12" />
                  <Snowflake className="absolute bottom-20 left-8 w-16 h-16 text-sky-100/10 -rotate-12" />
                </div>
              )}
            </>
          )}

          <div className="relative z-10">
            <div
              className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b"
              style={{ borderColor: theme?.darkPanelBorder || '#292524' }}
            >
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <Thermometer className="w-4 h-4 shrink-0" style={{ color: theme?.accentOnDark || '#FBBF24' }} />
                <span className="text-xs font-semibold text-stone-200 tracking-wide">
                  더울까 추울까? 실시간 체감 진단
                </span>
                {theme && (
                  <span className="text-xs text-stone-300">
                    · {theme.seasonKorean} · {theme.moodKeywords.join(' · ')}
                  </span>
                )}
              </div>
              <span className="text-xs text-stone-300 shrink-0">
                기온 공식:{' '}
                <span className="font-semibold" style={{ color: theme?.accentOnDark || '#FFFFFF' }}>
                  {activeBracket.range}
                </span>
              </span>
            </div>

            {/* Primary Verdict Banner */}
            <div className="mt-4 mb-4">
              <div className="flex items-start gap-3">
                <div
                  className="p-2 rounded-lg shrink-0 mt-0.5"
                  style={{
                    backgroundColor: theme?.darkPanelSubtle || 'rgba(255,255,255,0.08)',
                    color: theme?.accentOnDark || '#FBBF24',
                  }}
                >
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                    {isHighTempDiff
                      ? '낮에는 포근하지만, 아침저녁 찬바람에 외투가 필수입니다!'
                      : effectiveTemp <= 10
                      ? '외투 없이 나가면 춥습니다! 도톰한 아우터와 목 보온이 필수입니다.'
                      : effectiveTemp >= 24
                      ? '활동량이 많으면 더울 수 있습니다! 통기성 좋은 가벼운 옷을 권장합니다.'
                      : '더위와 추위 걱정 없이 가장 산뜻하게 멋을 낼 수 있는 날씨입니다!'}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-stone-200/90 leading-relaxed">
                    {activeBracket.keyAdvice}
                  </p>
                </div>
              </div>
            </div>

            {/* Standard Clothing Recommendation List */}
            <div
              className="rounded-xl p-4 border mt-3"
              style={{
                backgroundColor: theme?.darkPanelSubtle || 'rgba(255,255,255,0.06)',
                borderColor: theme?.darkPanelBorder || 'rgba(255,255,255,0.1)',
              }}
            >
              <span className="text-xs font-semibold text-stone-300 block mb-2">
                오늘 실패 없는 표준 착장 공식 ({activeBracket.range}):
              </span>
              <div className="flex flex-wrap gap-2 text-xs">
                {activeBracket.clothesList.map((item, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-md font-medium text-stone-100 border"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.08)',
                      borderColor: 'rgba(255,255,255,0.12)',
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Hourly Timeline Strip */}
          <div
            className="mt-6 pt-4 border-t relative z-10"
            style={{ borderColor: theme?.darkPanelBorder || '#292524' }}
          >
            <div className="flex items-center gap-1.5 text-xs text-stone-300 mb-2.5">
              <Clock className="w-3.5 h-3.5" style={{ color: theme?.accentOnDark || '#A8A29E' }} />
              <span>오늘 주요 시간대별 체감 변화</span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center text-xs">
              {weather.hourly.slice(0, 12).map((h, i) => (
                <div
                  key={i}
                  className="p-2 rounded-lg"
                  style={{ backgroundColor: theme?.darkPanelSubtle || 'rgba(255,255,255,0.06)' }}
                >
                  <span className="text-stone-300 block text-xs">{h.time}</span>
                  <span className="font-bold text-white text-sm tabular-nums mt-0.5 block">
                    {h.temp}℃
                  </span>
                  <span
                    className="text-xs mt-0.5 block font-medium"
                    style={{ color: theme?.accentOnDark || '#D6D3D1' }}
                  >
                    {h.temp <= 11 ? '쌀쌀함' : h.temp >= 23 ? '따뜻함' : '쾌적'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
