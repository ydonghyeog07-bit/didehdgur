import {
  AtmosphericTheme,
  ColorPaletteTheme,
  ColorSwatch,
  MallDiscountInfo,
  OutfitCoordination,
  OutfitSimulationResult,
  PriceTierVariant,
  SeasonType,
  Sensitivity,
  ShoppingMallLink,
  StructuredStylistReport,
  WeatherData,
} from '../types';

const BASE_URL =
  typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL
    ? import.meta.env.BASE_URL
    : '/';

export const OUTFIT_IMAGES = {
  hero: `${BASE_URL}images/hero_fashion_weather.jpg`,
  casualLayer: `${BASE_URL}images/outfit_casual_layer.jpg`,
  warmCoat: `${BASE_URL}images/outfit_warm_coat.jpg`,
  coolLinen: `${BASE_URL}images/outfit_cool_linen.jpg`,
  winterPuffer: `${BASE_URL}images/lookbook_winter_puffer.jpg`,
  gorpcoreSeoul: `${BASE_URL}images/lookbook_gorpcore_seoul.jpg`,
  hannamDate: `${BASE_URL}images/lookbook_hannam_date.jpg`,
  studio3dPreview: `${BASE_URL}images/studio_3d_preview.jpg`,
};

interface MallScheduleRule {
  mallName: string;
  regularEventName: string;
  regularRate: string;
  schedulePeriod: string;
  regularTip: string;
  seasons: Array<{
    check: (month: number, day: number) => boolean;
    eventName: string;
    discountRate: string;
    tip: string;
  }>;
}

const MALL_DISCOUNT_RULES: MallScheduleRule[] = [
  {
    mallName: '무신사',
    regularEventName: '무신사 무진장 블랙프라이데이',
    regularRate: '최대 80%',
    schedulePeriod: '6월(여름) · 11월 중순~12월 초(겨울)',
    regularTip: '오전 10시·저녁 8시 선착순 쿠폰 및 아우터 특가 라이브 확인',
    seasons: [
      {
        check: (m, d) => (m === 11 && d >= 14) || (m === 12 && d <= 4),
        eventName: '무신사 무진장 겨울 블랙프라이데이',
        discountRate: '최대 80% + 무진장 쿠폰',
        tip: '연중 최대 아우터·니트 빅세일 기간! 장바구니 쿠폰 중복 적용 권장',
      },
      {
        check: (m, d) => m === 6 && d >= 12,
        eventName: '무신사 무진장 여름 블랙프라이데이',
        discountRate: '최대 80% + 데일리 쿠폰',
        tip: '여름 티셔츠·반바지·스니커즈 연중 최저가 시즌',
      },
      {
        check: (m, d) => (m === 1 && d <= 25) || (m === 7 && d <= 25),
        eventName: '무신사 시즌오프 파이널 세일',
        discountRate: '최대 70%',
        tip: '재고 소진 전 인기 브랜드 시즌 마감 할인 활용',
      },
      {
        check: (m) => m === 3 || m === 9,
        eventName: '무신사 2030 아우터·신상 위크',
        discountRate: '최대 50% + 15% 쿠폰',
        tip: '환절기 신상 브랜드 프리오더/얼리버드 혜택',
      },
    ],
  },
  {
    mallName: '무신사 스탠다드',
    regularEventName: '무진장 & 스탠다드 슈퍼세일',
    regularRate: '최대 70%',
    schedulePeriod: '6월 · 11월 중순~12월 초 · 3/9월 슈퍼세일',
    regularTip: '코트·니트·슬랙스 2장 이상 묶음 구매 시 추가 할인',
    seasons: [
      {
        check: (m, d) => (m === 11 && d >= 14) || (m === 12 && d <= 4),
        eventName: '무신사 스탠다드 무진장 블프 특가',
        discountRate: '최대 70% + 묶음 추가할인',
        tip: '캐시미어 코트·기모 슬랙스·히트탠다드 핵심 특가 진행 중',
      },
      {
        check: (m) => m === 6 || m === 9 || m === 3,
        eventName: '스탠다드 슈퍼세일 위크',
        discountRate: '최대 60%',
        tip: '기본템 다량 구매 시 가장 유리한 기간',
      },
    ],
  },
  {
    mallName: '29CM',
    regularEventName: '이구위크 (29WEEK)',
    regularRate: '최대 70~80%',
    schedulePeriod: '5월 · 11월 초~말 (블프 앙코르 포함)',
    regularTip: '매주 월·수 브랜드 입점/단독 쿠폰(최대 29%) 확인',
    seasons: [
      {
        check: (m, d) => m === 11 || (m === 12 && d <= 5),
        eventName: '29CM 이구위크 · 윈터 블랙프라이데이',
        discountRate: '최대 80% + 29% 쿠폰팩',
        tip: '던스트·렉토·아모멘토 등 감성 디자이너 아우터 단독 특가 진행',
      },
      {
        check: (m) => m === 5 || m === 6,
        eventName: '상반기 이구위크 (29WEEK)',
        discountRate: '최대 75% + 랜덤 쿠폰',
        tip: '봄/여름 디자이너 브랜드 상반기 최대 세일',
      },
    ],
  },
  {
    mallName: 'W컨셉',
    regularEventName: '더블유위크 (W-WEEK)',
    regularRate: '최대 80%',
    schedulePeriod: '5월 · 11월 중순~말 · 1/7월 시즌오프',
    regularTip: '더블유위크 전용 15~20% 더블 쿠폰팩 적용 가능',
    seasons: [
      {
        check: (m, d) => m === 11 || (m === 12 && d <= 5),
        eventName: 'W컨셉 블랙프라이데이 · 더블유위크',
        discountRate: '최대 80% + 더블 쿠폰',
        tip: '컨템포러리 코트·니트 릴레이 특가 및 브랜드관 추가 할인',
      },
      {
        check: (m) => m === 5 || m === 6 || m === 1 || m === 7,
        eventName: 'W컨셉 시즌오프 · 더블유위크',
        discountRate: '최대 70~75%',
        tip: '디자이너 여성/유니섹스 시즌 마감 할인',
      },
    ],
  },
  {
    mallName: 'EQL',
    regularEventName: 'EQL 블랙프라이데이 & 시즌오프',
    regularRate: '최대 60~70%',
    schedulePeriod: '11월 하순(블프) · 12~1월/6~7월 시즌오프',
    regularTip: '한섬 계열 및 신진 디자이너 아우터 추가 10~15% 쿠폰',
    seasons: [
      {
        check: (m, d) => (m === 11 && d >= 15) || m === 12 || m === 1,
        eventName: 'EQL 블랙프라이데이 · 윈터 시즌오프',
        discountRate: '최대 70% + 아우터 쿠폰',
        tip: '포터리·인사일런스 등 2030 인기 브랜드 겨울 아우터 세일',
      },
    ],
  },
  {
    mallName: '크림 (KREAM)',
    regularEventName: 'KREAM 블랙프라이데이 & 드롭',
    regularRate: '최대 50% + 수수료 할인',
    schedulePeriod: '11월 하순(블프) · 매월 크림데이',
    regularTip: '인기 스니커즈·고프코어 쉘 자켓 즉시구매가 & 카드사 할인 비교',
    seasons: [
      {
        check: (m, d) => (m === 11 && d >= 15) || (m === 12 && d <= 5),
        eventName: 'KREAM 블랙프라이데이 위크',
        discountRate: '최대 50% + 카드/수수료 할인',
        tip: '노스페이스·아크테릭스·살로몬 등 겨울 인기템 리셀/공식몰 특가',
      },
    ],
  },
  {
    mallName: '유니클로',
    regularEventName: '유니클로 감사제 (여름·겨울)',
    regularRate: '최대 30~40%',
    schedulePeriod: '5월 말~6월 초(여름) · 11월 하순(겨울) · 매주 금 리미티드',
    regularTip: '금요일마다 바뀌는 리미티드 오퍼와 감사제 사은품·히트텍 특가 확인',
    seasons: [
      {
        check: (m, d) => (m === 11 && d >= 18) || (m === 12 && d <= 5),
        eventName: '유니클로 겨울 감사제',
        discountRate: '핵심 겨울템 최대 30~40%',
        tip: '히트텍·경량패딩·메리노/캐시미어 니트 연중 최저가 감사제',
      },
      {
        check: (m) => m === 5 || m === 6,
        eventName: '유니클로 여름 감사제',
        discountRate: '에어리즘·린넨 최대 30~40%',
        tip: '여름 기능성 기본템 연중 대표 세일 기간',
      },
    ],
  },
  {
    mallName: '지그재그',
    regularEventName: '직잭세일 블랙프라이데이',
    regularRate: '최대 85%',
    schedulePeriod: '3월 · 6월 · 9월 · 11월(블프) 분기별 직잭세일',
    regularTip: '첫 구매/등급 쿠폰 및 매일 정오 릴레이 쿠폰팩 발급',
    seasons: [
      {
        check: (m, d) => (m === 11 && d >= 14) || (m === 12 && d <= 3),
        eventName: '지그재그 직잭세일 블랙프라이데이',
        discountRate: '최대 85% + 무제한 쿠폰팩',
        tip: '연말 데일리 니트·코트·패딩 최대 85% 직잭 특가 진행 중',
      },
      {
        check: (m) => m === 3 || m === 6 || m === 9,
        eventName: '지그재그 시즌 직잭세일',
        discountRate: '최대 80%',
        tip: '계절 전환 직잭 빅세일 기간',
      },
    ],
  },
  {
    mallName: '에이블리',
    regularEventName: '에이블리 블랙프라이데이·메가세일',
    regularRate: '최대 80%',
    schedulePeriod: '분기별 메가세일(3/6/9/12월) · 11월 블프',
    regularTip: '전 상품 무료배송 + 최대 20~25% 장바구니 쿠폰 중복 적용',
    seasons: [
      {
        check: (m) => m === 11 || m === 12,
        eventName: '에이블리 블랙프라이데이 · 윈터 페스타',
        discountRate: '최대 80% + 전 품목 쿠폰팩',
        tip: '가성비 겨울 아우터·부츠·머플러 무료배송 + 릴레이 할인',
      },
    ],
  },
  {
    mallName: '스파오 (SPAO)',
    regularEventName: '스파오 데이 & 블랙프라이데이',
    regularRate: '최대 60%',
    schedulePeriod: '5월(스파오 데이) · 11월(블프/아우터 대전)',
    regularTip: '푸퍼 숏패딩·발열 내의 2개 구매 시 다다익선 추가 할인',
    seasons: [
      {
        check: (m) => m === 11 || m === 12,
        eventName: '스파오 블랙프라이데이 아우터 대전',
        discountRate: '최대 60% + 다다익선 할인',
        tip: '가성비 푸퍼·코트·웜테크 발열 내의 연중 최대 특가',
      },
    ],
  },
  {
    mallName: '탑텐몰',
    regularEventName: '행복제 & 텐텐데이 1+1',
    regularRate: '최대 70% (1+1)',
    schedulePeriod: '5월(상반기 행복제) · 10월(텐텐데이) · 11월(블프/행복제)',
    regularTip: '온에어·니트·경량패딩 1+1 교차 적용이 핵심 혜택',
    seasons: [
      {
        check: (m) => m === 10 || m === 11 || m === 12,
        eventName: '탑텐 겨울 행복제 · 1+1 블랙프라이데이',
        discountRate: '최대 70% (1+1 특가)',
        tip: '온에어(발열 내의) 및 겨울 니트·구스 경량베스트 1+1 시즌',
      },
    ],
  },
  {
    mallName: '네이버 쇼핑',
    regularEventName: '네이버 강세일 & 패션 위크',
    regularRate: '최대 50% + 5~10% 적립',
    schedulePeriod: '5월 · 10~11월(강세일/블프) · 매일 럭키투데이',
    regularTip: '네이버플러스 멤버십 적립 + 브랜드스토어 알림받기 쿠폰 중복',
    seasons: [
      {
        check: (m) => m === 11 || m === 12,
        eventName: '네이버 강세일 · 윈터 패션 페스타',
        discountRate: '최대 50% + 네이버페이 적립 5~10%',
        tip: '공식 브랜드스토어 최저가 비교 + 멤버십 포인트 적립이 유리',
      },
    ],
  },
  {
    mallName: 'SSF샵',
    regularEventName: 'SSF 세사페 & 아우터 블프',
    regularRate: '최대 70% + 10% 페이백',
    schedulePeriod: '10월 말~11월(세사페/블프) · 12~1월/6~7월 시즌오프',
    regularTip: '에잇세컨즈·빈폴·메종키츠네·아미 등 삼성물산 브랜드 쿠폰 확인',
    seasons: [
      {
        check: (m) => m === 10 || m === 11 || m === 12 || m === 1,
        eventName: 'SSF 블랙프라이데이 · 윈터 시즌오프',
        discountRate: '최대 70% + 10% 페이백/쿠폰',
        tip: '프리미엄 수입 브랜드 및 에잇세컨즈 겨울 코트 대규모 할인',
      },
    ],
  },
  {
    mallName: 'LF몰',
    regularEventName: 'L:FESTIVAL & 아우터 블랙위크',
    regularRate: '최대 60% + 플러스 쿠폰',
    schedulePeriod: '5월 · 11월(블랙위크) · 12~1월/6~7월 시즌오프',
    regularTip: '던스트·바버·헤지스·닥스 등 LF몰 전용 앱 쿠폰 추가 적용',
    seasons: [
      {
        check: (m) => m === 11 || m === 12 || m === 1,
        eventName: 'LF몰 아우터 블랙위크 · 시즌오프',
        discountRate: '최대 60% + 앱 추가 쿠폰',
        tip: '던스트·바버 왁스/퀼팅 자켓·코트류 최대 폭 할인 기간',
      },
    ],
  },
  {
    mallName: '쿠팡 로켓',
    regularEventName: '로켓패션 블랙프라이데이 & 패션위크',
    regularRate: '최대 65%',
    schedulePeriod: '매월 중순(패션위크) · 11월(블프 겨울 아우터 대전)',
    regularTip: '와우회원 카드 즉시할인 + 로켓배송 무료 반품 활용',
    seasons: [
      {
        check: (m) => m === 11 || m === 12,
        eventName: '로켓패션 블랙프라이데이 · 방한 특가',
        discountRate: '최대 65% + 와우 즉시할인',
        tip: '당일/새벽 내일 도착으로 급한 한파·눈 대비 아우터 구매에 최적',
      },
    ],
  },
];

export function getMallDiscountInfo(
  mallName: string,
  date: Date = new Date()
): MallDiscountInfo {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const rule = MALL_DISCOUNT_RULES.find((r) => r.mallName === mallName);

  if (!rule) {
    return {
      mallName,
      isActiveNow: false,
      activeStatusLabel: '상시 특가 예시',
      eventName: '정기 프로모션 (예시)',
      discountRate: '회원 쿠폰 할인 (예시)',
      schedulePeriod: '연중 상시 (예시)',
      tip: '플랫폼 쿠폰 및 카드 할인을 확인하세요. (표기된 할인율은 예시입니다)',
    };
  }

  const matchedSeason = rule.seasons.find((s) => s.check(month, day));
  if (matchedSeason) {
    return {
      mallName: rule.mallName,
      isActiveNow: true,
      activeStatusLabel: `${month}월 시즌 예시`,
      eventName: matchedSeason.eventName,
      discountRate: `${matchedSeason.discountRate} (예시)`,
      schedulePeriod: `${rule.schedulePeriod} (예시)`,
      tip: matchedSeason.tip,
    };
  }

  return {
    mallName: rule.mallName,
    isActiveNow: false,
    activeStatusLabel: '정기 세일 예시',
    eventName: rule.regularEventName,
    discountRate: `${rule.regularRate} (예시)`,
    schedulePeriod: `${rule.schedulePeriod} (예시)`,
    tip: rule.regularTip,
  };
}

export function getActiveSaleHighlights(date: Date = new Date()): MallDiscountInfo[] {
  return MALL_DISCOUNT_RULES.map((r) => getMallDiscountInfo(r.mallName, date)).filter(
    (info) => info.isActiveNow
  );
}

