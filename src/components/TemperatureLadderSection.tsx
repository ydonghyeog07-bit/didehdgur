import React, { useState, useEffect } from 'react';
import { ArrowRight, ExternalLink, Snowflake } from 'lucide-react';
import { AtmosphericTheme } from '../types';
import { TEMPERATURE_BRACKETS, TemperatureBracket, createShoppingLinks } from '../services/fashionData';

interface TemperatureLadderSectionProps {
  currentTemp: number;
  onOpenShopping: (item: any) => void;
  theme?: AtmosphericTheme;
}

export const TemperatureLadderSection: React.FC<TemperatureLadderSectionProps> = ({
  currentTemp,
  onOpenShopping,
  theme,
}) => {
  const [selectedBracket, setSelectedBracket] = useState<TemperatureBracket>(() => {
    return (
      TEMPERATURE_BRACKETS.find((b) => currentTemp >= b.min && currentTemp <= b.max) ||
      TEMPERATURE_BRACKETS[4]
    );
  });

  useEffect(() => {
    const matched = TEMPERATURE_BRACKETS.find(
      (b) => currentTemp >= b.min && currentTemp <= b.max
    );
    if (matched) {
      setSelectedBracket(matched);
    }
  }, [currentTemp]);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <span
          className="text-xs font-semibold tracking-wide"
          style={{ color: theme?.accentOnLight || '#78716C' }}
        >
          대한민국 표준 날씨 코디 가이드
        </span>
        <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 tracking-tight mt-1">
          기온별 옷차림 공식표 (4℃ 이하 ~ 28℃ 이상)
        </h2>
        <p className="text-xs sm:text-sm text-stone-600 mt-1">
          현재 동네 기온 구간이 자동으로 선택되며, 다른 기온 구간을 누르면 추천 의상과 구매 키워드를 확인할 수 있습니다.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: 8 Temperature Brackets List (5 cols) */}
        <div
          className="lg:col-span-5 min-w-0 rounded-2xl border overflow-hidden shadow-xs divide-y"
          style={{
            backgroundColor: theme?.cardBg || '#FAF6EE',
            borderColor: theme?.borderTint || '#E7E5E4',
          }}
        >
          {TEMPERATURE_BRACKETS.map((bracket) => {
            const isCurrent = currentTemp >= bracket.min && currentTemp <= bracket.max;
            const isSelected = selectedBracket.range === bracket.range;

            return (
              <button
                key={bracket.range}
                onClick={() => setSelectedBracket(bracket)}
                className="w-full text-left p-3.5 sm:p-4 flex items-center justify-between transition-colors cursor-pointer"
                style={{
                  backgroundColor: isSelected ? theme?.darkPanelBg || '#1C1917' : theme?.cardBg || '#FAF6EE',
                  color: isSelected ? '#FFFFFF' : '#1C1917',
                  borderColor: theme?.borderTint || '#F5F5F4',
                }}
              >
                <div className="min-w-0 pr-2">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm sm:text-base tabular-nums">
                      {bracket.range}
                    </span>
                    {isCurrent && (
                      <span
                        className="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded"
                        style={{
                          backgroundColor: isSelected
                            ? 'rgba(255,255,255,0.16)'
                            : theme?.accentSoftBg || '#ECFDF5',
                          color: isSelected
                            ? theme?.accentOnDark || '#FDE68A'
                            : theme?.accentOnLight || '#065F46',
                        }}
                      >
                        {theme?.weatherEffect === 'snow' && <Snowflake className="w-3 h-3" />}
                        <span>현재 {currentTemp}℃</span>
                      </span>
                    )}
                  </div>
                  <p
                    className="text-xs mt-1 leading-snug"
                    style={{ color: isSelected ? '#D6D3D1' : '#57534E' }}
                  >
                    {bracket.summary}
                  </p>
                </div>

                <ArrowRight
                  className="w-4 h-4 shrink-0"
                  style={{ color: isSelected ? '#E7E5E4' : '#A8A29E' }}
                />
              </button>
            );
          })}
        </div>

        {/* Right Column: Selected Bracket Detail & Direct Buy Hub (7 cols) */}
        <div
          className="lg:col-span-7 min-w-0 rounded-2xl border p-5 sm:p-6 shadow-xs transition-colors duration-500"
          style={{
            backgroundColor: theme?.cardBg || '#FAF6EE',
            borderColor: theme?.borderTint || '#E7E5E4',
          }}
        >
          <div
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b mb-5"
            style={{ borderColor: theme?.borderTint || '#F5F5F4' }}
          >
            <div>
              <span
                className="text-xs font-semibold tracking-wide"
                style={{ color: theme?.accentOnLight || '#78716C' }}
              >
                {selectedBracket.seasonTag}
              </span>
              <h3 className="text-2xl font-black text-stone-900 mt-0.5">
                {selectedBracket.range} 착장 디테일
              </h3>
            </div>
            <span className="text-xs text-stone-600 font-medium">
              {selectedBracket.hotColdVerdict}
            </span>
          </div>

          {/* Key Advice */}
          <div
            className="rounded-xl p-4 border mb-5 text-xs sm:text-sm text-stone-700 leading-relaxed"
            style={{
              backgroundColor: theme?.surfaceTint || '#FAFAF9',
              borderColor: theme?.borderTint || '#E7E5E4',
            }}
          >
            <strong className="text-stone-900 block mb-1">👔 전문가 스타일링 조언:</strong>
            {selectedBracket.keyAdvice}
          </div>

          {/* Clothes grid */}
          <div className="mb-6">
            <span className="text-xs font-semibold text-stone-500 block mb-2.5">
              이 기온에 꼭 입어야 하는 핵심 아이템:
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {selectedBracket.clothesList.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 border rounded-xl transition-colors flex flex-col justify-between"
                  style={{
                    backgroundColor: theme?.surfaceTint || '#FAFAF9',
                    borderColor: theme?.borderTint || '#E7E5E4',
                  }}
                >
                    <span className="font-bold text-stone-900 text-sm">{item}</span>
                  <button
                    onClick={() =>
                      onOpenShopping({
                        name: item,
                        categoryLabel: selectedBracket.range,
                        recommendedMaterial: selectedBracket.seasonTag,
                        whyItFits: `${selectedBracket.range} 기온 공식 추천 아이템`,
                        estimatedPrice: '가격 비교 확인',
                        shoppingLinks: createShoppingLinks(item),
                      })
                    }
                    className="mt-2 text-xs font-semibold flex items-center justify-between cursor-pointer hover:opacity-75"
                    style={{ color: theme?.accentOnLight || '#44403C' }}
                  >
                    <span>구매처 보기</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div
            className="relative overflow-hidden p-4 text-stone-100 rounded-xl flex items-center justify-between text-xs transition-colors duration-500"
            style={{ backgroundColor: theme?.darkPanelBg || '#1C1917' }}
          >
            {theme?.weatherEffect === 'snow' && (
              <Snowflake
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -bottom-2 w-14 h-14 text-sky-200/[0.12]"
              />
            )}
            <div className="relative z-10">
              <span className="font-bold block text-white text-sm">
                다가올 계절이나 여행지 날씨가 궁금하신가요?
              </span>
              <span className="text-stone-300 text-xs mt-0.5 block">
                왼쪽 기온표를 클릭해 미리 쇼핑 리스트를 준비해보세요.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
