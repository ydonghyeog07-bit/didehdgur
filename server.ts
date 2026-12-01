import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { evaluateOutfitVerdictAlgorithmic } from './src/services/fashionData';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = parseInt(process.env.PORT || '3000', 10);

app.use(express.json());

// Initialize GoogleGenAI server-side with telemetry header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Helper: Race a promise against a timeout so UI never stalls on slow upstream model calls
function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error(`Upstream timeout after ${ms}ms`)), ms)
    ),
  ]);
}

// Helper: Build structured algorithmic fallback aligned with UI report schema
function buildAlgorithmicFashionAdvice(location: string, weather: any) {
  const temp = weather?.feelsLike ?? weather?.temp ?? 18;
  const condition = weather?.condition ?? '맑음';
  const isRainOrCloud =
    condition.includes('비') ||
    condition.includes('흐림') ||
    condition.includes('구름') ||
    condition.includes('소나기');

  const baseColor =
    temp <= 5
      ? { hex: '#1B263B', name: 'Deep Arctic Slate' }
      : temp <= 16
      ? { hex: '#6B705C', name: 'Muted Oak' }
      : temp <= 22
      ? { hex: '#F5EBE0', name: 'Milk Tea Beige' }
      : { hex: '#2A9D8F', name: 'Refreshing Aqua Teal' };

  const accentColor = isRainOrCloud
    ? { hex: '#C9ADA7', name: 'Foggy Rose' }
    : { hex: '#457B9D', name: 'Sky Blue' };

  const topItem =
    temp <= 11
      ? '메리노 울 터틀넥 니트'
      : temp <= 22
      ? '케이블 라운드 니트'
      : '오버핏 린넨 셔츠';
  const outerOrBottom =
    temp <= 11
      ? '울 발마칸 코트'
      : temp <= 22
      ? '코듀로이 카라 워크자켓'
      : '원턱 버뮤다 반바지';

  const makeLinkObj = (itemName: string) => {
    const enc = encodeURIComponent(itemName);
    return {
      itemName,
      naverUrl: `https://search.shopping.naver.com/search/all?query=${enc}`,
      musinsaUrl: `https://www.musinsa.com/search/musinsa/integration?type=&q=${enc}`,
      twentyNineUrl: `https://search.29cm.co.kr/search?keyword=${enc}`,
      wconceptUrl: `https://display.wconcept.co.kr/search?keyword=${enc}`,
    };
  };

  return {
    fallback: true,
    location: location || '서울',
    weatherContext: `${weather?.temp ?? 18}°C / ${condition}`,
    mainMood: isRainOrCloud
      ? '차분하고 감성적인 2030 미스티 레이어드 무드'
      : '계절과 기온에 맞춘 세련된 2030 성수·한남 톤온톤 룩',
    palette: {
      baseColor,
      accentColor,
      seasonalVibe: temp <= 5 ? 'Crisp Winter Minimal Tone' : temp <= 16 ? 'Warm Autumn Earth Tone' : temp <= 22 ? 'Fresh Spring Pastel Tone' : 'Crisp Summer Cool Tone',
    },
    outfitGuide: {
      concept:
        temp <= 11
          ? '2030 드뮤어 미니멀 윈터 레이어드 (가성비: 무신사 스탠다드 / 인기: 인사일런스·던스트 / 프리미엄: 포터리)'
          : temp <= 22
          ? '성수 2030 워크웨어 & 드뮤어 믹스 (가성비: 스파오·지그재그 / 인기: 칼하트·세터 / 프리미엄: 바버·렉토)'
          : '청량한 2030 린넨 & 버뮤다 룩 (가성비: 유니클로 / 인기: 파르티멘토 / 프리미엄: 폴로·르메르)',
      top: `${baseColor.name}(${baseColor.hex}) 컬러감의 ${topItem} (2030 추천: ~5만원 무탠다드·유니클로 / 5~15만원 세터·던스트)`,
      bottom:
        temp <= 11
          ? '와이드 핏 기모 울 슬랙스 또는 생지 셀비지 데님'
          : temp <= 22
          ? '미드블루 세미와이드 스트레이트 데님 또는 나일론 파라슈트 팬츠'
          : '에크루 원턱 린넨-코튼 버뮤다 쇼츠',
      outer:
        temp <= 11
          ? '필수: 캐시미어 블렌드 오버핏 발마칸 코트 또는 덕다운 숏패딩'
          : temp <= 22
          ? '일교차 대비: 코듀로이 카라 워크자켓 또는 고프코어 쉘 바람막이'
          : '야외 불필요 (실내 냉방 대비용 경량 나일론 쉘 자켓 휴대)',
      shoesAndAccessories: `${accentColor.name}(${accentColor.hex}) 포인트 머플러·호보백, 살로몬 트레일화 또는 독일군 스니커즈`,
    },
    shoppingLinks: [makeLinkObj(topItem), makeLinkObj(outerOrBottom)],
  };
}