export function createShoppingLinks(
  keyword: string,
  date: Date = new Date()
): ShoppingMallLink[] {
  const enc = encodeURIComponent(keyword);
  const rawLinks: Array<Omit<ShoppingMallLink, 'discountInfo'>> = [
    // 2030 셀렉트 & 스트릿 플랫폼
    { mallName: '무신사', url: `https://www.musinsa.com/search/musinsa/integration?type=&q=${enc}`, badge: '2030 1위', group: 'select' },
    { mallName: '29CM', url: `https://search.29cm.co.kr/search?keyword=${enc}`, badge: '감성 디자이너', group: 'select' },
    { mallName: 'W컨셉', url: `https://display.wconcept.co.kr/search?keyword=${enc}`, badge: '컨템포러리', group: 'select' },
    { mallName: 'EQL', url: `https://www.eqlstore.com/search/result?query=${enc}`, badge: '한섬 2030 셀렉트', group: 'select' },
    { mallName: '크림 (KREAM)', url: `https://kream.co.kr/search?keyword=${enc}`, badge: '트렌드/한정판', group: 'select' },

    // 가성비 SPA & 데일리 트렌드
    { mallName: '무신사 스탠다드', url: `https://www.musinsa.com/search/musinsa/integration?type=&q=${encodeURIComponent('무신사 스탠다드 ' + keyword)}`, badge: '가성비 기본템', group: 'spa' },
    { mallName: '유니클로', url: `https://www.uniqlo.com/kr/ko/search?q=${enc}`, badge: '베이직/기능성', group: 'spa' },
    { mallName: '지그재그', url: `https://zigzag.kr/search?keyword=${enc}`, badge: '여성 트렌드', group: 'spa' },
    { mallName: '에이블리', url: `https://m.a-bly.com/search?keyword=${enc}`, badge: '1030 데일리', group: 'spa' },
    { mallName: '스파오 (SPAO)', url: `https://spao.com/product/search.html?keyword=${enc}`, badge: '합리적 SPA', group: 'spa' },
    { mallName: '탑텐몰', url: `https://www.topten10mall.com/kr/front/search/searchResult.do?searchTerm=${enc}`, badge: '데이웨어 특가', group: 'spa' },

    // 종합 최저가 & 백화점·프리미엄 몰
    { mallName: '네이버 쇼핑', url: `https://search.shopping.naver.com/search/all?query=${enc}`, badge: '최저가 비교', group: 'dept' },
    { mallName: 'SSF샵', url: `https://www.ssfshop.com/public/search/search/view?searchWord=${enc}`, badge: '메종키츠네·아미', group: 'dept' },
    { mallName: 'LF몰', url: `https://www.lfmall.co.kr/app/exhibition/search?word=${enc}`, badge: '던스트·바버', group: 'dept' },
    { mallName: '쿠팡 로켓', url: `https://www.coupang.com/np/search?component=&q=${enc}`, badge: '내일 도착', group: 'dept' },
  ];

  return rawLinks.map((link) => ({
    ...link,
    discountInfo: getMallDiscountInfo(link.mallName, date),
  }));
}

function makeVariants(
  budget: Omit<PriceTierVariant, 'tier' | 'tierLabel'>,
  mid: Omit<PriceTierVariant, 'tier' | 'tierLabel'>,
  premium: Omit<PriceTierVariant, 'tier' | 'tierLabel'>
) {
  return {
    budget: { tier: 'budget' as const, tierLabel: '~5만원 가성비', ...budget },
    mid: { tier: 'mid' as const, tierLabel: '5~15만원 2030 인기', ...mid },
    premium: { tier: 'premium' as const, tierLabel: '15만원+ 프리미엄', ...premium },
  };
}

export interface TemperatureBracket {
  range: string;
  min: number;
  max: number;
  summary: string;
  clothesList: string[];
  keyAdvice: string;
  hotColdVerdict: string;
  seasonTag: string;
}

export const TEMPERATURE_BRACKETS: TemperatureBracket[] = [
  {
    range: '28℃ 이상',
    min: 28,
    max: 50,
    summary: '민소매, 반팔티, 린넨 셔츠, 버뮤다 쇼츠, 원피스',
    clothesList: ['오버핏 쿨링 반팔티', '오픈카라 린넨 셔츠', '와이드 버뮤다 데님 쇼츠', '시어서커 반바지', '슬리브리스 탑', '선글라스 & 리커버리 샌들'],
    keyAdvice: '강한 자외선과 땀 배출이 최우선입니다. 통기성 린넨 및 쿨맥스 원단을 고르고, 실내 과도한 에어컨 바람에 대비해 얇은 셔츠를 가방에 휴대하세요.',
    hotColdVerdict: '야외에서는 덥습니다. 실내 냉방병 대비 얇은 겉옷 휴대를 권장합니다.',
    seasonTag: '한여름 · 폭염',
  },
  {
    range: '23℃ ~ 27℃',
    min: 23,
    max: 27,
    summary: '반팔티, 얇은 셔츠, 라이트 슬랙스, 치노 쇼츠',
    clothesList: ['헤비 코튼 반팔티', '스트라이프 반팔 셔츠', '원턱 라이트 슬랙스', '나일론 파라슈트 팬츠', '버뮤다 치노 팬츠', '독일군 스니커즈'],
    keyAdvice: '햇살이 따뜻하고 활동하기 좋은 초여름 날씨입니다. 홑겹으로 가볍게 코디하되 2030 트렌드인 오버핏 실루엣으로 땀이 달라붙지 않게 연출하세요.',
    hotColdVerdict: '햇볕 아래 걸으면 약간 더울 수 있으나 그늘에서는 쾌적합니다.',
    seasonTag: '초여름 · 늦봄',
  },
  {
    range: '20℃ ~ 22℃',
    min: 20,
    max: 22,
    summary: '얇은 가디건, 긴팔티, 옥스포드 셔츠, 와이드 데님',
    clothesList: ['크롭 브이넥 가디건', '레이어드 롱슬리브', '오버핏 옥스포드 셔츠', '와이드 생지 데님', '벌룬 치노 팬츠'],
    keyAdvice: '가장 산뜻한 황금 온도입니다. 옥스포드 셔츠 단독이나 롱슬리브 위에 얇은 가디건을 어깨에 걸치는 시티보이·드뮤어 룩이 빛을 발합니다.',
    hotColdVerdict: '더위와 추위 걱정 없이 가장 편안하게 멋을 내기 좋은 날씨입니다.',
    seasonTag: '포근한 봄 · 초가을',
  },
  {
    range: '17℃ ~ 19℃',
    min: 17,
    max: 19,
    summary: '하프집업 니트, 맨투맨, 가디건, 청바지, 슬랙스',
    clothesList: ['하프집업 카라 니트', '헤비웨이트 맨투맨', '부클 루즈핏 가디건', '중청 와이드 데님', '원턱 슬랙스', '스웨이드 로퍼'],
    keyAdvice: '바람이 불면 다소 서늘하게 느껴집니다. 단독으로 입기 좋은 하프집업 니트나, 화이트 티셔츠를 살짝 레이어드한 맨투맨 코디가 좋습니다.',
    hotColdVerdict: '움직이면 적당하지만 그늘이나 저녁에는 은근히 쌀쌀합니다.',
    seasonTag: '선선한 봄 · 가을',
  },
  {
    range: '12℃ ~ 16℃',
    min: 12,
    max: 16,
    summary: '고프코어 바람막이, 워크자켓, 블레이저, 트렌치코트, 니트',
    clothesList: ['고프코어 쉘 자켓', '코튼 워크자켓', '오버핏 블레이저', '베이지 트렌치코트', '케이블 울 니트', '트레일 러닝화'],
    keyAdvice: '일교차가 가장 극심한 구간입니다! 낮에는 이너로 버티고 아침저녁에는 쉘 자켓·워크자켓·블레이저 등 탈착이 쉬운 아우터가 필수입니다.',
    hotColdVerdict: '낮엔 쾌적하지만 아침 출근길과 저녁엔 아우터 없이는 춥습니다.',
    seasonTag: '환절기 (일교차 주의)',
  },
  {
    range: '9℃ ~ 11℃',
    min: 9,
    max: 11,
    summary: '가죽 블루종, 바버 왁스자켓, 트렌치코트, 도톰한 니트',
    clothesList: ['비건레더 크롭 블루종', '코듀로이 카라 워크자켓', '울 혼방 케이블 니트', '기모 와이드 슬랙스', '헤비 플리스 집업'],
    keyAdvice: '손끝과 목에 차가운 바람이 스치는 쌀쌀한 날씨입니다. 방풍 기능이 있는 레더 블루종이나 퀄팅 아우터, 도톰한 니트를 조합하세요.',
    hotColdVerdict: '외투 없이 외출하면 춥습니다. 방풍 아우터가 꼭 필요합니다.',
    seasonTag: '늦가을 · 초겨울',
  },
  {
    range: '5℃ ~ 8℃',
    min: 5,
    max: 8,
    summary: '울 발마칸 코트, 경량패딩 레이어드, 히트텍, 터틀넥 니트',
    clothesList: ['오버핏 울 발마칸 코트', '경량 패딩 베스트', '발열 내의 (히트텍)', '메리노 울 터틀넥', '기모 데님 & 울 슬랙스', '첼시부츠'],
    keyAdvice: '본격적인 겨울 추위가 시작됩니다. 2030 세대는 코트 안에 경량 패딩 조끼나 후드티를 레이어드해 보온성과 스타일을 동시에 잡습니다.',
    hotColdVerdict: '춥습니다! 두꺼운 울 코트와 목을 덮는 이너를 입어야 든든합니다.',
    seasonTag: '초겨울 추위',
  },
  {
    range: '4℃ 이하',
    min: -50,
    max: 4,
    summary: '덕다운 숏패딩, 롱패딩, 헤비 울 코트, 바라클라바, 머플러',
    clothesList: ['하이넥 덕다운 숏패딩', '고어텍스 다운 파카', '헤비 울 더블 코트', '기모 와이드 팬츠', '캐시미어 머플러 & 바라클라바', '어그/방한 부츠'],
    keyAdvice: '체온 손실을 막기 위해 방풍 숏패딩·다운 파카와 목도리/바라클라바가 필수입니다. 안쪽에 얇은 발열 내의와 기모 이너를 겹쳐 입으세요.',
    hotColdVerdict: '매우 춥습니다. 보온 레이어드와 방한 잡화가 최우선입니다.',
    seasonTag: '한겨울 · 한파',
  },
];

export function getBracketForTemp(temp: number): TemperatureBracket {
  for (const b of TEMPERATURE_BRACKETS) {
    if (temp >= b.min && temp <= b.max) {
      return b;
    }
  }
  return TEMPERATURE_BRACKETS[TEMPERATURE_BRACKETS.length - 1];
}

export function getAdjustedTemp(weatherTemp: number, sensitivity: Sensitivity): number {
  if (sensitivity === 'cold') return weatherTemp - 2;
  if (sensitivity === 'heat') return weatherTemp + 2;
  return weatherTemp;
}

export function getSeasonFromDate(date: Date = new Date()): SeasonType {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  if (month >= 3 && month <= 5) return 'spring';
  if (month >= 6 && month <= 8) return 'summer';
  if (month === 9 || month === 10) return 'autumn';
  if (month === 11 || (month === 12 && day <= 10)) return 'late_autumn';
  return 'winter';
}

