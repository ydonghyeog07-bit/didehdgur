import React from 'react';
import { Award, Cpu, CloudSun, Box, ShoppingBag } from 'lucide-react';
import { AtmosphericTheme } from '../types';

interface CreditsSectionProps {
  theme?: AtmosphericTheme;
}

export const CreditsSection: React.FC<CreditsSectionProps> = ({ theme }) => {
  const creditCards = [
    {
      icon: Cpu,
      category: 'AI 활용 내역 (AI Attribution)',
      title: '생성형 AI 스타일링 & 비주얼 에셋',
      items: [
        'Google Gemini (gemini-4-hydrogen): 실시간 날씨 기반 코디 리포트 생성 및 착장 쾌적도 시뮬레이터 연산',
        '생성형 AI 이미지: 온도핏 전용 계절·스타일별 룩북 화보 스틸 8점 직접 기획 및 생성',
        '자체 편집 숏폼 릴스: FFmpeg 기반 세로형(9:16) 코디 숏폼 영상 3편 제작',
      ],
    },
    {
      icon: CloudSun,
      category: '기상 · 위치 데이터 출처',
      title: 'Open-Meteo Weather & Geocoding',
      items: [
        'Open-Meteo Forecast API: 기온, 체감온도, 일교차, 강수확률, 풍속, 습도, 시간대별 예보 및 낮/밤 여부',
        'Open-Meteo Geocoding API & 대한민국 주요 행정구역·동네 좌표 자체 보정 테이블',
        '브라우저 Geolocation API 기반 현재 위치 날씨 자동 조회 지원',
      ],
    },
    {
      icon: Box,
      category: '3D 모델 · 웹 개발 스택',
      title: 'Three.js · React · Tailwind CSS',
      items: [
        '3D 코디 스튜디오: Three.js (WebGLRenderer, GLTFLoader, RoomEnvironment) & 의상 3D 모델 (autumn-look.glb)',
        '성능 최적화: 약 21MB 3D 파일을 초기 로딩에서 분리하여 버튼 클릭 시 온디맨드 로드',
        'UI/UX: React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Noto Sans KR · Plus Jakarta Sans',
      ],
    },
    {
      icon: ShoppingBag,
      category: '커머스 연동 · 고지 사항',
      title: '15개 쇼핑몰 연결 & 할인 예시 고지',
      items: [
        '검색 링크 연결: 무신사, 무신사 스탠다드, 29CM, W컨셉, EQL, KREAM, 유니클로, 지그재그, 에이블리, 스파오, 탑텐몰, 네이버 쇼핑, SSF샵, LF몰, 쿠팡 로켓',
        '할인율·세일 일정 안내 고지: 화면에 표기된 "최대 80% 할인" 등 행사 문구는 각 플랫폼의 시즌 프로모션 예시입니다.',
        '실제 판매 가격, 재고, 쿠폰 적용 여부는 연결된 외부 쇼핑몰 페이지에서 최종 확인하시기 바랍니다.',
      ],
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div
        className="rounded-3xl border p-5 sm:p-7 shadow-xs transition-colors duration-500"
        style={{
          backgroundColor: theme?.cardBg || '#FAF6EE',
          borderColor: theme?.borderTint || '#E7E5E4',
        }}
      >
        <div
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 border-b mb-6"
          style={{ borderColor: theme?.borderTint || '#E7E5E4' }}
        >
          <div className="min-w-0">
            <div
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide"
              style={{ color: theme?.accentOnLight || '#78716C' }}
            >
              <Award className="w-4 h-4 shrink-0" />
              <span>Transparent AI &amp; Open Data Credits</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 tracking-tight mt-1 break-keep">
              Credits · AI 사용 내역 및 데이터·에셋 출처
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">
              본 서비스에 활용된 생성형 AI 모델, 오픈 기상 데이터 API, 자체 제작 숏폼·이미지 및 외부 쇼핑몰 연동 기준을 투명하게 밝힙니다.
            </p>
          </div>

          <span
            className="text-xs font-bold px-3 py-1.5 rounded-lg border shrink-0 self-start sm:self-auto"
            style={{
              backgroundColor: theme?.surfaceTint || '#F5F5F4',
              borderColor: theme?.borderTint || '#E7E5E4',
              color: theme?.accentOnLight || '#44403C',
            }}
          >
            OndoFit (온도핏) Project Credits
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {creditCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="min-w-0 p-4 sm:p-5 rounded-2xl border flex flex-col gap-3"
                style={{
                  backgroundColor: theme?.surfaceTint || '#FAFAF9',
                  borderColor: theme?.borderTint || '#E7E5E4',
                }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="p-2.5 rounded-xl shrink-0"
                    style={{
                      backgroundColor: theme?.darkPanelBg || '#1C1917',
                      color: theme?.accentOnDark || '#FCD34D',
                    }}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span
                      className="text-[11px] font-bold block"
                      style={{ color: theme?.accentOnLight || '#78716C' }}
                    >
                      {card.category}
                    </span>
                    <h3 className="text-sm sm:text-base font-extrabold text-stone-900 mt-0.5 break-keep">
                      {card.title}
                    </h3>
                  </div>
                </div>

                <ul className="space-y-1.5 text-xs text-stone-700 leading-relaxed pl-1">
                  {card.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                        style={{ backgroundColor: theme?.accentOnLight || '#78716C' }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
