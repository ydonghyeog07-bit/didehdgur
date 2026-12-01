import React, { useRef, useState } from 'react';
import {
  Film,
  Play,
  Pause,
  ShoppingCart,
  Image as ImageIcon,
  Thermometer,
  Sparkles,
  X,
  Maximize2,
} from 'lucide-react';
import { AtmosphericTheme, OutfitItem } from '../types';
import { createShoppingLinks } from '../services/fashionData';

interface ShortFormLookbookSectionProps {
  theme?: AtmosphericTheme;
  locationName: string;
  onSelectItemForShopping: (item: OutfitItem) => void;
}

interface ShortFormReel {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  tempTag: string;
  seasonLabel: string;
  videoSrc: string;
  posterSrc: string;
  durationSec: string;
  outfitSummary: string;
  searchKeyword: string;
  recommendedMaterial: string;
  estimatedPrice: string;
}

interface CustomStillLook {
  id: string;
  title: string;
  tempLabel: string;
  caption: string;
  imageSrc: string;
  promptNote: string;
}

const SHORT_FORM_REELS: ShortFormReel[] = [
  {
    id: 'reel-winter-puffer',
    indexLabel: 'SHORT-FORM 01',
    title: '한파 2℃ 서울 시티보이 덕다운 숏패딩 룩',
    subtitle: '칼바람을 막는 하이넥 덕다운 푸퍼 + 캐시미어 터틀넥 & 머플러 레이어드',
    tempTag: '-3℃ ~ 4℃ 한겨울 추천',
    seasonLabel: '자체 제작 AI 숏폼 · 01',
    videoSrc: `${import.meta.env.BASE_URL}reels/reel_winter_puffer.mp4`,
    posterSrc: `${import.meta.env.BASE_URL}images/lookbook_winter_puffer.jpg`,
    durationSec: '0:04',
    outfitSummary: '덕다운 숏패딩 · 캐시미어 니트 · 기모 울 슬랙스',
    searchKeyword: '하이넥 덕다운 숏패딩',
    recommendedMaterial: '덕다운 80:20 · 울 캐시미어',
    estimatedPrice: '119,000원 ~ 290,000원',
  },
  {
    id: 'reel-seoul-gorpcore',
    indexLabel: 'SHORT-FORM 02',
    title: '일교차 12℃ 성수동 고프코어 쉘 자켓 룩',
    subtitle: '도심 강풍과 갑작스런 소나기에 강한 방수 쉘 자켓 & 파라슈트 카고 팬츠',
    tempTag: '9℃ ~ 16℃ 환절기 추천',
    seasonLabel: '자체 제작 AI 숏폼 · 02',
    videoSrc: `${import.meta.env.BASE_URL}reels/reel_seoul_gorpcore.mp4`,
    posterSrc: `${import.meta.env.BASE_URL}images/lookbook_gorpcore_seoul.jpg`,
    durationSec: '0:04',
    outfitSummary: '3L 고프코어 쉘 자켓 · 파라슈트 카고 · 트레일 스니커즈',
    searchKeyword: '고프코어 쉘 바람막이',
    recommendedMaterial: '3레이어 방풍 발수 나일론',
    estimatedPrice: '89,000원 ~ 340,000원',
  },
  {
    id: 'reel-hannam-date',
    indexLabel: 'SHORT-FORM 03',
    title: '포근한 18℃ 한남동 톤온톤 부클 데이트 룩',
    subtitle: '실내 카페와 야외 산책길에서 모두 자연스럽게 어우러지는 아이보리 레이어드',
    tempTag: '15℃ ~ 20℃ 봄·가을 추천',
    seasonLabel: '자체 제작 AI 숏폼 · 03',
    videoSrc: `${import.meta.env.BASE_URL}reels/reel_hannam_date.mp4`,
    posterSrc: `${import.meta.env.BASE_URL}images/lookbook_hannam_date.jpg`,
    durationSec: '0:04',
    outfitSummary: '부클레 크롭 가디건 · 플리츠 롱 스커트 · 레더 호보백',
    searchKeyword: '부클 투웨이 니트 가디건',
    recommendedMaterial: '알파카 울 혼방 부클레',
    estimatedPrice: '69,000원 ~ 190,000원',
  },
];