export function getAtmosphericTheme(
  temp: number,
  condition: string,
  seasonOverride?: SeasonType,
  date: Date = new Date(),
  isDaytime: boolean = true
): AtmosphericTheme {
  const season = seasonOverride || getSeasonFromDate(date);

  const isSnow = condition.includes('눈');
  const isRainOrCloud =
    !isSnow &&
    (condition.includes('비') ||
      condition.includes('흐림') ||
      condition.includes('구름') ||
      condition.includes('안개') ||
      condition.includes('소나기'));

  const weatherMoodType: 'sunny' | 'cloudy_rainy' | 'snowy' = isSnow
    ? 'snowy'
    : isRainOrCloud
    ? 'cloudy_rainy'
    : 'sunny';

  const dayNightLabel = isDaytime ? '낮' : '밤';
  const weatherMoodKorean = isSnow
    ? `눈 · 설원 크리스탈 (${dayNightLabel})`
    : isRainOrCloud
    ? `비·안개 무드 (${dayNightLabel})`
    : isDaytime
    ? '맑은 햇살 · 낮'
    : '맑은 밤하늘 · 야간';

  const seasonMeta: Record<SeasonType, { korean: string; vibe: string }> = {
    spring: { korean: '봄 (Spring)', vibe: 'Fresh Spring Blossom Tone' },
    summer: { korean: '여름 (Summer)', vibe: 'Crisp Summer Aqua Tone' },
    autumn: { korean: '초·중가을 (Autumn)', vibe: 'Warm Autumn Earth Tone' },
    late_autumn: { korean: '늦가을 · 초겨울 (Nov Transition)', vibe: 'Late Autumn Dusk & Early Frost Tone' },
    winter: { korean: '한겨울 (Winter)', vibe: isDaytime ? 'Crisp Sunlit Alpine Winter Tone' : 'Deep Aurora Winter Night Tone' },
  };

  const isLateAutumn = season === 'late_autumn';
  const isWinterSeason = season === 'winter';

  // 1) Below 5°C or Snowy or Winter Season <= 9°C:
  // Distinct Sunlit Alpine Frost (DAY) vs Aurora Night Sapphire (NIGHT)
  if (temp <= 5 || isSnow || (isWinterSeason && temp <= 9)) {
    if (isDaytime) {
      return {
        id: `arctic-day-${weatherMoodType}-${season}`,
        season,
        seasonKorean: seasonMeta[season].korean,
        seasonalVibe: seasonMeta[season].vibe,
        weatherMoodType,
        weatherMoodKorean,
        tempTierKorean: isSnow ? '눈 내리는 겨울 낮' : isLateAutumn ? '초겨울 쌀쌀한 낮 (5℃ 이하)' : '한겨울 맑은 낮 (5℃ 이하)',
        moodTitle: isSnow
          ? '눈부신 설원 위 낮 햇살 & 글레이셜 스카이'
          : isRainOrCloud
          ? '겨울 낮 흐린 하늘의 아이시 슬레이트 & 포그 로즈'
          : '청명한 겨울 낮의 햇살 & 알파인 아이스 블루',
        moodSubtitle: isSnow
          ? '한낮 햇빛 아래 반짝이는 설원과 맑은 겨울 하늘(#CFE6FA) 위로 흩날리는 순백의 눈 결정(#FFFFFF)을 담았습니다.'
          : '차가운 겨울 한낮 공기와 맑은 햇살이 어우러진 알파인 아이스 블루(#DCECFB), Deep Arctic Slate(#1B263B), Icy White(#E0E1DD) 조합입니다.',
        moodKeywords: isSnow
          ? ['겨울 낮 설원', '햇살 다이아몬드 더스트', '글레이셜 블루']
          : ['겨울 맑은 낮', '알파인 아이스 블루', '선릿 프로스트'],
        seasonalTextureCue: '덕다운 숏패딩 · 헤비 울 발마칸 · 바라클라바 · 캐시미어 머플러',
        pageBg: '#E6F1FB',
        cardBg: '#FFFFFF',
        heroGradientFrom: isRainOrCloud ? '#C6D4E4' : '#BFE0FA',
        heroGradientMid: isRainOrCloud ? '#DCE5F0' : '#DCEEFD',
        heroGradientTo: isRainOrCloud ? '#EAF0F6' : '#F3F8FE',
        surfaceTint: '#EFF6FC',
        borderTint: '#BFD7EC',
        darkPanelBg: '#12294A',
        darkPanelBorder: '#244573',
        darkPanelSubtle: 'rgba(186, 230, 253, 0.16)',
        accentOnLight: '#134074',
        accentOnDark: '#BAE6FD',
        accentSoftBg: '#D9ECFB',
        primaryBtnBg: '#163763',
        primaryBtnHover: '#1F4B85',
        glowColor: 'rgba(255, 250, 224, 0.72)',
        secondaryGlowColor: 'rgba(125, 211, 252, 0.35)',
        heroIsDark: false,
        heroTextPrimary: '#0F2342',
        heroTextSecondary: '#2C496E',
        heroAccentText: '#134074',
        weatherEffect: 'snow',
        isDaytime: true,
        baseSwatch: { hex: '#1B263B', name: 'Deep Arctic Slate' },
        accentSwatch: isSnow
          ? { hex: '#E0E1DD', name: 'Icy White' }
          : isRainOrCloud
          ? { hex: '#C9ADA7', name: 'Foggy Rose' }
          : { hex: '#457B9D', name: 'Glacier Sky Blue' },
      } as AtmosphericTheme;
    }

    return {
      id: `arctic-night-${weatherMoodType}-${season}`,
      season,
      seasonKorean: seasonMeta[season].korean,
      seasonalVibe: seasonMeta[season].vibe,
      weatherMoodType,
      weatherMoodKorean,
      tempTierKorean: isSnow ? '눈 내리는 겨울 밤' : isLateAutumn ? '초겨울 영하권 밤 (5℃ 이하)' : '한겨울 오로라 밤 (5℃ 이하)',
      moodTitle: isSnow
        ? '함박눈 내리는 겨울 밤의 사파이어 오로라 & 설산 산장'
        : isRainOrCloud
        ? '겨울 밤 눈구름 아래 딥 코발트 & 프로스트 로즈'
        : '별빛 가득한 겨울 밤의 알파인 사파이어 & 캐시미어 웜톤',
      moodSubtitle: isSnow
        ? '깊은 사파이어 겨울 밤하늘(#09152B) 위로 일렁이는 오로라와 눈 결정, 따뜻한 산장 불빛을 담았습니다.'
        : '맑고 시린 겨울 밤공기 속에서 빛나는 Deep Arctic Slate(#1B263B), 글레이셜 스카이(#7DD3FC), Icy White(#E0E1DD) 조합입니다.',
      moodKeywords: isSnow
        ? ['겨울 밤 오로라', '사파이어 윈터 나잇', '설산 산장']
        : ['겨울 별빛 밤', '알파인 사파이어', '윈터 캐시미어'],
      seasonalTextureCue: '덕다운 숏패딩 · 헤비 울 발마칸 · 바라클라바 · 캐시미어 머플러',
      pageBg: '#D3E0EE',
      cardBg: '#F9FBFE',
      heroGradientFrom: isSnow ? '#09152B' : isRainOrCloud ? '#111F38' : '#0D1E3B',
      heroGradientMid: isSnow ? '#142B52' : isRainOrCloud ? '#1B3052' : '#173461',
      heroGradientTo: isSnow ? '#214578' : isRainOrCloud ? '#28426A' : '#254C82',
      surfaceTint: '#EEF3FA',
      borderTint: '#BFD0E4',
      darkPanelBg: '#0E1C36',
      darkPanelBorder: '#243F6E',
      darkPanelSubtle: 'rgba(186, 230, 253, 0.12)',
      accentOnLight: '#133C70',
      accentOnDark: isSnow ? '#BAE6FD' : '#93C5FD',
      accentSoftBg: '#DCE8F7',
      primaryBtnBg: '#142F59',
      primaryBtnHover: '#1D427A',
      glowColor: 'rgba(125, 211, 252, 0.28)',
      secondaryGlowColor: 'rgba(224, 242, 254, 0.22)',
      heroIsDark: true,
      heroTextPrimary: '#FFFFFF',
      heroTextSecondary: '#DCEBFB',
      heroAccentText: '#BAE6FD',
      weatherEffect: 'snow',
      isDaytime: false,
      baseSwatch: { hex: '#1B263B', name: 'Deep Arctic Slate' },
      accentSwatch: isSnow
        ? { hex: '#E0E1DD', name: 'Icy White' }
        : isRainOrCloud
        ? { hex: '#C9ADA7', name: 'Foggy Rose' }
        : { hex: '#457B9D', name: 'Glacier Sky Blue' },
    } as AtmosphericTheme;
  }

  // 2) 6°C - 16°C: Temperate / Late Autumn Dusk / Rainy Mist / Spring Breeze
  if (temp <= 16) {
    const isSpring = season === 'spring';
    const heroIsDark = !isDaytime || isRainOrCloud;
    return {
      id: `temperate-${isDaytime ? 'day' : 'night'}-${weatherMoodType}-${season}`,
      season,
      seasonKorean: seasonMeta[season].korean,
      seasonalVibe: seasonMeta[season].vibe,
      weatherMoodType,
      weatherMoodKorean,
      tempTierKorean: isLateAutumn ? `늦가을 · 초겨울 ${dayNightLabel} (6~16℃)` : `선선 · 환절기 ${dayNightLabel} (6~16℃)`,
      moodTitle: !isDaytime
        ? isRainOrCloud
          ? '비 내리는 밤의 미스티 인디고 & 포그 로즈'
          : '가을 밤공기 아래 딥 에스프레소 & 문라이트 토프'
        : isRainOrCloud
        ? '비구름 낀 낮의 차분한 미스티 차콜 & 포그 로즈'
        : isSpring
        ? '싱그러운 봄 낮의 세이지 그린 & 블라썸 브리즈'
        : isLateAutumn
        ? '따사로운 늦가을 낮의 테라코타 & 로스티드 오크'
        : '가을 햇살 머금은 뮤티드 오크 & 웜 토프 어스톤',
      moodSubtitle: !isDaytime
        ? '해가 진 뒤 서늘해진 밤공기에 어울리는 차분한 딥 인디고·에스프레소 톤으로 아늑한 야간 무드를 담았습니다.'
        : isRainOrCloud
        ? '촉촉한 빗줄기가 내리는 낮 거리의 감성을 Misty Charcoal(#4A4E69)과 Foggy Rose(#C9ADA7)로 선명하게 담아냈습니다.'
        : isSpring
        ? '따스한 봄 낮 햇살 아래 피어나는 Sage Green(#A3B18A)과 파스텔 꽃잎 무드로 산뜻한 봄 분위기를 완성했습니다.'
        : '부드러운 한낮 햇살과 어우러지는 Muted Oak(#6B705C), Warm Taupe(#DDBEA9) 팔레트로 성수·한남 데일리 무드를 완성했습니다.',
      moodKeywords: !isDaytime
        ? ['선선한 밤공기', '에스프레소·인디고', '아늑한 아우터']
        : isRainOrCloud
        ? ['비 내리는 낮', '미스티 차콜', '포기 로즈']
        : isSpring
        ? ['봄 낮 햇살', '세이지 그린', '화사한 레이어드']
        : ['따뜻한 낮 햇살', '뮤티드 오크', '스웨이드·울 무드'],
      seasonalTextureCue: isLateAutumn
        ? '브러시드 울 · 스웨이드 · 코듀로이 · 하프 코트 · 머플러'
        : isSpring
        ? '코튼 개버딘 · 옥스포드 · 워시드 데님'
        : '헤비 캔버스 · 케이블 니트 · 워크자켓',
      pageBg: isRainOrCloud
        ? '#E6E7EE'
        : isSpring
        ? '#EAF1E5'
        : isLateAutumn
        ? '#EAE0D2'
        : '#EDE4D6',
      cardBg: isRainOrCloud ? '#F7F7FA' : isSpring ? '#F9FCF7' : '#FBF7F0',
      heroGradientFrom: !isDaytime
        ? isRainOrCloud
          ? '#161D2E'
          : '#231A26'
        : isRainOrCloud
        ? '#2B364F'
        : isSpring
        ? '#D3E3C8'
        : isLateAutumn
        ? '#EEDAC6'
        : '#F0DFC8',
      heroGradientMid: !isDaytime
        ? isRainOrCloud
          ? '#242F47'
          : '#382732'
        : isRainOrCloud
        ? '#3E4B68'
        : isSpring
        ? '#E3EEDB'
        : isLateAutumn
        ? '#F4E6D8'
        : '#F5E9D9',
      heroGradientTo: !isDaytime
        ? isRainOrCloud
          ? '#364463'
          : '#52383D'
        : isRainOrCloud
        ? '#586684'
        : isSpring
        ? '#EDF4E8'
        : isLateAutumn
        ? '#F5EDE2'
        : '#F5EDE0',
      surfaceTint: isRainOrCloud ? '#ECEEF4' : isSpring ? '#EDF3E9' : '#F2E9DC',
      borderTint: isRainOrCloud ? '#C8CBD8' : isSpring ? '#C5D3BD' : '#D4C2AC',
      darkPanelBg: isRainOrCloud ? '#22283A' : isSpring ? '#243528' : '#2C2019',
      darkPanelBorder: isRainOrCloud ? '#3A435E' : isSpring ? '#3B4E3F' : '#4A362B',
      darkPanelSubtle: 'rgba(221, 190, 169, 0.14)',
      accentOnLight: isRainOrCloud ? '#3D4363' : isSpring ? '#2E5B37' : '#8A4120',
      accentOnDark: isRainOrCloud ? '#ECC8C2' : isSpring ? '#B8D8B0' : '#F2BE94',
      accentSoftBg: isRainOrCloud ? '#E2E4F0' : isSpring ? '#DCE8D6' : '#EEDCD0',
      primaryBtnBg: isRainOrCloud ? '#333952' : isSpring ? '#2E4734' : '#442F24',
      primaryBtnHover: isRainOrCloud ? '#444C6B' : isSpring ? '#3E5E45' : '#5A3E30',
      glowColor: isRainOrCloud
        ? 'rgba(201, 173, 167, 0.25)'
        : isSpring
        ? 'rgba(163, 177, 138, 0.35)'
        : 'rgba(224, 122, 95, 0.28)',
      secondaryGlowColor: isRainOrCloud
        ? 'rgba(100, 130, 180, 0.20)'
        : 'rgba(221, 190, 169, 0.25)',
      heroIsDark,
      heroTextPrimary: heroIsDark ? '#FFFDF9' : '#1C1917',
      heroTextSecondary: heroIsDark ? '#E8DFDC' : '#44403C',
      heroAccentText: heroIsDark ? (isRainOrCloud ? '#F0C7C2' : '#F6C296') : isSpring ? '#2E5B37' : '#8A4120',
      weatherEffect: isRainOrCloud ? 'rain' : isSpring ? 'petals' : 'leaves',
      isDaytime,
      baseSwatch: isSpring
        ? { hex: '#A3B18A', name: 'Sage Green' }
        : isLateAutumn
        ? { hex: '#6B705C', name: 'Muted Oak' }
        : { hex: '#DDBEA9', name: 'Warm Taupe' },
      accentSwatch: isRainOrCloud
        ? { hex: '#C9ADA7', name: 'Foggy Rose' }
        : isLateAutumn
        ? { hex: '#E07A5F', name: 'Burnt Terracotta' }
        : { hex: '#457B9D', name: 'Sky Blue' },
    };
  }

  // 3) 17°C - 22°C: Milk Tea Beige (#F5EBE0), Soft Terracotta (#E07A5F)
  if (temp <= 22) {
    const isSpring = season === 'spring';
    const heroIsDark = !isDaytime || isRainOrCloud;
    return {
      id: `mild-${isDaytime ? 'day' : 'night'}-${weatherMoodType}-${season}`,
      season,
      seasonKorean: seasonMeta[season].korean,
      seasonalVibe: seasonMeta[season].vibe,
      weatherMoodType,
      weatherMoodKorean,
      tempTierKorean: `포근 · 황금기온 ${dayNightLabel} (17~22℃)`,
      moodTitle: !isDaytime
        ? '포근한 밤공기의 트와일라잇 플럼 & 밀크티 베이지'
        : isRainOrCloud
        ? '빗소리 어울리는 낮의 미스티 플럼 & 밀크티 베이지'
        : isSpring
        ? '화사한 봄 낮의 밀크티 베이지 & 블라썸 테라코타'
        : '맑은 낮의 소프트 테라코타 & 스카이 블루',
      moodSubtitle: !isDaytime
        ? '기분 좋은 밤 산책에 어울리는 트와일라잇 차콜과 부드러운 Milk Tea Beige(#F5EBE0)로 야간 감성을 더했습니다.'
        : isRainOrCloud
        ? '촉촉한 빗길에도 답답하지 않게 Misty Charcoal과 Milk Tea Beige(#F5EBE0), Foggy Rose를 조화롭게 매칭했습니다.'
        : '청명한 한낮 기온에 맞춰 부드러운 Milk Tea Beige(#F5EBE0)와 Soft Terracotta(#E07A5F) 대비로 산뜻한 데일리 무드를 완성합니다.',
      moodKeywords: !isDaytime
        ? ['선선한 밤 산책', '밀크티 베이지', '트와일라잇 무드']
        : isRainOrCloud
        ? ['비 오는 낮', '밀크티 베이지', '미스티 차콜']
        : ['화창한 낮', '소프트 테라코타', '황금기온'],
      seasonalTextureCue: '크롭 가디건 · 케이블 니트 · 옥스포드 셔츠 · 생지 데님',
      pageBg: isRainOrCloud ? '#E6E2E5' : isSpring ? '#F3ECE2' : '#EFE5D8',
      cardBg: isRainOrCloud ? '#F8F6F8' : '#FCF9F4',
      heroGradientFrom: !isDaytime
        ? '#211E30'
        : isRainOrCloud
        ? '#2A2533'
        : isSpring
        ? '#F7DFD7'
        : '#EAD1B8',
      heroGradientMid: !isDaytime
        ? '#332C45'
        : isRainOrCloud
        ? '#3D3649'
        : isSpring
        ? '#F7E9DE'
        : '#F1DFCC',
      heroGradientTo: !isDaytime
        ? '#4B3E5E'
        : isRainOrCloud
        ? '#534A63'
        : isSpring
        ? '#F3ECE2'
        : '#EFE5D8',
      surfaceTint: isRainOrCloud ? '#EFECEF' : '#F6EFE6',
      borderTint: isRainOrCloud ? '#D2CBD6' : '#E2D0BC',
      darkPanelBg: isRainOrCloud ? '#2D2736' : '#3A2720',
      darkPanelBorder: isRainOrCloud ? '#484056' : '#573D33',
      darkPanelSubtle: 'rgba(245, 235, 224, 0.12)',
      accentOnLight: isRainOrCloud ? '#544663' : '#B55136',
      accentOnDark: isRainOrCloud ? '#E6C6CE' : '#F5AD96',
      accentSoftBg: isRainOrCloud ? '#EAE4EE' : '#FAE5DD',
      primaryBtnBg: isRainOrCloud ? '#423952' : '#52382E',
      primaryBtnHover: isRainOrCloud ? '#564B6B' : '#66463A',
      glowColor: isRainOrCloud || !isDaytime ? 'rgba(201, 173, 167, 0.26)' : 'rgba(224, 122, 95, 0.28)',
      secondaryGlowColor: 'rgba(245, 235, 224, 0.45)',
      heroIsDark,
      heroTextPrimary: heroIsDark ? '#FFFFFF' : '#1C1917',
      heroTextSecondary: heroIsDark ? '#E5DCEB' : '#44403C',
      heroAccentText: heroIsDark ? '#F0C7C2' : '#B55136',
      weatherEffect: isRainOrCloud ? 'rain' : isSpring ? 'petals' : 'sunbeams',
      isDaytime,
      baseSwatch: { hex: '#F5EBE0', name: 'Milk Tea Beige' },
      accentSwatch: isRainOrCloud
        ? { hex: '#4A4E69', name: 'Misty Charcoal' }
        : { hex: '#E07A5F', name: 'Soft Terracotta' },
    };
  }

  // 4) 23°C & Above: Refreshing Aqua Teal (#2A9D8F), Pale Sun (#FFE8D6)
  return {
    id: `warm-${isDaytime ? 'day' : 'night'}-${weatherMoodType}-${season}`,
    season,
    seasonKorean: seasonMeta[season].korean,
    seasonalVibe: seasonMeta[season].vibe,
    weatherMoodType,
    weatherMoodKorean,
    tempTierKorean: `따뜻 · 한여름 ${dayNightLabel} (23℃ 이상)`,
    moodTitle: !isDaytime
      ? '열대야 식혀주는 여름 밤의 딥 아쿠아 & 문라이트'
      : isRainOrCloud
      ? '여름 소나기 낮의 아쿠아 슬레이트 & 쿨 브리즈'
      : '눈부신 여름 낮의 아쿠아 틸 & 페일 선',
    moodSubtitle: !isDaytime
      ? '여름 밤바다와 선선한 밤바람을 닮은 딥 오션 틸(#0A2B36)과 Pale Sun(#FFE8D6)으로 청량한 밤 무드를 담았습니다.'
      : '더운 한낮에도 눈이 시원해지는 Refreshing Aqua Teal(#2A9D8F)과 햇살을 닮은 Pale Sun(#FFE8D6)으로 청량한 여름 무드를 전달합니다.',
    moodKeywords: !isDaytime
      ? ['여름 밤바람', '딥 오션 틸', '시원한 나이트 룩']
      : isRainOrCloud
      ? ['여름 소나기 낮', '아쿠아 슬레이트', '속건 쿨톤']
      : ['여름 한낮 햇살', '아쿠아 틸', '페일 선'],
    seasonalTextureCue: '프렌치 린넨 · 시어서커 · 쿨링 메쉬 · 버뮤다 쇼츠',
    pageBg: isRainOrCloud ? '#E2ECF0' : '#E2F2EF',
    cardBg: isRainOrCloud ? '#F5FAFC' : '#F6FCFB',
    heroGradientFrom: !isDaytime ? '#09222C' : isRainOrCloud ? '#152F38' : '#0D4541',
    heroGradientMid: !isDaytime ? '#103542' : isRainOrCloud ? '#214754' : '#166B63',
    heroGradientTo: !isDaytime ? '#184A59' : isRainOrCloud ? '#316273' : '#259084',
    surfaceTint: '#E9F5F3',
    borderTint: '#BFE0DA',
    darkPanelBg: isRainOrCloud ? '#1A3039' : '#113835',
    darkPanelBorder: isRainOrCloud ? '#334E5B' : '#1E5752',
    darkPanelSubtle: 'rgba(255, 232, 214, 0.14)',
    accentOnLight: '#146B61',
    accentOnDark: isRainOrCloud ? '#A8DADC' : '#FFE8D6',
    accentSoftBg: '#D3ECE8',
    primaryBtnBg: '#164E49',
    primaryBtnHover: '#1D645E',
    glowColor: 'rgba(42, 157, 143, 0.34)',
    secondaryGlowColor: 'rgba(255, 232, 214, 0.25)',
    heroIsDark: true,
    heroTextPrimary: '#FFFFFF',
    heroTextSecondary: '#D8F5F0',
    heroAccentText: '#FFE8D6',
    weatherEffect: isRainOrCloud ? 'rain' : 'sunbeams',
    isDaytime,
    baseSwatch: { hex: '#2A9D8F', name: 'Refreshing Aqua Teal' },
    accentSwatch: isRainOrCloud
      ? { hex: '#4A4E69', name: 'Misty Charcoal' }
      : { hex: '#457B9D', name: 'Sky Blue' },
  };
}

