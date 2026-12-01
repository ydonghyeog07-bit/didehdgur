import { LocationInfo, WeatherData } from '../types';

export const PRESET_LOCATIONS: LocationInfo[] = [
  { name: '서울 성동구', district: '성수동·서울숲', displayName: '서울 성수동', lat: 37.5445, lon: 127.0560 },
  { name: '서울 강남구', district: '신사·압구정·역삼', displayName: '서울 강남', lat: 37.5172, lon: 127.0473 },
  { name: '서울 마포구', district: '홍대·연남·합정', displayName: '서울 홍대·마포', lat: 37.5563, lon: 126.9229 },
  { name: '경기 성남시', district: '분당·판교 테크노밸리', displayName: '경기 판교·분당', lat: 37.3948, lon: 127.1111 },
  { name: '부산 해운대구', district: '센텀·마린시티·해수욕장', displayName: '부산 해운대', lat: 35.1631, lon: 129.1636 },
  { name: '대구 수성구', district: '범어·수성못', displayName: '대구 수성', lat: 35.8584, lon: 128.6306 },
  { name: '인천 연수구', district: '송도국제도시', displayName: '인천 송도', lat: 37.3827, lon: 126.6560 },
  { name: '제주 제주시', district: '제주공항·애월·노형', displayName: '제주 제주시', lat: 33.4996, lon: 126.5312 },
  { name: '대전 서구', district: '둔산동·정부청사', displayName: '대전 둔산', lat: 36.3553, lon: 127.3837 },
  { name: '경기 수원시', district: '인계동·행궁동·영통', displayName: '경기 수원', lat: 37.2636, lon: 127.0286 },
  { name: '강원 춘천시', district: '명동·효자동', displayName: '강원 춘천', lat: 37.8813, lon: 127.7298 },
  { name: '광주 서구', district: '상무지구·치평동', displayName: '광주 상무', lat: 35.1534, lon: 126.8514 },
];

