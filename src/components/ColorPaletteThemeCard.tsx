import React, { useState } from 'react';
import { Palette, Copy, Check, ExternalLink } from 'lucide-react';
import { AtmosphericTheme, SeasonType, Sensitivity, WeatherData } from '../types';
import {
  getStructuredStylistReport,
  formatStylistReportMarkdown,
} from '../services/fashionData';

interface ColorPaletteThemeCardProps {
  locationName: string;
  weather: WeatherData;
  sensitivity: Sensitivity;
  theme: AtmosphericTheme;
  seasonOverride?: SeasonType;
}

export const ColorPaletteThemeCard: React.FC<ColorPaletteThemeCardProps> = ({
  locationName,
  weather,
  sensitivity,
  theme,
  seasonOverride,
}) => {
  const [copied, setCopied] = useState(false);
  const report = getStructuredStylistReport(locationName, weather, sensitivity, seasonOverride);
  const { palette } = report;

  const handleCopyMarkdown = () => {
    const md = formatStylistReportMarkdown(report);
    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
      <div
        className="rounded-3xl border overflow-hidden shadow-xs transition-colors duration-500"
        style={{
          backgroundColor: theme.cardBg,
          borderColor: theme.borderTint,
          boxShadow:
            theme.weatherEffect === 'snow'
              ? 'inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 12px 28px -14px rgba(15, 35, 66, 0.18)'
              : undefined,
        }}
      >
        {/* Card Header */}
        <div
          className="px-6 py-5 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors duration-500 relative overflow-hidden"
          style={{
            background:
              theme.weatherEffect === 'snow'
                ? `linear-gradient(120deg, ${theme.surfaceTint} 0%, #E4F1FD 55%, #EAF7F5 100%)`
                : theme.surfaceTint,
            borderColor: theme.borderTint,
          }}
        >
          <div className="flex items-center gap-3 relative z-10 min-w-0">
            <div
              className="p-2.5 rounded-xl transition-colors duration-500 shrink-0"
              style={{
                backgroundColor: theme.darkPanelBg,
                color: theme.accentOnDark,
              }}
            >
              <Palette className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                <span className="font-semibold" style={{ color: theme.accentOnLight }}>
                  온도·날씨·계절 컬러 테마
                </span>
                <span aria-hidden="true">·</span>
                <span>{theme.seasonKorean}</span>
                <span aria-hidden="true">·</span>
                <span>{palette.seasonalVibe}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-stone-900 tracking-tight mt-0.5 break-keep">
                🌡️ {locationName} 현재 날씨 &amp; 분위기 팔레트
              </h3>
            </div>
          </div>

          <button
            onClick={handleCopyMarkdown}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-white hover:bg-stone-50 border text-stone-800 transition-all cursor-pointer shadow-2xs shrink-0"
            style={{ borderColor: theme.borderTint }}
            title="스타일리스트 리포트 마크다운 복사"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700">마크다운 복사 완료!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-stone-500" />
                <span>스타일리스트 리포트 복사</span>
              </>
            )}
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6">
          {/* Weather Context & Mood Summary */}
          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-6 border-b text-xs sm:text-sm"
            style={{ borderColor: theme.borderTint }}
          >
            <div
              className="p-4 rounded-2xl border transition-colors duration-500"
              style={{
                backgroundColor: theme.surfaceTint,
                borderColor: theme.borderTint,
              }}
            >
              <span className="text-stone-500 text-xs block mb-1">온도 / 날씨 기준</span>
              <div className="text-stone-900 font-bold text-base sm:text-lg">
                {report.temperature} <span className="text-stone-400">/</span> {report.condition}
              </div>
              <p className="text-stone-600 text-xs mt-1">
                {theme.tempTierKorean} · {theme.weatherMoodKorean} 조건이 반영된 색감입니다.
              </p>
            </div>

            <div
              className="p-4 rounded-2xl border transition-colors duration-500"
              style={{
                backgroundColor: theme.surfaceTint,
                borderColor: theme.borderTint,
              }}
            >
              <span className="text-stone-500 text-xs block mb-1">오늘의 메인 무드</span>
              <div className="text-stone-900 font-bold text-base sm:text-lg">
                {theme.moodTitle}
              </div>
              <p className="text-stone-600 text-xs mt-1 leading-relaxed">
                {theme.moodSubtitle}
              </p>
              <div className="mt-2 text-xs font-semibold" style={{ color: theme.accentOnLight }}>
                무드 키워드: {theme.moodKeywords.join(' · ')}
              </div>
            </div>
          </div>

          {/* Color Palette Display */}
          <div className="pt-6">
            <span className="text-xs font-bold text-stone-500 tracking-wide block mb-4">
              🎨 실시간 날씨 맞춤 컬러 팔레트 (기온 베이스 & 날씨 무드 액센트)
            </span>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* 1. Base Colors (Temperature) */}
              <div
                className="min-w-0 p-4 rounded-2xl border"
                style={{
                  backgroundColor: theme.surfaceTint,
                  borderColor: theme.borderTint,
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold text-stone-800">
                    🎨 Base Color (기온 기준 베이스)
                  </span>
                  <span className="text-xs text-stone-500">전체 실루엣의 60~70%</span>
                </div>

                <div className="space-y-2.5">
                  {palette.baseColors.map((swatch, idx) => (
                    <div
                      key={idx}
                      className="flex flex-wrap items-center justify-between gap-2 p-2.5 bg-white rounded-xl border shadow-2xs"
                      style={{ borderColor: theme.borderTint }}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className="w-10 h-10 rounded-lg shadow-inner border border-black/10 shrink-0"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <div className="min-w-0">
                          <div className="font-bold text-stone-900 text-sm truncate">{swatch.name}</div>
                          <div className="text-xs font-mono text-stone-500">{swatch.hex}</div>
                        </div>
                      </div>
                      <span
                        className="text-xs px-2 py-0.5 rounded font-medium shrink-0"
                        style={{
                          backgroundColor: idx === 0 ? theme.accentSoftBg : '#F5F5F4',
                          color: idx === 0 ? theme.accentOnLight : '#57534E',
                        }}
                      >
                        {idx === 0 ? '추천 메인 베이스' : '보조 베이스'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 2. Accent Colors (Weather Mood) */}
              <div
                className="min-w-0 p-4 rounded-2xl border"
                style={{
                  backgroundColor: theme.surfaceTint,
                  borderColor: theme.borderTint,
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold text-stone-800">
                    🌤️ Accent Color (날씨 무드 포인트)
                  </span>
                  <span className="text-xs text-stone-500">악세서리/레이어드 10~20%</span>
                </div>

                <div className="space-y-2.5">
                  {palette.accentColors.map((swatch, idx) => (
                    <div
                      key={idx}
                      className="flex flex-wrap items-center justify-between gap-2 p-2.5 bg-white rounded-xl border shadow-2xs"
                      style={{ borderColor: theme.borderTint }}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className="w-10 h-10 rounded-lg shadow-inner border border-black/10 shrink-0"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <div className="min-w-0">
                          <div className="font-bold text-stone-900 text-sm truncate">{swatch.name}</div>
                          <div className="text-xs font-mono text-stone-500">{swatch.hex}</div>
                        </div>
                      </div>
                      <span
                        className="text-xs px-2 py-0.5 rounded font-medium shrink-0"
                        style={{
                          backgroundColor: idx === 0 ? theme.accentSoftBg : '#F5F5F4',
                          color: idx === 0 ? theme.accentOnLight : '#57534E',
                        }}
                      >
                        {idx === 0 ? '추천 액센트' : '서브 액센트'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stylist Breakdown */}
          <div className="mt-6 pt-6 border-t" style={{ borderColor: theme.borderTint }}>
            <h4 className="text-sm font-bold text-stone-900 mb-3">
              👔 추천 코디 가이드 (Outfit Stylist Summary)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              {[
                { label: '상의 (Top)', value: report.outfitGuide.top },
                { label: '하의 (Bottom)', value: report.outfitGuide.bottom },
                { label: '아우터 (Outer)', value: report.outfitGuide.outer },
                { label: '신발 & 악세서리', value: report.outfitGuide.shoesAndAccessories },
              ].map((part, i) => (
                <div
                  key={i}
                  className="p-3 rounded-xl border"
                  style={{
                    backgroundColor: theme.surfaceTint,
                    borderColor: theme.borderTint,
                  }}
                >
                  <span className="font-bold text-stone-500 block mb-1">{part.label}</span>
                  <p className="text-stone-800 leading-snug">{part.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* E-Commerce Search Queries Direct Links */}
          <div className="mt-6 pt-6 border-t" style={{ borderColor: theme.borderTint }}>
            <span className="text-xs font-bold text-stone-500 tracking-wide block mb-3">
              🛒 스마트 쇼핑 키워드 & 다이렉트 검색 링크
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {report.shoppingLinks.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl border flex flex-col justify-between"
                  style={{
                    backgroundColor: theme.surfaceTint,
                    borderColor: theme.borderTint,
                  }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-stone-900 text-sm">
                      {idx + 1}. {item.itemName}
                    </span>
                    <span className="text-xs text-stone-500">추천 아이템</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <a
                      href={item.naverUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <span>네이버 쇼핑</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <a
                      href={item.musinsaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 py-2 px-3 text-white rounded-lg text-xs font-semibold transition-opacity hover:opacity-90 cursor-pointer"
                      style={{ backgroundColor: theme.primaryBtnBg }}
                    >
                      <span>무신사</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    {item.twentyNineUrl && (
                      <a
                        href={item.twentyNineUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 py-2 px-3 bg-white hover:bg-stone-50 text-stone-800 border rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                        style={{ borderColor: theme.borderTint }}
                      >
                        <span>29CM</span>
                        <ExternalLink className="w-3 h-3 text-stone-400" />
                      </a>
                    )}
                    {item.wconceptUrl && (
                      <a
                        href={item.wconceptUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 py-2 px-3 bg-white hover:bg-stone-50 text-stone-800 border rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                        style={{ borderColor: theme.borderTint }}
                      >
                        <span>W컨셉</span>
                        <ExternalLink className="w-3 h-3 text-stone-400" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