export function getColorPaletteTheme(
  temp: number,
  condition: string,
  date: Date = new Date(),
  seasonOverride?: SeasonType
): ColorPaletteTheme {
  const theme = getAtmosphericTheme(temp, condition, seasonOverride, date);

  let baseColors: ColorSwatch[];
  if (temp <= 5) {
    baseColors = [
      { hex: '#1B263B', name: 'Deep Arctic Slate' },
      { hex: '#E0E1DD', name: 'Icy White' },
    ];
  } else if (temp <= 16) {
    baseColors = [
      { hex: '#6B705C', name: 'Muted Oak' },
      { hex: '#A3B18A', name: 'Sage Green' },
      { hex: '#DDBEA9', name: 'Warm Taupe' },
    ];
  } else if (temp <= 22) {
    baseColors = [
      { hex: '#F5EBE0', name: 'Milk Tea Beige' },
      { hex: '#E07A5F', name: 'Soft Terracotta' },
    ];
  } else {
    baseColors = [
      { hex: '#2A9D8F', name: 'Refreshing Aqua Teal' },
      { hex: '#FFE8D6', name: 'Pale Sun' },
    ];
  }

  const isRainOrCloud = theme.weatherMoodType === 'cloudy_rainy';
  const isSnow = theme.weatherMoodType === 'snowy';

  const accentColors: ColorSwatch[] = isRainOrCloud
    ? [
        { hex: '#4A4E69', name: 'Misty Charcoal' },
        { hex: '#C9ADA7', name: 'Foggy Rose' },
      ]
    : isSnow
    ? [
        { hex: '#E0E1DD', name: 'Icy White' },
        { hex: '#457B9D', name: 'Frost Sky Blue' },
      ]
    : [
        { hex: '#1D3557', name: 'Vivid Cobalt' },
        { hex: '#457B9D', name: 'Sky Blue' },
      ];

  return {
    baseColors,
    accentColors,
    selectedBase: theme.baseSwatch,
    selectedAccent: theme.accentSwatch,
    seasonalVibe: theme.seasonalVibe,
    mainMood: theme.moodTitle,
  };
}