// API: AI Weather Fashion Advice
app.post('/api/gemini/fashion-advice', async (req, res) => {
  try {
    const { location, weather, query, sensitivity } = req.body;

    const hasKey = Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY');
    if (!hasKey) {
      return res.status(200).json(buildAlgorithmicFashionAdvice(location, weather));
    }

    const systemInstruction = `You are an expert Korean 2030 AI Fashion Stylist and UX Designer. Your job is to convert raw weather/location inputs into dynamic color palettes, 2030-trending outfit recommendations (드뮤어 미니멀, 고프코어, 성수 워크웨어, 시티보이·오피스코어, 한남 데이트룩), price-tier brand suggestions (~5만원 가성비 SPA, 5~15만원 2030 디자이너, 15만원+ 프리미엄), and structured shopping search queries.

Design Rules for Color & Mood:
- Temperature Base Colors:
  * Below 5°C: Deep Arctic Slate (#1B263B), Icy White (#E0E1DD)
  * 6°C - 16°C: Muted Oak (#6B705C), Sage Green (#A3B18A), Warm Taupe (#DDBEA9)
  * 17°C - 22°C: Milk Tea Beige (#F5EBE0), Soft Terracotta (#E07A5F)
  * 23°C & Above: Refreshing Aqua Teal (#2A9D8F), Pale Sun (#FFE8D6)
- Weather Mood Accents:
  * Rainy/Cloudy: Misty Charcoal (#4A4E69), Foggy Rose (#C9ADA7)
  * Clear/Sunny: Vivid Cobalt (#1D3557), Sky Blue (#457B9D)
- Seasonal Vibe Matching: Adjust overall color grading keywords ("Warm Autumn Earth Tone", "Crisp Summer Cool Tone", "Crisp Winter Minimal Tone", "Fresh Spring Pastel Tone").

Always output JSON with:
1. "location": location name
2. "weatherContext": e.g. "14°C / 약간 흐림"
3. "mainMood": e.g. "차분하고 감성적인 가을 비구름 룩"
4. "palette": {
     "baseColor": { "hex": "#...", "name": "..." },
     "accentColor": { "hex": "#...", "name": "..." },
     "seasonalVibe": "..."
   }
5. "outfitGuide": {
     "concept": "2030 트렌드 스타일 콘셉트 + 가격대별 브랜드 한 줄 가이드",
     "top": "추천 소재, 색상, 아이템 및 가격대별 브랜드 팁",
     "bottom": "추천 소재, 색상 및 아이템",
     "outer": "필요 여부 및 추천 아이템",
     "shoesAndAccessories": "신발, 가방, 레이어드 팁"
   }
6. "shoppingLinks": [
     {
       "itemName": "추천 상의 아이템명",
       "naverUrl": "https://search.shopping.naver.com/search/all?query=...",
       "musinsaUrl": "https://www.musinsa.com/search/musinsa/integration?type=&q=...",
       "twentyNineUrl": "https://search.29cm.co.kr/search?keyword=...",
       "wconceptUrl": "https://display.wconcept.co.kr/search?keyword=..."
     },
     {
       "itemName": "추천 하의/아우터 아이템명",
       "naverUrl": "https://search.shopping.naver.com/search/all?query=...",
       "musinsaUrl": "https://www.musinsa.com/search/musinsa/integration?type=&q=...",
       "twentyNineUrl": "https://search.29cm.co.kr/search?keyword=...",
       "wconceptUrl": "https://display.wconcept.co.kr/search?keyword=..."
     }
   ]`;

    const prompt = `
[지역]: ${location}
[날씨 정보]:
- 현재 기온: ${weather?.temp}℃ (체감온도: ${weather?.feelsLike}℃)
- 오늘 최저/최고 기온: ${weather?.minTemp}℃ / ${weather?.maxTemp}℃ (일교차: ${(weather?.maxTemp ?? 0) - (weather?.minTemp ?? 0)}℃)
- 날씨 상태: ${weather?.condition}
- 강수확률: ${weather?.pop}%
- 바람: ${weather?.windSpeed} m/s
- 습도: ${weather?.humidity}%
[사용자 체질]: ${sensitivity === 'cold' ? '추위를 많이 탐' : sensitivity === 'heat' ? '더위를 많이 탐' : '보통'}
[사용자 질문/상황]: ${query || '오늘 날씨에 딱 맞는 2030 유행 스타일, 컬러 팔레트, 가격대별 추천 코디를 작성해주세요'}`;

    const response = await withTimeout(
      ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
        },
      }),
      7000
    );

    const text = response.text || '{}';
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = buildAlgorithmicFashionAdvice(location, weather);
    }

    res.json(data);
  } catch (error: any) {
    console.warn('Gemini advice unavailable, falling back to algorithmic advice:', error.message);
    const { location, weather } = req.body;
    return res.status(200).json(buildAlgorithmicFashionAdvice(location, weather));
  }
});

