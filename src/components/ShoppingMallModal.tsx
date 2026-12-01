import React, { useState, useEffect } from 'react';
import {
  X,
  ExternalLink,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Percent,
  Calendar,
} from 'lucide-react';
import { AtmosphericTheme, OutfitItem, PriceTier, ShoppingMallLink } from '../types';
import {
  createShoppingLinks,
  getActiveSaleHighlights,
  getMallDiscountInfo,
} from '../services/fashionData';

interface ShoppingMallModalProps {
  item: OutfitItem | null;
  onClose: () => void;
  initialPriceTier?: PriceTier;
  theme?: AtmosphericTheme;
}

const GROUP_SECTIONS: Array<{
  key: ShoppingMallLink['group'];
  title: string;
  subtitle: string;
}> = [
  { key: 'select', title: '2030 트렌드 & 셀렉트샵', subtitle: '디자이너 · 스트릿 · 스니커즈' },
  { key: 'spa', title: '가성비 SPA & 데일리 몰', subtitle: '~5만원대 합리적 베이직' },
  { key: 'dept', title: '종합 최저가 & 백화점·프리미엄', subtitle: '빠른 배송 · 하이엔드 공식몰' },
];

const TIER_TABS: Array<{ id: PriceTier; label: string }> = [
  { id: 'all', label: '기본 키워드' },
  { id: 'budget', label: '~5만원 가성비' },
  { id: 'mid', label: '5~15만원 2030 인기' },
  { id: 'premium', label: '15만원+ 프리미엄' },
];