export function getCuratedOutfits(
  weather: WeatherData,
  sensitivity: Sensitivity
): OutfitCoordination[] {
  const effectiveTemp = getAdjustedTemp(weather.feelsLike, sensitivity);
  const isCold = effectiveTemp <= 11;
  const isMid = effectiveTemp > 11 && effectiveTemp <= 22;
  const isHot = effectiveTemp > 22;

  // 1. 드뮤어 & 콰이어트 미니멀 (2030 핵심 트렌드)
  const minimalLook: OutfitCoordination = {
    id: 'outfit-minimal',
    styleCategory: 'minimal',
    categoryName: '드뮤어 미니멀',
    trendTag: '2030 1순위 · 톤온톤 드뮤어룩',
    isHotTrend: true,
    trendWhyPopular:
      '과한 로고 없이 소재감과 차분한 톤온톤 색감(렉토·아모멘토·인사일런스 감성)으로 세련된 무드를 내는 2030 대표 스타일입니다.',
    title: isCold
      ? '차콜 울 발마칸 코트 & 메리노 터틀넥 드뮤어 룩'
      : isMid
      ? '베이지 트렌치 & 톤온톤 케이블 니트 드뮤어 레이어드'
      : '프렌치 린넨 셔츠 & 에크루 원턱 버뮤다 룩',
    subtitle: isCold
      ? '묵직한 울 실루엣과 차분한 톤온톤으로 완성하는 한파 미니멀'
      : isMid
      ? '일교차 10℃ 완벽 대응! 성수·한남에서 가장 많이 보이는 절제된 레이어드'
      : '무더위에도 흐트러지지 않는 단정하고 시원한 미니멀 실루엣',
    tempRangeText: `${weather.minTemp}℃ ~ ${weather.maxTemp}℃ 적응`,
    targetTemp: `${effectiveTemp}℃ 체감 기준`,
    thermalVerdict: {
      comfortRating: isCold ? 'NEED_OUTER' : isMid ? 'LIGHT_LAYER' : 'COOL_DOWN',
      summary: isCold
        ? '찬바람이 거세 든든한 울 발마칸 코트와 목을 감싸는 터틀넥이 필수입니다.'
        : isMid
        ? '낮엔 니트 단독으로 깔끔하게, 아침·저녁 쌀쌀할 땐 트렌치를 걸쳐 완벽히 대응합니다.'
        : '통기성 좋은 린넨 소재로 끈적임 없이 시원하면서도 격식을 지킬 수 있습니다.',
      morningFeel: isCold ? '체감 4℃ 이하 쌀쌀함 - 코트 여밈 필수' : isMid ? '서늘한 아침 - 트렌치/자켓 착용' : '산뜻하고 쾌적함',
      afternoonFeel: isCold ? '실내 난방엔 코트 벗고 니트 단독' : isMid ? '아우터 벗고 니트+티셔츠만 입어도 딱 좋음' : '통풍이 잘 되어 쾌적',
      eveningFeel: isCold ? '기온 급강하 - 머플러 추가 권장' : isMid ? '해 지면 아우터 다시 착용' : '산들바람에 기분 좋은 온도',
    },
    image: isCold ? OUTFIT_IMAGES.warmCoat : isMid ? OUTFIT_IMAGES.casualLayer : OUTFIT_IMAGES.coolLinen,
    items: isCold
      ? [
          {
            id: 'item-m-1',
            category: 'outer',
            categoryLabel: '아우터',
            name: '캐시미어 블렌드 오버핏 발마칸 코트',
            recommendedMaterial: '울 80% 캐시미어 20%',
            tempSuitability: '5℃ ~ 11℃ 방풍/보온',
            whyItFits: '종아리까지 내려오는 롱 기장으로 칼바람을 막아주며 드뮤어 특유의 유려한 핏을 살립니다.',
            estimatedPrice: '129,000원 ~ 380,000원',
            tierVariants: makeVariants(
              { itemName: '무신사 스탠다드 캐시미어 블렌드 발마칸 코트', brandHint: '무신사 스탠다드 · 스파오', priceText: '9~12만원대 (코트 가성비)', searchKeyword: '무신사 스탠다드 발마칸 코트' },
              { itemName: '인사일런스 / 던스트 울 발마칸 코트', brandHint: '인사일런스 · 던스트 · 쿠어', priceText: '18~28만원대 (2030 인기)', searchKeyword: '인사일런스 발마칸 코트' },
              { itemName: '포터리 / 르메르 프리미엄 울 발마칸 코트', brandHint: '포터리 · 아모멘토 · 렉토', priceText: '45만원 이상 (하이엔드)', searchKeyword: '디자이너 울 발마칸 코트' }
            ),
            shoppingLinks: createShoppingLinks('울 발마칸 코트'),
          },
          {
            id: 'item-m-2',
            category: 'top',
            categoryLabel: '상의',
            name: '파인 메리노 울 하이넥 터틀넥 니트',
            recommendedMaterial: '엑스트라 파인 메리노 울',
            tempSuitability: '단독 15℃ / 이너 착용 시 한파 대응',
            whyItFits: '목선을 따뜻하게 감싸 체감온도를 2~3℃ 높여주며 코트 이너로 가장 깔끔합니다.',
            estimatedPrice: '39,000원 ~ 160,000원',
            tierVariants: makeVariants(
              { itemName: '유니클로 메리노 터틀넥 스웨터', brandHint: '유니클로 · 무신사 스탠다드', priceText: '3~4만원대', searchKeyword: '메리노 울 터틀넥 니트' },
              { itemName: '쿠어 / 어나더오피스 파인 울 터틀넥', brandHint: '쿠어 · 드로우핏 · 비슬로우', priceText: '7~12만원대', searchKeyword: '드로우핏 터틀넥 니트' },
              { itemName: '폴로 랄프로렌 / 존스메들리 메리노 터틀넥', brandHint: '폴로 · 아미 · 존스메들리', priceText: '20만원 이상', searchKeyword: '폴로 울 터틀넥' }
            ),
            shoppingLinks: createShoppingLinks('메리노 울 터틀넥 니트'),
          },
          {
            id: 'item-m-3',
            category: 'bottom',
            categoryLabel: '하의',
            name: '원턱 세미와이드 기모 울 슬랙스',
            recommendedMaterial: '기모 가공 울 블렌드',
            tempSuitability: '겨울철 하체 보온',
            whyItFits: '여유로운 와이드 핏이라 안에 히트텍 타이즈를 껴입어도 실루엣이 자연스럽습니다.',
            estimatedPrice: '45,000원 ~ 180,000원',
            tierVariants: makeVariants(
              { itemName: '무신사 스탠다드 와이드 히든밴딩 기모 슬랙스', brandHint: '무신사 스탠다드 · 탑텐', priceText: '3.9~4.9만원', searchKeyword: '와이드 기모 슬랙스' },
              { itemName: '토피 / 도프제이슨 원턱 울 와이드 슬랙스', brandHint: '토피 · 무드인사이드 · 인사일런스', priceText: '6~11만원대', searchKeyword: '원턱 와이드 울 슬랙스' },
              { itemName: '포터리 / 우영미 울 와이드 트라우저', brandHint: '포터리 · 렉토 · 우영미', priceText: '22만원 이상', searchKeyword: '디자이너 울 와이드 슬랙스' }
            ),
            shoppingLinks: createShoppingLinks('원턱 와이드 기모 슬랙스'),
          },
          {
            id: 'item-m-4',
            category: 'shoes',
            categoryLabel: '슈즈/잡화',
            name: '스퀘어토 레더 로퍼 & 캐시미어 머플러',
            recommendedMaterial: '천연 소가죽 & 캐시미어 100%',
            tempSuitability: '겨울 드뮤어 포인트',
            whyItFits: '발목까지 보온되는 두툼한 울 삭스에 로퍼와 머플러를 더해 한파를 막습니다.',
            estimatedPrice: '35,000원 ~ 220,000원',
            tierVariants: makeVariants(
              { itemName: '스파오 / 유니클로 히트텍 머플러 & 더비 로퍼', brandHint: '스파오 · 무신사 스탠다드', priceText: '2.9~4.9만원', searchKeyword: '캐시미어 터치 머플러' },
              { itemName: '하루타 / 로스트가든 레더 페니 로퍼', brandHint: '하루타 · 쿠어 · 하이버', priceText: '9~14만원대', searchKeyword: '레더 페니 로퍼' },
              { itemName: '아크네 스튜디오 머플러 & 파라부트 로퍼', brandHint: '아크네 · 파라부트 · 바스', priceText: '25만원 이상', searchKeyword: '아크네 머플러' }
            ),
            shoppingLinks: createShoppingLinks('캐시미어 머플러'),
          },
        ]
      : isMid
      ? [
          {
            id: 'item-m-1',
            category: 'outer',
            categoryLabel: '아우터',
            name: '세미 오버핏 맥 트렌치코트 (베이지/오크)',
            recommendedMaterial: '고밀도 코튼 개버딘 발수 가공',
            tempSuitability: '12℃ ~ 18℃ 환절기 최적',
            whyItFits: '생활 방풍이 되어 아침저녁 찬바람을 막아주고 톤온톤 드뮤어 무드를 극대화합니다.',
            estimatedPrice: '79,000원 ~ 350,000원',
            tierVariants: makeVariants(
              { itemName: '스파오 / 지오다노 오버핏 맥코트', brandHint: '스파오 · 무신사 스탠다드', priceText: '4.9~7.9만원', searchKeyword: '오버핏 맥 트렌치코트' },
              { itemName: '던스트 / 시눈 릴렉스드 트렌치코트', brandHint: '던스트 · 시눈 · 인사일런스', priceText: '13~19만원대', searchKeyword: '던스트 트렌치코트' },
              { itemName: '렉토 / 아모멘토 헤비 개버딘 트렌치', brandHint: '렉토 · 아모멘토 · 마가렛호웰', priceText: '35만원 이상', searchKeyword: '렉토 트렌치코트' }
            ),
            shoppingLinks: createShoppingLinks('오버핏 트렌치코트'),
          },
          {
            id: 'item-m-2',
            category: 'top',
            categoryLabel: '상의',
            name: '소프트 케이블 라운드 니트 + 화이트 레이어드 티',
            recommendedMaterial: '코튼 울 혼방 & 20수 코튼 티',
            tempSuitability: '15℃ ~ 20℃ 단독 착용 최적',
            whyItFits: '화이트 이너 티셔츠의 밑단과 목선이 살짝 보이게 레이어드하는 것이 요즘 2030의 정석입니다.',
            estimatedPrice: '35,000원 ~ 170,000원',
            tierVariants: makeVariants(
              { itemName: '탑텐 / 무신사 스탠다드 코튼 케이블 니트', brandHint: '탑텐 · 무신사 스탠다드 · 에이블리', priceText: '2.9~4.5만원', searchKeyword: '코튼 케이블 라운드 니트' },
              { itemName: '예일 / 커버낫 / 닉앤니콜 케이블 니트', brandHint: '예일 · 커버낫 · 마리떼', priceText: '6~11만원대', searchKeyword: '케이블 니트 레이어드' },
              { itemName: '폴로 랄프로렌 / 메종키츠네 케이블 니트', brandHint: '폴로 · 메종키츠네 · 아미', priceText: '18만원 이상', searchKeyword: '폴로 케이블 니트' }
            ),
            shoppingLinks: createShoppingLinks('케이블 라운드 니트'),
          },
          {
            id: 'item-m-3',
            category: 'bottom',
            categoryLabel: '하의',
            name: '미드블루 세미와이드 스트레이트 데님',
            recommendedMaterial: '13.5oz 난스판 코튼 데님',
            tempSuitability: '사계절 적정 두께',
            whyItFits: '적당한 두께감으로 낮에는 덥지 않고 저녁 바람에도 다리가 시리지 않습니다.',
            estimatedPrice: '39,000원 ~ 190,000원',
            tierVariants: makeVariants(
              { itemName: '모디파이드 / 토피 와이드 스트레이트 데님', brandHint: '토피 · 무신사 스탠다드 · 지그재그', priceText: '3.9~4.9만원', searchKeyword: '세미와이드 중청 데님' },
              { itemName: '플랙 / 페이탈리즘 / 리바이스 501', brandHint: '플랙 · 페이탈리즘 · 리바이스', priceText: '8~13만원대', searchKeyword: '페이탈리즘 와이드 데님' },
              { itemName: '아워레가시 / 오라리 워시드 와이드 데님', brandHint: '아워레가시 · 스튜디오니콜슨', priceText: '25만원 이상', searchKeyword: '아워레가시 데님' }
            ),
            shoppingLinks: createShoppingLinks('세미와이드 중청 데님'),
          },
          {
            id: 'item-m-4',
            category: 'shoes',
            categoryLabel: '슈즈/잡화',
            name: '독일군 스니커즈 (화이트/스웨이드 믹스)',
            recommendedMaterial: '천연 소가죽 & 스웨이드',
            tempSuitability: '데일리 올라운드',
            whyItFits: '스웨이드 포인트가 들어가 어떤 2030 미니멀·데님 코디에도 자연스럽게 녹아듭니다.',
            estimatedPrice: '49,000원 ~ 320,000원',
            tierVariants: makeVariants(
              { itemName: '무신사 스탠다드 독일군 스니커즈', brandHint: '무신사 스탠다드 · 슈펜', priceText: '4.9만원대', searchKeyword: '독일군 스니커즈' },
              { itemName: '아디다스 BW 아미 / 조셉트 스미스', brandHint: '아디다스 · 조셉트 · 로스트가든', priceText: '11~14만원대', searchKeyword: '아디다스 독일군 BW아미' },
              { itemName: '메종 마르지엘라 레플리카 독일군', brandHint: '마르지엘라 · 리프로덕션오브파운드', priceText: '30만원 이상', searchKeyword: '마르지엘라 독일군' }
            ),
            shoppingLinks: createShoppingLinks('독일군 스니커즈'),
          },
        ]
      : [
          {
            id: 'item-m-1',
            category: 'outer',
            categoryLabel: '아우터',
            name: '포터블 나일론 경량 쉘 자켓 (실내 냉방용)',
            recommendedMaterial: '경량 나일론 발수 립스탑',
            tempSuitability: '실내 냉방 / 소나기 대비',
            whyItFits: '여름철 카페·지하철의 강한 에어컨 바람에 대비해 가볍게 걸쳐 입기 좋습니다.',
            estimatedPrice: '39,000원 ~ 220,000원',
            tierVariants: makeVariants(
              { itemName: '유니클로 포켓터블 UV컷 파카', brandHint: '유니클로 · 탑텐', priceText: '3.9~4.9만원', searchKeyword: '경량 패커블 바람막이' },
              { itemName: '노스페이스 화이트라벨 / 파타고니아 후디니', brandHint: '노스페이스 · 커버낫', priceText: '9~14만원대', searchKeyword: '화이트라벨 바람막이' },
              { itemName: '아크테릭스 스쿼미시 후디', brandHint: '아크테릭스 · 케일', priceText: '22만원 이상', searchKeyword: '아크테릭스 스쿼미시' }
            ),
            shoppingLinks: createShoppingLinks('경량 나일론 바람막이'),
          },
          {
            id: 'item-m-2',
            category: 'top',
            categoryLabel: '상의',
            name: '스카이블루 프렌치 린넨 오버핏 셔츠',
            recommendedMaterial: '프렌치 린넨 100%',
            tempSuitability: '25℃ 이상 고온',
            whyItFits: '살갗에 들러붙지 않고 땀이 빠르게 건조되어 한여름에도 청량한 2030 여름룩을 완성합니다.',
            estimatedPrice: '35,000원 ~ 160,000원',
            tierVariants: makeVariants(
              { itemName: '유니클로 프리미엄 리넨 셔츠', brandHint: '유니클로 · 무신사 스탠다드', priceText: '3.9~4.9만원', searchKeyword: '린넨 오픈카라 셔츠' },
              { itemName: '포터리 / 브론슨 / 수아레 린넨 셔츠', brandHint: '수아레 · 라퍼지스토어 · 던스트', priceText: '5.5~11만원대', searchKeyword: '오버핏 린넨 셔츠' },
              { itemName: '폴로 랄프로렌 린넨 릴렉스 셔츠', brandHint: '폴로 · 르메르 · 아미', priceText: '18만원 이상', searchKeyword: '폴로 린넨 셔츠' }
            ),
            shoppingLinks: createShoppingLinks('오버핏 린넨 셔츠'),
          },
          {
            id: 'item-m-3',
            category: 'bottom',
            categoryLabel: '하의',
            name: '에크루 원턱 린넨-코튼 버뮤다 쇼츠',
            recommendedMaterial: '린넨 55% 코튼 45%',
            tempSuitability: '한여름 쾌적',
            whyItFits: '무릎을 덮거나 살짝 걸치는 롱 버뮤다 기장이 요즘 2030 여름 팬츠의 핵심 트렌드입니다.',
            estimatedPrice: '29,000원 ~ 150,000원',
            tierVariants: makeVariants(
              { itemName: '무신사 스탠다드 린넨 블렌드 버뮤다 쇼츠', brandHint: '무신사 스탠다드 · 스파오', priceText: '2.9~3.9만원', searchKeyword: '린넨 버뮤다 반바지' },
              { itemName: '디미트리블랙 / 파르티멘토 원턱 버뮤다 쇼츠', brandHint: '파르티멘토 · 토피 · 예일', priceText: '5~8만원대', searchKeyword: '원턱 버뮤다 팬츠' },
              { itemName: '스튜디오 니콜슨 / 르메르 버뮤다 쇼츠', brandHint: '포터리 · 스튜디오 니콜슨', priceText: '18만원 이상', searchKeyword: '디자이너 버뮤다 쇼츠' }
            ),
            shoppingLinks: createShoppingLinks('원턱 버뮤다 반바지'),
          },
          {
            id: 'item-m-4',
            category: 'shoes',
            categoryLabel: '슈즈/잡화',
            name: '리커버리 클로그 / 레더 슬라이드 & 뿔테 선글라스',
            recommendedMaterial: 'EVA 쿠션 / 소가죽 & UV400 아세테이트',
            tempSuitability: '자외선 & 열기 차단',
            whyItFits: '가볍고 땀에 강한 슬라이드와 2030 필수 포인트인 틴트/뿔테 선글라스로 여름 무드를 완성합니다.',
            estimatedPrice: '29,000원 ~ 260,000원',
            tierVariants: makeVariants(
              { itemName: '토앤토 / 무신사 스탠다드 리커버리 플립플랍', brandHint: '토앤토 · 블루엘리펀트', priceText: '3.5~4.9만원', searchKeyword: '리커버리 슬라이드 샌들' },
              { itemName: '우포스 / 버켄스탁 보스턴 & 카린 선글라스', brandHint: '우포스 · 버켄스탁 · 카린', priceText: '8~14만원대', searchKeyword: '버켄스탁 보스턴' },
              { itemName: '젠틀몬스터 선글라스 & 살로몬 RX 슬라이드', brandHint: '젠틀몬스터 · 살로몬 · 보테가', priceText: '22만원 이상', searchKeyword: '젠틀몬스터 선글라스' }
            ),
            shoppingLinks: createShoppingLinks('버켄스탁 보스턴 슬라이드'),
          },
        ],
  };

  // 2. 고프코어 & 테크 아웃도어 (2030 유행 최전선)
  const gorpcoreLook: OutfitCoordination = {
    id: 'outfit-gorpcore',
    styleCategory: 'gorpcore',
    categoryName: '고프코어 & 테크',
    trendTag: '2030 대세 · 아웃도어 믹스매치',
    isHotTrend: true,
    trendWhyPopular:
      '아크테릭스·살로몬·산산기어 등 등산/아웃도어 테크웨어를 도심 데일리 룩으로 재해석해 비·바람에 가장 강한 요즘 2030 최고 인기 스타일입니다.',
    title: isCold
      ? '고어텍스 다운 파카 & 테크니컬 플리스 레이어드'
      : isMid
      ? '배색 쉘 윈드브레이커 & 나일론 파라슈트 카고'
      : '메쉬 아웃도어 베스트 & 쿨링 테크 쇼츠 믹스',
    subtitle: '방풍·방수 기능성으로 변덕스러운 날씨를 완벽히 방어하는 힙한 아웃도어 무드',
    tempRangeText: `${weather.minTemp}℃ ~ ${weather.maxTemp}℃ 방풍·발수`,
    targetTemp: '비·바람 완벽 대응',
    thermalVerdict: {
      comfortRating: 'PERFECT',
      summary: '발수·방풍 나일론 쉘 소재 덕분에 갑작스런 소나기나 도심 빌딩풍에도 체온을 완벽히 유지합니다.',
      morningFeel: '지퍼와 스트링을 조여 찬바람 차단',
      afternoonFeel: '가벼운 쉘 소재로 활동 시 땀 차지 않음',
      eveningFeel: '후드 착용 시 체감온도 2℃ 상승 효과',
    },
    image: OUTFIT_IMAGES.gorpcoreSeoul,
    items: [
      {
        id: 'item-g-1',
        category: 'outer',
        categoryLabel: '아우터',
        name: isCold ? '고어텍스 경량 다운 파카' : '투톤 테크니컬 쉘 윈드브레이커',
        recommendedMaterial: '3레이어 방풍 발수 나일론',
        tempSuitability: '비·강풍 완벽 방어',
        whyItFits: '밑단 스트링을 조여 크롭하게 입는 것이 요즘 고프코어 핏의 핵심입니다.',
        estimatedPrice: '59,000원 ~ 490,000원',
        tierVariants: makeVariants(
          { itemName: '무신사 스탠다드 / 후아유 나일론 쉘 바람막이', brandHint: '후아유 · 스파오 · 코드그라피', priceText: '4.9만원 이하', searchKeyword: '나일론 쉘 바람막이' },
          { itemName: '디스이즈네버댓 / 산산기어 / 예일 쉘 자켓', brandHint: '산산기어 · 디스이즈네버댓 · 케일', priceText: '11~15만원대', searchKeyword: '산산기어 바람막이 자켓' },
          { itemName: '아크테릭스 베타 자켓 / 앤드원더 쉘 자켓', brandHint: '아크테릭스 · 살로몬 · 앤드원더', priceText: '35만원 이상', searchKeyword: '아크테릭스 베타 자켓' }
        ),
        shoppingLinks: createShoppingLinks('고프코어 쉘 바람막이'),
      },
      {
        id: 'item-g-2',
        category: 'top',
        categoryLabel: '상의',
        name: isHot ? '쿨링 메쉬 유틸리티 반팔티' : '헤비웨이트 1/4 집업 플리스/스웻',
        recommendedMaterial: '속건성 폴리에스터 & 헤비 코튼',
        tempSuitability: '땀 배출 및 레이어드 최적화',
        whyItFits: '실내에서 겉옷을 벗었을 때도 절개 디테일 덕분에 단품 존재감이 확실합니다.',
        estimatedPrice: '35,000원 ~ 160,000원',
        tierVariants: makeVariants(
          { itemName: '지오다노 / 탑텐 하프집업 스웻셔츠', brandHint: '탑텐 · 무신사 스탠다드', priceText: '3~4.5만원', searchKeyword: '하프집업 맨투맨' },
          { itemName: '노스페이스 / 디스이즈네버댓 테크 풀오버', brandHint: '디스이즈네버댓 · 예일 · 카브엠트', priceText: '7~12만원대', searchKeyword: '디스이즈네버댓 하프집업' },
          { itemName: '파타고니아 신칠라 / 스톤아일랜드 스웻', brandHint: '파타고니아 · 아크테릭스', priceText: '18만원 이상', searchKeyword: '파타고니아 신칠라' }
        ),
        shoppingLinks: createShoppingLinks('고프코어 하프집업'),
      },
      {
        id: 'item-g-3',
        category: 'bottom',
        categoryLabel: '하의',
        name: '나일론 절개 파라슈트 카고 팬츠',
        recommendedMaterial: '바스락 립스탑 나일론',
        tempSuitability: '비 오는 날 젖어도 빠른 건조',
        whyItFits: '생활 발수 및 속건 소재로 비 오는 날 밑단이 젖어도 15분 내로 보송하게 마릅니다.',
        estimatedPrice: '39,000원 ~ 210,000원',
        tierVariants: makeVariants(
          { itemName: '스파오 / 트릴리온 와이드 파라슈트 카고 팬츠', brandHint: '트릴리온 · 에이블리 · 스파오', priceText: '3.9~4.9만원', searchKeyword: '나일론 파라슈트 카고 팬츠' },
          { itemName: '코드그라피 / 비터셀즈 / 그레일즈 카고 팬츠', brandHint: '코드그라피 · 비터셀즈 · 마뗑킴', priceText: '6.9~12만원대', searchKeyword: '나일론 절개 팬츠' },
          { itemName: '산산기어 / 아크테릭스 테크니컬 팬츠', brandHint: '산산기어 · 아크테릭스 · 케일', priceText: '20만원 이상', searchKeyword: '산산기어 팬츠' }
        ),
        shoppingLinks: createShoppingLinks('나일론 파라슈트 카고 팬츠'),
      },
      {
        id: 'item-g-4',
        category: 'shoes',
        categoryLabel: '슈즈/잡화',
        name: '살로몬 스타일 트레일 러닝화 & 나일론 크로스백',
        recommendedMaterial: '고어텍스 메쉬 & 비브람 아웃솔',
        tempSuitability: '우천 시 미끄럼 방지 & 장거리 보행',
        whyItFits: '요즘 2030 성수동 거리에서 가장 많이 보이는 트레일화 + 슬링백 조합입니다.',
        estimatedPrice: '59,000원 ~ 260,000원',
        tierVariants: makeVariants(
          { itemName: '휠라 / 뉴발란스 / 아키클래식 트레일 러닝화', brandHint: '슈펜 · 아키클래식 · 휠라', priceText: '4.9만원 이하', searchKeyword: '트레일 러닝화 운동화' },
          { itemName: '살로몬 알파인 / 아식스 젤 카야노 / 나이키 ACG', brandHint: '아식스 · 메렐 · 나이키 ACG', priceText: '11~15만원대', searchKeyword: '아식스 트레일 스니커즈' },
          { itemName: '살로몬 XT-6 고어텍스 / 호카 토르', brandHint: '살로몬 · 호카 · ROA', priceText: '23만원 이상', searchKeyword: '살로몬 XT-6 고어텍스' }
        ),
        shoppingLinks: createShoppingLinks('살로몬 XT-6 트레일 러닝화'),
      },
    ],
  };

  // 3. 성수 워크웨어 & 데님 셋업
  const workwearLook: OutfitCoordination = {
    id: 'outfit-workwear',
    styleCategory: 'workwear',
    categoryName: '성수 워크웨어',
    trendTag: '성수동 힙스터 · 칼하트/바버 무드',
    isHotTrend: true,
    trendWhyPopular:
      '코듀로이 카라가 달린 디트로이트/헌팅 자켓과 워싱 데님, 스웨이드 슈즈의 빈티지한 질감이 요즘 성수·연남 2030 사이에서 뜨거운 인기입니다.',
    title: isCold
      ? '시어링 코듀로이 워크자켓 & 헤비 셀비지 데님'
      : isMid
      ? '코듀로이 카라 캔버스 초어 자켓 & 와이드 생지 데님'
      : '워크 포켓 반팔 셔츠 & 워싱 카펜터 버뮤다',
    subtitle: '탄탄한 캔버스와 데님 조직으로 바람을 막고 입을수록 멋이 살아나는 워크웨어',
    tempRangeText: `${weather.minTemp}℃ ~ ${weather.maxTemp}℃ 빈티지 무드`,
    targetTemp: '바람 차단 탄탄한 코튼',
    thermalVerdict: {
      comfortRating: isCold ? 'NEED_OUTER' : 'PERFECT',
      summary: '고밀도 코튼 캔버스 조직이 외부 찬바람을 막아주면서도 땀이 차지 않아 활동적인 날에 최적입니다.',
      morningFeel: '칼라를 세우면 목 바람까지 차단',
      afternoonFeel: '자켓 지퍼를 열고 이너 티셔츠와 여유롭게 연출',
      eveningFeel: '두툼한 원단감 덕분에 저녁에도 든든함 유지',
    },
    image: OUTFIT_IMAGES.casualLayer,
    items: [
      {
        id: 'item-w-1',
        category: 'outer',
        categoryLabel: '아우터',
        name: '코듀로이 카라 캔버스 초어 워크자켓',
        recommendedMaterial: '14oz 코튼 덕 캔버스 & 코듀로이',
        tempSuitability: '10℃ ~ 19℃ 강풍 차단',
        whyItFits: '구김 걱정 없이 편하게 걸쳐 입을 수 있고 빈티지한 아메카지/워크웨어 무드를 완성합니다.',
        estimatedPrice: '49,000원 ~ 290,000원',
        tierVariants: makeVariants(
          { itemName: '유니클로 유틸리티 쇼트 블루종 / 스파오 워크자켓', brandHint: '유니클로 · 스파오 · 지오다노', priceText: '4.9만원 이하', searchKeyword: '코듀로이 카라 워크자켓' },
          { itemName: '칼하트 WIP / 커버낫 / 브론슨 초어 워크자켓', brandHint: '칼하트 · 커버낫 · 노매뉴얼', priceText: '11~15만원대', searchKeyword: '워크자켓 디트로이트 자켓' },
          { itemName: '바버 비데일 / 칼하트 디트로이트 오리지널', brandHint: '바버 · 칼하트 WIP · RRL', priceText: '28만원 이상', searchKeyword: '바버 비데일 자켓' }
        ),
        shoppingLinks: createShoppingLinks('코듀로이 카라 워크자켓'),
      },
      {
        id: 'item-w-2',
        category: 'top',
        categoryLabel: '상의',
        name: '헤비웨이트 헨리넥 롱슬리브 / 피그먼트 티',
        recommendedMaterial: '고중량 워싱 코튼',
        tempSuitability: '단독 및 아우터 이너',
        whyItFits: '피그먼트 워싱 컬러가 어스톤 워크자켓과 완벽한 색감 조화를 이룹니다.',
        estimatedPrice: '25,000원 ~ 95,000원',
        tierVariants: makeVariants(
          { itemName: '무신사 스탠다드 / 에잇세컨즈 피그먼트 긴팔티', brandHint: '무신사 스탠다드 · 탑텐', priceText: '2.5~3.5만원', searchKeyword: '피그먼트 워싱 긴팔티' },
          { itemName: '디스이즈네버댓 / 예일 / 세터 워크 롱슬리브', brandHint: '세터 · 예일 · 1993스튜디오', priceText: '5.5~8.9만원', searchKeyword: '피그먼트 롱슬리브' },
          { itemName: '아메리칸 빈티지 / 스투시 헤비 티셔츠', brandHint: '스투시 · 엔지니어드가먼츠', priceText: '15만원 이상', searchKeyword: '스투시 롱슬리브' }
        ),
        shoppingLinks: createShoppingLinks('피그먼트 워싱 긴팔티'),
      },
      {
        id: 'item-w-3',
        category: 'bottom',
        categoryLabel: '하의',
        name: '더블니 카펜터 와이드 데님 팬츠',
        recommendedMaterial: '워싱 코튼 데님',
        tempSuitability: '사계절 탄탄한 착용감',
        whyItFits: '무릎 보강 절개와 사이드 툴 포켓 디테일로 2030 워크웨어 감성을 정확히 저격합니다.',
        estimatedPrice: '42,000원 ~ 180,000원',
        tierVariants: makeVariants(
          { itemName: '트릴리온 / 모디파이드 더블니 카펜터 데님', brandHint: '트릴리온 · 지그재그 · 에이블리', priceText: '3.9~4.9만원', searchKeyword: '더블니 카펜터 팬츠' },
          { itemName: '리(LEE) / 커버낫 / 브라운브레스 카펜터 팬츠', brandHint: '리(LEE) · 브라운브레스 · 디키즈', priceText: '7.9~13만원대', searchKeyword: '카펜터 와이드 데님' },
          { itemName: '칼하트 WIP 더블니 팬츠 / 오어슬로우', brandHint: '칼하트 WIP · 오어슬로우', priceText: '16만원 이상', searchKeyword: '칼하트 더블니 팬츠' }
        ),
        shoppingLinks: createShoppingLinks('더블니 카펜터 데님'),
      },
      {
        id: 'item-w-4',
        category: 'shoes',
        categoryLabel: '슈즈/잡화',
        name: '스웨이드 왈라비 모카신 & 워싱 볼캡',
        recommendedMaterial: '스웨이드 레더 & 코튼 트윌',
        tempSuitability: '가을·겨울 텍스처 포인트',
        whyItFits: '스웨이드 소재의 포근한 질감이 워크웨어 팬츠 밑단과 환상적인 비율을 만듭니다.',
        estimatedPrice: '39,000원 ~ 240,000원',
        tierVariants: makeVariants(
          { itemName: '슈펜 스웨이드 모카신 & 이미스/폴로 스타일 볼캡', brandHint: '슈펜 · 무신사 스탠다드', priceText: '3.9~4.9만원', searchKeyword: '스웨이드 모카신 슈즈' },
          { itemName: '클락스 스타일 스웨이드 왈라비 & 이미스 볼캡', brandHint: '이미스 · 로스트가든 · 로크', priceText: '8~14만원대', searchKeyword: '이미스 볼캡' },
          { itemName: '클락스 오리지널 왈라비 스웨이드', brandHint: '클락스 오리지널 · 레드윙', priceText: '20만원 이상', searchKeyword: '클락스 왈라비' }
        ),
        shoppingLinks: createShoppingLinks('클락스 왈라비 스웨이드'),
      },
    ],
  };

  // 4. 꾸안꾸 시티보이 & 오피스코어
  const cityboyLook: OutfitCoordination = {
    id: 'outfit-cityboy',
    styleCategory: 'cityboy',
    categoryName: '시티보이·오피스코어',
    trendTag: '출근+주말 겸용 · 긱시크/프레피',
    isHotTrend: true,
    trendWhyPopular:
      '오버핏 셔츠와 뿔테안경(긱시크), 블레이저나 니트 베스트를 루즈하게 풀어내 출근룩과 성수동 카페 룩을 동시에 만족시키는 2030 직장인 대세 코디입니다.',
    title: isCold
      ? '네이비 블레이저 + 경량 패딩 베스트 & 울 치노'
      : isMid
      ? '오버핏 옥스포드 셔츠 & 릴렉스 블레이저 오피스코어'
      : '반팔 옥스포드 셔츠 & 쿨맥스 테이퍼드 슬랙스',
    subtitle: '지하철·사무실 냉난방과 야외 기온 차이를 스마트하게 해결하는 2030 오피스코어',
    tempRangeText: `${weather.minTemp}℃ ~ ${weather.maxTemp}℃ 출퇴근`,
    targetTemp: '실내외 완벽 밸런스',
    thermalVerdict: {
      comfortRating: 'PERFECT',
      summary: '사무실의 건조한 난방·에어컨과 출퇴근길 바깥 기온 차이를 레이어드 조끼와 블레이저로 유연하게 조절합니다.',
      morningFeel: '출근길 블레이저와 스카프로 단정하게 방풍',
      afternoonFeel: '사무실에서는 블레이저 벗고 셔츠 핏 유지',
      eveningFeel: '퇴근 후 저녁 약속에도 손색없는 세련된 실루엣',
    },
    image: isCold ? OUTFIT_IMAGES.winterPuffer : OUTFIT_IMAGES.hero,
    items: [
      {
        id: 'item-c-1',
        category: 'outer',
        categoryLabel: '아우터',
        name: isCold ? '싱글 울 블레이저 + 이너 경량 조끼' : '세미 오버핏 투버튼 테일러드 블레이저',
        recommendedMaterial: '울 블렌드 & 구김방지 TR 스판',
        tempSuitability: '스마트 오피스 & 데일리',
        whyItFits: '어깨가 너무 딱딱하지 않은 릴렉스드 핏이라 슬랙스뿐 아니라 데님과도 찰떡입니다.',
        estimatedPrice: '59,000원 ~ 290,000원',
        tierVariants: makeVariants(
          { itemName: '무신사 스탠다드 / 지오다노 릴렉스드 블레이저', brandHint: '무신사 스탠다드 · 스파오', priceText: '4.9~6.9만원', searchKeyword: '오버핏 블레이저 자켓' },
          { itemName: '인사일런스 / 드로우핏 / 던스트 울 블레이저', brandHint: '인사일런스 · 던스트 · 토피', priceText: '12~15만원대', searchKeyword: '던스트 블레이저' },
          { itemName: '포터리 / 메종키츠네 / 르메르 테일러드 자켓', brandHint: '포터리 · 렉토 · 비이커', priceText: '28만원 이상', searchKeyword: '포터리 자켓' }
        ),
        shoppingLinks: createShoppingLinks('오버핏 테일러드 블레이저'),
      },
      {
        id: 'item-c-2',
        category: 'top',
        categoryLabel: '상의',
        name: '루즈핏 스트라이프 옥스포드 셔츠',
        recommendedMaterial: '이지케어 고밀도 옥스포드 코튼',
        tempSuitability: '사계절 레이어드 코어',
        whyItFits: '구김이 적고 탄탄해 블레이저 안에 입거나, 얇은 티셔츠 위에 아우터처럼 툭 걸치기 좋습니다.',
        estimatedPrice: '32,000원 ~ 180,000원',
        tierVariants: makeVariants(
          { itemName: '유니클로 / 스파오 오버사이즈 옥스포드 셔츠', brandHint: '유니클로 · 탑텐 · 무신사 스탠다드', priceText: '2.9~3.9만원', searchKeyword: '오버핏 옥스포드 셔츠' },
          { itemName: '포터리 스타일 / 세터 / 캘빈클라인 스트라이프 셔츠', brandHint: '세터 · 86로드 · 드로우핏', priceText: '6.9~11만원대', searchKeyword: '스트라이프 옥스포드 셔츠' },
          { itemName: '폴로 랄프로렌 / 브룩스브라더스 옥스포드 셔츠', brandHint: '폴로 랄프로렌 · 톰브라운', priceText: '18만원 이상', searchKeyword: '폴로 옥스포드 셔츠' }
        ),
        shoppingLinks: createShoppingLinks('오버핏 스트라이프 옥스포드 셔츠'),
      },
      {
        id: 'item-c-3',
        category: 'bottom',
        categoryLabel: '하의',
        name: '히든밴딩 벌룬 치노 / 원턱 와이드 슬랙스',
        recommendedMaterial: '워셔블 스판 코튼·폴리',
        tempSuitability: '장시간 사무실 착석 편안함',
        whyItFits: '허리 히든 밴딩과 여유 있는 허벅지 핏으로 하루 종일 앉아 일해도 답답하지 않습니다.',
        estimatedPrice: '38,000원 ~ 170,000원',
        tierVariants: makeVariants(
          { itemName: '무신사 스탠다드 히든밴딩 벌룬 치노팬츠', brandHint: '무신사 스탠다드 · 탑텐', priceText: '3.9~4.5만원', searchKeyword: '벌룬 치노팬츠' },
          { itemName: '비슬로우 / 어나더오피스 스타일 원턱 치노', brandHint: '비슬로우 · 에스피오나지 · 쿠어', priceText: '7~11만원대', searchKeyword: '원턱 와이드 치노팬츠' },
          { itemName: '어나더오피스 / 스튜디오니콜슨 볼륨 팬츠', brandHint: '어나더오피스 · 포터리', priceText: '17만원 이상', searchKeyword: '어나더오피스 팬츠' }
        ),
        shoppingLinks: createShoppingLinks('원턱 와이드 치노팬츠'),
      },
      {
        id: 'item-c-4',
        category: 'shoes',
        categoryLabel: '슈즈/잡화',
        name: '긱시크 뿔테 안경 & 나일론 메신저/브리프백',
        recommendedMaterial: '아세테이트 프레임 & 코듀라 나일론',
        tempSuitability: '2030 오피스코어 키 아이템',
        whyItFits: '안경 하나와 노트북이 쏙 들어가는 메신저백만 더해도 단번에 시티보이·오피스코어 감성이 살아납니다.',
        estimatedPrice: '29,000원 ~ 250,000원',
        tierVariants: makeVariants(
          { itemName: '블루엘리펀트 / 어크루 뿔테 안경 & 크로스백', brandHint: '블루엘리펀트 · 무신사 스탠다드', priceText: '3.5~4.9만원', searchKeyword: '긱시크 뿔테 안경' },
          { itemName: '카린 / 마스마룰즈 / 로우로우 백팩·메신저백', brandHint: '로우로우 · 마뗑킴 · 카린', priceText: '6~14만원대', searchKeyword: '로우로우 메신저백' },
          { itemName: '모스콧 렘토쉬 안경 & 포터 탱커 백', brandHint: '모스콧 · 요시다 포터', priceText: '28만원 이상', searchKeyword: '모스콧 렘토쉬' }
        ),
        shoppingLinks: createShoppingLinks('뿔테 안경 메신저백'),
      },
    ],
  };

  // 5. 한남·연남 감성 위크엔드 & 데이트룩
  const dateLook: OutfitCoordination = {
    id: 'outfit-date',
    styleCategory: 'date',
    categoryName: '한남 데이트룩',
    trendTag: '감성 텍스처 · 톤온톤 크롭 레이어드',
    isHotTrend: false,
    trendWhyPopular:
      '부드러운 부클·모헤어 니트 질감과 크롭한 상의 비율, 찰랑이는 맥시 스커트/슬랙스가 자연광에서 사진이 가장 예쁘게 나오는 데이트 정석입니다.',
    title: isCold
      ? '소프트 모헤어 가디건 & 롱 플리츠 스커트'
      : isMid
      ? '부클 크롭 집업 자켓 & 세미와이드 슬랙스'
      : '시스루 린넨 가디건 & 찰랑이는 맥시 슬립 셋업',
    subtitle: '실내 카페와 야외 산책길 모두에서 따뜻함과 화사한 색감을 놓치지 않는 데이트룩',
    tempRangeText: `${weather.minTemp}℃ ~ ${weather.maxTemp}℃ 무드`,
    targetTemp: '감성 사진·보온 균형',
    thermalVerdict: {
      comfortRating: 'PERFECT',
      summary: '포근한 니트 질감이 보온을 지켜주면서도, 실내 카페에 들어갔을 때 가디건/집업을 편히 여밀 수 있어 유용합니다.',
      morningFeel: '부드러운 니트로 포근하게 보온',
      afternoonFeel: '자연광에서 돋보이는 화사한 크림·토프 컬러',
      eveningFeel: '지퍼를 끝까지 올려 찬바람 차단',
    },
    image: OUTFIT_IMAGES.hannamDate,
    items: [
      {
        id: 'item-d-1',
        category: 'outer',
        categoryLabel: '아우터',
        name: '소프트 부클레 / 모헤어 투웨이 니트 집업',
        recommendedMaterial: '알파카 울 혼방 부클레',
        tempSuitability: '13℃ ~ 20℃ 데이트룩',
        whyItFits: '투웨이 지퍼로 아래쪽을 살짝 열어 입으면 다리가 길어 보이고 답답함이 없습니다.',
        estimatedPrice: '39,000원 ~ 190,000원',
        tierVariants: makeVariants(
          { itemName: '지그재그 / 에이블리 부클 투웨이 니트 집업', brandHint: '에이블리 · 지그재그 · 스파오', priceText: '3.5~4.9만원', searchKeyword: '부클 투웨이 니트 집업' },
          { itemName: '시눈 / 마르디메크르디 / 오르 니트 가디건', brandHint: '시눈 · 시티브리즈 · 29CM', priceText: '8~14만원대', searchKeyword: '29CM 부클 니트 집업' },
          { itemName: '이미스 / 아미 / 렉토 알파카 니트 집업', brandHint: '렉토 · 아미 · 아페쎄', priceText: '20만원 이상', searchKeyword: 'W컨셉 알파카 니트 집업' }
        ),
        shoppingLinks: createShoppingLinks('부클 투웨이 니트 집업'),
      },
      {
        id: 'item-d-2',
        category: 'top',
        categoryLabel: '상의',
        name: '소프트 스퀘어넥 텐셀 슬림 롱슬리브',
        recommendedMaterial: '모달/텐셀 95% 스판 5%',
        tempSuitability: '실내에서 겉옷 벗었을 때 포인트',
        whyItFits: '피부에 닿는 촉감이 부드럽고 목선이 여리여리하게 드러나 데이트 무드를 살립니다.',
        estimatedPrice: '19,000원 ~ 85,000원',
        tierVariants: makeVariants(
          { itemName: '에이블리 / 무신사 스탠다드 모달 스퀘어넥 티', brandHint: '지그재그 · 에이블리', priceText: '1.9~2.9만원', searchKeyword: '텐셀 스퀘어넥 긴팔티' },
          { itemName: '닉앤니콜 / 글로니 / 던스트 슬림 티셔츠', brandHint: '글로니 · 닉앤니콜 · 론론', priceText: '4.5~7.5만원', searchKeyword: '글로니 롱슬리브' },
          { itemName: '메종 마르지엘라 / 르메르 슬림 니트탑', brandHint: '르메르 · 자크뮈스', priceText: '18만원 이상', searchKeyword: '르메르 슬림 니트탑' }
        ),
        shoppingLinks: createShoppingLinks('텐셀 스퀘어넥 긴팔티'),
      },
      {
        id: 'item-d-3',
        category: 'bottom',
        categoryLabel: '하의',
        name: 'A라인 롱 플리츠 스커트 / 세미와이드 팬츠',
        recommendedMaterial: '구김 없는 링클프리 폴리',
        tempSuitability: '바람에 흩날리는 감성 핏',
        whyItFits: '롱한 기장감이 발목까지 내려와 찬바람 노출을 줄여주면서도 우아한 움직임을 만듭니다.',
        estimatedPrice: '32,000원 ~ 180,000원',
        tierVariants: makeVariants(
          { itemName: '에이블리 / 지그재그 롱 플리츠 스커트', brandHint: '지그재그 · 에이블리', priceText: '2.9~4.5만원', searchKeyword: 'A라인 롱 플리츠 스커트' },
          { itemName: '로엠 / 시티브리즈 / 유메르 롱 스커트', brandHint: '시티브리즈 · 던스트 · W컨셉', priceText: '7~12만원대', searchKeyword: 'W컨셉 롱 플리츠 스커트' },
          { itemName: '렉토 / 아모멘토 맥시 플리츠 스커트', brandHint: '렉토 · 아모멘토', priceText: '22만원 이상', searchKeyword: '아모멘토 롱 스커트' }
        ),
        shoppingLinks: createShoppingLinks('A라인 롱 플리츠 스커트'),
      },
      {
        id: 'item-d-4',
        category: 'shoes',
        categoryLabel: '슈즈/잡화',
        name: '미들힐 앵클부츠 / 메리제인 & 호보백',
        recommendedMaterial: '소프트 비건 레더',
        tempSuitability: '장시간 산책 편안한 3~4cm 굽',
        whyItFits: '편안한 3~4cm 굽에 유행하는 볼링백/호보백을 매치해 실용성과 트렌드를 모두 잡았습니다.',
        estimatedPrice: '39,000원 ~ 280,000원',
        tierVariants: makeVariants(
          { itemName: '슈펜 / 지그재그 메리제인 & 나일론 호보백', brandHint: '슈펜 · 스파오 · 지그재그', priceText: '3.9~4.9만원', searchKeyword: '미니 호보백 앵클부츠' },
          { itemName: '마뗑킴 / 스탠드오일 오블롱백 & 삭스부츠', brandHint: '스탠드오일 · 마뗑킴 · 락피쉬', priceText: '8~14만원대', searchKeyword: '스탠드오일 호보백' },
          { itemName: '오소이 / 보테가 스타일 호보백 & 레더 부츠', brandHint: '오소이 · 폴렌 · 아카이브앱크', priceText: '25만원 이상', searchKeyword: '오소이 가방' }
        ),
        shoppingLinks: createShoppingLinks('스탠드오일 호보백'),
      },
    ],
  };

  // 6. Y2K & 원마일 힙 스트릿
  const streetLook: OutfitCoordination = {
    id: 'outfit-street',
    styleCategory: 'street',
    categoryName: '원마일·힙 스트릿',
    trendTag: '편안한 멋 · 블록코어/Y2K',
    isHotTrend: false,
    trendWhyPopular:
      '편하게 입은 듯하지만 투웨이 후드집업, 져지 트랙탑, 와이드 스웻팬츠와 레트로 러닝화의 비율이 살아있는 2030 캠퍼스·원마일 인기 코디입니다.',
    title: isCold
      ? '헤비 플리스 아노락 & 기모 와이드 스웻 셋업'
      : isMid
      ? '트랙 져지 자켓 & 헤비웨이트 투웨이 후드집업'
      : '블록코어 레트로 져지 티 & 와이드 스웻 쇼츠',
    subtitle: '주말 브런치, 캠퍼스, 산책 어디서나 가볍고 힙한 비율을 살려주는 원마일 룩',
    tempRangeText: `${weather.minTemp}℃ ~ ${weather.maxTemp}℃ 데일리`,
    targetTemp: '활동성 극대화',
    thermalVerdict: {
      comfortRating: 'LIGHT_LAYER',
      summary: '고중량 프렌치테리 원단으로 바람을 막아주고, 후드 모자나 지퍼 여밈으로 간편하게 체온을 조절합니다.',
      morningFeel: '지퍼를 끝까지 올려 목 보온 확보',
      afternoonFeel: '지퍼를 열어 이너 화이트 티와 시원하게 연출',
      eveningFeel: '포근한 기모/테리 안감으로 저녁 산책도 따뜻',
    },
    image: OUTFIT_IMAGES.hero,
    items: [
      {
        id: 'item-s-1',
        category: 'outer',
        categoryLabel: '아우터',
        name: isHot ? '라이트 나일론 트랙 자켓' : '700g 고중량 투웨이 후드집업',
        recommendedMaterial: '고중량 100% 코튼 프렌치테리',
        tempSuitability: '11℃ ~ 20℃ 캠퍼스/원마일',
        whyItFits: '모자 각이 탄탄하게 서고 투웨이 지퍼로 핏을 자유롭게 조절해 다리가 길어 보입니다.',
        estimatedPrice: '39,000원 ~ 160,000원',
        tierVariants: makeVariants(
          { itemName: '무신사 스탠다드 / 필루미네이트 헤비 후드집업', brandHint: '무신사 스탠다드 · 스파오', priceText: '3.9~4.9만원', searchKeyword: '헤비웨이트 투웨이 후드집업' },
          { itemName: '예일 / 커버낫 / 멜란지마스터 후드집업', brandHint: '멜란지마스터 · 예일 · 리(LEE)', priceText: '6.5~9.9만원', searchKeyword: '멜란지마스터 후드집업' },
          { itemName: '스투시 / 팔라스 / 슈프림 헤비 후드집업', brandHint: '스투시 · 아미 · 칼하트', priceText: '20만원 이상', searchKeyword: '스투시 후드집업' }
        ),
        shoppingLinks: createShoppingLinks('고중량 투웨이 후드집업'),
      },
      {
        id: 'item-s-2',
        category: 'top',
        categoryLabel: '상의',
        name: isHot ? '블록코어 V넥 져지 반팔티' : '레이어드 헤비 코튼 반팔/긴팔 티',
        recommendedMaterial: '메쉬 폴리 / 16수 헤비 코튼',
        tempSuitability: '단독 또는 레이어드 이너',
        whyItFits: '후드집업 아래 살짝 레이어드되는 기장감으로 트렌디한 비율을 만들어줍니다.',
        estimatedPrice: '22,000원 ~ 90,000원',
        tierVariants: makeVariants(
          { itemName: '프린트스타 / 무신사 스탠다드 헤비 코튼 티', brandHint: '무신사 스탠다드 · 탑텐', priceText: '1.9~2.9만원', searchKeyword: '헤비웨이트 레이어드 티셔츠' },
          { itemName: '엄브로 / 아디다스 / 노매뉴얼 블록코어 티', brandHint: '엄브로 · 디스이즈네버댓 · 세터', priceText: '5~8.5만원', searchKeyword: '엄브로 블록코어 티셔츠' },
          { itemName: '발렌시아가 / 마틴로즈 스타일 져지 탑', brandHint: '마틴로즈 · 나이키 x 슈프림', priceText: '18만원 이상', searchKeyword: '블록코어 풋볼 져지' }
        ),
        shoppingLinks: createShoppingLinks('블록코어 져지 티셔츠'),
      },
      {
        id: 'item-s-3',
        category: 'bottom',
        categoryLabel: '하의',
        name: '핀턱 와이드 스웻 팬츠 / 나일론 트랙 팬츠',
        recommendedMaterial: '쭈리 코튼 / 바스락 나일론',
        tempSuitability: '편안한 활동성',
        whyItFits: '앞면 핀턱 라인 덕분에 트레이닝 바지여도 무릎 발사 없이 슬랙스처럼 깔끔합니다.',
        estimatedPrice: '32,000원 ~ 150,000원',
        tierVariants: makeVariants(
          { itemName: '무신사 스탠다드 / 트릴리온 핀턱 와이드 스웻팬츠', brandHint: '무신사 스탠다드 · 에이블리', priceText: '3.2~4.5만원', searchKeyword: '핀턱 와이드 스웻팬츠' },
          { itemName: '아디다스 파이어버드 / 코드그라피 / 예일 스웻팬츠', brandHint: '아디다스 · 코드그라피 · 예일', priceText: '6.9~11만원', searchKeyword: '아디다스 파이어버드 트랙팬츠' },
          { itemName: '스투시 / 니들스 트랙 팬츠', brandHint: '니들스 · 스투시 · 오트리', priceText: '20만원 이상', searchKeyword: '니들스 트랙팬츠' }
        ),
        shoppingLinks: createShoppingLinks('핀턱 와이드 스웻팬츠'),
      },
      {
        id: 'item-s-4',
        category: 'shoes',
        categoryLabel: '슈즈/잡화',
        name: '레트로 실버/메쉬 러닝 스니커즈 (뉴발란스·아식스 무드)',
        recommendedMaterial: '메탈릭 실버 합성피혁 & 에어 메쉬',
        tempSuitability: '올데이 쿠셔닝',
        whyItFits: '요즘 2030 스니커즈 유행의 핵심인 메탈릭 실버 포인트 러닝화로 전체 룩을 단숨에 힙하게 만듭니다.',
        estimatedPrice: '59,000원 ~ 230,000원',
        tierVariants: makeVariants(
          { itemName: '휠라 / 푸마 레트로 실버 메쉬 스니커즈', brandHint: '휠라 · 푸마 · 슈펜', priceText: '4.9만원 이하', searchKeyword: '실버 메쉬 러닝화' },
          { itemName: '아식스 젤 1130 / 뉴발란스 530 / 1906R', brandHint: '뉴발란스 · 아식스 · 아디다스', priceText: '11~15만원대', searchKeyword: '뉴발란스 1906R 실버' },
          { itemName: '뉴발란스 993 / 아식스 x 키코 / 미즈노', brandHint: '뉴발란스 993 · 크림 한정판', priceText: '22만원 이상', searchKeyword: '뉴발란스 993' }
        ),
        shoppingLinks: createShoppingLinks('뉴발란스 1906R 실버'),
      },
    ],
  };

  return [minimalLook, gorpcoreLook, workwearLook, cityboyLook, dateLook, streetLook];
}