// Comprehensive Korean administrative & neighborhood directory to prevent geocoding mismatches (e.g., mountains named "안산")
const KOREA_LOCATIONS: LocationInfo[] = [
  ...PRESET_LOCATIONS,
  // 서울 주요 자치구 & 핫플레이스
  { name: '서울 송파구', district: '잠실·석촌호수·송리단길', displayName: '서울 잠실·송파', lat: 37.5145, lon: 127.1059 },
  { name: '서울 용산구', district: '한남동·이태원·용리단길', displayName: '서울 한남·용산', lat: 37.5326, lon: 126.9905 },
  { name: '서울 종로구', district: '광화문·삼청동·익선동', displayName: '서울 종로·광화문', lat: 37.5730, lon: 126.9794 },
  { name: '서울 중구', district: '명동·을지로·충무로', displayName: '서울 을지로·명동', lat: 37.5638, lon: 126.9975 },
  { name: '서울 영등포구', district: '여의도·문래동·타임스퀘어', displayName: '서울 여의도·영등포', lat: 37.5264, lon: 126.8963 },
  { name: '서울 서초구', district: '반포·교대·서래마을', displayName: '서울 서초·반포', lat: 37.4837, lon: 127.0324 },
  { name: '서울 광진구', district: '건대입구·자양동·구의', displayName: '서울 건대·광진', lat: 37.5385, lon: 127.0823 },
  { name: '서울 서대문구', district: '신촌·연희동·이대', displayName: '서울 신촌·연희', lat: 37.5791, lon: 126.9368 },
  { name: '서울 강서구', district: '마곡지구·김포공항·화곡', displayName: '서울 마곡·강서', lat: 37.5509, lon: 126.8495 },
  { name: '서울 관악구', district: '샤로수길·신림·봉천', displayName: '서울 관악·신림', lat: 37.4784, lon: 126.9516 },
  { name: '서울 동작구', district: '사당·노량진·흑석', displayName: '서울 동작·사당', lat: 37.5124, lon: 126.9393 },
  { name: '서울 노원구', district: '상계·공릉·경춘선숲길', displayName: '서울 노원', lat: 37.6542, lon: 127.0568 },
  { name: '서울 성북구', district: '성신여대·안암·길음', displayName: '서울 성북', lat: 37.5894, lon: 127.0167 },
  { name: '서울 동대문구', district: '회기·청량리·장안', displayName: '서울 동대문', lat: 37.5744, lon: 127.0396 },
  { name: '서울 강동구', district: '천호·성내·고덕', displayName: '서울 강동·천호', lat: 37.5301, lon: 127.1238 },
  { name: '서울 양천구', district: '목동·신정', displayName: '서울 목동·양천', lat: 37.5170, lon: 126.8664 },
  { name: '서울 구로구', district: '신도림·구로디지털단지', displayName: '서울 구로·신도림', lat: 37.4955, lon: 126.8876 },
  { name: '서울 은평구', district: '연신내·불광·은평한옥마을', displayName: '서울 은평', lat: 37.6027, lon: 126.9291 },
  { name: '서울 금천구', district: '가산디지털단지·독산', displayName: '서울 가산·금천', lat: 37.4568, lon: 126.8954 },
  { name: '서울 성동구 왕십리', district: '왕십리·행당·금호', displayName: '서울 왕십리', lat: 37.5634, lon: 127.0369 },

  // 경기도 주요 시·구·신도시
  { name: '경기 안산시', district: '경기도 안산 · 단원구·상록구·중앙동·고잔동', displayName: '경기도 안산시', lat: 37.3219, lon: 126.8309 },
  { name: '경기 안산시 단원구', district: '경기도 안산 · 고잔동·초지동·선부동', displayName: '경기 안산 단원구', lat: 37.3193, lon: 126.8124 },
  { name: '경기 안산시 상록구', district: '경기도 안산 · 사동·본오동·월피동', displayName: '경기 안산 상록구', lat: 37.3009, lon: 126.8465 },
  { name: '경기 수원시 영통구', district: '경기도 수원 · 광교신도시·망포', displayName: '경기 수원 광교·영통', lat: 37.2596, lon: 127.0465 },
  { name: '경기 성남시 분당구', district: '경기도 성남 · 서현·정자·미금', displayName: '경기 성남 분당', lat: 37.3827, lon: 127.1189 },
  { name: '경기 용인시', district: '경기도 용인 · 수지·기흥·처인', displayName: '경기도 용인시', lat: 37.2411, lon: 127.1776 },
  { name: '경기 고양시', district: '경기도 고양 · 일산동구·일산서구·덕양', displayName: '경기 고양·일산', lat: 37.6584, lon: 126.8320 },
  { name: '경기 화성시', district: '경기도 화성 · 동탄신도시·병점·봉담', displayName: '경기 화성·동탄', lat: 37.1995, lon: 126.8312 },
  { name: '경기 부천시', district: '경기도 부천 · 중동·상동·역곡', displayName: '경기도 부천시', lat: 37.5034, lon: 126.7660 },
  { name: '경기 안양시', district: '경기도 안양 · 평촌·범계·안양일번가', displayName: '경기도 안양·평촌', lat: 37.3943, lon: 126.9568 },
  { name: '경기 남양주시', district: '경기도 남양주 · 다산·별내·평내호평', displayName: '경기도 남양주시', lat: 37.6360, lon: 127.2165 },
  { name: '경기 평택시', district: '경기도 평택 · 고덕신도시·송탄', displayName: '경기도 평택시', lat: 36.9921, lon: 127.1129 },
  { name: '경기 시흥시', district: '경기도 시흥 · 배곧·정왕·은계', displayName: '경기도 시흥시', lat: 37.3800, lon: 126.8030 },
  { name: '경기 파주시', district: '경기도 파주 · 운정신도시·금촌', displayName: '경기도 파주시', lat: 37.7599, lon: 126.7802 },
  { name: '경기 김포시', district: '경기도 김포 · 구래·장기·풍무', displayName: '경기도 김포시', lat: 37.6152, lon: 126.7156 },
  { name: '경기 의정부시', district: '경기도 의정부 · 민락·회룡', displayName: '경기도 의정부시', lat: 37.7381, lon: 127.0337 },
  { name: '경기 광명시', district: '경기도 광명 · 철산·일직', displayName: '경기도 광명시', lat: 37.4786, lon: 126.8644 },
  { name: '경기 하남시', district: '경기도 하남 · 미사강변·위례', displayName: '경기도 하남시', lat: 37.5393, lon: 127.2149 },
  { name: '경기 군포시', district: '경기도 군포 · 산본·금정', displayName: '경기도 군포·산본', lat: 37.3617, lon: 126.9352 },
  { name: '경기 오산시', district: '경기도 오산 · 세교', displayName: '경기도 오산시', lat: 37.1499, lon: 127.0772 },
  { name: '경기 광주시', district: '경기도 광주 · 경안·태전', displayName: '경기도 광주시', lat: 37.4294, lon: 127.2551 },
  { name: '경기 구리시', district: '경기도 구리 · 갈매·인창', displayName: '경기도 구리시', lat: 37.5943, lon: 127.1296 },
  { name: '경기 과천시', district: '경기도 과천 · 정부과천청사', displayName: '경기도 과천시', lat: 37.4292, lon: 126.9875 },
  { name: '경기 이천시', district: '경기도 이천 · 창전·부발', displayName: '경기도 이천시', lat: 37.2720, lon: 127.4350 },
  { name: '경기 안성시', district: '경기도 안성 · 공도', displayName: '경기도 안성시', lat: 37.0080, lon: 127.2797 },
  { name: '경기 양주시', district: '경기도 양주 · 옥정신도시', displayName: '경기도 양주시', lat: 37.7853, lon: 127.0458 },

  // 인천광역시
  { name: '인천 부평구', district: '인천광역시 · 부평역·구산', displayName: '인천 부평', lat: 37.5074, lon: 126.7219 },
  { name: '인천 남동구', district: '인천광역시 · 구월동·논현동', displayName: '인천 구월·남동구', lat: 37.4472, lon: 126.7315 },
  { name: '인천 서구', district: '인천광역시 · 청라국제도시·검단', displayName: '인천 청라·검단', lat: 37.5454, lon: 126.6760 },
  { name: '인천 미추홀구', district: '인천광역시 · 주안·인하대', displayName: '인천 주안·미추홀', lat: 37.4636, lon: 126.6503 },
  { name: '인천 중구', district: '인천광역시 · 영종도·차이나타운·월미도', displayName: '인천 영종도·중구', lat: 37.4738, lon: 126.6217 },

  // 부산·대구·대전·광주·울산·세종
  { name: '부산 부산진구', district: '부산광역시 · 서면·전포카페거리', displayName: '부산 서면', lat: 35.1578, lon: 129.0591 },
  { name: '부산 수영구', district: '부산광역시 · 광안리·남천동', displayName: '부산 광안리', lat: 35.1456, lon: 129.1131 },
  { name: '부산 중구', district: '부산광역시 · 남포동·광복동·자갈치', displayName: '부산 남포동', lat: 35.1066, lon: 129.0323 },
  { name: '부산 동래구', district: '부산광역시 · 온천장·명륜', displayName: '부산 동래', lat: 35.2048, lon: 129.0837 },
  { name: '대구 중구', district: '대구광역시 · 동성로·반월당', displayName: '대구 동성로', lat: 35.8694, lon: 128.5955 },
  { name: '대구 달서구', district: '대구광역시 · 상인·월성·성서', displayName: '대구 달서구', lat: 35.8299, lon: 128.5327 },
  { name: '대전 유성구', district: '대전광역시 · 봉명동·카이스트·노은', displayName: '대전 유성', lat: 36.3623, lon: 127.3563 },
  { name: '광주 북구', district: '광주광역시 · 전남대·용봉동', displayName: '광주 전남대·북구', lat: 35.1741, lon: 126.9120 },
  { name: '광주 동구', district: '광주광역시 · 충장로·동명동', displayName: '광주 동명동·충장로', lat: 35.1461, lon: 126.9231 },
  { name: '울산 남구', district: '울산광역시 · 삼산동·달동', displayName: '울산 삼산·남구', lat: 35.5439, lon: 129.3301 },
  { name: '세종특별자치시', district: '세종시 · 나성동·어진동·조치원', displayName: '세종시', lat: 36.4801, lon: 127.2890 },

  // 강원 · 충청 · 전라 · 경상 · 제주 주요 도시
  { name: '강원 원주시', district: '강원특별자치도 · 단계동·혁신도시', displayName: '강원 원주시', lat: 37.3422, lon: 127.9202 },
  { name: '강원 강릉시', district: '강원특별자치도 · 안목해변·경포·교동', displayName: '강원 강릉시', lat: 37.7519, lon: 128.8761 },
  { name: '강원 속초시', district: '강원특별자치도 · 속초해변·조양동', displayName: '강원 속초시', lat: 38.2070, lon: 128.5918 },
  { name: '충북 청주시', district: '충청북도 · 성안길·율량·오창', displayName: '충북 청주시', lat: 36.6424, lon: 127.4890 },
  { name: '충북 충주시', district: '충청북도 · 연수동·호암', displayName: '충북 충주시', lat: 36.9910, lon: 127.9259 },
  { name: '충남 천안시', district: '충청남도 · 신부동·불당동·두정', displayName: '충남 천안시', lat: 36.8151, lon: 127.1139 },
  { name: '충남 아산시', district: '충청남도 · 배방·탕정·온양', displayName: '충남 아산시', lat: 36.7898, lon: 127.0018 },
  { name: '충남 서산시', district: '충청남도 · 호수공원·동문동', displayName: '충남 서산시', lat: 36.7849, lon: 126.4503 },
  { name: '전북 전주시', district: '전북특별자치도 · 한옥마을·객리단길·신시가지', displayName: '전북 전주시', lat: 35.8242, lon: 127.1480 },
  { name: '전북 군산시', district: '전북특별자치도 · 수송동·월명동', displayName: '전북 군산시', lat: 35.9677, lon: 126.7366 },
  { name: '전북 익산시', district: '전북특별자치도 · 영등동·모현동', displayName: '전북 익산시', lat: 35.9483, lon: 126.9578 },
  { name: '전남 여수시', district: '전라남도 · 여수밤바다·학동·웅천', displayName: '전남 여수시', lat: 34.7604, lon: 127.6622 },
  { name: '전남 순천시', district: '전라남도 · 연향동·순천만', displayName: '전남 순천시', lat: 34.9506, lon: 127.4872 },
  { name: '전남 목포시', district: '전라남도 · 평화광장·상동', displayName: '전남 목포시', lat: 34.8118, lon: 126.3922 },
  { name: '경북 포항시', district: '경상북도 · 영일대·효자동·쌍사', displayName: '경북 포항시', lat: 36.0190, lon: 129.3435 },
  { name: '경북 구미시', district: '경상북도 · 인동·송정·옥계', displayName: '경북 구미시', lat: 36.1195, lon: 128.3446 },
  { name: '경북 경주시', district: '경상북도 · 황리단길·보문단지', displayName: '경북 경주시', lat: 35.8562, lon: 129.2247 },
  { name: '경북 안동시', district: '경상북도 · 옥동·하회마을', displayName: '경북 안동시', lat: 36.5684, lon: 128.7294 },
  { name: '경남 창원시', district: '경상남도 · 상남동·성산·마산·진해', displayName: '경남 창원시', lat: 35.2280, lon: 128.6811 },
  { name: '경남 김해시', district: '경상남도 · 내외동·율하·장유', displayName: '경남 김해시', lat: 35.2285, lon: 128.8894 },
  { name: '경남 진주시', district: '경상남도 · 평거동·혁신도시', displayName: '경남 진주시', lat: 35.1800, lon: 128.1076 },
  { name: '경남 양산시', district: '경상남도 · 물금·증산', displayName: '경남 양산시', lat: 35.3350, lon: 129.0372 },
  { name: '경남 거제시', district: '경상남도 · 고현·옥포', displayName: '경남 거제시', lat: 34.8806, lon: 128.6211 },
  { name: '제주 서귀포시', district: '제주특별자치도 · 중문·성산·서귀동', displayName: '제주 서귀포시', lat: 33.2541, lon: 126.5601 },
];

