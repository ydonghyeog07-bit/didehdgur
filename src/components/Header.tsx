import React from 'react';
import { RotateCw } from 'lucide-react';
import { AtmosphericTheme } from '../types';

interface HeaderProps {
  onRefresh: () => void;
  isLoading: boolean;
  activeTab: string;
  onTabChange: (tab: string) => void;
  theme?: AtmosphericTheme;
}

export const Header: React.FC<HeaderProps> = ({
  onRefresh,
  isLoading,
  activeTab,
  onTabChange,
  theme,
}) => {
  return (
    <header
      className="sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-500"
      style={{
        backgroundColor: theme ? `${theme.pageBg}E8` : 'rgba(255,255,255,0.9)',
        borderColor: theme?.borderTint || '#E7E5E4',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3 md:gap-6">
        {/* Zone 1: Brand Wordmark (Single text element) */}
        <button
          onClick={() => onTabChange('palette')}
          className="text-left group flex items-center gap-2 cursor-pointer focus:outline-none whitespace-nowrap shrink-0"
        >
          <span className="font-extrabold text-lg sm:text-xl tracking-tight text-stone-900 group-hover:opacity-75 transition-opacity">
            OndoFit <span className="text-stone-500 font-semibold text-sm">온도핏</span>
          </span>
        </button>

        {/* Zone 2: Single-line Text Navigation Links */}
        <nav className="hidden lg:flex items-center gap-5 text-sm font-medium text-stone-600">
          {[
            { id: 'palette', label: '컬러 & 분위기' },
            { id: 'outfits', label: '오늘의 추천 코디' },
            { id: 'lookbook', label: '숏폼 · 룩북' },
            { id: 'outfit-3d', label: '3D 코디 뷰' },
            { id: 'simulator', label: '체감 체커' },
            { id: 'ai-stylist', label: 'AI 스타일리스트' },
            { id: 'credits', label: 'Credits' },
          ].map((nav) => {
            const isActive = activeTab === nav.id;
            return (
              <button
                key={nav.id}
                onClick={() => onTabChange(nav.id)}
                className="whitespace-nowrap shrink-0 transition-colors cursor-pointer py-1 border-b-2"
                style={{
                  borderColor: isActive ? theme?.accentOnLight || '#1C1917' : 'transparent',
                  color: isActive ? '#0C0A09' : undefined,
                  fontWeight: isActive ? 600 : 500,
                }}
              >
                {nav.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onRefresh}
            disabled={isLoading}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 disabled:opacity-50 cursor-pointer border"
            style={{
              backgroundColor: theme?.accentSoftBg || '#F5F5F4',
              color: theme?.accentOnLight || '#292524',
              borderColor: theme?.borderTint || '#E7E5E4',
            }}
            title="실시간 날씨 새로고침"
          >
            <RotateCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>날씨 새로고침</span>
          </button>
        </div>
      </div>
    </header>
  );
};