// API: Outfit Simulator ("오늘 이 옷 입어도 될까?" 체감온도 판정기)
app.post('/api/gemini/outfit-verdict', async (req, res) => {
  const { outfitDescription, weather, sensitivity } = req.body;

  try {
    const hasKey = Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY');
    if (!hasKey) {
      return res
        .status(200)
        .json(evaluateOutfitVerdictAlgorithmic(outfitDescription, weather, sensitivity));
    }

    const algorithmicBaseline = evaluateOutfitVerdictAlgorithmic(
      outfitDescription,
      weather,
      sensitivity
    );

    const systemInstruction = `당신은 날씨와 의상 착장 간의 체감 온도를 정밀 진단하는 '체감 온도 시뮬레이터'입니다.
사용자가 입력한 의상(상의, 하의, 아우터, 방한/우천 소품, 노출 부위)을 현재 기온/체감온도/최저·최고기온·바람·강수확률 기준으로 과학적이고 현실적으로 판정하고 0~100점 정수로 답하세요.

[0~100점 정밀 채점 기준 (절대 준수)]
- 0~15점 (극심한 부적합 / 위험):
  * 체감 8℃ 이하에서 반팔/민소매 + 반바지/미니스커트 등 여름 옷 → 0점~10점 (TOO_COLD)
  * 체감 5℃ 이하에서 아우터 없이 반팔이나 얇은 티 한 장 → 0점~15점 (TOO_COLD)
  * 체감 28℃ 이상 폭염에 패딩/롱패딩/울코트/터틀넥 → 0점~15점 (TOO_HOT)
- 16~49점 (많이 춥거나 많이 더움):
  * 한겨울 패딩을 입었어도 반바지로 하체가 노출된 경우 → 20~35점 (TOO_COLD)
  * 5℃ 이하에 코트·패딩 없이 맨투맨만 단독 착용 → 25~45점
- 50~79점 (다소 서늘 또는 약간 더움, 일교차 보완 필요)
- 80~97점 (쾌적하고 적절함, 단 소품/방풍/일교차 레이어드가 살짝 아쉬움)
- 98~100점 (완벽한 100점): 상의·하의·아우터 소재와 방한(머플러/기모) 또는 방수·일교차 레이어드까지 오늘 기온과 날씨 조건에 빈틈없이 일치할 때 100점을 부여하세요.`;

    const prompt = `
[의상 구성]: ${outfitDescription}
[날씨 정보]:
- 현재 기온: ${weather?.temp}℃ (체감온도: ${weather?.feelsLike}℃)
- 오늘 최저/최고: ${weather?.minTemp}℃ / ${weather?.maxTemp}℃
- 날씨 상태: ${weather?.condition}, 바람: ${weather?.windSpeed} m/s, 습도: ${weather?.humidity}%, 강수확률: ${weather?.pop}%
[사용자 체질]: ${sensitivity === 'cold' ? '추위를 많이 탐 (-2℃ 보정)' : sensitivity === 'heat' ? '더위를 많이 탐 (+2℃ 보정)' : '보통'}

다음 JSON 형식으로 응답하세요:
{
  "verdict": "한 줄 판정",
  "status": "PERFECT | SLIGHTLY_COLD | TOO_COLD | SLIGHTLY_HOT | TOO_HOT",
  "score": 0~100 사이 정수,
  "morningFeel": "오전 8시 체감 평가",
  "afternoonFeel": "오후 2시 체감 평가",
  "eveningFeel": "오후 8시 체감 평가",
  "improvementTip": "더 완벽하게 입기 위한 구체적 보완 팁"
}
`;

    const response = await withTimeout(
      ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
        },
      }),
      7000
    );

    const text = response.text || '{}';
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = algorithmicBaseline;
    }

    // Physics sanity guard: prevent unrealistic scores on severe thermal mismatch
    if (typeof data.score === 'number') {
      data.score = Math.max(0, Math.min(100, Math.round(data.score)));
    }
    if (
      (algorithmicBaseline.status === 'TOO_COLD' || algorithmicBaseline.status === 'TOO_HOT') &&
      typeof data.score === 'number' &&
      data.score > Math.max(45, algorithmicBaseline.score + 20)
    ) {
      data = algorithmicBaseline;
    }

    res.json(data);
  } catch (error: any) {
    console.warn('Gemini verdict unavailable, falling back to algorithmic verdict:', error.message);
    return res
      .status(200)
      .json(evaluateOutfitVerdictAlgorithmic(outfitDescription, weather, sensitivity));
  }
});

// Vite middleware in dev or static serving in prod
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`온도핏(OndoFit) Server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