export function getWeatherConditionKorean(code: number): { label: string; icon: string } {
  if (code === 0) return { label: '맑음', icon: 'Sun' };
  if (code === 1) return { label: '대체로 맑음', icon: 'SunMedium' };
  if (code === 2) return { label: '구름 조금', icon: 'CloudSun' };
  if (code === 3) return { label: '흐림', icon: 'Cloud' };
  if (code === 45 || code === 48) return { label: '안개', icon: 'CloudFog' };
  if (code >= 51 && code <= 55) return { label: '이슬비', icon: 'CloudDrizzle' };
  if (code >= 61 && code <= 65) return { label: '비', icon: 'CloudRain' };
  if (code >= 71 && code <= 77) return { label: '눈', icon: 'Snowflake' };
  if (code >= 80 && code <= 82) return { label: '소나기', icon: 'CloudRainWind' };
  if (code >= 85 && code <= 86) return { label: '눈보라', icon: 'CloudSnow' };
  if (code >= 95) return { label: '천둥번개', icon: 'CloudLightning' };
  return { label: '맑음', icon: 'Sun' };
}

function normalizeQuery(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/특별시|광역시|특별자치시|특별자치도/g, '')
    .replace(/경기도/g, '경기')
    .replace(/강원도/g, '강원')
    .replace(/충청북도/g, '충북')
    .replace(/충청남도/g, '충남')
    .replace(/전라북도/g, '전북')
    .replace(/전라남도/g, '전남')
    .replace(/경상북도/g, '경북')
    .replace(/경상남도/g, '경남')
    .replace(/제주도/g, '제주')
    .replace(/\s+/g, '');
}