export function getStructuredStylistReport(
  location: string,
  weather: WeatherData,
  sensitivity: Sensitivity = 'normal',
  seasonOverride?: SeasonType
): StructuredStylistReport {
  const effectiveTemp = getAdjustedTemp(weather.feelsLike, sensitivity);
  const palette = getColorPaletteTheme(effectiveTemp, weather.condition, new Date(), seasonOverride);
  const isCold = effectiveTemp <= 11;
  const isMid = effectiveTemp > 11 && effectiveTemp <= 22;

  let concept = '';
  let top = '';
  let bottom = '';
  let outer = '';
  let shoesAndAccessories = '';
  let topItemName = '';
  let bottomOrOuterItemName = '';

  if (isCold) {
    concept = '2030 드뮤어 & 아틱 슬레이트 윈터 레이어드';
    top = `${palette.selectedBase.name} (${palette.selectedBase.hex}) 파인 메리노 울 터틀넥 니트 + 발열 내의 이너`;
    bottom = '다크 차콜 원턱 기모 울 슬랙스 또는 셀비지 와이드 데님';
    outer = `필수 - ${palette.selectedBase.name} 캐시미어 블렌드 오버핏 발마칸 코트 (또는 하이넥 다운 숏패딩)`;
    shoesAndAccessories = `스퀘어토 레더 첼시부츠, ${palette.selectedAccent.name} (${palette.selectedAccent.hex}) 캐시미어 머플러`;
    topItemName = '메리노 울 터틀넥 니트';
    bottomOrOuterItemName = '울 발마칸 코트';
  } else if (isMid) {
    concept = '성수·한남 2030 어반 레이어드 (드뮤어 & 고프코어 믹스)';
    top = `${palette.selectedBase.name} (${palette.selectedBase.hex}) 케이블 니트 + 화이트 20수 코튼 티셔츠 레이어드`;
    bottom = '미드블루 세미와이드 스트레이트 데님 또는 나일론 파라슈트 팬츠';
    outer = `필요 (일교차 대비) - ${palette.selectedBase.name} 코듀로이 카라 워크자켓 또는 쉘 바람막이/트렌치코트`;
    shoesAndAccessories = `독일군 스니커즈 또는 살로몬 트레일 러닝화, ${palette.selectedAccent.name} (${palette.selectedAccent.hex}) 호보백/크로스백`;
    topItemName = '케이블 라운드 니트';
    bottomOrOuterItemName = '코듀로이 카라 워크자켓';
  } else {
    concept = '청량한 2030 썸머 브리즈 & 버뮤다 룩';
    top = `${palette.selectedBase.name} (${palette.selectedBase.hex}) 프렌치 린넨 오버핏 셔츠 또는 블록코어 져지 반팔티`;
    bottom = '에크루 원턱 린넨-코튼 버뮤다 쇼츠 또는 얇은 라이트 슬랙스';
    outer = '야외에서는 불필요 (실내 냉방 대비용 경량 나일론 쉘 바람막이 휴대)';
    shoesAndAccessories = `버켄스탁 스타일 슬라이드 또는 실버 메쉬 스니커즈, ${palette.selectedAccent.name} (${palette.selectedAccent.hex}) 뿔테 선글라스`;
    topItemName = '오버핏 린넨 셔츠';
    bottomOrOuterItemName = '원턱 버뮤다 반바지';
  }

  const shoppingLinks = [
    {
      itemName: topItemName,
      naverUrl: `https://search.shopping.naver.com/search/all?query=${encodeURIComponent(topItemName)}`,
      musinsaUrl: `https://www.musinsa.com/search/musinsa/integration?type=&q=${encodeURIComponent(topItemName)}`,
      wconceptUrl: `https://display.wconcept.co.kr/search?keyword=${encodeURIComponent(topItemName)}`,
      twentyNineUrl: `https://search.29cm.co.kr/search?keyword=${encodeURIComponent(topItemName)}`,
    },
    {
      itemName: bottomOrOuterItemName,
      naverUrl: `https://search.shopping.naver.com/search/all?query=${encodeURIComponent(bottomOrOuterItemName)}`,
      musinsaUrl: `https://www.musinsa.com/search/musinsa/integration?type=&q=${encodeURIComponent(bottomOrOuterItemName)}`,
      wconceptUrl: `https://display.wconcept.co.kr/search?keyword=${encodeURIComponent(bottomOrOuterItemName)}`,
      twentyNineUrl: `https://search.29cm.co.kr/search?keyword=${encodeURIComponent(bottomOrOuterItemName)}`,
    },
  ];

  return {
    location,
    temperature: `${weather.temp}°C (체감 ${effectiveTemp}°C)`,
    condition: weather.condition,
    mainMood: palette.mainMood,
    palette,
    outfitGuide: {
      concept,
      top,
      bottom,
      outer,
      shoesAndAccessories,
    },
    shoppingLinks,
  };
}

