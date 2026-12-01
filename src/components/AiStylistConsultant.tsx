import React, { useState, useEffect, useMemo } from 'react';
import {
  Sparkles,
  Send,
  Loader2,
  Copy,
  Check,
  ExternalLink,
  Shirt,
  ShoppingBag,
  Box,
  Flame,
  ShoppingCart,
  Percent,
} from 'lucide-react';
import { AtmosphericTheme, SeasonType, Sensitivity, WeatherData } from '../types';
import {
  createShoppingLinks,
  getActiveSaleHighlights,
  getCuratedOutfits,
  getMallDiscountInfo,
  getStructuredStylistReport,
  formatStylistReportMarkdown,
} from '../services/fashionData';

interface AiStylistConsultantProps {
  weather: WeatherData;
  sensitivity: Sensitivity;
  locationName: string;
  onOpenShopping: (item: any) => void;
  theme?: AtmosphericTheme;
  seasonOverride?: SeasonType;
}

const QUICK_QUESTIONS = [
  '오늘 날씨에 어울리는 2030 드뮤어·고프코어 코디 & 팔레트',
  '비 오거나 흐릴 때 어울리는 무드와 신발/하의',
  '5~15만원대 가성비 출퇴근 시티보이·오피스코어 팁',
  '주말 한남·성수 데이트용 감성 톤온톤 스타일링',
];

