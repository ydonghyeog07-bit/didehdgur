import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { LocationInfo, OutfitItem, PriceTier, Sensitivity, WeatherData } from './types';
import { fetchWeather, PRESET_LOCATIONS, resolveNearestKoreanArea } from './services/weatherService';

export type FontScale = 'compact' | 'normal' | 'large' | 'xlarge';
export type TimeOfDayMode = 'auto' | 'day' | 'night';

const FONT_SCALE_PX: Record<FontScale, number> = {
  compact: 15,
  normal: 16.5,
  large: 18,
  xlarge: 19.5,
};

const PAGE_SNOW_PARTICLES = Array.from({ length: 24 }, (_, i) => ({
  left: `${(i * 4.3 + (i % 4) * 1.9) % 97}%`,
  size: i % 3 === 0 ? 7 : i % 2 === 0 ? 5 : 3.5,
  duration: `${11 + (i % 5) * 2.4}s`,
  delay: `-${(i * 1.6) % 14}s`,
  opacity: i % 3 === 0 ? 0.8 : 0.55,
}));
import {
  getAdjustedTemp,
  getAtmosphericTheme,
  getCuratedOutfits,
} from './services/fashionData';
import { Header } from './components/Header';
import { LocationHero, MOOD_PREVIEW_PRESETS } from './components/LocationHero';
import { WeatherComfortDashboard } from './components/WeatherComfortDashboard';
import { ColorPaletteThemeCard } from './components/ColorPaletteThemeCard';
import { OutfitCoordinationGrid } from './components/OutfitCoordinationGrid';
import { Outfit3DShowcase } from './components/Outfit3DShowcase';
import { OutfitVerdictSimulator } from './components/OutfitVerdictSimulator';
import { TemperatureLadderSection } from './components/TemperatureLadderSection';
import { ShortFormLookbookSection } from './components/ShortFormLookbookSection';
import { AiStylistConsultant } from './components/AiStylistConsultant';
import { CreditsSection } from './components/CreditsSection';
import { ShoppingMallModal } from './components/ShoppingMallModal';
import { Footer } from './components/Footer';