export function formatStylistReportMarkdown(report: StructuredStylistReport): string {
  const { location, temperature, condition, mainMood, palette, outfitGuide, shoppingLinks } = report;

  return `---
## 🌡️ [${location}] 현재 날씨 & 분위기 팔레트

- **온도 / 날씨:** ${temperature} / ${condition}
- **오늘의 메인 무드:** ${mainMood}
- **컬러 팔레트:**
  - 🎨 **Base Color (온도):** ${palette.selectedBase.hex} (${palette.selectedBase.name})
  - 🌤️ **Accent Color (날씨):** ${palette.selectedAccent.hex} (${palette.selectedAccent.name})
  - 🍂 **Seasonal Vibe (계절):** ${palette.seasonalVibe}

---

## 👔 추천 코디 가이드 (Outfit Stylist)

- **스타일 콘셉트:** ${outfitGuide.concept}
- **상의 (Top):** ${outfitGuide.top}
- **하의 (Bottom):** ${outfitGuide.bottom}
- **아우터 (Outer):** ${outfitGuide.outer}
- **신발 & 악세서리:** ${outfitGuide.shoesAndAccessories}

---

## 🛒 스마트 쇼핑 키워드 & 링크

아래 버튼/링크를 통해 추천 아이템의 검색 결과로 바로 이동할 수 있습니다:

1. **[${shoppingLinks[0]?.itemName}]**
   - 🔗 [네이버 쇼핑에서 검색](${shoppingLinks[0]?.naverUrl})
   - 🔗 [무신사에서 검색](${shoppingLinks[0]?.musinsaUrl})
   - 🔗 [29CM에서 검색](${shoppingLinks[0]?.twentyNineUrl})
   - 🔗 [W컨셉에서 검색](${shoppingLinks[0]?.wconceptUrl})
2. **[${shoppingLinks[1]?.itemName}]**
   - 🔗 [네이버 쇼핑에서 검색](${shoppingLinks[1]?.naverUrl})
   - 🔗 [무신사에서 검색](${shoppingLinks[1]?.musinsaUrl})
   - 🔗 [29CM에서 검색](${shoppingLinks[1]?.twentyNineUrl})
   - 🔗 [W컨셉에서 검색](${shoppingLinks[1]?.wconceptUrl})

---`;
}