export const AiStylistConsultant: React.FC<AiStylistConsultantProps> = ({
  weather,
  sensitivity,
  locationName,
  onOpenShopping,
  theme,
  seasonOverride,
}) => {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selectedModelIndex, setSelectedModelIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const [currentReport, setCurrentReport] = useState(() =>
    getStructuredStylistReport(locationName, weather, sensitivity, seasonOverride)
  );

  const curatedModels = useMemo(
    () => getCuratedOutfits(weather, sensitivity),
    [weather, sensitivity]
  );

  useEffect(() => {
    setCurrentReport(
      getStructuredStylistReport(locationName, weather, sensitivity, seasonOverride)
    );
  }, [locationName, weather, sensitivity, seasonOverride]);

  const activeStyleModel = curatedModels[selectedModelIndex] || curatedModels[0];

  const handleAsk = async (userQuery?: string) => {
    const q = userQuery || query;
    if (!q.trim()) return;

    setIsLoading(true);
    const baseReport = getStructuredStylistReport(
      locationName,
      weather,
      sensitivity,
      seasonOverride
    );

    try {
      const res = await fetch('/api/gemini/fashion-advice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          location: locationName,
          weather,
          query: q,
          sensitivity,
        }),
      });

      if (!res.ok) throw new Error('AI 자문 생성 실패');
      const data = await res.json();

      if (data.palette && data.outfitGuide) {
        setCurrentReport({
          location: data.location || locationName,
          temperature: data.weatherContext || `${weather.temp}°C / ${weather.condition}`,
          condition: weather.condition,
          mainMood: data.mainMood || baseReport.mainMood,
          palette: {
            ...baseReport.palette,
            selectedBase: data.palette.baseColor || baseReport.palette.selectedBase,
            selectedAccent: data.palette.accentColor || baseReport.palette.selectedAccent,
            seasonalVibe: data.palette.seasonalVibe || baseReport.palette.seasonalVibe,
            mainMood: data.mainMood || baseReport.mainMood,
          },
          outfitGuide: {
            concept: data.outfitGuide.concept || baseReport.outfitGuide.concept,
            top: data.outfitGuide.top || baseReport.outfitGuide.top,
            bottom: data.outfitGuide.bottom || baseReport.outfitGuide.bottom,
            outer: data.outfitGuide.outer || baseReport.outfitGuide.outer,
            shoesAndAccessories:
              data.outfitGuide.shoesAndAccessories ||
              baseReport.outfitGuide.shoesAndAccessories,
          },
          shoppingLinks:
            Array.isArray(data.shoppingLinks) && data.shoppingLinks.length > 0
              ? data.shoppingLinks.map((sl: any) => ({
                  itemName: sl.itemName,
                  naverUrl:
                    sl.naverUrl ||
                    `https://search.shopping.naver.com/search/all?query=${encodeURIComponent(sl.itemName)}`,
                  musinsaUrl:
                    sl.musinsaUrl ||
                    `https://www.musinsa.com/search/musinsa/integration?type=&q=${encodeURIComponent(sl.itemName)}`,
                  twentyNineUrl:
                    sl.twentyNineUrl ||
                    `https://search.29cm.co.kr/search?keyword=${encodeURIComponent(sl.itemName)}`,
                  wconceptUrl:
                    sl.wconceptUrl ||
                    `https://display.wconcept.co.kr/search?keyword=${encodeURIComponent(sl.itemName)}`,
                }))
              : baseReport.shoppingLinks,
        });
      } else {
        setCurrentReport(baseReport);
      }
    } catch (err) {
      console.warn('Fallback to local structured report:', err);
      setCurrentReport(baseReport);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyMarkdown = () => {
    const md = formatStylistReportMarkdown(currentReport);
    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
      <div
        className="rounded-3xl border p-5 sm:p-6 shadow-xs transition-colors duration-500"
        style={{
          backgroundColor: theme?.cardBg || '#FAF6EE',
          borderColor: theme?.borderTint || '#E7E5E4',
        }}
      >
        {/* Title & Persona Header */}
        <div
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b"
          style={{ borderColor: theme?.borderTint || '#F5F5F4' }}
        >
          <div>
            <div
              className="flex items-center gap-2 text-xs font-semibold tracking-wide mb-1"
              style={{ color: theme?.accentOnLight || '#78716C' }}
            >
              <Sparkles className="w-4 h-4" />
              <span>AI Fashion Stylist &amp; Mood Curator</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">
              실시간 날씨 &amp; 컬러 팔레트 기반 AI 코디 리포트
            </h2>
            <p className="text-sm text-stone-600 mt-1 leading-relaxed">
              기온에 따른 Base Color와 날씨 무드 Accent Color를 매칭하고, 다양한 2030 코디 모델과 전체 쇼핑몰 링크를 빠짐없이 연결합니다.
            </p>
          </div>

          <button
            onClick={handleCopyMarkdown}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold rounded-xl text-white transition-opacity hover:opacity-90 cursor-pointer shadow-xs shrink-0 self-start sm:self-auto whitespace-nowrap"
            style={{ backgroundColor: theme?.primaryBtnBg || '#1C1917' }}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" style={{ color: theme?.accentOnDark || '#FBBF24' }} />
                <span>마크다운 리포트 복사됨!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-stone-200" />
                <span>마크다운 리포트 복사하기</span>
              </>
            )}
          </button>
        </div>

        {/* Input Bar */}
        <div className="mt-5 flex flex-col sm:flex-row gap-2 min-w-0">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
            placeholder="스타일 고민이나 상황을 적어보세요 (예: 오늘 저녁 성수동 카페 데이트 코디와 컬러 추천)"
            className="min-w-0 flex-1 px-4 py-3 border rounded-xl text-sm text-stone-900 focus:outline-none focus:bg-white transition-colors"
            style={{
              backgroundColor: theme?.surfaceTint || '#FAFAF9',
              borderColor: theme?.borderTint || '#E7E5E4',
            }}
          />
          <button
            onClick={() => handleAsk()}
            disabled={isLoading || !query.trim()}
            className="px-5 py-3 text-white font-bold text-sm rounded-xl transition-opacity hover:opacity-90 flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer shrink-0 whitespace-nowrap"
            style={{ backgroundColor: theme?.primaryBtnBg || '#1C1917' }}
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            <span>스타일링 요청</span>
          </button>
        </div>

        {/* Quick Question Chips */}
        <div className="mt-3 flex flex-wrap gap-2">
          {QUICK_QUESTIONS.map((q, idx) => (
            <button
              key={idx}
              onClick={() => {
                setQuery(q);
                handleAsk(q);
              }}
              className="px-3 py-1.5 text-stone-700 hover:text-stone-950 text-xs font-medium rounded-lg transition-colors cursor-pointer border"
              style={{
                backgroundColor: theme?.surfaceTint || '#F5F5F4',
                borderColor: theme?.borderTint || '#E7E5E4',
              }}
            >
              {q}
            </button>
          ))}
        </div>

        {/* Balanced 2-Column Layout: Left = AI Report & Palette, Right = 2030 Multi-Model Lookbook Switcher */}
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Column (7 cols): Weather Palette & Outfit Guide */}
          <div className="lg:col-span-7 min-w-0 flex flex-col gap-5">
            {/* Section 1: Weather & Color Palette */}
            <div
              className="p-5 rounded-2xl border"
              style={{
                backgroundColor: theme?.surfaceTint || '#FAFAF9',
                borderColor: theme?.borderTint || '#E7E5E4',
              }}
            >
              <h3
                className="text-base font-extrabold text-stone-900 flex items-center gap-2 pb-3 border-b"
                style={{ borderColor: theme?.borderTint || '#E7E5E4' }}
              >
                <span>🌡️ [{currentReport.location}] 현재 날씨 &amp; 분위기 팔레트</span>
              </h3>

              <div className="mt-3.5 space-y-2.5 text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-stone-900">온도 / 날씨:</span>
                  <span className="text-stone-700 font-medium">
                    {currentReport.temperature} / {currentReport.condition}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-stone-900">오늘의 메인 무드:</span>
                  <span className="text-stone-700 font-medium">{currentReport.mainMood}</span>
                </div>

                <div className="pt-2">
                  <span className="font-bold text-stone-900 block mb-2">컬러 팔레트:</span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {/* Base Color */}
                    <div
                      className="p-3 bg-white rounded-xl border flex items-center gap-2.5"
                      style={{ borderColor: theme?.borderTint || '#E7E5E4' }}
                    >
                      <div
                        className="w-9 h-9 rounded-lg shadow-inner border border-black/10 shrink-0"
                        style={{ backgroundColor: currentReport.palette.selectedBase.hex }}
                      />
                      <div className="min-w-0">
                        <span className="text-xs text-stone-500 font-semibold block">
                          Base (온도)
                        </span>
                        <strong className="text-stone-900 text-xs block">
                          {currentReport.palette.selectedBase.name}
                        </strong>
                        <span className="text-xs font-mono text-stone-500">
                          {currentReport.palette.selectedBase.hex}
                        </span>
                      </div>
                    </div>

                    {/* Accent Color */}
                    <div
                      className="p-3 bg-white rounded-xl border flex items-center gap-2.5"
                      style={{ borderColor: theme?.borderTint || '#E7E5E4' }}
                    >
                      <div
                        className="w-9 h-9 rounded-lg shadow-inner border border-black/10 shrink-0"
                        style={{ backgroundColor: currentReport.palette.selectedAccent.hex }}
                      />
                      <div className="min-w-0">
                        <span className="text-xs text-stone-500 font-semibold block">
                          Accent (날씨)
                        </span>
                        <strong className="text-stone-900 text-xs block">
                          {currentReport.palette.selectedAccent.name}
                        </strong>
                        <span className="text-xs font-mono text-stone-500">
                          {currentReport.palette.selectedAccent.hex}
                        </span>
                      </div>
                    </div>

                    {/* Seasonal Vibe */}
                    <div
                      className="p-3 bg-white rounded-xl border flex flex-col justify-center"
                      style={{ borderColor: theme?.borderTint || '#E7E5E4' }}
                    >
                      <span className="text-xs text-stone-500 font-semibold block">
                        Seasonal Vibe
                      </span>
                      <strong className="text-stone-900 text-xs mt-0.5">
                        {currentReport.palette.seasonalVibe}
                      </strong>
                      <span className="text-xs text-stone-500 mt-0.5">
                        자연스러운 톤온톤 대비
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2: Recommended Outfit Guide */}
            <div
              className="p-5 rounded-2xl border flex-1"
              style={{
                backgroundColor: theme?.surfaceTint || '#FAFAF9',
                borderColor: theme?.borderTint || '#E7E5E4',
              }}
            >
              <h3
                className="text-base font-extrabold text-stone-900 flex items-center gap-2 pb-3 border-b"
                style={{ borderColor: theme?.borderTint || '#E7E5E4' }}
              >
                <Shirt className="w-4 h-4 text-stone-700" />
                <span>👔 추천 코디 가이드 (Outfit Stylist)</span>
              </h3>

              <div className="mt-3.5 space-y-3 text-sm">
                <div
                  className="p-3.5 bg-white rounded-xl border"
                  style={{ borderColor: theme?.borderTint || '#E7E5E4' }}
                >
                  <span className="font-bold text-stone-900 block mb-1">스타일 콘셉트:</span>
                  <p className="text-stone-700 leading-relaxed">{currentReport.outfitGuide.concept}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div
                    className="p-3.5 bg-white rounded-xl border"
                    style={{ borderColor: theme?.borderTint || '#E7E5E4' }}
                  >
                    <span className="font-bold text-stone-900 block mb-1">상의 (Top):</span>
                    <p className="text-stone-700 leading-relaxed">{currentReport.outfitGuide.top}</p>
                  </div>
                  <div
                    className="p-3.5 bg-white rounded-xl border"
                    style={{ borderColor: theme?.borderTint || '#E7E5E4' }}
                  >
                    <span className="font-bold text-stone-900 block mb-1">하의 (Bottom):</span>
                    <p className="text-stone-700 leading-relaxed">
                      {currentReport.outfitGuide.bottom}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div
                    className="p-3.5 bg-white rounded-xl border"
                    style={{ borderColor: theme?.borderTint || '#E7E5E4' }}
                  >
                    <span className="font-bold text-stone-900 block mb-1">아우터 (Outer):</span>
                    <p className="text-stone-700 leading-relaxed">
                      {currentReport.outfitGuide.outer}
                    </p>
                  </div>
                  <div
                    className="p-3.5 bg-white rounded-xl border"
                    style={{ borderColor: theme?.borderTint || '#E7E5E4' }}
                  >
                    <span className="font-bold text-stone-900 block mb-1">신발 &amp; 악세서리:</span>
                    <p className="text-stone-700 leading-relaxed">
                      {currentReport.outfitGuide.shoesAndAccessories}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (5 cols): Multi-Model Style Showcase & 3D Studio Link (Zero Dead Space) */}
          {activeStyleModel && (
            <div
              className="lg:col-span-5 min-w-0 rounded-2xl border p-5 flex flex-col"
              style={{
                backgroundColor: theme?.surfaceTint || '#FAFAF9',
                borderColor: theme?.borderTint || '#E7E5E4',
              }}
            >
              <div className="flex-1 flex flex-col">
                <div
                  className="flex items-center justify-between gap-2 pb-3 border-b mb-3.5"
                  style={{ borderColor: theme?.borderTint || '#E7E5E4' }}
                >
                  <div className="flex items-center gap-2">
                    <Flame
                      className="w-4 h-4 shrink-0"
                      style={{ color: theme?.accentOnLight || '#D97706' }}
                    />
                    <h3 className="text-base font-extrabold text-stone-900">
                      다른 2030 추천 코디 모델 보기
                    </h3>
                  </div>
                  <span className="text-xs text-stone-500 font-medium tabular-nums">
                    {selectedModelIndex + 1} / {curatedModels.length}
                  </span>
                </div>

                {/* 6 Style Model Selector Tabs */}
                <div className="flex flex-wrap gap-1.5 mb-3.5">
                  {curatedModels.map((model, idx) => {
                    const isActive = idx === selectedModelIndex;
                    return (
                      <button
                        key={model.id}
                        onClick={() => setSelectedModelIndex(idx)}
                        className="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer border"
                        style={{
                          backgroundColor: isActive
                            ? theme?.primaryBtnBg || '#1C1917'
                            : '#FFFFFF',
                          color: isActive ? '#FFFFFF' : '#44403C',
                          borderColor: isActive
                            ? theme?.primaryBtnBg || '#1C1917'
                            : theme?.borderTint || '#E7E5E4',
                        }}
                      >
                        {model.categoryName}
                      </button>
                    );
                  })}
                </div>

                {/* Selected Style Model Preview (flex-1 eliminates bottom gap) */}
                <div
                  className="rounded-xl overflow-hidden border bg-white flex-1 flex flex-col"
                  style={{ borderColor: theme?.borderTint || '#E7E5E4' }}
                >
                  <div className="relative min-h-[260px] flex-1 overflow-hidden">
                    {failedImages[activeStyleModel.image] ? (
                      <div
                        className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white"
                        style={{
                          background: `linear-gradient(155deg, ${theme?.darkPanelBg || '#1C1917'} 0%, ${theme?.heroGradientTo || '#44403C'} 100%)`,
                        }}
                      >
                        <Shirt className="w-10 h-10 mb-2 opacity-80" />
                        <span className="text-sm font-bold">{activeStyleModel.categoryName}</span>
                      </div>
                    ) : (
                      <img
                        src={activeStyleModel.image}
                        alt={activeStyleModel.title}
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [activeStyleModel.image]: true,
                          }))
                        }
                        className="absolute inset-0 w-full h-full object-cover object-top"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent flex flex-col justify-end p-4 text-white">
                      <div className="text-xs font-semibold text-amber-300">
                        {activeStyleModel.trendTag} · {activeStyleModel.targetTemp}
                      </div>
                      <h4 className="text-base font-bold mt-0.5 leading-snug">
                        {activeStyleModel.title}
                      </h4>
                    </div>
                  </div>
                  <div className="p-4 space-y-2 text-xs sm:text-sm shrink-0">
                    <p className="text-stone-700 leading-relaxed">{activeStyleModel.subtitle}</p>
                    <p className="text-stone-600 leading-relaxed">
                      <strong className="text-stone-900">체감 평가:</strong>{' '}
                      {activeStyleModel.thermalVerdict.summary}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons: 3D Studio + Shopping Mall Modal */}
              <div className="mt-4 pt-3.5 border-t flex flex-wrap gap-2" style={{ borderColor: theme?.borderTint || '#E7E5E4' }}>
                <button
                  onClick={() =>
                    document.getElementById('outfit-3d')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-white hover:bg-stone-50 text-stone-900 transition-colors cursor-pointer whitespace-nowrap"
                  style={{ borderColor: theme?.borderTint || '#E7E5E4' }}
                >
                  <Box className="w-4 h-4" />
                  <span>3D 코디 모델 회전해보기</span>
                </button>
                {activeStyleModel.items[0] && (
                  <button
                    onClick={() => onOpenShopping(activeStyleModel.items[0])}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold text-white transition-opacity hover:opacity-90 cursor-pointer whitespace-nowrap"
                    style={{ backgroundColor: theme?.primaryBtnBg || '#1C1917' }}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>이 착장 구매처 보기</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Section 3: Smart Shopping Keywords & Direct Search Links (Full width, zero omitted platforms) */}
        <div
          className="mt-5 p-5 rounded-2xl border"
          style={{
            backgroundColor: theme?.surfaceTint || '#FAFAF9',
            borderColor: theme?.borderTint || '#E7E5E4',
          }}
        >
          <div
            className="pb-3 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            style={{ borderColor: theme?.borderTint || '#E7E5E4' }}
          >
            <div>
              <h3 className="text-base font-extrabold text-stone-900 flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-stone-700 shrink-0" />
                <span>🛒 스마트 쇼핑 키워드 &amp; 할인 일정 예시 연결</span>
              </h3>
              <p className="text-[11px] text-stone-500 mt-0.5">
                ※ 표기된 할인율·세일 기간은 각 쇼핑몰의 연간 시즌 프로모션 예시입니다.
              </p>
            </div>
            <span className="text-xs text-stone-500 flex items-center gap-1">
              <Percent className="w-3.5 h-3.5 shrink-0" style={{ color: theme?.accentOnLight || '#92400E' }} />
              <span>
                {getActiveSaleHighlights().length > 0
                  ? `${getActiveSaleHighlights()
                      .slice(0, 2)
                      .map((s) => `${s.mallName} ${s.eventName}(${s.discountRate})`)
                      .join(' · ')} 등 15곳 할인 예시`
                  : '15개 플랫폼 할인 일정 예시·가격대별 비교 창을 열 수 있습니다'}
              </span>
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentReport.shoppingLinks.map((item, idx) => {
              const naverPromo = getMallDiscountInfo('네이버 쇼핑');
              const musinsaPromo = getMallDiscountInfo('무신사');
              const twentyNinePromo = getMallDiscountInfo('29CM');
              const wconceptPromo = getMallDiscountInfo('W컨셉');

              return (
                <div
                  key={idx}
                  className="p-4 bg-white rounded-xl border shadow-2xs flex flex-col justify-between"
                  style={{ borderColor: theme?.borderTint || '#E7E5E4' }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span
                        className="text-xs font-bold"
                        style={{ color: theme?.accentOnLight || '#92400E' }}
                      >
                        추천 아이템 0{idx + 1}
                      </span>
                      <h4 className="text-base font-bold text-stone-900 mt-0.5">{item.itemName}</h4>
                    </div>
                    <button
                      onClick={() =>
                        onOpenShopping({
                          name: item.itemName,
                          categoryLabel: 'AI 스타일리스트 추천',
                          recommendedMaterial: currentReport.palette.seasonalVibe,
                          whyItFits: currentReport.mainMood,
                          estimatedPrice: '전체 가격대 비교',
                          shoppingLinks: createShoppingLinks(item.itemName),
                        })
                      }
                      className="px-3 py-1.5 rounded-lg text-xs font-bold text-white transition-opacity hover:opacity-90 cursor-pointer whitespace-nowrap shrink-0"
                      style={{ backgroundColor: theme?.primaryBtnBg || '#1C1917' }}
                    >
                      15곳 할인 일정 보기
                    </button>
                  </div>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <a
                      href={item.naverUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start justify-between gap-2 px-3 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 rounded-lg text-xs transition-colors cursor-pointer border border-emerald-200"
                    >
                      <div>
                        <span className="font-bold block">네이버 쇼핑</span>
                        <span className="text-emerald-800 block mt-0.5">
                          {naverPromo.activeStatusLabel} · {naverPromo.discountRate}
                        </span>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    </a>

                    <a
                      href={item.musinsaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start justify-between gap-2 px-3 py-2.5 text-white rounded-lg text-xs transition-opacity hover:opacity-90 cursor-pointer"
                      style={{ backgroundColor: theme?.primaryBtnBg || '#1C1917' }}
                    >
                      <div>
                        <span className="font-bold block">무신사</span>
                        <span className="text-stone-200 block mt-0.5">
                          {musinsaPromo.activeStatusLabel} · {musinsaPromo.discountRate}
                        </span>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    </a>

                    {item.twentyNineUrl && (
                      <a
                        href={item.twentyNineUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start justify-between gap-2 px-3 py-2.5 bg-white hover:bg-stone-50 text-stone-800 rounded-lg text-xs transition-colors cursor-pointer border"
                        style={{ borderColor: theme?.borderTint || '#E7E5E4' }}
                      >
                        <div>
                          <span className="font-bold block text-stone-900">29CM</span>
                          <span className="text-stone-600 block mt-0.5">
                            {twentyNinePromo.activeStatusLabel} · {twentyNinePromo.discountRate}
                          </span>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-stone-400 shrink-0 mt-0.5" />
                      </a>
                    )}

                    {item.wconceptUrl && (
                      <a
                        href={item.wconceptUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start justify-between gap-2 px-3 py-2.5 bg-white hover:bg-stone-50 text-stone-800 rounded-lg text-xs transition-colors cursor-pointer border"
                        style={{ borderColor: theme?.borderTint || '#E7E5E4' }}
                      >
                        <div>
                          <span className="font-bold block text-stone-900">W컨셉</span>
                          <span className="text-stone-600 block mt-0.5">
                            {wconceptPromo.activeStatusLabel} · {wconceptPromo.discountRate}
                          </span>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-stone-400 shrink-0 mt-0.5" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