export const ShoppingMallModal: React.FC<ShoppingMallModalProps> = ({
  item,
  onClose,
  initialPriceTier = 'all',
  theme,
}) => {
  const [activeTier, setActiveTier] = useState<PriceTier>(initialPriceTier);
  const [showActiveSaleOnly, setShowActiveSaleOnly] = useState<boolean>(false);

  useEffect(() => {
    setActiveTier(initialPriceTier);
    setShowActiveSaleOnly(false);
  }, [item, initialPriceTier]);

  if (!item) return null;

  const activeVariant =
    activeTier !== 'all' && item.tierVariants ? item.tierVariants[activeTier] : undefined;

  const rawLinks = activeVariant
    ? createShoppingLinks(activeVariant.searchKeyword)
    : item.shoppingLinks;

  const activeLinks = rawLinks.map((link) => ({
    ...link,
    discountInfo: link.discountInfo || getMallDiscountInfo(link.mallName),
  }));

  const activeSales = getActiveSaleHighlights();
  const visibleLinks = showActiveSaleOnly
    ? activeLinks.filter((l) => l.discountInfo?.isActiveNow)
    : activeLinks;

  const displayTitle = activeVariant ? activeVariant.itemName : item.name;
  const displayPrice = activeVariant ? activeVariant.priceText : item.estimatedPrice;
  const currentMonth = new Date().getMonth() + 1;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border"
        style={{ borderColor: theme?.borderTint || '#E7E5E4' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="px-6 py-4 border-b flex items-center justify-between shrink-0"
          style={{
            backgroundColor: theme?.surfaceTint || '#FAFAF9',
            borderColor: theme?.borderTint || '#E7E5E4',
          }}
        >
          <div className="flex items-center gap-2">
            <ShoppingBag
              className="w-5 h-5"
              style={{ color: theme?.accentOnLight || '#1C1917' }}
            />
            <span className="font-bold text-stone-900 text-sm">
              추천 옷 가격대별 구매처 &amp; 시즌 할인 일정 예시 (15개 플랫폼)
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-200 transition-colors cursor-pointer"
            aria-label="모달 닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5">
          {/* Item Info */}
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 mb-1">
              <span className="font-semibold" style={{ color: theme?.accentOnLight || '#44403C' }}>
                {item.categoryLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span>{item.recommendedMaterial}</span>
              <span aria-hidden="true">·</span>
              <span className="font-bold text-stone-900 tabular-nums">{displayPrice}</span>
            </div>
            <h3 className="text-lg font-bold text-stone-900 leading-snug">{displayTitle}</h3>
            {activeVariant && (
              <p className="text-xs text-stone-600 mt-1">
                <strong className="text-stone-800">추천 2030 브랜드:</strong>{' '}
                {activeVariant.brandHint}
              </p>
            )}
            <p
              className="mt-2.5 text-xs text-stone-700 p-3 rounded-lg border"
              style={{
                backgroundColor: theme?.surfaceTint || '#FAFAF9',
                borderColor: theme?.borderTint || '#E7E5E4',
              }}
            >
              <strong>오늘 날씨 추천 이유:</strong> {item.whyItFits}
            </p>
          </div>

          {/* Live Seasonal Discount Briefing Banner */}
          <div
            className="p-4 rounded-xl border text-xs space-y-2.5"
            style={{
              backgroundColor: theme?.darkPanelBg || '#1C1917',
              borderColor: theme?.darkPanelBorder || '#292524',
              color: '#F5F5F4',
            }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Percent
                  className="w-4 h-4 shrink-0"
                  style={{ color: theme?.accentOnDark || '#FBBF24' }}
                />
                <span className="font-bold text-sm text-white">
                  {currentMonth}월 주요 시즌 프로모션 · 할인율 예시 안내
                </span>
              </div>

              {activeSales.length > 0 && (
                <div className="flex items-center gap-1.5 self-start sm:self-auto">
                  <button
                    onClick={() => setShowActiveSaleOnly(false)}
                    className="px-2.5 py-1 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    style={{
                      backgroundColor: !showActiveSaleOnly ? '#FFFFFF' : 'rgba(255,255,255,0.12)',
                      color: !showActiveSaleOnly ? '#1C1917' : '#E7E5E4',
                    }}
                  >
                    전체 {activeLinks.length}곳
                  </button>
                  <button
                    onClick={() => setShowActiveSaleOnly(true)}
                    className="px-2.5 py-1 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    style={{
                      backgroundColor: showActiveSaleOnly
                        ? theme?.accentOnDark || '#FBBF24'
                        : 'rgba(255,255,255,0.12)',
                      color: showActiveSaleOnly ? '#0F172A' : '#E7E5E4',
                    }}
                  >
                    시즌 행사 예시 ({activeSales.length}곳)
                  </button>
                </div>
              )}
            </div>

            <p className="text-stone-200 leading-relaxed">
              {activeSales.length > 0
                ? `${activeSales
                    .slice(0, 4)
                    .map((s) => `${s.mallName} ${s.eventName}(${s.discountRate})`)
                    .join(' · ')} 등 대표적인 시즌 행사 예시입니다. ※ 표기된 할인율과 일정은 참고용 예시이며, 실제 혜택·가격은 연결된 쇼핑몰에서 직접 확인해 주세요.`
                : '각 쇼핑몰 카드에 연간 주요 빅세일 시기(무신사 무진장 6월/11월, 이구위크 5월/11월 등)와 평균 할인율 예시가 함께 표시됩니다.'}
            </p>
          </div>

          {/* Price Tier Switcher (when item has tierVariants) */}
          {item.tierVariants && (
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-stone-700 mb-2">
                <Tag className="w-3.5 h-3.5" style={{ color: theme?.accentOnLight || '#57534E' }} />
                <span>예산대별 브랜드·키워드 전환</span>
              </div>
              <div
                className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-xl border"
                style={{
                  backgroundColor: theme?.surfaceTint || '#F5F5F4',
                  borderColor: theme?.borderTint || '#E7E5E4',
                }}
              >
                {TIER_TABS.map((tab) => {
                  const isActive = activeTier === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTier(tab.id)}
                      className="px-2.5 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap"
                      style={{
                        backgroundColor: isActive ? theme?.primaryBtnBg || '#1C1917' : 'transparent',
                        color: isActive ? '#FFFFFF' : '#57534E',
                      }}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Grouped Shopping Platforms with Full Discount Schedule */}
          <div className="space-y-5">
            {GROUP_SECTIONS.map((section) => {
              const sectionLinks = visibleLinks.filter((l) => l.group === section.key);
              if (sectionLinks.length === 0) return null;

              return (
                <div key={section.key}>
                  <div className="flex items-baseline justify-between mb-2.5">
                    <span className="text-sm font-bold text-stone-800">{section.title}</span>
                    <span className="text-xs text-stone-500">{section.subtitle}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {sectionLinks.map((link, idx) => {
                      const info = link.discountInfo;
                      const isSaleNow = Boolean(info?.isActiveNow);

                      return (
                        <a
                          key={`${section.key}-${idx}`}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-col justify-between p-3.5 rounded-xl border transition-all text-xs group cursor-pointer hover:shadow-xs"
                          style={{
                            borderColor: isSaleNow
                              ? theme?.accentOnLight || '#D97706'
                              : theme?.borderTint || '#E7E5E4',
                            backgroundColor: isSaleNow ? theme?.surfaceTint || '#FAFAF9' : '#FFFFFF',
                          }}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="font-extrabold text-stone-900 text-sm">
                                  {link.mallName}
                                </span>
                                {link.badge && (
                                  <span className="text-xs text-stone-500 font-medium">
                                    · {link.badge}
                                  </span>
                                )}
                              </div>
                              {info && (
                                <div className="mt-1 flex flex-wrap items-center gap-1.5">
                                  <span
                                    className="px-1.5 py-0.5 rounded text-xs font-bold"
                                    style={{
                                      backgroundColor: isSaleNow
                                        ? theme?.primaryBtnBg || '#1C1917'
                                        : '#F5F5F4',
                                      color: isSaleNow ? '#FFFFFF' : '#44403C',
                                    }}
                                  >
                                    {info.activeStatusLabel}
                                  </span>
                                  <span
                                    className="font-bold text-xs"
                                    style={{
                                      color: isSaleNow
                                        ? theme?.accentOnLight || '#B45309'
                                        : '#44403C',
                                    }}
                                  >
                                    {info.discountRate}
                                  </span>
                                </div>
                              )}
                            </div>
                            <ExternalLink className="w-4 h-4 text-stone-400 group-hover:text-stone-900 shrink-0 mt-0.5" />
                          </div>

                          {info && (
                            <div className="mt-2.5 pt-2 border-t border-black/8 space-y-1">
                              <div className="font-semibold text-stone-800">{info.eventName}</div>
                              <div className="flex items-start gap-1 text-stone-600 leading-snug">
                                <Calendar className="w-3.5 h-3.5 shrink-0 mt-0.5 text-stone-400" />
                                <span>일정: {info.schedulePeriod}</span>
                              </div>
                              <div className="text-stone-500 leading-snug">
                                팁: {info.tip}
                              </div>
                            </div>
                          )}
                        </a>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-3 border-t border-stone-100 flex items-start gap-1.5 text-xs text-stone-600">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>
              선택한 예산대({activeVariant ? activeVariant.tierLabel : '전체'}) 맞춤 검색어로 연결되며, 안내된 할인율·행사는 시즌 참고 예시입니다.
            </span>
          </div>
        </div>

        {/* Footer */}
        <div
          className="px-6 py-3 border-t flex justify-end shrink-0"
          style={{
            backgroundColor: theme?.surfaceTint || '#FAFAF9',
            borderColor: theme?.borderTint || '#E7E5E4',
          }}
        >
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-stone-700 hover:text-stone-900 bg-white border border-stone-200 rounded-lg hover:bg-stone-100 transition-colors cursor-pointer"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