export function evaluateOutfitVerdictAlgorithmic(
  outfitDescription: string,
  weather: Partial<WeatherData> | undefined,
  sensitivity: Sensitivity = 'normal'
): OutfitSimulationResult {
  const desc = (outfitDescription || '').trim();
  const baseTemp = weather?.feelsLike ?? weather?.temp ?? 15;
  const minTemp = weather?.minTemp ?? Math.round(baseTemp - 3);
  const maxTemp = weather?.maxTemp ?? Math.round(baseTemp + 3);
  const tempDiff = weather?.tempDiff ?? Math.max(0, maxTemp - minTemp);
  const windSpeed = weather?.windSpeed ?? 2;
  const pop = weather?.pop ?? 10;
  const condition = weather?.condition ?? '';

  const sensOffset = sensitivity === 'cold' ? -2 : sensitivity === 'heat' ? 2 : 0;
  const windPenalty = windSpeed >= 5 ? -2 : windSpeed >= 3.5 ? -1 : 0;
  const rainPenalty = pop >= 60 ? -1 : 0;
  const effTemp = Math.round(baseTemp + sensOffset + windPenalty + rainPenalty);
  const morningTemp = Math.round(minTemp + sensOffset + windPenalty);
  const afternoonTemp = Math.round(maxTemp + sensOffset);
  const isRainOrSnow = pop >= 60 || /비|눈|소나기/.test(condition);

  // Garment feature parsing
  const hasShorts = /반바지|쇼츠|버뮤다|숏팬츠|핫팬츠|미니스커트|짧은\s*치마/.test(desc);
  const hasThinBottom = /린넨\s*바지|린넨\s*팬츠|얇은\s*바지|치마|스커트|원피스/.test(desc);
  const hasWarmBottom = /기모|코듀로이|골덴|울\s*슬랙스|패딩\s*팬츠|융털|히트텍|내복|타이즈/.test(desc);
  const cleanedForLongPants = desc.replace(/반바지|얇은\s*바지|린넨\s*바지|린넨\s*팬츠/g, '');
  const hasLongPants = /긴바지|청바지|데님|슬랙스|면바지|치노|카고|조거|트레이닝|팬츠|바지/.test(cleanedForLongPants);

  const hasSleeveless = /민소매|나시|슬리브리스|크롭탑/.test(desc);
  const hasShortSleeve = /반팔|반소매|반티|피케티|카라티|린넨\s*셔츠/.test(desc);
  const hasHeavyTop = /터틀넥|목폴라|히트텍|발열|플리스|후리스|양털|캐시미어|울\s*니트|헤비\s*니트|두꺼운\s*니트|케이블\s*니트|기모\s*맨투맨|기모\s*후드/.test(desc);
  const hasMidTop = /맨투맨|스웨트셔츠|후드|니트|스웨터|가디건|긴팔|롱슬리브|옥스포드|셔츠|블라우스|티셔츠/.test(desc);

  const hasUltraWinterOuter = /롱패딩|구스다운|덕다운|다운\s*파카|숏패딩|패딩(?!\s*조끼|\s*베스트)|파카|무스탕|시어링|퍼\s*자켓/.test(desc);
  const hasWinterCoat = /발마칸|더블\s*코트|롱\s*코트|울\s*코트|캐시미어\s*코트|더플|떡볶이\s*코트|코트/.test(desc);
  const hasMidOuter = /경량\s*패딩|패딩\s*조끼|패딩\s*베스트|트렌치|바람막이|쉘\s*자켓|블루종|가죽|레더|청자켓|데님\s*자켓|블레이저|자켓|재킷|워크자켓|야상|집업/.test(desc);
  const hasLightCardiganOuter = /가디건|조끼|베스트/.test(desc);
  const hasWinterAcc = /머플러|목도리|바라클라바|장갑|비니|어그|부츠/.test(desc);
  const hasWeatherGear = /패딩|바람막이|쉘\s*자켓|고어텍스|트렌치|방수|우산|부츠|어그|무스탕|우비/.test(desc);

  // Determine ideal comfort temperature band [comfortMin, comfortMax] for the outfit
  let comfortMin = 19;
  let comfortMax = 25;

  if (hasUltraWinterOuter) {
    comfortMin = hasHeavyTop || hasWarmBottom || hasWinterAcc ? -8 : -2;
    comfortMax = hasHeavyTop ? 6 : 9;
  } else if (hasWinterCoat) {
    comfortMin = hasHeavyTop || hasWarmBottom ? -1 : 3;
    comfortMax = 11;
  } else if (hasMidOuter) {
    comfortMin = hasHeavyTop ? 7 : 10;
    comfortMax = hasShortSleeve ? 20 : 18;
  } else if (hasLightCardiganOuter && (hasShortSleeve || hasMidTop)) {
    comfortMin = hasHeavyTop ? 12 : 15;
    comfortMax = 22;
  } else if (hasHeavyTop) {
    comfortMin = 12;
    comfortMax = 19;
  } else if (hasMidTop && !hasShortSleeve && !hasSleeveless) {
    comfortMin = 16;
    comfortMax = 23;
  } else if (hasSleeveless) {
    comfortMin = 25;
    comfortMax = 38;
  } else if (hasShortSleeve || hasShorts) {
    comfortMin = 23;
    comfortMax = 35;
  }

  if (hasWarmBottom && comfortMin > 0) {
    comfortMin -= 3;
    comfortMax -= 2;
  }

  // 1. Severe cold-exposure override: shorts / miniskirt in cold weather
  if (hasShorts && effTemp <= 14) {
    const legExposedSeverity = Math.max(0, 15 - effTemp);
    const hasHeavyUpper = hasUltraWinterOuter || hasWinterCoat;
    const upperBonus = hasHeavyUpper ? 20 : hasMidOuter || hasHeavyTop ? 10 : 0;
    const shortTopPenalty = hasShortSleeve || hasSleeveless ? 10 : !hasMidTop && !hasHeavyTop ? 5 : 0;
    const rawScore = 36 + upperBonus - legExposedSeverity * 3 - shortTopPenalty;
    const score = Math.min(46, Math.max(0, Math.round(rawScore)));
    const status: OutfitSimulationResult['status'] = effTemp <= 9 ? 'TOO_COLD' : 'SLIGHTLY_COLD';

    return {
      fallback: true,
      verdict: hasHeavyUpper
        ? `체감 ${effTemp}℃ 날씨에 상체 외투를 입어도 반바지는 하체가 찬바람에 그대로 노출되어 ${effTemp <= 6 ? '매우 춥습니다!' : '춥습니다!'}`
        : `체감 ${effTemp}℃ 기온에서 반바지 차림은 한낮에도 몹시 춥고 체온 저하 위험이 큽니다!`,
      status,
      score,
      morningFeel: `오전 최저 ${morningTemp}℃로 매우 차가워 반바지 착용 시 다리가 바로 시리고 춥습니다.`,
      afternoonFeel:
        afternoonTemp <= 10
          ? `한낮 최고 ${afternoonTemp}℃도 쌀쌀해 반바지 차림으로는 야외 활동이 춥습니다.`
          : `햇볕 아래 잠깐은 버틸 수 있지만 바람이 불면 하체가 크게 시립니다.`,
      eveningFeel: `해가 지면 기온이 빠르게 떨어져 반바지로는 외출이 어렵습니다.`,
      improvementTip:
        effTemp <= 8
          ? '반바지 대신 기모 와이드 팬츠나 두꺼운 데님을 입고, 울 니트에 패딩·코트 등 방한 아우터를 꼭 착용하세요.'
          : '반바지 대신 긴바지(데님·슬랙스)로 바꾸고 바람을 막아주는 가벼운 자켓을 챙기세요.',
    };
  }

  // 2. Severe cold-exposure override: sleeveless in cool/cold weather
  if (hasSleeveless && effTemp <= 17) {
    const rawScore = 38 - (17 - effTemp) * 3.2 - (hasShorts ? 12 : 0);
    const score = Math.max(0, Math.min(42, Math.round(rawScore)));
    return {
      fallback: true,
      verdict: `체감 ${effTemp}℃에 민소매 차림은 겉옷이 있어도 실내외 온도 차와 찬바람 때문에 춥습니다!`,
      status: effTemp <= 12 ? 'TOO_COLD' : 'SLIGHTLY_COLD',
      score,
      morningFeel: `아침 ${morningTemp}℃ 공기가 차가워 민소매는 전혀 맞지 않습니다.`,
      afternoonFeel:
        afternoonTemp <= 15
          ? `낮 최고 ${afternoonTemp}℃에서도 맨팔이 노출되면 춥습니다.`
          : '낮 햇살엔 가벼운 겉옷이 반드시 필요합니다.',
      eveningFeel: '저녁에는 춥고 감기 걸리기 쉬운 차림입니다.',
      improvementTip: '긴팔 이너 또는 도톰한 니트와 계절에 맞는 아우터로 교체하세요.',
    };
  }

  // 3. General thermal delta evaluation (negative => too cold, positive => too hot)
  let diff = 0;
  if (effTemp < comfortMin) {
    diff = effTemp - comfortMin;
  } else if (effTemp > comfortMax) {
    diff = effTemp - comfortMax;
  }

  if (hasThinBottom && effTemp <= 6 && diff >= 0) {
    diff = -5;
  }

  // Way too cold (can reach 0 for extreme cold/summer-clothes mismatch)
  if (diff < -6) {
    const score = Math.max(0, Math.min(48, Math.round(48 + (diff + 6) * 4.5)));
    return {
      fallback: true,
      verdict: `체감 ${effTemp}℃ 날씨에 비해 옷차림이 많이 얇아 한낮에도 춥습니다!`,
      status: 'TOO_COLD',
      score,
      morningFeel: `오전 최저 ${morningTemp}℃로 몹시 춥습니다. 보온성 있는 외투가 필수입니다.`,
      afternoonFeel:
        afternoonTemp <= 10
          ? `낮 최고 ${afternoonTemp}℃도 쌀쌀해 현재 차림만으로는 한기를 느낍니다.`
          : `낮에 잠깐 햇빛 아래서만 버틸 수 있고 그늘에선 춥습니다.`,
      eveningFeel: '해가 지면 찬바람 때문에 체감이 급격히 떨어져 몹시 춥습니다.',
      improvementTip:
        effTemp <= 6
          ? '패딩이나 두꺼운 울 코트, 히트텍 이너 및 기모 하의로 보온을 크게 보강하세요.'
          : '방풍 자켓이나 코트를 반드시 추가하고 니트 이너를 겹쳐 입으세요.',
    };
  }

  // Slightly cold
  if (diff < 0) {
    const score = Math.max(50, Math.min(79, Math.round(82 + diff * 5)));
    return {
      fallback: true,
      verdict:
        afternoonTemp >= comfortMin
          ? `한낮(${afternoonTemp}℃)엔 무난하지만, 아침(${morningTemp}℃)·저녁엔 겉옷이나 이너 보강이 필요합니다.`
          : `체감 ${effTemp}℃ 기준 약간 서늘하게 느껴질 수 있는 옷차림입니다.`,
      status: 'SLIGHTLY_COLD',
      score,
      morningFeel: `오전 ${morningTemp}℃ 출근길엔 다소 쌀쌀하니 목·손목 보온이나 겉옷 여밈을 챙기세요.`,
      afternoonFeel:
        afternoonTemp >= comfortMin
          ? `오후 최고 ${afternoonTemp}℃에는 비교적 무난하게 활동하기 좋습니다.`
          : `낮에도 약간 서늘할 수 있어 실내외 이동 시 겉옷을 걸치면 좋습니다.`,
      eveningFeel: '저녁 바람이 불면 서늘함이 커지므로 외투나 머플러로 체온을 지키세요.',
      improvementTip:
        effTemp <= 8
          ? '얇은 발열 내의(히트텍)나 경량 패딩 조끼·머플러를 추가하면 쾌적해집니다.'
          : '가방에 가벼운 가디건이나 바람막이 아우터를 챙겨 일교차에 대비하세요.',
    };
  }

  // Way too hot (can reach 0 for heavy winter padding in summer heat)
  if (diff > 6) {
    const score = Math.max(0, Math.min(48, Math.round(48 - (diff - 6) * 4.5)));
    return {
      fallback: true,
      verdict: `체감 ${effTemp}℃ 날씨에 비해 옷이 너무 두꺼워 한낮엔 땀이 차고 덥습니다!`,
      status: 'TOO_HOT',
      score,
      morningFeel: `아침(${morningTemp}℃)에도 다소 답답하거나 금방 열이 오를 수 있습니다.`,
      afternoonFeel: `낮 최고 ${afternoonTemp}℃에는 땀이 많이 나고 매우 덥습니다.`,
      eveningFeel: '저녁에도 두꺼운 외투는 불필요할 만큼 답답할 수 있습니다.',
      improvementTip: '두꺼운 아우터나 기모·울 소재를 빼고 통기성 좋은 가벼운 긴팔이나 반팔로 줄이세요.',
    };
  }

  // Slightly hot
  if (diff > 0) {
    const score = Math.max(54, Math.min(79, Math.round(82 - diff * 4.5)));
    return {
      fallback: true,
      verdict: `아침엔 괜찮지만 낮(${afternoonTemp}℃)에 걸으면 약간 덥고 땀이 날 수 있습니다.`,
      status: 'SLIGHTLY_HOT',
      score,
      morningFeel: `오전 ${morningTemp}℃에는 포근하고 적당합니다.`,
      afternoonFeel: `오후 ${afternoonTemp}℃ 햇볕 아래선 겉옷을 벗어야 쾌적합니다.`,
      eveningFeel: '저녁에는 비교적 선선해져 무난합니다.',
      improvementTip: '실내외에서 쉽게 벗을 수 있는 가벼운 레이어드 구성으로 조절하세요.',
    };
  }

  // 4. Optimal comfort zone (can reach 100 when top+bottom+weather details align)
  const midpoint = (comfortMin + comfortMax) / 2;
  const excessFromBullseye = Math.max(0, Math.abs(effTemp - midpoint) - 2);
  let score = 100 - Math.round(excessFromBullseye * 2);

  const hasAnyBottom = hasLongPants || hasWarmBottom || hasShorts || hasThinBottom;
  const hasAnyTop = hasHeavyTop || hasMidTop || hasShortSleeve || hasSleeveless;

  if (!hasAnyBottom) score -= 3;
  if (!hasAnyTop && !hasUltraWinterOuter && !hasWinterCoat) score -= 3;
  if (effTemp <= 5 && !hasWinterAcc) score -= 3;
  if (isRainOrSnow && !hasWeatherGear) score -= 4;
  if (tempDiff >= 10 && !hasMidOuter && !hasLightCardiganOuter && !hasWinterCoat && !hasUltraWinterOuter) {
    score -= 3;
  }

  score = Math.max(82, Math.min(100, score));

  return {
    fallback: true,
    verdict:
      score === 100
        ? `체감 ${effTemp}℃ 오늘 기온·바람·날씨에 100% 빈틈없이 맞는 완벽한 코디입니다!`
        : `체감 ${effTemp}℃ 오늘 날씨에 딱 어울리는 쾌적하고 균형 잡힌 착장입니다!`,
    status: 'PERFECT',
    score,
    morningFeel: `오전 ${morningTemp}℃에서도 크게 춥지 않고 안정적으로 보온·통기가 유지됩니다.`,
    afternoonFeel: `한낮 최고 ${afternoonTemp}℃에서도 덥거나 춥지 않게 쾌적하게 활동할 수 있습니다.`,
    eveningFeel: `저녁 귀갓길에도 기온 변화에 무리 없이 잘 버틸 수 있는 조합입니다.`,
    improvementTip:
      score === 100
        ? '보온·통풍·날씨 대응까지 모두 완벽합니다. 오늘 그대로 자신감 있게 외출하세요!'
        : effTemp <= 5 && !hasWinterAcc
        ? '지금도 좋지만 영하권 체감이나 찬바람 대비로 머플러·장갑을 더하면 100점 코디가 됩니다.'
        : isRainOrSnow && !hasWeatherGear
        ? '비·눈 예보가 있어 발수 아우터나 방수 슈즈·우산만 챙기면 100점입니다.'
        : !hasAnyBottom
        ? '기온에 맞는 하의(기모 팬츠 또는 와이드 데님 등)까지 함께 매치하면 완벽합니다.'
        : '오늘 날씨에 완벽히 맞는 구성입니다. 소지품이나 우산 여부만 체크하고 외출하세요!',
  };
}