function scoreLocalLocation(loc: LocationInfo, rawQuery: string): number {
  const q = normalizeQuery(rawQuery);
  if (!q) return 0;

  const qBase = q.replace(/(시|구|군|동|읍|면)$/, '');
  const display = normalizeQuery(loc.displayName);
  const name = normalizeQuery(loc.name);
  const district = normalizeQuery(loc.district);
  const combinedText = `${display}${name}${district}`;

  let score = 0;
  if (display === q || name === q) score += 100;
  if (display.includes(q)) score += 70;
  if (name.includes(q)) score += 60;
  if (district.includes(q)) score += 45;
  if (qBase.length >= 2 && (display.includes(qBase) || name.includes(qBase) || district.includes(qBase))) {
    score += 30;
  }

  // Multi-word query fallback (e.g., "경기도 안산", "부산 서면")
  const tokens = rawQuery
    .trim()
    .split(/\s+/)
    .map((t) => normalizeQuery(t).replace(/(시|구|군|동|읍|면)$/, ''))
    .filter((t) => t.length >= 2);
  if (tokens.length > 1 && tokens.every((tok) => combinedText.includes(tok))) {
    score += 80;
  }

  return score;
}

export function resolveNearestKoreanArea(lat: number, lon: number): LocationInfo | null {
  let best: LocationInfo | null = null;
  let bestDistSq = Infinity;
  for (const loc of KOREA_LOCATIONS) {
    const dLat = loc.lat - lat;
    const dLon = loc.lon - lon;
    const distSq = dLat * dLat + dLon * dLon;
    if (distSq < bestDistSq) {
      bestDistSq = distSq;
      best = loc;
    }
  }
  // Within ~15km radius
  if (best && bestDistSq <= 0.14 * 0.14) {
    return best;
  }
  return null;
}