export default function App() {
  const [currentLocation, setCurrentLocation] = useState<LocationInfo>(PRESET_LOCATIONS[0]);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [sensitivity, setSensitivity] = useState<Sensitivity>('normal');
  const [activeTab, setActiveTab] = useState<string>('palette');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isGpsLoading, setIsGpsLoading] = useState<boolean>(false);
  const [selectedShoppingItem, setSelectedShoppingItem] = useState<OutfitItem | null>(null);
  const [activeMoodPresetId, setActiveMoodPresetId] = useState<string>('live');
  const [timeOfDayMode, setTimeOfDayMode] = useState<TimeOfDayMode>('auto');
  const [priceTier, setPriceTier] = useState<PriceTier>('all');
  const [fontScale, setFontScale] = useState<FontScale>(() => {
    if (typeof window === 'undefined') return 'large';
    const saved = localStorage.getItem('ondofit-font-scale') as FontScale | null;
    return saved && saved in FONT_SCALE_PX ? saved : 'large';
  });

  useEffect(() => {
    document.documentElement.style.fontSize = `${FONT_SCALE_PX[fontScale]}px`;
    try {
      localStorage.setItem('ondofit-font-scale', fontScale);
    } catch {
      // Ignore storage quota errors
    }
  }, [fontScale]);

  const loadWeather = useCallback(async (loc: LocationInfo) => {
    setIsLoading(true);
    try {
      const data = await fetchWeather(loc.lat, loc.lon);
      setWeather(data);
    } catch (err) {
      console.error('Failed to load weather:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWeather(currentLocation);
  }, [currentLocation, loadWeather]);

  const handleUseCurrentGps = () => {
    if (!navigator.geolocation) {
      alert('현재 브라우저에서 위치 서비스를 지원하지 않습니다.');
      return;
    }

    setIsGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        const nearest = resolveNearestKoreanArea(latitude, longitude);
        const gpsLocation: LocationInfo = nearest
          ? {
              name: nearest.name,
              district: `${nearest.district} (GPS 감지)`,
              displayName: `${nearest.displayName} (GPS)`,
              lat: latitude,
              lon: longitude,
            }
          : {
              name: '내 현재 위치',
              district: 'GPS 실시간 좌표',
              displayName: '내 현재 위치 (GPS)',
              lat: latitude,
              lon: longitude,
            };
        setCurrentLocation(gpsLocation);
        setActiveMoodPresetId('live');
        setIsGpsLoading(false);
      },
      (err) => {
        console.warn('GPS position error:', err);
        setIsGpsLoading(false);
        alert('위치 권한을 허용하지 않았거나 위치 정보를 가져올 수 없어 기본 서울 지역으로 설정합니다.');
      },
      { timeout: 8000 }
    );
  };

  // Apply preview preset if user selects a season/weather demo, otherwise use live weather
  const activePreset = useMemo(
    () => MOOD_PREVIEW_PRESETS.find((p) => p.id === activeMoodPresetId),
    [activeMoodPresetId]
  );

  const detectedIsDaytime = weather?.isDaytime ?? true;
  const effectiveIsDaytime =
    timeOfDayMode === 'auto' ? detectedIsDaytime : timeOfDayMode === 'day';

  const effectiveWeather: WeatherData | null = useMemo(() => {
    if (!weather) return null;
    if (!activePreset || activePreset.id === 'live') {
      return {
        ...weather,
        isDaytime: effectiveIsDaytime,
      };
    }

    const baseTemp = activePreset.temp;
    const minTemp = baseTemp - 4;
    const maxTemp = baseTemp + 4;
    return {
      ...weather,
      temp: baseTemp,
      feelsLike: baseTemp,
      minTemp,
      maxTemp,
      tempDiff: maxTemp - minTemp,
      condition: activePreset.condition,
      isDaytime: effectiveIsDaytime,
      pop: activePreset.condition === '비' ? 80 : activePreset.condition === '눈' ? 70 : 10,
      hourly: weather.hourly.map((h, idx) => ({
        ...h,
        temp: baseTemp + (idx % 3) - 1,
        feelsLike: baseTemp + (idx % 3) - 1,
        condition: activePreset.condition,
      })),
    };
  }, [weather, activePreset, effectiveIsDaytime]);

  const seasonOverride =
    activePreset && activePreset.id !== 'live' ? activePreset.season : undefined;

  const theme = useMemo(() => {
    if (!effectiveWeather) return undefined;
    const adjustedTemp = getAdjustedTemp(effectiveWeather.feelsLike, sensitivity);
    return getAtmosphericTheme(
      adjustedTemp,
      effectiveWeather.condition,
      seasonOverride,
      new Date(),
      effectiveIsDaytime
    );
  }, [effectiveWeather, sensitivity, seasonOverride, effectiveIsDaytime]);

  const curatedOutfits = effectiveWeather
    ? getCuratedOutfits(effectiveWeather, sensitivity)
    : [];

  const isWinterScene = theme?.weatherEffect === 'snow';
  const isWinterDay = isWinterScene && theme.isDaytime;
  const pageBackground = isWinterScene
    ? isWinterDay
      ? 'linear-gradient(180deg, #EDF5FC 0%, #DFECFA 42%, #CBE0F5 78%, #AFCDE9 100%)'
      : 'linear-gradient(180deg, #CFDCEB 0%, #B7CBE2 42%, #92AED1 78%, #25406C 100%)'
    : theme
    ? !theme.isDaytime
      ? `linear-gradient(180deg, ${theme.pageBg} 0%, ${theme.surfaceTint} 65%, ${theme.borderTint}88 100%)`
      : `linear-gradient(180deg, ${theme.pageBg} 0%, ${theme.surfaceTint} 70%, ${theme.borderTint}55 100%)`
    : '#F5F5F4';

  return (
    <div
      className="min-h-screen text-stone-900 flex flex-col font-['Noto_Sans_KR',sans-serif] transition-colors duration-500 relative overflow-x-clip"
      style={{ background: pageBackground }}
    >
      {/* Full-Page Winter Atelier Backdrop: Sunlit Glacier Glints (Day) vs Aurora Ribbons (Night) */}
      {isWinterScene && (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
          {isWinterDay ? (
            <>
              {/* Sunlit Winter Sky Shimmer & Glacial Horizon Reflections */}
              <div
                className="absolute top-[12%] -left-24 w-[620px] h-[340px] rounded-full blur-3xl opacity-65"
                style={{ background: 'radial-gradient(circle, rgba(255, 251, 230, 0.72), rgba(186, 230, 253, 0.28), transparent 72%)' }}
              />
              <div
                className="absolute top-[42%] -right-24 w-[580px] h-[420px] rounded-full blur-3xl opacity-55"
                style={{ background: 'radial-gradient(circle, rgba(224, 242, 254, 0.75), rgba(147, 197, 253, 0.25), transparent 72%)' }}
              />
              <div
                className="absolute bottom-4 left-1/4 w-[640px] h-[360px] rounded-full blur-3xl opacity-45"
                style={{ background: 'radial-gradient(circle, rgba(255, 255, 255, 0.65), rgba(186, 230, 253, 0.25), transparent 74%)' }}
              />
            </>
          ) : (
            <>
              {/* Sweeping Aurora Ribbons (Winter Night) */}
              <div
                className="absolute top-[22%] -left-32 w-[620px] h-[340px] rounded-full blur-3xl opacity-45 animate-aurora"
                style={{ background: 'radial-gradient(circle, rgba(94, 234, 212, 0.32), rgba(56, 189, 248, 0.14), transparent 70%)' }}
              />
              <div
                className="absolute top-[48%] -right-24 w-[560px] h-[420px] rounded-full blur-3xl opacity-40 animate-aurora"
                style={{ background: 'radial-gradient(circle, rgba(165, 180, 252, 0.32), rgba(56, 189, 248, 0.16), transparent 72%)' }}
              />
              <div
                className="absolute bottom-6 left-1/4 w-[640px] h-[360px] rounded-full blur-3xl opacity-35"
                style={{ background: 'radial-gradient(circle, rgba(186, 230, 253, 0.35), transparent 72%)' }}
              />
            </>
          )}

          {/* Subtle Frosted Glass Edge Filigree */}
          <svg
            className={`hidden xl:block absolute top-28 left-2 w-40 h-40 ${
              isWinterDay ? 'text-sky-700/20' : 'text-white/40'
            }`}
            viewBox="0 0 120 120"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
          >
            <path d="M6 6 L68 68 M6 32 L38 32 L38 6 M18 46 L52 46 M46 18 L46 52 M14 14 L28 4 M14 14 L4 28" />
          </svg>
          <svg
            className={`hidden xl:block absolute top-40 right-2 w-40 h-40 ${
              isWinterDay ? 'text-sky-700/20' : 'text-white/35'
            }`}
            viewBox="0 0 120 120"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
          >
            <path d="M114 6 L52 68 M114 32 L82 32 L82 6 M102 46 L68 46 M74 18 L74 52" />
          </svg>

          {/* Geometric 6-Arm Frost Crystals + Fine Sparkle Dust */}
          {PAGE_SNOW_PARTICLES.map((p, idx) =>
            idx % 3 === 0 ? (
              <svg
                key={idx}
                viewBox="0 0 24 24"
                className={`absolute -top-6 animate-page-snow ${
                  isWinterDay ? 'text-sky-700/45' : 'text-white/80'
                }`}
                style={
                  {
                    left: p.left,
                    width: `${p.size + 9}px`,
                    height: `${p.size + 9}px`,
                    opacity: p.opacity,
                    filter: isWinterDay
                      ? 'drop-shadow(0 0 4px rgba(255, 255, 255, 0.9))'
                      : 'drop-shadow(0 0 5px rgba(186, 230, 253, 0.75))',
                    '--fall-duration': p.duration,
                    '--fall-delay': p.delay,
                  } as React.CSSProperties
                }
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              >
                <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
              </svg>
            ) : (
              <span
                key={idx}
                className={`absolute -top-6 rounded-full animate-page-snow ${
                  isWinterDay ? 'bg-white' : 'bg-white'
                }`}
                style={
                  {
                    left: p.left,
                    width: `${p.size}px`,
                    height: `${p.size}px`,
                    opacity: isWinterDay ? Math.min(0.92, p.opacity + 0.1) : p.opacity,
                    boxShadow: isWinterDay
                      ? '0 0 6px rgba(56, 189, 248, 0.45)'
                      : '0 0 8px rgba(224, 242, 254, 0.9)',
                    '--fall-duration': p.duration,
                    '--fall-delay': p.delay,
                  } as React.CSSProperties
                }
              />
            )
          )}
        </div>
      )}

      {/* 1. Header (3-zone contract) */}
      <Header
        onRefresh={() => {
          setActiveMoodPresetId('live');
          loadWeather(currentLocation);
        }}
        isLoading={isLoading}
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          const element = document.getElementById(tab);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        theme={theme}
      />

      <main className="flex-1 relative z-10">
        {/* 2. Location Hero & Search & Sensitivity & Mood Preview Bar */}
        <LocationHero
          currentLocation={currentLocation}
          onSelectLocation={(loc) => {
            setActiveMoodPresetId('live');
            setCurrentLocation(loc);
          }}
          onUseCurrentGps={handleUseCurrentGps}
          isGpsLoading={isGpsLoading}
          sensitivity={sensitivity}
          onSensitivityChange={(s) => setSensitivity(s)}
          theme={theme}
          activeMoodPresetId={activeMoodPresetId}
          onSelectMoodPreset={(id) => setActiveMoodPresetId(id)}
          fontScale={fontScale}
          onFontScaleChange={setFontScale}
          timeOfDayMode={timeOfDayMode}
          onTimeOfDayModeChange={setTimeOfDayMode}
          detectedIsDaytime={detectedIsDaytime}
        />

        {/* 3. Weather & Thermal Comfort Dashboard ("더울까 추울까" 해결) */}
        {effectiveWeather && (
          <WeatherComfortDashboard
            weather={effectiveWeather}
            sensitivity={sensitivity}
            locationName={
              activePreset && activePreset.id !== 'live'
                ? `${currentLocation.displayName} (${activePreset.label})`
                : currentLocation.displayName
            }
            theme={theme}
          />
        )}

        {/* 4. Dynamic Color & Vibe Theme Card */}
        <div id="palette">
          {effectiveWeather && theme && (
            <ColorPaletteThemeCard
              locationName={currentLocation.displayName}
              weather={effectiveWeather}
              sensitivity={sensitivity}
              theme={theme}
              seasonOverride={seasonOverride}
            />
          )}
        </div>

        {/* 5. Curated Outfits & Direct Purchase Hub */}
        <div id="outfits">
          {curatedOutfits.length > 0 && (
            <OutfitCoordinationGrid
              outfits={curatedOutfits}
              onSelectItemForShopping={(item) => setSelectedShoppingItem(item)}
              locationName={currentLocation.displayName}
              theme={theme}
              priceTier={priceTier}
              onPriceTierChange={setPriceTier}
            />
          )}
        </div>

        {/* 6. Custom Short-Form Reels & Lookbook Showcase */}
        <div id="lookbook">
          <ShortFormLookbookSection
            theme={theme}
            locationName={currentLocation.displayName}
            onSelectItemForShopping={(item) => setSelectedShoppingItem(item)}
          />
        </div>

        {/* 7. Interactive 3D GLB Outfit Studio (Strict On-Demand Load) */}
        <div id="outfit-3d">
          <Outfit3DShowcase
            locationName={currentLocation.displayName}
            theme={theme}
          />
        </div>

        {/* 8. "오늘 이 옷 어때요?" Thermal Verdict Simulator */}
        <div id="simulator">
          {effectiveWeather && (
            <OutfitVerdictSimulator
              weather={effectiveWeather}
              sensitivity={sensitivity}
              locationName={currentLocation.displayName}
              onOpenShopping={(item) => setSelectedShoppingItem(item)}
              theme={theme}
            />
          )}
        </div>

        {/* 9. Standard Korean Temperature Ladder Guide */}
        <div id="guide">
          {effectiveWeather && (
            <TemperatureLadderSection
              currentTemp={effectiveWeather.temp}
              onOpenShopping={(item) => setSelectedShoppingItem(item)}
              theme={theme}
            />
          )}
        </div>

        {/* 10. AI Weather Stylist Consultant */}
        <div id="ai-stylist">
          {effectiveWeather && (
            <AiStylistConsultant
              weather={effectiveWeather}
              sensitivity={sensitivity}
              locationName={currentLocation.displayName}
              onOpenShopping={(item) => setSelectedShoppingItem(item)}
              theme={theme}
              seasonOverride={seasonOverride}
            />
          )}
        </div>

        {/* 11. Credits (AI Attribution & Data Sources) */}
        <div id="credits">
          <CreditsSection theme={theme} />
        </div>
      </main>

      {/* 9. Purchase / Shopping Mall Direct Destination Modal */}
      <ShoppingMallModal
        item={selectedShoppingItem}
        onClose={() => setSelectedShoppingItem(null)}
        initialPriceTier={priceTier}
        theme={theme}
      />

      {/* 10. Minimal Footer */}
      <Footer theme={theme} />
    </div>
  );
}
