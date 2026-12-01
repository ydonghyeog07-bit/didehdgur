import React, { useState } from 'react';
import { ShoppingCart, ThermometerSun, Shield, Flame, Tag, Box, Snowflake, Percent } from 'lucide-react';
import {
  AtmosphericTheme,
  OutfitCoordination,
  OutfitItem,
  PriceTier,
  StyleCategory,
} from '../types';
import { createShoppingLinks, getActiveSaleHighlights } from '../services/fashionData';

interface OutfitCoordinationGridProps {
  outfits: OutfitCoordination[];
  onSelectItemForShopping: (item: OutfitItem) => void;
  locationName: string;
  theme?: AtmosphericTheme;
  priceTier: PriceTier;
  onPriceTierChange: (tier: PriceTier) => void;
}

const PRICE_TIER_OPTIONS: Array<{ id: PriceTier; label: string; sub: string }> = [
  { id: 'all', label: '전체 가격대', sub: '3단계 비교' },
  { id: 'budget', label: '~5만원 가성비', sub: 'SPA · 데일리' },
  { id: 'mid', label: '5~15만원 2030 인기', sub: '디자이너 · 스트릿' },
  { id: 'premium', label: '15만원+ 프리미엄', sub: '하이엔드 · 백화점' },
];

export const OutfitCoordinationGrid: React.FC<OutfitCoordinationGridProps> = ({
  outfits,
  onSelectItemForShopping,
  locationName,
  theme,
  priceTier,
  onPriceTierChange,
}) => {
  const [activeCategory, setActiveCategory] = useState<StyleCategory>('minimal');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const selectedOutfit = outfits.find((o) => o.styleCategory === activeCategory) || outfits[0];
  const activeSales = getActiveSaleHighlights();
  const currentMonth = new Date().getMonth() + 1;

  const handleOpenWithTier = (item: OutfitItem, targetTier: PriceTier = priceTier) => {
    if (targetTier !== 'all' && item.tierVariants && item.tierVariants[targetTier]) {
      const variant = item.tierVariants[targetTier];
      onSelectItemForShopping({
        ...item,
        shoppingLinks: createShoppingLinks(variant.searchKeyword),
      });
      return;
    }
    onSelectItemForShopping(item);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Section Header */}
      <div className="flex flex-col gap-4 mb-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <span
              className="text-xs font-semibold tracking-wide"
              style={{ color: theme?.accentOnLight || '#78716C' }}
            >
              {locationName} 날씨 · 2030 요즘 유행 트렌드 큐레이션
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 tracking-tight mt-1">
              날씨 맞춤 &amp; 2030 대세 코디 · 가격대별 구매처
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 mt-1">
              체감온도에 알맞은 기본 코디부터 성수·한남 2030 유행 룩까지, 원하는 예산대에 맞춰 바로 검색해 보세요.
            </p>
          </div>

          {/* Price Tier Segmented Filter Bar */}
          <div
            className="flex items-center gap-1 p-1 rounded-xl overflow-x-auto max-w-full border self-start lg:self-auto"
            style={{
              backgroundColor: theme?.surfaceTint || '#F5F5F4',
              borderColor: theme?.borderTint || '#E7E5E4',
            }}
          >
            {PRICE_TIER_OPTIONS.map((opt) => {
              const isSelected = priceTier === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => onPriceTierChange(opt.id)}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-all cursor-pointer flex items-center gap-1.5"
                  style={{
                    backgroundColor: isSelected ? theme?.primaryBtnBg || '#1C1917' : 'transparent',
                    color: isSelected ? '#FFFFFF' : '#57534E',
                  }}
                >
                  <Tag className="w-3 h-3 opacity-75" />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 6 2030 Style Segmented Tabs */}
        <div
          className="flex items-center gap-1.5 p-1.5 rounded-xl overflow-x-auto max-w-full border"
          style={{
            backgroundColor: theme?.surfaceTint || '#F5F5F4',
            borderColor: theme?.borderTint || '#E7E5E4',
          }}
        >
          {outfits.map((outfit) => {
            const isActive = outfit.styleCategory === activeCategory;
            return (
              <button
                key={outfit.id}
                onClick={() => setActiveCategory(outfit.styleCategory)}
                className="px-3.5 py-2 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-all cursor-pointer flex items-center gap-1.5"
                style={{
                  backgroundColor: isActive ? theme?.darkPanelBg || '#1C1917' : '#FFFFFF',
                  color: isActive ? '#FFFFFF' : '#44403C',
                  border: isActive
                    ? `1px solid ${theme?.darkPanelBg || '#1C1917'}`
                    : `1px solid ${theme?.borderTint || '#E7E5E4'}`,
                }}
              >
                {outfit.isHotTrend && (
                  <Flame
                    className="w-3.5 h-3.5 shrink-0"
                    style={{
                      color: isActive
                        ? theme?.accentOnDark || '#FBBF24'
                        : theme?.accentOnLight || '#D97706',
                    }}
                  />
                )}
                <span>{outfit.categoryName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Coordination Card */}
      <div
        className="rounded-2xl border overflow-hidden shadow-xs transition-colors duration-500"
        style={{
          backgroundColor: theme?.cardBg || '#FAF6EE',
          borderColor: theme?.borderTint || '#E7E5E4',
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Column: Visual Look & 2030 Trend + Thermal Verdict (5 cols, zero gap under model) */}
          <div
            className="lg:col-span-5 min-w-0 relative flex flex-col border-b lg:border-b-0 lg:border-r"
            style={{
              backgroundColor: theme?.surfaceTint || '#F5F5F4',
              borderColor: theme?.borderTint || '#E7E5E4',
            }}
          >
            <div className="relative min-h-[380px] sm:min-h-[440px] lg:flex-1 overflow-hidden">
              {failedImages[selectedOutfit.image] ? (
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white"
                  style={{
                    background: `linear-gradient(155deg, ${theme?.darkPanelBg || '#1C1917'} 0%, ${theme?.heroGradientTo || '#44403C'} 100%)`,
                  }}
                >
                  <Box className="w-10 h-10 mb-2 opacity-80" />
                  <span className="text-sm font-bold">{selectedOutfit.categoryName}</span>
                </div>
              ) : (
                <img
                  src={selectedOutfit.image}
                  alt={selectedOutfit.title}
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [selectedOutfit.image]: true }))
                  }
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
              )}
              {theme?.weatherEffect === 'snow' && (
                <div className="absolute top-3.5 right-3.5 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0E1C36]/80 text-sky-100 text-xs font-semibold border border-sky-200/25">
                  <Snowflake className="w-3.5 h-3.5 text-sky-300" />
                  <span>겨울 방한 룩</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-5 text-white">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wide">
                  <span style={{ color: theme?.accentOnDark || '#FCD34D' }}>
                    {selectedOutfit.trendTag}
                  </span>
                  <span aria-hidden="true" className="text-stone-400">·</span>
                  <span className="text-stone-200">{selectedOutfit.targetTemp}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold leading-snug mt-1">
                  {selectedOutfit.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-200 mt-1 leading-relaxed">
                  {selectedOutfit.subtitle}
                </p>
              </div>
            </div>

            {/* 2030 Trend Context & Thermal Comfort Breakdown */}
            <div
              className="p-4 border-t text-xs space-y-3"
              style={{
                backgroundColor: theme?.surfaceTint || '#FAFAF9',
                borderColor: theme?.borderTint || '#E7E5E4',
              }}
            >
              {/* Why 2030 loves this */}
              <div
                className="bg-white p-3 rounded-lg border"
                style={{ borderColor: theme?.borderTint || '#E7E5E4' }}
              >
                <div className="flex items-center gap-1.5 font-bold text-stone-900 mb-1">
                  <Flame
                    className="w-3.5 h-3.5"
                    style={{ color: theme?.accentOnLight || '#D97706' }}
                  />
                  <span>요즘 2030 인기 포인트</span>
                </div>
                <p className="text-stone-600 leading-relaxed">{selectedOutfit.trendWhyPopular}</p>
              </div>

              <div>
                <div className="flex items-center gap-1.5 font-bold text-stone-900 mb-1.5">
                  <ThermometerSun
                    className="w-4 h-4"
                    style={{ color: theme?.accentOnLight || '#D97706' }}
                  />
                  <span>더울까 추울까 안심 포인트:</span>
                </div>
                <p
                  className="text-stone-700 leading-relaxed bg-white p-3 rounded-lg border mb-2"
                  style={{ borderColor: theme?.borderTint || '#E7E5E4' }}
                >
                  {selectedOutfit.thermalVerdict.summary}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center text-xs">
                  <div
                    className="p-2 bg-white rounded-lg border"
                    style={{ borderColor: theme?.borderTint || '#E7E5E4' }}
                  >
                    <span className="text-stone-500 block text-xs">출근 아침</span>
                    <span className="font-semibold text-stone-800 mt-0.5 block">
                      {selectedOutfit.thermalVerdict.morningFeel}
                    </span>
                  </div>
                  <div
                    className="p-2 bg-white rounded-lg border"
                    style={{ borderColor: theme?.borderTint || '#E7E5E4' }}
                  >
                    <span className="text-stone-500 block text-xs">한낮 활동</span>
                    <span className="font-semibold text-stone-800 mt-0.5 block">
                      {selectedOutfit.thermalVerdict.afternoonFeel}
                    </span>
                  </div>
                  <div
                    className="p-2 bg-white rounded-lg border"
                    style={{ borderColor: theme?.borderTint || '#E7E5E4' }}
                  >
                    <span className="text-stone-500 block text-xs">퇴근 저녁</span>
                    <span className="font-semibold text-stone-800 mt-0.5 block">
                      {selectedOutfit.thermalVerdict.eveningFeel}
                    </span>
                  </div>
                </div>
              </div>

              {/* Seamless 3D Lookbook & Seasonal Texture Bridge */}
              <div
                className="pt-2.5 border-t flex items-center justify-between gap-2"
                style={{ borderColor: theme?.borderTint || '#E7E5E4' }}
              >
                <span className="text-xs text-stone-600 font-medium">
                  {theme ? `${theme.seasonKorean} · ${theme.moodKeywords[0]}` : '실루엣 입체 확인'}
                </span>
                <button
                  onClick={() =>
                    document.getElementById('outfit-3d')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-white transition-opacity hover:opacity-90 cursor-pointer whitespace-nowrap shrink-0"
                  style={{ backgroundColor: theme?.primaryBtnBg || '#1C1917' }}
                >
                  <Box className="w-3.5 h-3.5" />
                  <span>3D 모델로 보기</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Layer-by-Layer Items & Price-Tier Breakdown (7 cols) */}
          <div className="lg:col-span-7 min-w-0 p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b mb-4"
                style={{ borderColor: theme?.borderTint || '#F5F5F4' }}
              >
                <h4 className="text-sm font-bold text-stone-900">
                  착장 구성 아이템 ({selectedOutfit.items.length}개)
                  {priceTier !== 'all' && (
                    <span
                      className="ml-2 text-xs font-semibold"
                      style={{ color: theme?.accentOnLight || '#44403C' }}
                    >
                      · {PRICE_TIER_OPTIONS.find((p) => p.id === priceTier)?.label} 기준
                    </span>
                  )}
                </h4>
                <span className="text-xs text-stone-500">
                  무신사·29CM·W컨셉·지그재그·SSF샵 등 15곳 할인 예시 정보 포함 연결
                </span>
              </div>

              {activeSales.length > 0 && (
                <div
                  className="mb-4 p-3 rounded-xl border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  style={{
                    backgroundColor: theme?.surfaceTint || '#FAFAF9',
                    borderColor: theme?.borderTint || '#E7E5E4',
                  }}
                >
                  <div className="flex items-start gap-2 text-stone-700 leading-relaxed min-w-0">
                    <Percent
                      className="w-4 h-4 shrink-0 mt-0.5"
                      style={{ color: theme?.accentOnLight || '#B45309' }}
                    />
                    <div className="min-w-0">
                      <strong className="text-stone-900">
                        {currentMonth}월 시즌 행사 예시 (참고):
                      </strong>{' '}
                      {activeSales
                        .slice(0, 3)
                        .map((s) => `${s.mallName} ${s.eventName}(${s.discountRate})`)
                        .join(' · ')}
                      <span className="block text-[11px] text-stone-500 mt-0.5">
                        ※ 표기된 할인율·기간은 주요 플랫폼의 시즌 프로모션 예시이며 실제 혜택은 각 쇼핑몰에서 확인하세요.
                      </span>
                    </div>
                  </div>
                  {selectedOutfit.items[0] && (
                    <button
                      onClick={() => handleOpenWithTier(selectedOutfit.items[0])}
                      className="text-xs font-bold underline underline-offset-2 shrink-0 cursor-pointer self-end sm:self-center whitespace-nowrap"
                      style={{ color: theme?.accentOnLight || '#1C1917' }}
                    >
                      15곳 할인 일정 예시 보기
                    </button>
                  )}
                </div>
              )}

              <div className="space-y-3.5">
                {selectedOutfit.items.map((item) => {
                  const activeVariant =
                    priceTier !== 'all' && item.tierVariants
                      ? item.tierVariants[priceTier]
                      : undefined;

                  return (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl border transition-all flex flex-col gap-3 group hover:shadow-xs"
                      style={{
                        borderColor: theme?.borderTint || '#E7E5E4',
                        backgroundColor: '#FFFFFF',
                      }}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span
                              className="font-bold"
                              style={{ color: theme?.accentOnLight || '#44403C' }}
                            >
                              {item.categoryLabel}
                            </span>
                            <span aria-hidden="true" className="text-stone-300">·</span>
                            <span className="text-stone-500">{item.recommendedMaterial}</span>
                            <span aria-hidden="true" className="text-stone-300">·</span>
                            <span className="text-stone-900 font-bold tabular-nums">
                              {activeVariant ? activeVariant.priceText : item.estimatedPrice}
                            </span>
                          </div>
                          <h5 className="font-bold text-stone-900 text-sm">
                            {activeVariant ? activeVariant.itemName : item.name}
                          </h5>
                          {activeVariant ? (
                            <p className="text-xs text-stone-600 leading-snug">
                              <strong className="text-stone-800">추천 브랜드:</strong>{' '}
                              {activeVariant.brandHint} · {item.whyItFits}
                            </p>
                          ) : (
                            <p className="text-xs text-stone-600 leading-snug">{item.whyItFits}</p>
                          )}
                        </div>

                        {/* Direct Buy Connection Button */}
                        <button
                          onClick={() => handleOpenWithTier(item)}
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-white rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 shadow-xs cursor-pointer self-start sm:self-center"
                          style={{ backgroundColor: theme?.primaryBtnBg || '#1C1917' }}
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                          <span>구매처 15곳 보기</span>
                        </button>
                      </div>

                      {/* 3-Tier Quick Price Comparison Strip (shown in 'all' view) */}
                      {priceTier === 'all' && item.tierVariants && (
                        <div
                          className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2.5 border-t text-xs"
                          style={{ borderColor: theme?.borderTint || '#F5F5F4' }}
                        >
                          {(['budget', 'mid', 'premium'] as const).map((tierKey) => {
                            const v = item.tierVariants![tierKey];
                            return (
                              <button
                                key={tierKey}
                                onClick={() => handleOpenWithTier(item, tierKey)}
                                className="text-left p-2.5 rounded-lg border transition-colors hover:bg-stone-50 cursor-pointer"
                                style={{
                                  backgroundColor: theme?.surfaceTint || '#FAFAF9',
                                  borderColor: theme?.borderTint || '#E7E5E4',
                                }}
                              >
                                <div className="flex items-center justify-between gap-1">
                                  <span
                                    className="font-bold"
                                    style={{ color: theme?.accentOnLight || '#44403C' }}
                                  >
                                    {v.tierLabel}
                                  </span>
                                  <span className="text-stone-600 tabular-nums">{v.priceText}</span>
                                </div>
                                <div className="text-stone-800 font-medium mt-1 leading-snug">
                                  {v.brandHint}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Shopping Guide Footnote */}
            <div
              className="mt-5 pt-4 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-stone-600"
              style={{ borderColor: theme?.borderTint || '#F5F5F4' }}
            >
              <div className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                <span>예산대 클릭 시 해당 브랜드·가격대 맞춤 검색 키워드로 연결됩니다</span>
              </div>
              <span className="text-xs text-stone-500">
                무신사 · 29CM · W컨셉 · EQL · KREAM · 지그재그 · SSF샵 · 네이버 등 15곳
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