async function fetchOpenMeteoGeo(term: string): Promise<any[]> {
  try {
    const res = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        term
      )}&count=12&language=ko&format=json`
    );
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data.results) ? data.results : [];
  } catch {
    return [];
  }
}

export async function searchLocations(query: string): Promise<LocationInfo[]> {
  const trimmed = query.trim();
  if (!trimmed) return [];

  // 1) Match curated Korean cities, districts, and neighborhoods first
  const scoredLocal = KOREA_LOCATIONS.map((loc) => ({
    loc,
    score: scoreLocalLocation(loc, trimmed),
  }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.loc);

  // Deduplicate close local matches while keeping distinct districts
  const localMatches: LocationInfo[] = [];
  for (const item of scoredLocal) {
    if (!localMatches.some((m) => m.displayName === item.displayName)) {
      localMatches.push(item);
    }
  }

  // If we already have solid Korean matches (>= 3), return immediately or merge lightly with populated places
  try {
    const hasAdminSuffix = /(시|구|군|동|읍|면)$/.test(trimmed);
    const terms = hasAdminSuffix ? [trimmed] : [trimmed, `${trimmed}시`];
    const geoBatches = await Promise.all(terms.map((t) => fetchOpenMeteoGeo(t)));
    const rawGeo = geoBatches.flat();

    // Filter out non-populated terrain features like mountains (MT, PK, HLL) and rank KR + high population first
    const validPopulated = rawGeo
      .filter((r: any) => {
        const fc = String(r.feature_code || '');
        // Exclude mountains/peaks/hills/ridges so "안산" never returns mountains in Gangwon/Daegu
        if (fc === 'MT' || fc === 'PK' || fc === 'HLL' || fc === 'MTS' || fc === 'VAL') {
          return false;
        }
        return true;
      })
      .sort((a: any, b: any) => {
        const aKr = a.country_code === 'KR' ? 1 : 0;
        const bKr = b.country_code === 'KR' ? 1 : 0;
        if (aKr !== bKr) return bKr - aKr;

        const aPop = Number(a.population || 0);
        const bPop = Number(b.population || 0);
        return bPop - aPop;
      });

    const dynamicResults: LocationInfo[] = validPopulated.map((r: any) => {
      const adminParts = [r.admin1, r.admin2].filter(
        (p: string | undefined) => Boolean(p) && p !== r.name
      );
      const regionText = adminParts.join(' ') || r.country || '';
      return {
        name: r.name,
        district: regionText,
        displayName: regionText ? `${regionText} ${r.name}` : r.name,
        lat: r.latitude,
        lon: r.longitude,
      };
    });

    const combined = [...localMatches];
    for (const item of dynamicResults) {
      if (
        !combined.some(
          (c) => Math.abs(c.lat - item.lat) < 0.04 && Math.abs(c.lon - item.lon) < 0.04
        )
      ) {
        combined.push(item);
      }
    }
    return combined.slice(0, 8);
  } catch (error) {
    console.error('Geocoding search failed:', error);
    return localMatches.slice(0, 8);
  }
}

export async function fetchWeather(lat: number, lon: number): Promise<WeatherData> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,is_day&hourly=temperature_2m,apparent_temperature,precipitation_probability,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max&timezone=auto`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('날씨 정보를 불러오지 못했습니다.');
    const data = await res.json();

    const current = data.current;
    const daily = data.daily;
    const hourly = data.hourly;

    const currentHourIndex = new Date().getHours();
    // Grab next 12 hours
    const hourlySlice = [];
    if (hourly && hourly.time) {
      const startIdx = Math.max(0, currentHourIndex);
      for (let i = startIdx; i < Math.min(startIdx + 12, hourly.time.length); i++) {
        const timeStr = hourly.time[i];
        const dateObj = new Date(timeStr);
        const hour = dateObj.getHours();
        const code = hourly.weather_code?.[i] ?? 0;
        hourlySlice.push({
          time: `${hour}시`,
          hour,
          temp: Math.round(hourly.temperature_2m?.[i] ?? current.temperature_2m),
          feelsLike: Math.round(hourly.apparent_temperature?.[i] ?? current.apparent_temperature),
          pop: Math.round(hourly.precipitation_probability?.[i] ?? 0),
          condition: getWeatherConditionKorean(code).label,
        });
      }
    }

    const minTemp = Math.round(daily?.temperature_2m_min?.[0] ?? current.temperature_2m - 4);
    const maxTemp = Math.round(daily?.temperature_2m_max?.[0] ?? current.temperature_2m + 5);
    const tempDiff = Math.abs(maxTemp - minTemp);
    const weatherInfo = getWeatherConditionKorean(current.weather_code ?? 0);

    return {
      temp: Math.round(current.temperature_2m),
      feelsLike: Math.round(current.apparent_temperature),
      minTemp,
      maxTemp,
      tempDiff,
      condition: weatherInfo.label,
      conditionCode: current.weather_code ?? 0,
      pop: Math.round(daily?.precipitation_probability_max?.[0] ?? 0),
      precipitation: current.precipitation ?? 0,
      humidity: Math.round(current.relative_humidity_2m ?? 50),
      windSpeed: Number((current.wind_speed_10m ?? 2.5).toFixed(1)),
      uvIndex: Math.round(daily?.uv_index_max?.[0] ?? 5),
      isDaytime: current.is_day === 1,
      hourly: hourlySlice,
    };
  } catch (error) {
    console.error('Weather fetch error:', error);
    // Graceful fallback with standard seasonal weather
    return {
      temp: 16,
      feelsLike: 15,
      minTemp: 9,
      maxTemp: 21,
      tempDiff: 12,
      condition: '맑음',
      conditionCode: 0,
      pop: 10,
      precipitation: 0,
      humidity: 52,
      windSpeed: 2.8,
      uvIndex: 5,
      isDaytime: (() => {
        const h = new Date().getHours();
        return h >= 6 && h < 18;
      })(),
      hourly: [
        { time: '08시', hour: 8, temp: 11, feelsLike: 10, pop: 10, condition: '맑음' },
        { time: '11시', hour: 11, temp: 17, feelsLike: 17, pop: 10, condition: '맑음' },
        { time: '14시', hour: 14, temp: 21, feelsLike: 21, pop: 10, condition: '대체로 맑음' },
        { time: '17시', hour: 17, temp: 18, feelsLike: 17, pop: 10, condition: '구름 조금' },
        { time: '20시', hour: 20, temp: 13, feelsLike: 12, pop: 10, condition: '맑음' },
        { time: '23시', hour: 23, temp: 10, feelsLike: 9, pop: 0, condition: '맑음' },
      ],
    };
  }
}
