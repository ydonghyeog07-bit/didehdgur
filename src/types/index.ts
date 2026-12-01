export type Sensitivity = 'cold' | 'normal' | 'heat';

export type StyleCategory =
  | 'minimal'
  | 'gorpcore'
  | 'workwear'
  | 'cityboy'
  | 'date'
  | 'street';

export type PriceTier = 'all' | 'budget' | 'mid' | 'premium';

export type SeasonType = 'spring' | 'summer' | 'autumn' | 'late_autumn' | 'winter';

export interface WeatherData {
  temp: number;
  feelsLike: number;
  minTemp: number;
  maxTemp: number;
  tempDiff: number; // 일교차
  condition: string;
  conditionCode: number;
  pop: number; // 강수확률 (%)
  precipitation: number; // 강수량 (mm)
  humidity: number; // 습도 (%)
  windSpeed: number; // 풍속 (m/s)
  uvIndex?: number;
  isDaytime: boolean;
  hourly: Array<{
    time: string;
    hour: number;
    temp: number;
    feelsLike: number;
    pop: number;
    condition: string;
  }>;
}

export interface LocationInfo {
  name: string;
  district: string;
  displayName: string;
  lat: number;
  lon: number;
}

export interface MallDiscountInfo {
  mallName: string;
  isActiveNow: boolean;
  activeStatusLabel: string;
  eventName: string;
  discountRate: string;
  schedulePeriod: string;
  tip: string;
}

export interface ShoppingMallLink {
  mallName: string;
  url: string;
  badge?: string;
  group: 'select' | 'spa' | 'dept';
  discountInfo?: MallDiscountInfo;
}

export interface PriceTierVariant {
  tier: 'budget' | 'mid' | 'premium';
  tierLabel: string;
  itemName: string;
  brandHint: string;
  priceText: string;
  searchKeyword: string;
}

export interface OutfitItem {
  id: string;
  category: 'outer' | 'top' | 'bottom' | 'shoes' | 'accessory';
  categoryLabel: string;
  name: string;
  recommendedMaterial: string;
  tempSuitability: string;
  whyItFits: string;
  estimatedPrice: string;
  tierVariants?: {
    budget: PriceTierVariant;
    mid: PriceTierVariant;
    premium: PriceTierVariant;
  };
  shoppingLinks: ShoppingMallLink[];
}

export interface OutfitCoordination {
  id: string;
  styleCategory: StyleCategory;
  categoryName: string;
  trendTag: string;
  isHotTrend: boolean;
  trendWhyPopular: string;
  title: string;
  subtitle: string;
  tempRangeText: string;
  targetTemp: string;
  thermalVerdict: {
    comfortRating: 'PERFECT' | 'NEED_OUTER' | 'LIGHT_LAYER' | 'COOL_DOWN';
    summary: string;
    morningFeel: string;
    afternoonFeel: string;
    eveningFeel: string;
  };
  image: string;
  items: OutfitItem[];
}

export interface OutfitSimulationResult {
  verdict: string;
  status: 'PERFECT' | 'SLIGHTLY_COLD' | 'TOO_COLD' | 'SLIGHTLY_HOT' | 'TOO_HOT';
  score: number;
  morningFeel: string;
  afternoonFeel: string;
  eveningFeel: string;
  improvementTip: string;
  fallback?: boolean;
}

export interface ColorSwatch {
  hex: string;
  name: string;
}

export interface ColorPaletteTheme {
  baseColors: ColorSwatch[];
  accentColors: ColorSwatch[];
  selectedBase: ColorSwatch;
  selectedAccent: ColorSwatch;
  seasonalVibe: string;
  mainMood: string;
}

export interface AtmosphericTheme {
  id: string;
  season: SeasonType;
  seasonKorean: string;
  seasonalVibe: string;
  weatherMoodType: 'sunny' | 'cloudy_rainy' | 'snowy';
  weatherMoodKorean: string;
  tempTierKorean: string;
  moodTitle: string;
  moodSubtitle: string;
  moodKeywords: string[];
  // Color Tokens (60-30-10 WCAG AA checked)
  pageBg: string;          // 60% atmospheric canvas
  cardBg: string;          // tinted card surface (avoids stark pure white)
  heroGradientFrom: string;
  heroGradientMid: string;
  heroGradientTo: string;
  surfaceTint: string;     // subtle card inner surface
  borderTint: string;      // hairline border
  darkPanelBg: string;     // deep atmospheric focal panel
  darkPanelBorder: string;
  darkPanelSubtle: string;
  accentOnLight: string;   // high-contrast accent on light bg
  accentOnDark: string;    // high-contrast accent on dark panel
  accentSoftBg: string;    // soft highlight background on light
  primaryBtnBg: string;
  primaryBtnHover: string;
  glowColor: string;       // subtle radial atmosphere glow
  secondaryGlowColor: string;
  seasonalTextureCue: string;
  heroIsDark: boolean;
  heroTextPrimary: string;
  heroTextSecondary: string;
  heroAccentText: string;
  weatherEffect: 'snow' | 'rain' | 'leaves' | 'petals' | 'sunbeams';
  isDaytime: boolean;
  baseSwatch: ColorSwatch;
  accentSwatch: ColorSwatch;
}

export interface StructuredStylistReport {
  location: string;
  temperature: string;
  condition: string;
  mainMood: string;
  palette: ColorPaletteTheme;
  outfitGuide: {
    concept: string;
    top: string;
    bottom: string;
    outer: string;
    shoesAndAccessories: string;
  };
  shoppingLinks: Array<{
    itemName: string;
    naverUrl: string;
    musinsaUrl: string;
    wconceptUrl: string;
    twentyNineUrl: string;
  }>;
}