const CUSTOM_STILL_LOOKS: CustomStillLook[] = [
  {
    id: 'still-1',
    title: '늦가을 어반 레이어드 에디토리얼',
    tempLabel: '12℃ ~ 16℃',
    caption: '따뜻한 햇살과 어우러지는 뉴트럴 아우터 믹스',
    imageSrc: `${import.meta.env.BASE_URL}images/hero_fashion_weather.jpg`,
    promptNote: '자체 기획 · 생성 AI 패션 에디토리얼 스틸 #01',
  },
  {
    id: 'still-2',
    title: '딥 윈터 캐시미어 발마칸 코트',
    tempLabel: '5℃ 이하',
    caption: '찬바람을 가려주는 롱 발마칸 실루엣과 머플러 포인트',
    imageSrc: `${import.meta.env.BASE_URL}images/outfit_warm_coat.jpg`,
    promptNote: '자체 기획 · 생성 AI 패션 에디토리얼 스틸 #02',
  },
  {
    id: 'still-3',
    title: '성수 워크웨어 · 데님 셋업 스틸',
    tempLabel: '12℃ ~ 18℃',
    caption: '탄탄한 캔버스 워크자켓과 와이드 생지 데님 조합',
    imageSrc: `${import.meta.env.BASE_URL}images/outfit_casual_layer.jpg`,
    promptNote: '자체 기획 · 생성 AI 패션 에디토리얼 스틸 #03',
  },
  {
    id: 'still-4',
    title: '썸머 프렌치 린넨 브리즈',
    tempLabel: '25℃ 이상',
    caption: '통기성 린넨 셔츠와 에크루 버뮤다 쇼츠 청량 룩',
    imageSrc: `${import.meta.env.BASE_URL}images/outfit_cool_linen.jpg`,
    promptNote: '자체 기획 · 생성 AI 패션 에디토리얼 스틸 #04',
  },
];

