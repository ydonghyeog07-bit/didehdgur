import React, { useState } from 'react';
import {
  Thermometer,
  ArrowRight,
  Loader2,
  CheckCircle2,
  ShoppingBag,
  Layers,
  Box,
  Snowflake,
  AlertTriangle,
  Flame,
} from 'lucide-react';
import { AtmosphericTheme, OutfitSimulationResult, Sensitivity, WeatherData } from '../types';
import {
  createShoppingLinks,
  evaluateOutfitVerdictAlgorithmic,
  getAdjustedTemp,
  getBracketForTemp,
} from '../services/fashionData';

interface OutfitVerdictSimulatorProps {
  weather: WeatherData;
  sensitivity: Sensitivity;
  locationName: string;
  onOpenShopping: (item: any) => void;
  theme?: AtmosphericTheme;
}

const PRESET_OUTFIT_QUERIES = [
  '반팔티에 얇은 가디건 하나 걸치고 청바지 입기',
  '맨투맨 한 장만 단독으로 입고 와이드 슬랙스',
  '오버핏 베이지 트렌치코트에 셔츠와 슬랙스',
  '도톰한 울 니트에 경량 패딩 조끼 조합',
];

export const OutfitVerdictSimulator: React.FC<OutfitVerdictSimulatorProps> = ({
  weather,
  sensitivity,
  locationName,
  onOpenShopping,
  theme,
}) => {
  const [inputOutfit, setInputOutfit] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<OutfitSimulationResult | null>(null);

  const effectiveTemp = getAdjustedTemp(weather.feelsLike, sensitivity);
  const activeBracket = getBracketForTemp(effectiveTemp);

  const handleSimulate = async (outfitText?: string) => {
    const textToAnalyze = outfitText || inputOutfit;
    if (!textToAnalyze.trim()) return;

    setIsLoading(true);
    try {
      const res = await fetch('/api/gemini/outfit-verdict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          outfitDescription: textToAnalyze,
          weather,
          sensitivity,
        }),
      });

      if (!res.ok) throw new Error('판정 요청 실패');
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      setResult(evaluateOutfitVerdictAlgorithmic(textToAnalyze, weather, sensitivity));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
      <div
        className="text-stone-100 rounded-3xl p-5 sm:p-7 relative overflow-hidden transition-colors duration-500 border"
        style={{
          backgroundColor: theme?.darkPanelBg || '#1C1917',
          borderColor: theme?.darkPanelBorder || '#292524',
        }}
      >
        {/* Glow backdrop */}
        <div
          className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl pointer-events-none transition-colors duration-700"
          style={{ backgroundColor: theme?.glowColor || 'rgba(245, 158, 11, 0.10)' }}
        />
        {theme?.weatherEffect === 'snow' && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <Snowflake className="absolute top-5 right-8 w-14 h-14 text-sky-200/[0.08]" />
            <Snowflake className="absolute bottom-4 left-6 w-10 h-10 text-sky-100/[0.07]" />
          </div>
        )}

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Simulator Input & Result (7 cols) */}
          <div className="lg:col-span-7 min-w-0 flex flex-col justify-between">
            <div>
              <div
                className="flex items-center gap-2 text-xs font-semibold mb-2 tracking-wide"
                style={{ color: theme?.accentOnDark || '#FBBF24' }}
              >
                <Thermometer className="w-4 h-4 shrink-0" />
                <span>오늘 이 옷 입어도 될까? · 더울까 추울까 체커</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight text-balance break-keep">
                입고 싶은 옷을 입력해보세요. 날씨에 맞춰 판정해드립니다!
              </h2>
              <p className="mt-2 text-sm text-stone-200/90 leading-relaxed">
                {locationName}의 실시간 기온({weather.temp}℃, 체감 {weather.feelsLike}℃)과 일교차(
                {weather.tempDiff}℃)를 기준으로 덥거나 춥지 않을지 정밀하게 진단합니다.
              </p>

              {/* Input & Action */}
              <div className="mt-5 flex flex-col sm:flex-row gap-2 min-w-0">
                <input
                  type="text"
                  value={inputOutfit}
                  onChange={(e) => setInputOutfit(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSimulate()}
                  placeholder="예: 반팔티에 가디건 걸치고 청바지, 트렌치코트에 슬랙스"
                  className="min-w-0 flex-1 px-4 py-3 text-white placeholder-stone-400 rounded-xl border focus:outline-none text-sm"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.08)',
                    borderColor: 'rgba(255,255,255,0.18)',
                  }}
                />
                <button
                  onClick={() => handleSimulate()}
                  disabled={isLoading || !inputOutfit.trim()}
                  className="px-5 py-3 bg-white text-stone-900 hover:bg-stone-100 font-bold text-sm rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>분석 중...</span>
                    </>
                  ) : (
                    <>
                      <span>체감 판정하기</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

              {/* Quick presets */}
              <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
                <span className="text-stone-300 font-medium">빠른 질문:</span>
                {PRESET_OUTFIT_QUERIES.map((preset, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setInputOutfit(preset);
                      handleSimulate(preset);
                    }}
                    className="px-2.5 py-1.5 text-stone-100 hover:text-white rounded-lg transition-colors cursor-pointer text-xs border"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.08)',
                      borderColor: 'rgba(255,255,255,0.14)',
                    }}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            {/* Simulation Result Card */}
            {result && (
              <div
                className="mt-5 p-5 rounded-2xl border animate-in fade-in duration-200"
                style={{
                  backgroundColor: 'rgba(0,0,0,0.28)',
                  borderColor: 'rgba(255,255,255,0.16)',
                }}
              >
                <div
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b"
                  style={{ borderColor: 'rgba(255,255,255,0.12)' }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="p-2 rounded-xl shrink-0"
                      style={{
                        backgroundColor: 'rgba(255,255,255,0.1)',
                        color:
                          result.status === 'TOO_COLD'
                            ? '#7DD3FC'
                            : result.status === 'SLIGHTLY_COLD'
                            ? '#BAE6FD'
                            : result.status === 'TOO_HOT' || result.status === 'SLIGHTLY_HOT'
                            ? '#FCA5A5'
                            : theme?.accentOnDark || '#6EE7B7',
                      }}
                    >
                      {result.status === 'TOO_COLD' ? (
                        <Snowflake className="w-6 h-6" />
                      ) : result.status === 'SLIGHTLY_COLD' ? (
                        <AlertTriangle className="w-6 h-6" />
                      ) : result.status === 'TOO_HOT' || result.status === 'SLIGHTLY_HOT' ? (
                        <Flame className="w-6 h-6" />
                      ) : (
                        <CheckCircle2 className="w-6 h-6" />
                      )}
                    </div>
                    <div>
                      <span className="text-xs text-stone-300">종합 체감 온도 지수</span>
                      <h4 className="text-base sm:text-lg font-bold text-white leading-snug mt-0.5">
                        {result.verdict}
                      </h4>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-xs text-stone-300 block">
                      쾌적 점수
                      {result.score === 100 && ' · 완벽 일치'}
                      {result.score === 0 && ' · 착장 위험'}
                    </span>
                    <span
                      className="text-2xl font-black tabular-nums"
                      style={{
                        color:
                          result.status === 'TOO_COLD'
                            ? '#7DD3FC'
                            : result.status === 'TOO_HOT'
                            ? '#FCA5A5'
                            : result.status === 'SLIGHTLY_COLD' || result.status === 'SLIGHTLY_HOT'
                            ? '#FDE68A'
                            : theme?.accentOnDark || '#6EE7B7',
                      }}
                    >
                      {result.score ?? 85}
                      <span className="text-xs font-normal text-stone-300 ml-1">/ 100</span>
                    </span>
                  </div>
                </div>

                {/* Time Slots Breakdown */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4 text-xs">
                  <div
                    className="p-3 rounded-xl border"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.06)',
                      borderColor: 'rgba(255,255,255,0.12)',
                    }}
                  >
                    <span className="font-semibold text-stone-300 block mb-1">🌅 아침 (08:00)</span>
                    <p className="text-stone-100 leading-relaxed">{result.morningFeel}</p>
                  </div>
                  <div
                    className="p-3 rounded-xl border"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.06)',
                      borderColor: 'rgba(255,255,255,0.12)',
                    }}
                  >
                    <span className="font-semibold text-stone-300 block mb-1">☀️ 낮 (14:00)</span>
                    <p className="text-stone-100 leading-relaxed">{result.afternoonFeel}</p>
                  </div>
                  <div
                    className="p-3 rounded-xl border"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.06)',
                      borderColor: 'rgba(255,255,255,0.12)',
                    }}
                  >
                    <span className="font-semibold text-stone-300 block mb-1">🌙 저녁 (20:00)</span>
                    <p className="text-stone-100 leading-relaxed">{result.eveningFeel}</p>
                  </div>
                </div>

                {/* Improvement tip & complementary shopping */}
                <div
                  className="pt-3 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                  style={{ borderColor: 'rgba(255,255,255,0.12)' }}
                >
                  <div className="text-stone-200 leading-relaxed">
                    <strong style={{ color: theme?.accentOnDark || '#FCD34D' }}>
                      💡 코디 보완 팁:{' '}
                    </strong>
                    {result.improvementTip}
                  </div>
                  <button
                    onClick={() => {
                      const isSevereCold = result.status === 'TOO_COLD' || weather.feelsLike <= 8;
                      const isHot = result.status === 'TOO_HOT' || result.status === 'SLIGHTLY_HOT';
                      const itemName = isHot
                        ? '쿨링 오버핏 반팔티 / 린넨 셔츠'
                        : isSevereCold
                        ? '기모 와이드 팬츠 / 방한 숏패딩'
                        : '휴대용 경량 가디건 / 바람막이';
                      const keyword = isHot
                        ? '린넨 반팔 셔츠'
                        : isSevereCold
                        ? '기모 와이드 팬츠'
                        : '경량 가디건';
                      onOpenShopping({
                        name: itemName,
                        categoryLabel: '보완 추천템',
                        recommendedMaterial: isHot ? '린넨 · 쿨맥스' : isSevereCold ? '기모 · 덕다운 · 울' : '코튼 울 블렌드',
                        whyItFits: result.improvementTip,
                        estimatedPrice: isSevereCold ? '49,000원~' : '39,000원~',
                        shoppingLinks: createShoppingLinks(keyword),
                      });
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-stone-100 text-stone-950 font-bold rounded-lg transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>보완 아이템 구매처 보기</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Live Thermal Standard & Layer Reference Card (5 cols, eliminates blank right void) */}
          <div
            className="lg:col-span-5 min-w-0 rounded-2xl border p-5 flex flex-col justify-between"
            style={{
              backgroundColor: 'rgba(255,255,255,0.06)',
              borderColor: 'rgba(255,255,255,0.14)',
            }}
          >
            <div>
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Layers
                    className="w-4 h-4 shrink-0"
                    style={{ color: theme?.accentOnDark || '#FBBF24' }}
                  />
                  <span className="text-sm font-bold text-white">
                    {locationName} 표준 착장 기준
                  </span>
                </div>
                <span
                  className="text-xs font-bold tabular-nums"
                  style={{ color: theme?.accentOnDark || '#FCD34D' }}
                >
                  {activeBracket.range}
                </span>
              </div>

              <p className="mt-3 text-sm text-stone-100 font-semibold leading-snug">
                {activeBracket.hotColdVerdict}
              </p>
              <p className="mt-1.5 text-xs text-stone-300 leading-relaxed">
                {activeBracket.keyAdvice}
              </p>

              <div className="mt-4">
                <span className="text-xs font-semibold text-stone-300 block mb-2">
                  오늘 기온에 가장 안전한 조합:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeBracket.clothesList.map((cloth, idx) => (
                    <button
                      key={idx}
                      onClick={() =>
                        onOpenShopping({
                          name: cloth,
                          categoryLabel: activeBracket.range,
                          recommendedMaterial: activeBracket.seasonTag,
                          whyItFits: activeBracket.keyAdvice,
                          estimatedPrice: '가격대별 비교',
                          shoppingLinks: createShoppingLinks(cloth),
                        })
                      }
                      className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-stone-100 border hover:bg-white/15 transition-colors cursor-pointer"
                      style={{
                        backgroundColor: 'rgba(255,255,255,0.08)',
                        borderColor: 'rgba(255,255,255,0.15)',
                      }}
                    >
                      {cloth}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-stone-300">
                아이템 클릭 시 15개 쇼핑몰로 바로 연결됩니다
              </span>
              <button
                onClick={() =>
                  document.getElementById('outfit-3d')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-stone-950 bg-white hover:bg-stone-100 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Box className="w-3.5 h-3.5" />
                <span>3D 모델로 확인</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