export const ShortFormLookbookSection: React.FC<ShortFormLookbookSectionProps> = ({
  theme,
  locationName,
  onSelectItemForShopping,
}) => {
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const [playingMap, setPlayingMap] = useState<Record<string, boolean>>({});
  const [progressMap, setProgressMap] = useState<Record<string, number>>({});
  const [failedMedia, setFailedMedia] = useState<Record<string, boolean>>({});
  const [lightboxStill, setLightboxStill] = useState<CustomStillLook | null>(null);

  const togglePlay = (reelId: string) => {
    const video = videoRefs.current[reelId];
    if (!video) return;

    if (video.paused) {
      // Pause other active reels for clean playback focus
      Object.entries(videoRefs.current).forEach(([id, v]) => {
        if (id !== reelId && v && !v.paused) {
          v.pause();
          setPlayingMap((prev) => ({ ...prev, [id]: false }));
        }
      });
      video.play().catch(() => {
        setPlayingMap((prev) => ({ ...prev, [reelId]: false }));
      });
      setPlayingMap((prev) => ({ ...prev, [reelId]: true }));
    } else {
      video.pause();
      setPlayingMap((prev) => ({ ...prev, [reelId]: false }));
    }
  };

  const handleOpenReelShopping = (reel: ShortFormReel) => {
    onSelectItemForShopping({
      id: `lookbook-${reel.id}`,
      category: 'outer',
      categoryLabel: `숏폼 추천 · ${reel.tempTag}`,
      name: reel.title,
      recommendedMaterial: reel.recommendedMaterial,
      tempSuitability: reel.tempTag,
      whyItFits: reel.subtitle,
      estimatedPrice: reel.estimatedPrice,
      shoppingLinks: createShoppingLinks(reel.searchKeyword),
    });
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Section Heading */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div className="min-w-0">
          <div
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide"
            style={{ color: theme?.accentOnLight || '#78716C' }}
          >
            <Film className="w-3.5 h-3.5 shrink-0" />
            <span>{locationName} 기온 연동 · 자체 제작 숏폼 릴스 3편 &amp; 커스텀 화보 4점</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 tracking-tight mt-1 break-keep">
            온도핏 커스텀 숏폼 · AI 패션 룩북 갤러리
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">
            날씨 구간별로 직접 기획·제작한 세로형 숏폼 코디 릴스 3편과 화보 스틸컷을 감상하고,
            마음에 드는 착장의 15개 쇼핑몰 검색 링크를 바로 열어보세요.
          </p>
        </div>

        <div className="text-xs text-stone-600 flex items-center gap-2 shrink-0">
          <Sparkles className="w-3.5 h-3.5 shrink-0" style={{ color: theme?.accentOnLight || '#78716C' }} />
          <span>직접 제작 숏폼 3편 · 화보 4점 수록</span>
        </div>
      </div>

      {/* 3 Playable Vertical Short-Form Reels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {SHORT_FORM_REELS.map((reel) => {
          const isPlaying = Boolean(playingMap[reel.id]);
          const progress = progressMap[reel.id] ?? 0;
          const isBroken = Boolean(failedMedia[reel.id]);

          return (
            <article
              key={reel.id}
              className="min-w-0 rounded-2xl border overflow-hidden shadow-xs flex flex-col justify-between transition-colors duration-500"
              style={{
                backgroundColor: theme?.cardBg || '#FAF6EE',
                borderColor: theme?.borderTint || '#E7E5E4',
              }}
            >
              {/* 9:16 Vertical Short-Form Stage */}
              <div className="relative aspect-[3/4] bg-stone-900 overflow-hidden group">
                {isBroken ? (
                  <img
                    src={reel.posterSrc}
                    alt={reel.title}
                    onError={() =>
                      setFailedMedia((prev) => ({ ...prev, [`${reel.id}-img`]: true }))
                    }
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <video
                    ref={(el) => {
                      videoRefs.current[reel.id] = el;
                    }}
                    src={reel.videoSrc}
                    poster={reel.posterSrc}
                    playsInline
                    muted
                    loop
                    preload="metadata"
                    onTimeUpdate={(e) => {
                      const el = e.currentTarget;
                      if (el.duration > 0) {
                        setProgressMap((prev) => ({
                          ...prev,
                          [reel.id]: Math.round((el.currentTime / el.duration) * 100),
                        }));
                      }
                    }}
                    onError={() =>
                      setFailedMedia((prev) => ({ ...prev, [reel.id]: true }))
                    }
                    onClick={() => togglePlay(reel.id)}
                    className="w-full h-full object-cover object-top cursor-pointer"
                  />
                )}

                {/* Top Reel Header Bar */}
                <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-2 pointer-events-none">
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-black/70 text-white border border-white/15">
                    {reel.indexLabel}
                  </span>
                  <span className="px-2 py-1 rounded-md text-[11px] font-mono font-semibold bg-black/70 text-stone-200 border border-white/15">
                    {reel.durationSec}
                  </span>
                </div>

                {/* Center Play/Pause Overlay Button */}
                <button
                  onClick={() => togglePlay(reel.id)}
                  aria-label={isPlaying ? `${reel.title} 일시정지` : `${reel.title} 재생`}
                  className={`absolute inset-0 flex items-center justify-center transition-opacity cursor-pointer ${
                    isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'
                  }`}
                >
                  <span className="w-12 h-12 rounded-full bg-black/70 border border-white/25 text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
                    {isPlaying ? (
                      <Pause className="w-5 h-5" />
                    ) : (
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    )}
                  </span>
                </button>

                {/* Bottom Overlay Metadata & Reel Progress */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-4 pt-10 text-white pointer-events-none">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                    <Thermometer className="w-3.5 h-3.5 shrink-0" />
                    <span>{reel.tempTag}</span>
                  </div>
                  <h3 className="text-base font-bold leading-snug mt-1 break-keep">
                    {reel.title}
                  </h3>
                  <p className="text-xs text-stone-200 mt-1 line-clamp-2 leading-relaxed">
                    {reel.subtitle}
                  </p>

                  {/* Playback progress bar */}
                  <div className="mt-3 h-1 w-full rounded-full bg-white/25 overflow-hidden">
                    <div
                      className="h-full bg-amber-300 transition-all duration-150"
                      style={{ width: `${Math.max(isPlaying ? 4 : 0, progress)}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Card Bottom Action */}
              <div className="p-4 flex flex-col gap-3">
                <div className="text-xs text-stone-600 leading-snug">
                  <span className="font-bold text-stone-900 block mb-0.5">
                    {reel.seasonLabel}
                  </span>
                  <span>{reel.outfitSummary}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => togglePlay(reel.id)}
                    className="px-3 py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5"
                    style={{
                      backgroundColor: theme?.surfaceTint || '#F5F5F4',
                      borderColor: theme?.borderTint || '#E7E5E4',
                      color: '#1C1917',
                    }}
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{isPlaying ? '정지' : '숏폼 재생'}</span>
                  </button>

                  <button
                    onClick={() => handleOpenReelShopping(reel)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold text-white transition-opacity hover:opacity-90 cursor-pointer whitespace-nowrap"
                    style={{ backgroundColor: theme?.primaryBtnBg || '#1C1917' }}
                  >
                    <ShoppingCart className="w-3.5 h-3.5 shrink-0" />
                    <span>이 룩 구매처 보기</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* 4 Custom Still Editorial Cards */}
      <div
        className="mt-6 rounded-2xl border p-5 transition-colors duration-500"
        style={{
          backgroundColor: theme?.cardBg || '#FAF6EE',
          borderColor: theme?.borderTint || '#E7E5E4',
        }}
      >
        <div
          className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b mb-4"
          style={{ borderColor: theme?.borderTint || '#E7E5E4' }}
        >
          <div className="flex items-center gap-2">
            <ImageIcon
              className="w-4 h-4 shrink-0"
              style={{ color: theme?.accentOnLight || '#44403C' }}
            />
            <h3 className="text-sm sm:text-base font-extrabold text-stone-900">
              커스텀 제작 계절별 에디토리얼 룩북 (4점)
            </h3>
          </div>
          <span className="text-xs text-stone-500">
            이미지를 클릭하면 크게 감상할 수 있습니다
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {CUSTOM_STILL_LOOKS.map((still) => (
            <button
              key={still.id}
              onClick={() => setLightboxStill(still)}
              className="min-w-0 text-left rounded-xl border overflow-hidden group cursor-pointer transition-all hover:shadow-sm bg-white flex flex-col"
              style={{ borderColor: theme?.borderTint || '#E7E5E4' }}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-200">
                {failedMedia[still.id] ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-3 text-center bg-stone-800 text-white">
                    <ImageIcon className="w-6 h-6 mb-1 opacity-75" />
                    <span className="text-xs font-semibold">{still.tempLabel}</span>
                  </div>
                ) : (
                  <img
                    src={still.imageSrc}
                    alt={still.title}
                    loading="lazy"
                    onError={() =>
                      setFailedMedia((prev) => ({ ...prev, [still.id]: true }))
                    }
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                )}
                <span className="absolute top-2 right-2 p-1.5 rounded-md bg-black/60 text-white opacity-85 group-hover:opacity-100">
                  <Maximize2 className="w-3 h-3" />
                </span>
              </div>
              <div className="p-3 flex-1 flex flex-col justify-between">
                <div>
                  <span
                    className="text-[11px] font-bold block"
                    style={{ color: theme?.accentOnLight || '#78716C' }}
                  >
                    {still.tempLabel}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-stone-900 mt-0.5 leading-snug break-keep">
                    {still.title}
                  </h4>
                </div>
                <p className="text-[11px] text-stone-500 mt-1.5 leading-snug">
                  {still.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Still Lightbox Modal */}
      {lightboxStill && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxStill(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-stone-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-stone-200 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="text-xs font-bold text-stone-500 block">
                  {lightboxStill.promptNote} · {lightboxStill.tempLabel}
                </span>
                <h4 className="text-base font-extrabold text-stone-900 truncate">
                  {lightboxStill.title}
                </h4>
              </div>
              <button
                onClick={() => setLightboxStill(null)}
                className="p-1.5 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-100 cursor-pointer shrink-0"
                aria-label="이미지 미리보기 닫기"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-stone-950 max-h-[65vh] overflow-hidden flex items-center justify-center">
              <img
                src={lightboxStill.imageSrc}
                alt={lightboxStill.title}
                className="w-full h-full max-h-[65vh] object-contain"
              />
            </div>
            <div className="px-5 py-3.5 bg-stone-50 text-xs text-stone-600 flex flex-wrap items-center justify-between gap-2">
              <span>{lightboxStill.caption}</span>
              <span className="font-semibold text-stone-800">OndoFit AI Lookbook Asset</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
