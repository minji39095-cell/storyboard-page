import React, { useState, useEffect, useRef } from 'react';
import { Copy, Sparkles, AlertTriangle, Eye, Languages, RotateCcw, Upload, X, Wand2, Camera } from 'lucide-react';

const AGES = [
  { ko: '20대', en: '20s year old' },
  { ko: '30대', en: '30s year old' },
  { ko: '40대', en: '40s year old' },
  { ko: '50대', en: '50s year old' },
  { ko: '10대', en: 'teenage' },
  { ko: '노인', en: 'elderly' }
];

const GENDERS = [
  { ko: '여성', en: 'female' },
  { ko: '남성', en: 'male' },
  { ko: '성별 없음', en: 'person' }
];

const ETHNICITIES = [
  { ko: '한국인', en: 'Korean' },
  { ko: '동아시아인', en: 'East Asian' },
  { ko: '백인', en: 'Caucasian' },
  { ko: '흑인', en: 'Black' },
  { ko: '히스패닉', en: 'Hispanic' },
  { ko: '남아시아인', en: 'South Asian' },
  { ko: '중동계', en: 'Middle Eastern' },
  { ko: '인종 미지정', en: '' }
];

const COMPOSITIONS = [
  { ko: '클로즈업 (얼굴 위주)', en: 'close-up portrait shot, headshot' },
  { ko: '바스트 샷 (가슴 위)', en: 'bust shot portrait' },
  { ko: '옆모습 (프로필)', en: 'side profile view portrait shot' },
  { ko: '전신 샷 (Full Body)', en: 'full body portrait shot' },
  { ko: '아이 레벨 (정면)', en: 'eye-level front portrait' },
  { ko: '하이 앵글 (위에서)', en: 'high angle portrait shot' }
];

const SKIN_TEXTURES = [
  { ko: '수분광 (촉촉한 피부)', en: 'dewy skin texture, glowing skin' },
  { ko: '매트하고 자연스러움', en: 'matte natural skin texture, dry skin look' },
  { ko: '땀방울이 맺힌 피부', en: 'skin with fine sweat beads, glistening skin' },
  { ko: '햇볕에 그을린 건강한', en: 'sun-kissed skin texture, healthy warm skin tone' },
  { ko: '모공 질감 극대화', en: 'highly detailed skin pores, raw skin textures' }
];

const EXPRESSIONS = [
  { ko: '자연스러운 무표정', en: 'neutral natural expression' },
  { ko: '부드러운 미소', en: 'soft gentle smile' },
  { ko: '강렬한 정면 응시', en: 'intense piercing gaze directly at the camera' },
  { ko: '생각에 잠긴 듯한', en: 'thoughtful expression, looking slightly away' },
  { ko: '슬프고 잔잔한', en: 'melancholic, reflective, quiet look' }
];

const HAIRS = [
  { ko: '자연스런 번 (올림머리)', en: 'messy bun hair style, loose strands' },
  { ko: '앞머리 뱅 + 긴생머리', en: 'long straight hair with neat front bangs' },
  { ko: '앞머리 없는 긴생머리', en: 'long sleek straight hair without bangs, middle part' },
  { ko: '깔끔한 숏 단발', en: 'sleek short bob hair style' },
  { ko: '올백 (Slicked back)', en: 'slicked back hair style, elegant' },
  { ko: '젖은 질감 올백 (Wet-look)', en: 'wet-look slicked-back hair style, high gloss, editorial look' },
  { ko: '짧은 삭발/크롭 헤어 (Buzzcut)', en: 'buzzcut hairstyle, ultra-short cropped hair' },
  { ko: '헝클어진 단발 (Windswept bob)', en: 'windswept messy short bob hairstyle, textured' },
  { ko: '길고 물결치는 머리', en: 'long wavy hair, natural flow' },
  { ko: '포니테일', en: 'neat ponytail hair style' },
  { ko: '짧은 숏컷', en: 'short cropped hair style' }
];

const HAIR_COLORS = [
  { ko: '검은색', en: 'black' },
  { ko: '어두운 갈색', en: 'dark brown' },
  { ko: '금발', en: 'blonde' },
  { ko: '애쉬 그레이', en: 'ash gray' },
  { ko: '백발/실버', en: 'silver' },
  { ko: '빨간색', en: 'red' },
  { ko: '색상 미지정', en: '' }
];

const MAKEUPS = [
  { ko: '화장기 없는 맨얼굴', en: 'completely no-makeup look, bare face' },
  { ko: '최소한의 내추럴 화장', en: 'minimal natural makeup look, nude tones' },
  { ko: '생기있는 립글로스', en: 'dewy skin with glossy lips, subtle eyeliner' },
  { ko: '세련된 스모키 메이크업', en: 'sophisticated smoky eye makeup, elegant look' }
];

const POSES = [
  { ko: '기본 (포즈 미지정)', en: '' },
  { ko: '정면 서 있는 자세', en: 'standing pose, looking forward' },
  { ko: '의자에 앉아 있는 자세', en: 'sitting pose on a minimalist chair' },
  { ko: '테이블에 기댄 자세', en: 'leaning pose against a marble table' },
  { ko: '팔짱을 낀 자세', en: 'arms crossed pose, confident look' },
  { ko: '제품을 턱 밑에 대고 있는 포즈', en: 'holding a cosmetic bottle gently near chin' },
  { ko: '제품을 보여주는 포즈', en: 'holding and presenting a product to the camera' },
  { ko: '어깨 너머로 뒤돌아보는 포즈', en: 'looking back over shoulder pose' },
  { ko: '턱 괴고 쪼그려 앉은 하이패션 포즈', en: 'crouching high-fashion editorial pose with one hand under chin, crouching profile' },
  { ko: '주머니 손 넣고 뒤돌아보는 포즈', en: 'standing in profile, hands in pockets, looking back over shoulder' },
  { ko: '가죽 안락의자에 깊게 비스듬히 앉은 자세', en: 'sitting deeply reclined in a luxury leather armchair, confident posture' }
];

const DETAILS = [
  { ko: '피부 미세 솜털', en: 'fine peach fuzz hairs visible on cheeks and ears' },
  { ko: '잔주름 및 모공 강조', en: 'subtle fine lines around eyes, detailed skin pores' },
  { ko: '자연스러운 주근깨/잡티', en: 'natural freckles, minor skin blemishes, authentic skin imperfections' },
  { ko: '피부 소름 (구스범프)', en: 'subtle goosebumps on arms and shoulders' }
];

const LIGHTS = [
  { ko: '아이폰 자연광 스냅 조명', en: 'natural indoor-outdoor ambient smartphone lighting, warm realistic iPhone tone' },
  { ko: '삼성 선명 HDR 조명', en: 'clean high dynamic range bright mobile illumination, punchy clarity' },
  { ko: '하이패션 화보 조명 (Editorial)', en: 'high-fashion editorial photography lighting, soft high-contrast studio shadows' },
  { ko: '렘브란트 라이트 (명암)', en: 'soft side Rembrandt lighting, dramatic shadows' },
  { ko: '골든 아워 자연광 (따뜻함)', en: 'warm golden hour sunlight, natural diffused light' },
  { ko: '소프트 스튜디오 조명', en: 'soft diffused studio key light' },
  { ko: '네온 사이버 라이팅', en: 'cyberpunk neon ambient backlighting, edge glow' }
];

const BACKGROUNDS = [
  { ko: '미니멀 쿨그레이 스튜디오', en: 'minimalist cool gray studio backdrop' },
  { ko: '미니멀 웜베이지 스튜디오', en: 'minimalist warm beige studio backdrop' },
  { ko: '심플 콘크리트 벽', en: 'minimalist gray concrete wall background' },
  { ko: '부드럽게 흐려진 실내', en: 'soft out-of-focus indoor room background' },
  { ko: '자연 채광 야외 숲', en: 'blurred natural outdoor forest background' },
  { ko: '도시 어두운 밤거리', en: 'dark blurred urban street background, city night lights' },
  { ko: '단색 스튜디오 배경', en: 'solid minimalist studio backdrop' }
];

const CLOTHES = [
  { ko: '기본 (의상 미지정)', en: '' },
  { ko: '오버사이즈 파워숄더 블레이저', en: 'dressed in an oversized black power-shoulder blazer' },
  { ko: '광택 실크/새틴 바이올렛 드레스', en: 'dressed in a glossy shimmering violet satin-silk dress' },
  { ko: '빈티지 브라운 가죽 자켓', en: 'dressed in a distressed vintage brown leather jacket' },
  { ko: '다크 브라운 테일러드 수트', en: 'dressed in a tailored dark brown formal suit' },
  { ko: '캐주얼 화이트 티셔츠', en: 'dressed in a simple casual white t-shirt' },
  { ko: '럭셔리 포멀 수트', en: 'dressed in a premium luxury formal suit' },
  { ko: '세련된 실크 블라우스', en: 'dressed in a sophisticated silk blouse' },
  { ko: '포근한 오버사이즈 니트', en: 'dressed in a cozy oversized knit sweater' },
  { ko: '스포티 애슬레저 룩', en: 'dressed in stylish modern athletic wear' },
  { ko: '우아한 블랙 드레스', en: 'dressed in an elegant black dress' },
  { ko: '클래식 베이지 트렌치코트', en: 'dressed in a classic beige trench coat' },
  { ko: '트렌디 데님 자켓', en: 'dressed in a trendy street-style denim jacket' }
];

const ACCESSORIES = [
  { ko: '기본 (악세사리 없음)', en: '' },
  { ko: '블랙 오발 선글라스 (젠틀몬스터 스타일)', en: 'wearing trendy black oval sunglasses' },
  { ko: '청키한 골드 링 귀걸이', en: 'wearing chunky gold hoop earrings' },
  { ko: '시크한 와이드 가죽 벨트', en: 'wearing a chic wide leather belt around waist' }
];

const CAMERAS = [
  { ko: '아이폰 감성 (Shot on iPhone)', en: 'casual shot on iPhone' },
  { ko: '삼성 갤럭시 감성 (Galaxy Ultra)', en: 'vibrant shot on Samsung Galaxy Ultra' },
  { ko: 'Hasselblad H6D (중형)', en: 'shot on Hasselblad H6D-100c' },
  { ko: 'Leica M11 (라이카)', en: 'shot on Leica M11' },
  { ko: 'Fujifilm GFX (후지)', en: 'shot on Fujifilm GFX 100S' },
  { ko: 'Sony a7R V (소니)', en: 'shot on Sony a7R V' },
  { ko: 'Canon EOS R5 (캐논)', en: 'shot on Canon EOS R5' },
  { ko: 'Arri Alexa Mini (시네마)', en: 'filmed on Arri Alexa Mini' }
];

const LENS_MMS = [
  { ko: '기본 (화각 미지정)', en: '' },
  { ko: '12mm (초광각)', en: '12mm lens' },
  { ko: '24mm (광각)', en: '24mm lens' },
  { ko: '35mm (시네 35)', en: '35mm lens' },
  { ko: '50mm (표준)', en: '50mm lens' },
  { ko: '85mm (인물)', en: '85mm lens' },
  { ko: '135mm (망원)', en: '135mm lens' },
  { ko: '200mm (초망원)', en: '200mm lens' }
];

const LENS_TYPES = [
  { ko: '기본 (렌즈종류 미지정)', en: '' },
  { ko: 'Leica Noctilux f/0.95 (아웃포커싱)', en: 'Leica Noctilux-M 50mm f/0.95 lens' },
  { ko: 'Zeiss Otus f/1.4 (초고해상도)', en: 'Zeiss Otus 55mm f/1.4 lens' },
  { ko: 'Anamorphic (시네마 플레어)', en: 'anamorphic lens' },
  { ko: 'Arri Master Prime (영화 표준)', en: 'ARRI Zeiss Master Prime lens' },
  { ko: 'Cooke S4/i (따뜻하고 클래식)', en: 'Cooke S4/i prime lens' },
  { ko: 'Helios 44-2 (회오리 보케)', en: 'vintage Helios 44-2 lens' },
  { ko: 'Canon L-Series (광고 표준)', en: 'Canon L-series USM lens' }
];

const MODEL_COLOR_GRADES = [
  {
    ko: '시네마 색끼 제거 & 트루 내추럴 (De-cast & True Natural)',
    en: 'neutralized color cast, true natural light balance, removed green/amber/teal midtone tints, accurate Korean skin tones, deep neutral blacks with shadow detail, clean unclipped whites, expanded dynamic range and local contrast',
    editPrompt: 'Neutralize the heavy color cast in this film still and restore how the scene would look under true natural light. Remove the green, amber, and teal tints from the midtones while preserving the original direction and quality of the lighting. Recover accurate Korean skin tones, deep neutral blacks with visible shadow detail, and clean whites without clipping. Expand dynamic range and local contrast, and restore fine texture in skin, fabric, and hair to a modern high-end digital cinema look. Preserve every person\'s facial features, face shape, and identity exactly as in the source — do not redraw or replace any face. Keep the exact same frame, composition, subject, and expression, and do not add or remove any objects, reflections, or scenery — output the photograph itself, not an AI-generated illustration.'
  },
  {
    ko: '한국인 피부톤 복원 & 맑은 화이트밸런스 (K-Skin Pure)',
    en: 'accurate natural Korean skin tone calibration, neutralized yellow and red color casts, pure daylight white balance, soft highlight roll-off, rich micro-contrast in skin pores and hair strands',
    editPrompt: 'Neutralize any unnatural yellow, orange, or muddy color casts and calibrate the image for accurate, clear Korean skin tones under pure daylight white balance. Preserve the original lighting direction while cleaning up muddiness in the midtones, ensuring deep neutral shadows and smooth, unclipped highlights. Restore ultra-fine natural textures in skin pores, eyelashes, hair, and fabric without artificial smoothing. Preserve every person\'s facial features, face shape, and identity exactly as in the source — do not redraw or replace any face. Keep the exact same frame, composition, subject, and expression — output the photograph itself, not an AI-generated illustration.'
  },
  {
    ko: '플랫/로그 복원 → ARRI Rec.709 (Log to Cinema)',
    en: 'ARRI Alexa Rec.709 color science, expanded dynamic range from flat log profile, rich neutral blacks, creamy highlight roll-off, true-to-life color separation',
    editPrompt: 'Convert this flat or washed-out film frame into a full-contrast modern digital cinema grade using ARRI Rec.709 color science. Expand the dynamic range and local contrast to establish deep, rich neutral blacks with visible shadow detail and smooth, unclipped highlight roll-off. Restore natural color separation, lifelike Korean skin tones, and crisp fine textures in skin, fabric, and hair while preserving the original lighting direction. Preserve every person\'s facial features, face shape, and identity exactly as in the source — do not redraw or replace any face. Keep the exact same frame, composition, subject, and expression — output the photograph itself, not an AI-generated illustration.'
  },
  {
    ko: '실내 황색/텅스텐 노란끼 중화 (Tungsten Neutralize)',
    en: 'neutralized warm tungsten and amber indoor color cast, balanced neutral white point, true natural skin tones, crisp shadow separation',
    editPrompt: 'Neutralize the heavy warm tungsten, orange, and amber color cast in this indoor scene and restore balanced, true-to-life colors while keeping the original ambient light direction and quality. Recover accurate Korean skin tones, clean neutral whites without clipping, and deep neutral blacks with visible shadow detail. Expand local contrast and restore fine texture in skin, fabric, and hair to a modern high-end digital cinema look. Preserve every person\'s facial features, face shape, and identity exactly as in the source — do not redraw or replace any face. Keep the exact same frame, composition, subject, and expression — output the photograph itself, not an AI-generated illustration.'
  },
  {
    ko: '형광등 녹색/틸(Teal) 색바램 제거 (Fluorescent De-tint)',
    en: 'removed green and cyan-teal fluorescent midtone tint, restored natural spectrum lighting, accurate skin tone fidelity, deep neutral blacks',
    editPrompt: 'Remove the unnatural green, cyan, and teal fluorescent tints from the midtones and shadows of this film still, restoring how the scene would look under true full-spectrum natural light. Recover accurate Korean skin tones, deep neutral blacks with visible shadow detail, and clean whites without clipping. Expand dynamic range and local contrast, and restore fine texture in skin, fabric, and hair to a modern high-end digital cinema look. Preserve every person\'s facial features, face shape, and identity exactly as in the source — do not redraw or replace any face. Keep the exact same frame, composition, subject, and expression — output the photograph itself, not an AI-generated illustration.'
  },
  {
    ko: '기본 (별도 색보정 미지정)',
    en: '',
    editPrompt: ''
  }
];

const MODEL_ANTI_DEGRADATION = [
  {
    ko: '무손실 마스터 텍스처 보존 (Lossless Texture & Anti-Degradation)',
    en: 'lossless uncompressed 16-bit RAW master quality, zero generation loss, zero compression artifacts, razor-sharp optical micro-contrast, preserved high-frequency skin pores and fabric weave, clean un-banded gradients',
    editPrompt: 'Strictly prevent any image quality degradation, generation loss, or resolution softening during processing. Maintain uncompressed 16-bit RAW master clarity with razor-sharp optical acutance and zero JPEG/MPEG block artifacts, color banding, or chroma noise. Lock and preserve all high-frequency micro-textures — including natural skin pores, vellus hair, eyelashes, individual hair strands, and fine fabric weave — without any waxy smoothing, plastic denoising, or muddy blurring. Preserve exact pixel-level edge fidelity, micro-contrast, highlight/shadow tonal gradation, and exact facial geometry from the original source.',
    negativeEn: 'low quality, blurry, out of focus, pixelated, JPEG artifacts, compression blocks, color banding, posterization, chroma noise, muddy shadows, blown highlights, plastic skin, waxy skin, airbrushed, over-smoothed, smudged details, melted textures, haloing, oversharpening artifacts, generation loss'
  },
  {
    ko: '압축 노이즈/블러/열화 복원 (De-blur & Artifact Removal)',
    en: 'de-artifacted pristine master, eliminated compression blockiness and motion smear, restored crisp edge acutance, clean shadow gradation without banding, ultra-high definition texture recovery',
    editPrompt: 'Eliminate all compression artifacts, mosquito noise, macro-blocking, and soft blurriness from the frame while strictly forbidding artificial AI hallucination or face alteration. Reconstruct crisp optical edge definition, clean micro-contrast, and smooth 16-bit tonal transitions in shadows and highlights without color banding. Restore natural physical surface textures in skin, hair, eyes, and clothing to pristine cinema master quality while keeping the exact original composition, lighting, and subject identity.',
    negativeEn: 'compression artifacts, macroblocking, mosquito noise, ringing artifacts, motion smear, blurry edges, muddy midtones, color banding, blotchy skin, AI hallucinated details, altered face'
  },
  {
    ko: 'AI 플라스틱/수채화 뭉개짐 방지 (Anti-Plastic & Raw Micro-Detail)',
    en: 'authentic unretouched organic micro-texture, zero AI plastic smoothing, zero watercolor smudging, tactile skin pores and fine vellus hair, natural optical grain structure',
    editPrompt: 'Prevent any AI-induced plastic skin, waxy over-smoothing, or watercolor-like texture smudging. Enforce authentic, unretouched organic micro-detail across all surfaces: preserve real skin pores, subtle skin imperfections, individual eyebrow and eyelash hairs, and crisp fabric threads with natural optical sensor rendition. Do not apply beauty filters, airbrushing, or synthetic sharpening halos — keep the image looking like a direct optical capture from a cinema camera.',
    negativeEn: 'plastic skin, waxy skin, porcelain doll, airbrushed, beauty filter, smudged watercolor texture, over-denoised, synthetic skin, CGI look, 3D render, uncanny valley, blurred pores'
  },
  {
    ko: 'I2V/다중 편집 세대 손실 잠금 (Multi-Pass Generation Lock)',
    en: 'strict first-frame fidelity lock, zero temporal or multi-pass quality drift, locked luminance and contrast curve, invariant facial identity and fine texture retention',
    editPrompt: 'Lock the exact visual fidelity of the source master to prevent multi-pass generation loss, contrast crushing, or saturation drift. Maintain identical luminance levels, black/white points, color accuracy, and sharp high-frequency detail from the reference frame. Do not allow progressive blurring, detail erosion, or facial identity drift across edits or frames.',
    negativeEn: 'generation loss, quality drift, contrast crushing, oversaturation drift, progressive blurring, detail erosion, identity drift, morphing features, flickering texture, frame degradation'
  },
  {
    ko: '기본 (별도 열화 방지 미지정)',
    en: '',
    editPrompt: '',
    negativeEn: ''
  }
];

const parseBase64Image = (dataUrl) => {
  const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9.-]+);base64,(.+)$/);
  if (!match) return null;
  return {
    mimeType: match[1],
    data: match[2]
  };
};

const compressPortraitImage = (dataUrl, maxWidth = 960, maxHeight = 960) => {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = dataUrl;
    img.onload = () => {
      if (img.width <= maxWidth && img.height <= maxHeight) {
        resolve(dataUrl);
        return;
      }
      let width = img.width;
      let height = img.height;
      if (width > height) {
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
      } else {
        if (height > maxHeight) {
          width = Math.round((width * maxHeight) / height);
          height = maxHeight;
        }
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL('image/jpeg', 0.85));
    };
    img.onerror = () => resolve(dataUrl);
  });
};

const sanitizeAiPlasticWords = (text = '') => {
  if (!text) return '';
  return text
    .replace(/\b(perfect skin|flawless skin|smooth skin|porcelain skin|plastic skin|airbrushed|flawless|doll-like|beauty filter)\b/gi, 'natural textured skin')
    .replace(/\b(professional photo|professional photography)\b/gi, 'authentic candid photography')
    .replace(/\s{2,}/g, ' ')
    .replace(/,\s*,/g, ',')
    .trim();
};

const pickValidOption = (optionsArr, candidate, fallback) => {
  if (!candidate || typeof candidate !== 'string') return fallback;
  const trimmed = candidate.trim();
  const exact = optionsArr.find(o => o.ko === trimmed);
  if (exact) return exact.ko;
  const partial = optionsArr.find(o => o.ko.includes(trimmed) || trimmed.includes(o.ko));
  return partial ? partial.ko : fallback;
};

const analyzePortraitLocally = (dataUrl) => {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = dataUrl;
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const size = 48;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, size, size);
        const { data } = ctx.getImageData(0, 0, size, size);

        let sumR = 0, sumG = 0, sumB = 0, sumLuma = 0;
        const lumas = [];
        const total = size * size;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i], g = data[i + 1], b = data[i + 2];
          const luma = 0.299 * r + 0.587 * g + 0.114 * b;
          sumR += r; sumG += g; sumB += b; sumLuma += luma;
          lumas.push(luma);
        }

        const avgR = sumR / total;
        const avgG = sumG / total;
        const avgB = sumB / total;
        const avgLuma = sumLuma / total;
        const variance = lumas.reduce((acc, l) => acc + Math.pow(l - avgLuma, 2), 0) / total;
        const contrast = Math.sqrt(variance);
        const warmth = avgR - avgB;
        const aspect = img.width / img.height;

        let inferredLight = '소프트 스튜디오 조명';
        if (avgLuma < 85 && contrast > 45) inferredLight = '렘브란트 라이트 (명암)';
        else if (warmth > 22) inferredLight = '골든 아워 자연광 (따뜻함)';
        else if (avgLuma > 165 && contrast > 40) inferredLight = '삼성 선명 HDR 조명';
        else if (contrast > 62) inferredLight = '하이패션 화보 조명 (Editorial)';
        else if (avgLuma > 125) inferredLight = '아이폰 자연광 스냅 조명';

        let inferredBg = '부드럽게 흐려진 실내';
        if (avgLuma < 70) inferredBg = '도시 어두운 밤거리';
        else if (avgLuma > 175 && warmth > 12) inferredBg = '미니멀 웜베이지 스튜디오';
        else if (avgLuma > 175) inferredBg = '미니멀 쿨그레이 스튜디오';

        let inferredComp = '바스트 샷 (가슴 위)';
        if (aspect < 0.72) inferredComp = '전신 샷 (Full Body)';
        else if (aspect >= 0.9 && aspect <= 1.15) inferredComp = '클로즈업 (얼굴 위주)';

        resolve({
          light: inferredLight,
          background: inferredBg,
          composition: inferredComp,
          summaryKo: `업로드 사진 기반 로컬 광원/톤 분석 (밝기 ${Math.round(avgLuma)}, 대비 ${Math.round(contrast)}, 색온도 ${warmth > 15 ? '웜톤' : warmth < -10 ? '쿨톤' : '중립'})`
        });
      } catch {
        resolve({
          light: '소프트 스튜디오 조명',
          background: '부드럽게 흐려진 실내',
          composition: '클로즈업 (얼굴 위주)',
          summaryKo: '업로드 사진 기반 기본 프로필 분석'
        });
      }
    };
    img.onerror = () => resolve({
      light: '소프트 스튜디오 조명',
      background: '부드럽게 흐려진 실내',
      composition: '클로즈업 (얼굴 위주)',
      summaryKo: ''
    });
  });
};

export default function ModelPromptGenerator({ geminiApiKey, showToast }) {
  const [age, setAge] = useState('20대');
  const [gender, setGender] = useState('여성');
  const [ethnicity, setEthnicity] = useState('한국인');
  const [composition, setComposition] = useState('클로즈업 (얼굴 위주)');
  const [skinTexture, setSkinTexture] = useState('모공 질감 극대화');
  const [expression, setExpression] = useState('자연스러운 무표정');
  const [hair, setHair] = useState('자연스런 번 (올림머리)');
  const [hairColor, setHairColor] = useState('검은색');
  const [makeup, setMakeup] = useState('화장기 없는 맨얼굴');
  const [pose, setPose] = useState('기본 (포즈 미지정)');
  const [clothes, setClothes] = useState('기본 (의상 미지정)');
  const [accessory, setAccessory] = useState('기본 (악세사리 없음)');
  const [detail, setDetail] = useState('잔주름 및 모공 강조');
  const [light, setLight] = useState('렘브란트 라이트 (명암)');
  const [background, setBackground] = useState('부드럽게 흐려진 실내');
  const [camera, setCamera] = useState('Leica M11 (라이카)');
  const [lensMm, setLensMm] = useState('기본 (화각 미지정)');
  const [lensType, setLensType] = useState('기본 (렌즈종류 미지정)');
  const [colorGrade, setColorGrade] = useState('시네마 색끼 제거 & 트루 내추럴 (De-cast & True Natural)');
  const [antiDegrade, setAntiDegrade] = useState('무손실 마스터 텍스처 보존 (Lossless Texture & Anti-Degradation)');
  
  // Custom description in Korean
  const [customModelDesc, setCustomModelDesc] = useState('');
  const [loading, setLoading] = useState(false);

  // Photo-to-Prompt Auto Analysis States
  const [referencePhoto, setReferencePhoto] = useState(null);
  const [autoAnalyzeOnUpload, setAutoAnalyzeOnUpload] = useState(true);
  const [photoAnalysisMode, setPhotoAnalysisMode] = useState('sync_and_enhance');
  const [isAnalyzingPhoto, setIsAnalyzingPhoto] = useState(false);
  const [isDraggingPhoto, setIsDraggingPhoto] = useState(false);
  const [photoStatus, setPhotoStatus] = useState(null);
  const [lastReversePromptEn, setLastReversePromptEn] = useState('');
  const photoInputRef = useRef(null);

  // Main assembled prompts
  const [prompts, setPrompts] = useState({ mj: '', nb: '', cf: '', gk: '', sd: '', lx: '', fx: '', kl: '', mx: '', gp: '', cg: '', ad: '' });

  // Custom manually edited prompt fields
  const [customMjPrompt, setCustomMjPrompt] = useState('');
  const [customNbPrompt, setCustomNbPrompt] = useState('');
  const [customCfPrompt, setCustomCfPrompt] = useState('');
  const [customGkPrompt, setCustomGkPrompt] = useState('');
  const [customSdPrompt, setCustomSdPrompt] = useState('');
  const [customLxPrompt, setCustomLxPrompt] = useState('');
  const [customFxPrompt, setCustomFxPrompt] = useState('');
  const [customKlPrompt, setCustomKlPrompt] = useState('');
  const [customMxPrompt, setCustomMxPrompt] = useState('');
  const [customGptPrompt, setCustomGptPrompt] = useState('');
  const [customCgPrompt, setCustomCgPrompt] = useState('');
  const [customAdPrompt, setCustomAdPrompt] = useState('');

  // Dirty edit tracking
  const [isMjEdited, setIsMjEdited] = useState(false);
  const [isNbEdited, setIsNbEdited] = useState(false);
  const [isCfEdited, setIsCfEdited] = useState(false);
  const [isGkEdited, setIsGkEdited] = useState(false);
  const [isSdEdited, setIsSdEdited] = useState(false);
  const [isLxEdited, setIsLxEdited] = useState(false);
  const [isFxEdited, setIsFxEdited] = useState(false);
  const [isKlEdited, setIsKlEdited] = useState(false);
  const [isMxEdited, setIsMxEdited] = useState(false);
  const [isGptEdited, setIsGptEdited] = useState(false);
  const [isCgEdited, setIsCgEdited] = useState(false);
  const [isAdEdited, setIsAdEdited] = useState(false);

  const buildStaticCameraDescription = (gear, lensMm, lensType) => {
    const gearEffects = {
      iphone: 'authentic iPhone snapshot aesthetics with natural warm tones and realistic smartphone camera processing',
      samsung: 'vibrant Samsung Galaxy Ultra smartphone photography with punchy colors and crisp HDR detail',
      hasselblad: 'medium-format photographic aesthetics',
      leica: 'rangefinder photographic quality',
      fujifilm: 'rich digital color fidelity',
      sony: 'crisp commercial digital contrast',
      canon: 'professional high-resolution clarity',
      arri: 'high-end Hollywood cinematic depth'
    };

    const mmEffects = {
      mm12: 'ultra-wide perspective',
      mm24: 'wide-angle composition',
      mm35: 'cinematic prime perspective',
      mm50: 'natural standard focal depth',
      mm85: 'shallow portrait depth-of-field',
      mm135: 'compressed telephoto perspective',
      mm200: 'telephoto compression aesthetics'
    };

    const lensEffects = {
      noctilux: 'extremely shallow depth of field, creamy background bokeh, and painterly out-of-focus falloff',
      otus: 'surgical optical sharpness, ultra-high resolution details, and perfect chromatic aberration control',
      anamorphic: 'cinematic widescreen lens characteristics, oval background bokeh, and organic focus falloff',
      master_prime: 'organic movie rendering, clean micro-contrast, and pristine Hollywood commercial aesthetics',
      cooke: 'warm skin tones, gentle color roll-off, and classic vintage rendering',
      helios: 'distinct swirly bokeh patterns, dreamlike light leaks, and vintage analog character',
      canon_l: 'rich professional contrast, high resolution, and vibrant commercial color accuracy'
    };

    const gearText = gearEffects[gear];
    const mmText = mmEffects[lensMm];
    const lensText = lensEffects[lensType];

    const parts = [];
    if (gearText) parts.push(`utilizing ${gearText}`);
    if (mmText) parts.push(`with a ${mmText}`);
    if (lensText) parts.push(`exhibiting ${lensText}`);

    if (parts.length === 0) return 'captured in sharp focus, rendering professional photographic quality';

    return `photographed to achieve a professional result ${parts.join(', ')}`;
  };

  // Fallback compiler (supports state overrides & exact reverse-prompt base)
  const compileLocalPrompts = (customDescEn = '', overrides = null, reverseBaseEn = '') => {
    const s = {
      age, gender, ethnicity, composition, skinTexture, expression,
      hair, hairColor, makeup, pose, clothes, accessory, detail,
      light, background, camera, lensMm, lensType, colorGrade, antiDegrade,
      ...(overrides || {})
    };

    const ageEn = AGES.find(a => a.ko === s.age)?.en || '';
    const genderEn = GENDERS.find(g => g.ko === s.gender)?.en || '';
    const ethEn = ETHNICITIES.find(e => e.ko === s.ethnicity)?.en || '';
    const compEn = COMPOSITIONS.find(c => c.ko === s.composition)?.en || '';
    const skinEn = SKIN_TEXTURES.find(st => st.ko === s.skinTexture)?.en || '';
    const exprEn = EXPRESSIONS.find(e => e.ko === s.expression)?.en || '';
    
    // Combine Hair Color & Style
    const hStyleEn = HAIRS.find(h => h.ko === s.hair)?.en || '';
    const hColorEn = HAIR_COLORS.find(c => c.ko === s.hairColor)?.en || '';
    let hairEn = '';
    if (hColorEn && hStyleEn) {
      hairEn = `${hColorEn} ${hStyleEn}`;
    } else {
      hairEn = hColorEn || hStyleEn || '';
    }

    const makeupEn = MAKEUPS.find(m => m.ko === s.makeup)?.en || '';
    const poseEn = POSES.find(p => p.ko === s.pose)?.en || '';
    const clothesEn = CLOTHES.find(c => c.ko === s.clothes)?.en || '';
    const accessoryEn = ACCESSORIES.find(a => a.ko === s.accessory)?.en || '';
    const detailEn = DETAILS.find(d => d.ko === s.detail)?.en || '';
    const lightEn = LIGHTS.find(l => l.ko === s.light)?.en || '';
    const bgEn = BACKGROUNDS.find(b => b.ko === s.background)?.en || '';
    const gradeObj = MODEL_COLOR_GRADES.find(g => g.ko === s.colorGrade) || MODEL_COLOR_GRADES[0];
    const gradeEn = gradeObj?.en || '';
    const gradeSuffix = gradeEn ? `, ${gradeEn}` : '';
    const adObj = MODEL_ANTI_DEGRADATION.find(a => a.ko === s.antiDegrade) || MODEL_ANTI_DEGRADATION[0];
    const adEn = adObj?.en || '';
    const adSuffix = adEn ? `, ${adEn}` : '';

    // Map selected options to keys
    const cameraMap = {
      '아이폰 감성 (Shot on iPhone)': 'iphone',
      '삼성 갤럭시 감성 (Galaxy Ultra)': 'samsung',
      'Hasselblad H6D (중형)': 'hasselblad',
      'Leica M11 (라이카)': 'leica',
      'Fujifilm GFX (후지)': 'fujifilm',
      'Sony a7R V (소니)': 'sony',
      'Canon EOS R5 (캐논)': 'canon',
      'Arri Alexa Mini (시네마)': 'arri'
    };

    const lensMmMap = {
      '12mm (초광각)': 'mm12',
      '24mm (광각)': 'mm24',
      '35mm (시네 35)': 'mm35',
      '50mm (표준)': 'mm50',
      '85mm (인물)': 'mm85',
      '135mm (망원)': 'mm135',
      '200mm (초망원)': 'mm200'
    };

    const lensTypeMap = {
      'Leica Noctilux f/0.95 (아웃포커싱)': 'noctilux',
      'Zeiss Otus f/1.4 (초고해상도)': 'otus',
      'Anamorphic (시네마 플레어)': 'anamorphic',
      'Arri Master Prime (영화 표준)': 'master_prime',
      'Cooke S4/i (따뜻하고 클래식)': 'cooke',
      'Helios 44-2 (회오리 보케)': 'helios',
      'Canon L-Series (광고 표준)': 'canon_l'
    };

    const gearKey = cameraMap[s.camera] || 'none';
    const mmKey = lensMmMap[s.lensMm] || 'none';
    const typeKey = lensTypeMap[s.lensType] || 'none';

    const cameraSentence = buildStaticCameraDescription(gearKey, mmKey, typeKey);
    const cameraSuffix = cameraSentence ? `, ${cameraSentence}` : '';

    // Cinema Color Grading / De-cast Restoration
    const baseCg = gradeObj?.editPrompt || MODEL_COLOR_GRADES[0].editPrompt;
    const cg = adObj?.editPrompt ? `${baseCg} ${adObj.editPrompt}` : baseCg;

    // Anti-Degradation / Lossless Master Quality Lock
    const activeAdObj = adObj?.editPrompt ? adObj : MODEL_ANTI_DEGRADATION[0];
    const ad = `${activeAdObj.editPrompt}\n[Anti-Degradation Negative]: ${activeAdObj.negativeEn}`;

    // Exact Reverse-Engineered Photo Mode
    const cleanReverse = sanitizeAiPlasticWords(reverseBaseEn);
    if (cleanReverse) {
      const mj = `${cleanReverse}${gradeSuffix}${adSuffix}${cameraSuffix} --ar 16:9 --v 6.0 --style raw`;
      const nb = `A highly detailed, raw realistic photograph faithfully recreating the reference portrait. ${cleanReverse}.${gradeEn ? ' Color grading: ' + gradeEn + '.' : ''}${adEn ? ' Quality lock: ' + adEn + '.' : ''} Emphasizes authentic natural skin pores and organic micro-texture without any artificial retouching.`;
      const cf = `${cleanReverse}${gradeSuffix}${adSuffix}, ${cameraSentence}, highly detailed, masterpiece, sharp focus, 8k`;
      const gk = `${cleanReverse}.${gradeEn ? ' Color grading: ' + gradeEn + '.' : ''}${adEn ? ' Quality lock: ' + adEn + '.' : ''} Camera setup: ${cameraSentence}.`;
      const sd = `raw photographic portrait, ${cleanReverse}${gradeSuffix}${adSuffix}, camera setup: ${cameraSentence}, photorealistic skin textures, high-end commercial grading`;
      const lx = `A realistic live-action commercial video clip bringing this portrait to life with natural breathing and subtle gaze shift: ${cleanReverse}${gradeSuffix}${adSuffix}${cameraSuffix}. Photorealistic, natural motion, high-end commercial grade.`;
      const fx = `flux image edit, edit instructions: faithfully recreate and refine the portrait subject, styling, lighting, and atmosphere as follows — ${cleanReverse}${gradeSuffix}${adSuffix}, ${cameraSentence}`;
      const kl = `A high-quality cinematic video clip based on the reference portrait: ${cleanReverse}${gradeSuffix}${adSuffix}. Camera setup: ${cameraSentence}. Photorealistic skin texture, extremely fluid subtle natural human movement, masterpiece, 4k.`;
      const mx = `Realistic cinematic live-action video clip based on the reference portrait: ${cleanReverse}${gradeSuffix}${adSuffix}. Camera setup: ${cameraSentence}. Fluid organic micro-motion, ultra-detailed skin textures, film grain, premium tone, 4k resolution.`;
      const gp = `A photorealistic portrait photograph faithfully capturing this subject, styling, and lighting: ${cleanReverse}${gradeSuffix}${adSuffix}. Camera setup: ${cameraSentence}. Highly detailed natural skin texture, authentic lighting, masterpiece quality, 8k resolution.`;

      return { mj, nb, cf, gk, sd, lx, fx, kl, mx, gp, cg, ad };
    }

    const cleanDesc = sanitizeAiPlasticWords(customDescEn);
    const descPart = cleanDesc ? `, ${cleanDesc}` : '';
    const descPartNb = cleanDesc ? `, featuring ${cleanDesc}` : '';

    // Assembled human subject description: "20s year old Korean female"
    const subjectParts = [ageEn, ethEn, genderEn].filter(Boolean);
    const subjectEn = subjectParts.join(' ') || 'person';

    const posePart = poseEn ? ` in a ${poseEn}` : '';
    const poseSentence = poseEn ? ` The subject is in a ${poseEn}.` : '';

    // Midjourney
    const mj = `A raw photo of a ${subjectEn}${posePart}, ${exprEn}${descPart}, with ${hairEn} and ${makeupEn}, ${clothesEn ? clothesEn + ', ' : ''}${accessoryEn ? accessoryEn + ', ' : ''}${compEn}, ${skinEn}, ${detailEn}, ${lightEn}, ${bgEn}${gradeSuffix}${adSuffix}${cameraSuffix} --ar 16:9 --v 6.0 --style raw`;

    // NanoBanana
    const nb = `A highly detailed, raw realistic photograph. The subject is a ${subjectEn}${poseSentence} They feature a ${exprEn}${descPartNb}, with ${hairEn} and ${makeupEn}${clothesEn ? ', ' + clothesEn : ''}${accessoryEn ? ', ' + accessoryEn : ''}. The shot is a ${compEn} highlighting ${skinEn} with ${detailEn}. ${cameraSentence || 'Shot on a professional camera'}. Captured under ${lightEn} with a ${bgEn}.${gradeEn ? ' Color grading: ' + gradeEn + '.' : ''}${adEn ? ' Quality lock: ' + adEn + '.' : ''} Emphasizes authentic skin texture, avoiding any artificial smooth or flawless airbrushed appearance.`;

    // ComfyUI Z-Image Turbo: Subject -> State -> Composition -> Lighting -> Atmosphere
    const cf = `A raw portrait photograph of a ${subjectEn}, with ${hairEn} and ${makeupEn}${clothesEn ? ', ' + clothesEn : ''}${accessoryEn ? ', ' + accessoryEn : ''}, ${exprEn}${descPart}, in a ${compEn} framing${posePart ? ', posing' + posePart : ''}, illuminated by ${lightEn}, showing natural realistic skin texture highlighting ${skinEn} with ${detailEn}, ${bgEn ? 'against a ' + bgEn : ''}${gradeSuffix}${adSuffix}, ${cameraSentence}, highly detailed, masterpiece, sharp focus, 8k`;

    // ComfyUI Grok
    const gk = `A raw portrait photograph of a ${subjectEn}${posePart}, ${exprEn}${descPart}, with ${hairEn} and ${makeupEn}${clothesEn ? ', ' + clothesEn : ''}${accessoryEn ? ', ' + accessoryEn : ''}. Composition: ${compEn}. Lighting: ${lightEn}. Background: ${bgEn}.${gradeEn ? ' Color grading: ' + gradeEn + '.' : ''}${adEn ? ' Quality lock: ' + adEn + '.' : ''} Camera setup: ${cameraSentence || 'professional studio quality'}.`;

    // Seedance
    const sd = `raw studio photo, ${subjectEn}${posePart}, ${exprEn}${descPart}, ${hairEn}, ${makeupEn}${clothesEn ? ', ' + clothesEn : ''}${accessoryEn ? ', ' + accessoryEn : ''}, ${compEn}, ${skinEn}, ${detailEn}, camera setup: ${cameraSentence || 'high-end camera'}, lighting: ${lightEn}, background: ${bgEn}${gradeSuffix}${adSuffix}, photorealistic skin textures, high-end commercial grading`;

    // LTX Video
    const lx = `A realistic commercial video clip of a ${subjectEn}${posePart}, ${exprEn}${descPart}, with ${hairEn} and ${makeupEn}${clothesEn ? ', ' + clothesEn : ''}${accessoryEn ? ', ' + accessoryEn : ''}. Camera movement: ${compEn}, ${lightEn}. Background: ${bgEn}${gradeSuffix}${adSuffix}${cameraSuffix}. Photorealistic, natural motion, high-end commercial grade.`;

    // Flux Image Edit
    const fx = `flux image edit, edit instructions: modify model attributes to a ${subjectEn}${posePart}, with ${hairEn} and ${makeupEn}, ${clothesEn ? clothesEn + ', ' : ''}${accessoryEn ? accessoryEn + ', ' : ''}, face expression: ${exprEn}${descPart}, captured in a ${compEn} framing, focusing on detailed ${skinEn} texture with ${detailEn}, under ${lightEn} in front of ${bgEn}${gradeSuffix}${adSuffix}, ${cameraSentence}`;

    // Kling Video
    const kl = `A high-quality cinematic video clip of a ${subjectEn}${posePart}. The subject is captured with a ${compEn} framing. Details: ${hairEn}, ${makeupEn}, ${clothesEn ? clothesEn + ', ' : ''}${accessoryEn ? accessoryEn + ', ' : ''}${exprEn}${descPart}. Lighting: ${lightEn}. Background: ${bgEn}${gradeSuffix}${adSuffix}. Camera setup: ${cameraSentence}. Photorealistic skin texture, extremely fluid natural human movement, masterpiece, 4k.`;

    // MiniMax Video
    const mx = `Realistic cinematic live-action video clip of a ${subjectEn}${posePart}, captured with ${compEn} framing. Style: modern cinematic look. Details: ${hairEn}, ${makeupEn}, ${clothesEn ? clothesEn + ', ' : ''}${accessoryEn ? accessoryEn + ', ' : ''}${exprEn}${descPart}. Under ${lightEn} with a backdrop of ${bgEn}${gradeSuffix}${adSuffix}. Camera setup: ${cameraSentence}. Fluid organic motion, ultra-detailed skin textures, film grain, premium tone, 4k resolution.`;

    // ChatGPT / DALL-E 3
    const gp = `A photorealistic portrait photograph of a ${subjectEn}${posePart}, ${exprEn}${descPart}, with ${hairEn} and ${makeupEn}${clothesEn ? ', ' + clothesEn : ''}${accessoryEn ? ', ' + accessoryEn : ''}. Composition: ${compEn}. Lighting: ${lightEn}. Background: ${bgEn}${gradeSuffix}${adSuffix}. Camera setup: ${cameraSentence}. Highly detailed natural skin texture, authentic lighting, masterpiece quality, 8k resolution.`;

    return { mj, nb, cf, gk, sd, lx, fx, kl, mx, gp, cg, ad };
  };

  const applyCompiledPrompts = (compiled, forceOverwrite = false) => {
    if (forceOverwrite || !isMjEdited) setCustomMjPrompt(compiled.mj);
    if (forceOverwrite || !isNbEdited) setCustomNbPrompt(compiled.nb);
    if (forceOverwrite || !isCfEdited) setCustomCfPrompt(compiled.cf);
    if (forceOverwrite || !isGkEdited) setCustomGkPrompt(compiled.gk);
    if (forceOverwrite || !isSdEdited) setCustomSdPrompt(compiled.sd);
    if (forceOverwrite || !isLxEdited) setCustomLxPrompt(compiled.lx);
    if (forceOverwrite || !isFxEdited) setCustomFxPrompt(compiled.fx);
    if (forceOverwrite || !isKlEdited) setCustomKlPrompt(compiled.kl);
    if (forceOverwrite || !isMxEdited) setCustomMxPrompt(compiled.mx);
    if (forceOverwrite || !isGptEdited) setCustomGptPrompt(compiled.gp);
    if (forceOverwrite || !isCgEdited) setCustomCgPrompt(compiled.cg);
    if (forceOverwrite || !isAdEdited) setCustomAdPrompt(compiled.ad);

    if (forceOverwrite) {
      setIsMjEdited(false);
      setIsNbEdited(false);
      setIsCfEdited(false);
      setIsGkEdited(false);
      setIsSdEdited(false);
      setIsLxEdited(false);
      setIsFxEdited(false);
      setIsKlEdited(false);
      setIsMxEdited(false);
      setIsGptEdited(false);
      setIsCgEdited(false);
      setIsAdEdited(false);
    }
    setPrompts(compiled);
  };

  // Analyze uploaded portrait photo and auto-generate all prompts
  const analyzePortraitPhoto = async (photoDataUrl, modeOverride = null) => {
    const targetPhoto = photoDataUrl || referencePhoto;
    if (!targetPhoto) return;
    const activeMode = modeOverride || photoAnalysisMode;

    setIsAnalyzingPhoto(true);
    setPhotoStatus({ type: 'loading', message: '인물 사진을 정밀 분석하여 프롬프트를 자동 생성 중입니다...' });

    try {
      if (!geminiApiKey) {
        // Offline local visual heuristics fallback when Gemini API Key is missing
        const local = await analyzePortraitLocally(targetPhoto);
        const overrides = {
          composition: local.composition,
          light: local.light,
          background: local.background
        };
        setComposition(local.composition);
        setLight(local.light);
        setBackground(local.background);
        setLastReversePromptEn('');

        const compiled = compileLocalPrompts('', overrides, '');
        applyCompiledPrompts(compiled, true);
        setPhotoStatus({
          type: 'local',
          message: `${local.summaryKo}. 상단 우측에 Gemini API Key를 입력하면 얼굴·헤어·의상·포즈까지 AI가 100% 정밀 인식합니다.`
        });
        showToast('사진 조명/구도 분석 완료 (API 키 입력 시 AI 인물 정밀 분석 가능)');
        return;
      }

      const parsedImage = parseBase64Image(targetPhoto);
      if (!parsedImage) {
        throw new Error('올바른 이미지 형식이 아닙니다.');
      }

      const analysisPrompt = `You are a world-class commercial portrait photography director and AI prompt reverse-engineer.
Analyze the uploaded portrait photograph carefully and extract ALL visible human model, styling, lighting, background, and camera attributes.

For each dropdown field below, you MUST select the SINGLE closest exact Korean string from the allowed list:
- "age": ${JSON.stringify(AGES.map(o => o.ko))}
- "gender": ${JSON.stringify(GENDERS.map(o => o.ko))}
- "ethnicity": ${JSON.stringify(ETHNICITIES.map(o => o.ko))}
- "composition": ${JSON.stringify(COMPOSITIONS.map(o => o.ko))}
- "skinTexture": ${JSON.stringify(SKIN_TEXTURES.map(o => o.ko))}
- "expression": ${JSON.stringify(EXPRESSIONS.map(o => o.ko))}
- "hair": ${JSON.stringify(HAIRS.map(o => o.ko))}
- "hairColor": ${JSON.stringify(HAIR_COLORS.map(o => o.ko))}
- "makeup": ${JSON.stringify(MAKEUPS.map(o => o.ko))}
- "pose": ${JSON.stringify(POSES.map(o => o.ko))}
- "clothes": ${JSON.stringify(CLOTHES.map(o => o.ko))}
- "accessory": ${JSON.stringify(ACCESSORIES.map(o => o.ko))}
- "detail": ${JSON.stringify(DETAILS.map(o => o.ko))}
- "light": ${JSON.stringify(LIGHTS.map(o => o.ko))}
- "background": ${JSON.stringify(BACKGROUNDS.map(o => o.ko))}
- "camera": ${JSON.stringify(CAMERAS.map(o => o.ko))}
- "lensMm": ${JSON.stringify(LENS_MMS.map(o => o.ko))}
- "lensType": ${JSON.stringify(LENS_TYPES.map(o => o.ko))}

Also return these 3 descriptive fields:
- "customDescKo": A concise, vivid Korean description (1-2 sentences) of the person's specific facial vibe, hairstyle nuance, exact clothing color/material/fit, accessories, hand/body pose, lighting direction, and background elements visible in the photo.
- "customDescEn": A rich, natural photographic English phrase describing the exact clothing, hairstyle details, accessories, expression nuance, and specific visual details from the photo (20-45 words).
- "reversePromptEn": A complete, ultra-faithful, single-paragraph raw photographic portrait prompt in English (50-90 words) that recreates this exact photograph (subject age/ethnicity/gender, distinctive facial structure and gaze, hair texture/parting, makeup, exact clothing fabrics and colors, pose, lighting direction/quality, background, depth of field, and realistic skin pores).

STRICT RULES:
1. NEVER use prohibited plastic/AI words: "perfect skin", "smooth skin", "flawless", "airbrushed", "porcelain", "doll-like", "professional photography", "CGI", "3D render".
2. NEVER describe camera bodies or lens hardware as physical objects in the scene — describe only their visual optical qualities (depth of field, bokeh, framing, tonal response).
3. Return ONLY a valid raw JSON object with the exact 21 keys above. No markdown code fences.`;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiApiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  { text: analysisPrompt },
                  {
                    inlineData: {
                      mimeType: parsedImage.mimeType,
                      data: parsedImage.data
                    }
                  }
                ]
              }
            ],
            generationConfig: {
              responseMimeType: 'application/json'
            }
          })
        }
      );

      if (!response.ok) {
        throw new Error('Gemini Vision 분석 호출에 실패했습니다. API 키를 확인해 주세요.');
      }

      const data = await response.json();
      const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
      const cleanedJson = rawText.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
      const parsed = JSON.parse(cleanedJson);

      const matched = {
        age: pickValidOption(AGES, parsed.age, age),
        gender: pickValidOption(GENDERS, parsed.gender, gender),
        ethnicity: pickValidOption(ETHNICITIES, parsed.ethnicity, ethnicity),
        composition: pickValidOption(COMPOSITIONS, parsed.composition, composition),
        skinTexture: pickValidOption(SKIN_TEXTURES, parsed.skinTexture, skinTexture),
        expression: pickValidOption(EXPRESSIONS, parsed.expression, expression),
        hair: pickValidOption(HAIRS, parsed.hair, hair),
        hairColor: pickValidOption(HAIR_COLORS, parsed.hairColor, hairColor),
        makeup: pickValidOption(MAKEUPS, parsed.makeup, makeup),
        pose: pickValidOption(POSES, parsed.pose, pose),
        clothes: pickValidOption(CLOTHES, parsed.clothes, clothes),
        accessory: pickValidOption(ACCESSORIES, parsed.accessory, accessory),
        detail: pickValidOption(DETAILS, parsed.detail, detail),
        light: pickValidOption(LIGHTS, parsed.light, light),
        background: pickValidOption(BACKGROUNDS, parsed.background, background),
        camera: pickValidOption(CAMERAS, parsed.camera, camera),
        lensMm: pickValidOption(LENS_MMS, parsed.lensMm, lensMm),
        lensType: pickValidOption(LENS_TYPES, parsed.lensType, lensType),
        colorGrade,
        antiDegrade
      };

      // Sync all dropdown states
      setAge(matched.age);
      setGender(matched.gender);
      setEthnicity(matched.ethnicity);
      setComposition(matched.composition);
      setSkinTexture(matched.skinTexture);
      setExpression(matched.expression);
      setHair(matched.hair);
      setHairColor(matched.hairColor);
      setMakeup(matched.makeup);
      setPose(matched.pose);
      setClothes(matched.clothes);
      setAccessory(matched.accessory);
      setDetail(matched.detail);
      setLight(matched.light);
      setBackground(matched.background);
      setCamera(matched.camera);
      setLensMm(matched.lensMm);
      setLensType(matched.lensType);

      const descKo = (parsed.customDescKo || '').trim();
      const descEn = sanitizeAiPlasticWords(parsed.customDescEn || '');
      const reverseEn = sanitizeAiPlasticWords(parsed.reversePromptEn || '');

      if (descKo) setCustomModelDesc(descKo);
      setLastReversePromptEn(reverseEn);

      const compiled = compileLocalPrompts(
        descEn,
        matched,
        activeMode === 'exact_reverse' ? reverseEn : ''
      );
      applyCompiledPrompts(compiled, true);

      setPhotoStatus({
        type: 'ai',
        message: activeMode === 'exact_reverse'
          ? 'AI 정밀 역설계 완료 — 사진 디테일 기반 12종 프롬프트가 자동 생성되었습니다!'
          : 'AI 인물 분석 완료 — 옵션 자동 매칭 및 12종 프롬프트가 자동 생성되었습니다!'
      });
      showToast('인물 사진 분석 및 프롬프트 12종 자동 생성 완료!');
    } catch (err) {
      console.error(err);
      setPhotoStatus({
        type: 'error',
        message: err.message || '사진 분석 중 오류가 발생했습니다.'
      });
      showToast('인물 사진 분석 중 오류가 발생했습니다.');
    } finally {
      setIsAnalyzingPhoto(false);
    }
  };

  const handlePhotoFile = (file) => {
    if (!file || !file.type.startsWith('image/')) {
      showToast('이미지 파일(JPG, PNG, WEBP)만 업로드할 수 있습니다.');
      return;
    }
    const reader = new FileReader();
    reader.onload = async (event) => {
      const compressed = await compressPortraitImage(event.target.result);
      setReferencePhoto(compressed);
      if (autoAnalyzeOnUpload) {
        analyzePortraitPhoto(compressed, photoAnalysisMode);
      } else {
        setPhotoStatus({
          type: 'ready',
          message: '사진이 등록되었습니다. 아래 버튼을 눌러 프롬프트를 생성하세요.'
        });
        showToast('인물 사진이 등록되었습니다.');
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePhotoInputChange = (e) => {
    const file = e.target.files?.[0];
    if (file) handlePhotoFile(file);
    e.target.value = '';
  };

  const handlePhotoDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingPhoto(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) handlePhotoFile(file);
  };

  const handlePhotoPaste = (e) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.startsWith('image/')) {
        const file = items[i].getAsFile();
        if (file) {
          e.preventDefault();
          handlePhotoFile(file);
          return;
        }
      }
    }
  };

  const handleRemoveReferencePhoto = (e) => {
    if (e) e.stopPropagation();
    setReferencePhoto(null);
    setPhotoStatus(null);
    setLastReversePromptEn('');
    showToast('업로드된 인물 사진이 제거되었습니다.');
  };

  const handleAssembleAndTranslate = async () => {
    setLoading(true);
    let translatedDesc = '';

    try {
      // 1. Translate custom Korean description if present
      if (customModelDesc.trim()) {
        const hasKorean = /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(customModelDesc);
        if (hasKorean) {
          if (geminiApiKey) {
            // Translate via Gemini
            const promptText = `Translate this short Korean model description into a short, natural English phrase to be inserted inside an image generation prompt.
Description: "${customModelDesc}"
Return ONLY the English translated text, no quotes, no explanations, no markdown.`;

            const response = await fetch(
              `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiApiKey}`,
              {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                  contents: [{ parts: [{ text: promptText }] }]
                }),
              }
            );

            if (response.ok) {
              const data = await response.json();
              translatedDesc = data.candidates[0].content.parts[0].text.trim();
            } else {
              throw new Error('Gemini API 번역 실패');
            }
          } else {
            // Translate via MyMemory
            const res = await fetch(
              `https://api.mymemory.translated.net/get?q=${encodeURIComponent(customModelDesc)}&langpair=ko|en`
            );
            if (res.ok) {
              const data = await res.json();
              translatedDesc = data.responseData.translatedText;
            } else {
              throw new Error('MyMemory 번역 실패');
            }
          }
        } else {
          // If already in English, use as is
          translatedDesc = customModelDesc.trim();
        }
      }

      // 2. Compile options and translated text
      const compiled = compileLocalPrompts(
        translatedDesc,
        null,
        photoAnalysisMode === 'exact_reverse' && referencePhoto ? lastReversePromptEn : ''
      );

      // 3. Update prompts, preserving manually edited fields if dirty
      applyCompiledPrompts(compiled, false);
      showToast('인물 프롬프트 조립 및 번역 완료!');
    } catch (err) {
      console.error(err);
      alert(err.message || '인물 프롬프트 조립 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  // Compile initial prompts on mount once
  useEffect(() => {
    const initial = compileLocalPrompts();
    applyCompiledPrompts(initial, true);
  }, []);

  const handleResetCustomPrompts = () => {
    const defaults = {
      age: '20대',
      gender: '여성',
      ethnicity: '한국인',
      composition: '클로즈업 (얼굴 위주)',
      skinTexture: '모공 질감 극대화',
      expression: '자연스러운 무표정',
      hair: '자연스런 번 (올림머리)',
      hairColor: '검은색',
      makeup: '화장기 없는 맨얼굴',
      pose: '기본 (포즈 미지정)',
      clothes: '기본 (의상 미지정)',
      accessory: '기본 (악세사리 없음)',
      detail: '잔주름 및 모공 강조',
      light: '렘브란트 라이트 (명암)',
      background: '부드럽게 흐려진 실내',
      camera: 'Leica M11 (라이카)',
      lensMm: '기본 (화각 미지정)',
      lensType: '기본 (렌즈종류 미지정)',
      colorGrade: '시네마 색끼 제거 & 트루 내추럴 (De-cast & True Natural)',
      antiDegrade: '무손실 마스터 텍스처 보존 (Lossless Texture & Anti-Degradation)'
    };

    setAge(defaults.age);
    setGender(defaults.gender);
    setEthnicity(defaults.ethnicity);
    setComposition(defaults.composition);
    setSkinTexture(defaults.skinTexture);
    setExpression(defaults.expression);
    setHair(defaults.hair);
    setHairColor(defaults.hairColor);
    setMakeup(defaults.makeup);
    setPose(defaults.pose);
    setClothes(defaults.clothes);
    setAccessory(defaults.accessory);
    setDetail(defaults.detail);
    setLight(defaults.light);
    setBackground(defaults.background);
    setCamera(defaults.camera);
    setLensMm(defaults.lensMm);
    setLensType(defaults.lensType);
    setColorGrade(defaults.colorGrade);
    setAntiDegrade(defaults.antiDegrade);
    setCustomModelDesc('');
    setReferencePhoto(null);
    setPhotoStatus(null);
    setLastReversePromptEn('');

    const initial = compileLocalPrompts('', defaults, '');
    applyCompiledPrompts(initial, true);
    showToast('기본 프롬프트로 초기화되었습니다.');
  };

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    showToast(`${type} 인물 프롬프트가 복사되었습니다.`);
  };

  const activeMj = isMjEdited ? customMjPrompt : (customMjPrompt || prompts.mj);
  const activeNb = isNbEdited ? customNbPrompt : (customNbPrompt || prompts.nb);
  const activeCf = isCfEdited ? customCfPrompt : (customCfPrompt || prompts.cf);
  const activeGk = isGkEdited ? customGkPrompt : (customGkPrompt || prompts.gk);
  const activeSd = isSdEdited ? customSdPrompt : (customSdPrompt || prompts.sd);
  const activeLx = isLxEdited ? customLxPrompt : (customLxPrompt || prompts.lx);
  const activeFx = isFxEdited ? customFxPrompt : (customFxPrompt || prompts.fx);
  const activeKl = isKlEdited ? customKlPrompt : (customKlPrompt || prompts.kl);
  const activeMx = isMxEdited ? customMxPrompt : (customMxPrompt || prompts.mx);
  const activeGpt = isGptEdited ? customGptPrompt : (customGptPrompt || prompts.gp);
  const activeCg = isCgEdited ? customCgPrompt : (customCgPrompt || prompts.cg);
  const activeAd = isAdEdited ? customAdPrompt : (customAdPrompt || prompts.ad);

  return (
    <div className="model-sidebar" style={{ maxHeight: '82vh', overflowY: 'auto' }} onPaste={handlePhotoPaste}>
      <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Eye size={18} style={{ color: 'var(--accent-color)' }} />
        <h3 style={{ fontSize: '0.95rem', fontWeight: 700, fontFamily: 'var(--font-display)' }}>인물 모델 프롬프트 생성기</h3>
      </div>

      {/* Photo-to-Prompt Auto Generator Panel */}
      <div
        style={{
          padding: '0.65rem',
          borderRadius: '8px',
          border: isDraggingPhoto ? '1.5px dashed #4f46e5' : '1px solid #e0e7ff',
          backgroundColor: isDraggingPhoto ? '#eef2ff' : '#f8fafc',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          transition: 'all 0.15s ease'
        }}
        onDragOver={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsDraggingPhoto(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsDraggingPhoto(false);
        }}
        onDrop={handlePhotoDrop}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.25rem' }}>
          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#3730a3', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <Camera size={13} /> 인물 사진 → 프롬프트 자동 생성
          </span>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.65rem', color: '#475569', cursor: 'pointer', userSelect: 'none' }}>
            <input
              type="checkbox"
              checked={autoAnalyzeOnUpload}
              onChange={(e) => setAutoAnalyzeOnUpload(e.target.checked)}
              style={{ margin: 0, cursor: 'pointer' }}
            />
            업로드 시 자동생성
          </label>
        </div>

        {/* Upload / Preview Box */}
        <input
          type="file"
          ref={photoInputRef}
          onChange={handlePhotoInputChange}
          accept="image/*"
          style={{ display: 'none' }}
        />

        {referencePhoto ? (
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', backgroundColor: '#ffffff', padding: '0.4rem', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
            <div style={{ position: 'relative', width: '58px', height: '58px', flexShrink: 0, borderRadius: '6px', overflow: 'hidden', border: '1px solid #e2e8f0' }}>
              <img
                src={referencePhoto}
                alt="Reference Portrait"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <button
                type="button"
                onClick={handleRemoveReferencePhoto}
                title="사진 삭제"
                style={{
                  position: 'absolute',
                  top: '2px',
                  right: '2px',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  border: 'none',
                  backgroundColor: 'rgba(15, 23, 42, 0.72)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  padding: 0
                }}
              >
                <X size={10} />
              </button>
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.3rem', minWidth: 0 }}>
              <div style={{ display: 'flex', gap: '0.25rem' }}>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => analyzePortraitPhoto(referencePhoto, photoAnalysisMode)}
                  disabled={isAnalyzingPhoto}
                  style={{ flex: 1, fontSize: '0.675rem', padding: '0.3rem 0.45rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem', backgroundColor: '#4f46e5', borderColor: '#4f46e5' }}
                >
                  <Wand2 size={11} className={isAnalyzingPhoto ? 'animate-spin' : ''} />
                  {isAnalyzingPhoto ? '사진 분석 중...' : '프롬프트 자동생성'}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => photoInputRef.current?.click()}
                  disabled={isAnalyzingPhoto}
                  style={{ fontSize: '0.65rem', padding: '0.3rem 0.45rem' }}
                  title="다른 인물 사진으로 교체"
                >
                  교체
                </button>
              </div>
              <select
                value={photoAnalysisMode}
                onChange={(e) => {
                  const nextMode = e.target.value;
                  setPhotoAnalysisMode(nextMode);
                  if (referencePhoto && !isAnalyzingPhoto && lastReversePromptEn && geminiApiKey) {
                    const compiled = compileLocalPrompts(
                      '',
                      null,
                      nextMode === 'exact_reverse' ? lastReversePromptEn : ''
                    );
                    if (nextMode === 'exact_reverse') {
                      applyCompiledPrompts(compiled, true);
                      showToast('사진 100% 정밀 역설계 모드로 프롬프트를 전환했습니다.');
                    } else {
                      analyzePortraitPhoto(referencePhoto, nextMode);
                    }
                  }
                }}
                style={{ width: '100%', padding: '0.2rem 0.35rem', fontSize: '0.675rem', borderRadius: '4px', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc' }}
              >
                <option value="sync_and_enhance">옵션 자동 매칭 + 정밀 묘사 (추천)</option>
                <option value="exact_reverse">사진 100% 정밀 역설계 (Exact Reverse)</option>
              </select>
            </div>
          </div>
        ) : (
          <div
            onClick={() => photoInputRef.current?.click()}
            style={{
              cursor: 'pointer',
              padding: '0.65rem 0.5rem',
              borderRadius: '6px',
              border: '1.5px dashed #a5b4fc',
              backgroundColor: '#ffffff',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              gap: '0.25rem'
            }}
          >
            <Upload size={16} style={{ color: '#4f46e5' }} />
            <span style={{ fontSize: '0.72rem', fontWeight: 600, color: '#1e293b' }}>
              인물 사진 클릭 / 드래그 / Ctrl+V 붙여넣기
            </span>
            <span style={{ fontSize: '0.63rem', color: '#64748b', lineHeight: 1.3 }}>
              사진을 넣으면 연령·헤어·표정·의상·조명을 분석해<br />12종 AI 프롬프트를 자동 생성합니다
            </span>
          </div>
        )}

        {/* Mode selector before upload as well */}
        {!referencePhoto && (
          <select
            value={photoAnalysisMode}
            onChange={(e) => setPhotoAnalysisMode(e.target.value)}
            style={{ width: '100%', padding: '0.25rem 0.4rem', fontSize: '0.68rem', borderRadius: '4px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff' }}
          >
            <option value="sync_and_enhance">분석 모드: 옵션 자동 매칭 + 정밀 묘사 (추천)</option>
            <option value="exact_reverse">분석 모드: 사진 100% 정밀 역설계 (Exact Reverse)</option>
          </select>
        )}

        {/* Status feedback */}
        {photoStatus && (
          <div
            style={{
              fontSize: '0.65rem',
              lineHeight: 1.35,
              padding: '0.35rem 0.5rem',
              borderRadius: '5px',
              backgroundColor:
                photoStatus.type === 'ai' ? '#ecfdf5'
                : photoStatus.type === 'error' ? '#fef2f2'
                : photoStatus.type === 'local' ? '#fffbeb'
                : '#eef2ff',
              color:
                photoStatus.type === 'ai' ? '#065f46'
                : photoStatus.type === 'error' ? '#991b1b'
                : photoStatus.type === 'local' ? '#92400e'
                : '#3730a3',
              border: `1px solid ${
                photoStatus.type === 'ai' ? '#a7f3d0'
                : photoStatus.type === 'error' ? '#fecaca'
                : photoStatus.type === 'local' ? '#fde68a'
                : '#c7d2fe'
              }`
            }}
          >
            {photoStatus.message}
          </div>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.8rem' }}>
        {/* Row 1: Age & Gender (2 columns) */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
          <div className="form-group">
            <label style={{ fontSize: '0.65rem' }}>연령대</label>
            <select value={age} onChange={(e) => setAge(e.target.value)} style={{ padding: '0.375rem 0.5rem', fontSize: '0.775rem' }}>
              {AGES.map(a => <option key={a.ko} value={a.ko}>{a.ko}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label style={{ fontSize: '0.65rem' }}>성별</label>
            <select value={gender} onChange={(e) => setGender(e.target.value)} style={{ padding: '0.375rem 0.5rem', fontSize: '0.775rem' }}>
              {GENDERS.map(g => <option key={g.ko} value={g.ko}>{g.ko}</option>)}
            </select>
          </div>
        </div>

        {/* Row 2: Ethnicity & Composition (2 columns) */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
          <div className="form-group">
            <label style={{ fontSize: '0.65rem' }}>인종</label>
            <select value={ethnicity} onChange={(e) => setEthnicity(e.target.value)} style={{ padding: '0.375rem 0.5rem', fontSize: '0.775rem' }}>
              {ETHNICITIES.map(et => <option key={et.ko} value={et.ko}>{et.ko}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label style={{ fontSize: '0.65rem' }}>구도 / 앵글</label>
            <select value={composition} onChange={(e) => setComposition(e.target.value)} style={{ padding: '0.375rem 0.5rem', fontSize: '0.775rem' }}>
              {COMPOSITIONS.map(c => <option key={c.ko} value={c.ko}>{c.ko}</option>)}
            </select>
          </div>
        </div>

        {/* Row 3: Skin Texture & Expression (2 columns) */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
          <div className="form-group">
            <label style={{ fontSize: '0.65rem' }}>피부 질감</label>
            <select value={skinTexture} onChange={(e) => setSkinTexture(e.target.value)} style={{ padding: '0.375rem 0.5rem', fontSize: '0.775rem' }}>
              {SKIN_TEXTURES.map(s => <option key={s.ko} value={s.ko}>{s.ko}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label style={{ fontSize: '0.65rem' }}>표정</label>
            <select value={expression} onChange={(e) => setExpression(e.target.value)} style={{ padding: '0.375rem 0.5rem', fontSize: '0.775rem' }}>
              {EXPRESSIONS.map(e => <option key={e.ko} value={e.ko}>{e.ko}</option>)}
            </select>
          </div>
        </div>

        {/* Row 4: Hair Style & Hair Color (2 columns) */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
          <div className="form-group">
            <label style={{ fontSize: '0.65rem' }}>헤어 스타일</label>
            <select value={hair} onChange={(e) => setHair(e.target.value)} style={{ padding: '0.375rem 0.5rem', fontSize: '0.775rem' }}>
              {HAIRS.map(h => <option key={h.ko} value={h.ko}>{h.ko}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label style={{ fontSize: '0.65rem' }}>헤어 컬러</label>
            <select value={hairColor} onChange={(e) => setHairColor(e.target.value)} style={{ padding: '0.375rem 0.5rem', fontSize: '0.775rem' }}>
              {HAIR_COLORS.map(c => <option key={c.ko} value={c.ko}>{c.ko}</option>)}
            </select>
          </div>
        </div>

        {/* Row 5: Makeup & Lighting (2 columns) */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
          <div className="form-group">
            <label style={{ fontSize: '0.65rem' }}>메이크업</label>
            <select value={makeup} onChange={(e) => setMakeup(e.target.value)} style={{ padding: '0.375rem 0.5rem', fontSize: '0.775rem' }}>
              {MAKEUPS.map(m => <option key={m.ko} value={m.ko}>{m.ko}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label style={{ fontSize: '0.65rem' }}>조명 설정</label>
            <select value={light} onChange={(e) => setLight(e.target.value)} style={{ padding: '0.375rem 0.5rem', fontSize: '0.775rem' }}>
              {LIGHTS.map(l => <option key={l.ko} value={l.ko}>{l.ko}</option>)}
            </select>
          </div>
        </div>

        {/* Row 6: Pose (1 column - Full width since poses can have long descriptions) */}
        <div className="form-group">
          <label style={{ fontSize: '0.65rem' }}>포즈</label>
          <select value={pose} onChange={(e) => setPose(e.target.value)} style={{ padding: '0.375rem 0.5rem', fontSize: '0.775rem', width: '100%' }}>
            {POSES.map(p => <option key={p.ko} value={p.ko}>{p.ko}</option>)}
          </select>
        </div>

        {/* Row 7: Background (1 column - Full width) */}
        <div className="form-group">
          <label style={{ fontSize: '0.65rem' }}>배경</label>
          <select value={background} onChange={(e) => setBackground(e.target.value)} style={{ padding: '0.375rem 0.5rem', fontSize: '0.775rem', width: '100%' }}>
            {BACKGROUNDS.map(b => <option key={b.ko} value={b.ko}>{b.ko}</option>)}
          </select>
        </div>

        {/* Row 7.5: Clothes (1 column - Full width) */}
        <div className="form-group">
          <label style={{ fontSize: '0.65rem' }}>의상 / 옷</label>
          <select value={clothes} onChange={(e) => setClothes(e.target.value)} style={{ padding: '0.375rem 0.5rem', fontSize: '0.775rem', width: '100%' }}>
            {CLOTHES.map(c => <option key={c.ko} value={c.ko}>{c.ko}</option>)}
          </select>
        </div>

        {/* Row 7.6: Accessories (1 column - Full width) */}
        <div className="form-group">
          <label style={{ fontSize: '0.65rem' }}>악세사리 / 소품</label>
          <select value={accessory} onChange={(e) => setAccessory(e.target.value)} style={{ padding: '0.375rem 0.5rem', fontSize: '0.775rem', width: '100%' }}>
            {ACCESSORIES.map(a => <option key={a.ko} value={a.ko}>{a.ko}</option>)}
          </select>
        </div>

        {/* Row 8: Detail (1 column - Full width) */}
        <div className="form-group">
          <label style={{ fontSize: '0.65rem' }}>세부 디테일 강조</label>
          <select value={detail} onChange={(e) => setDetail(e.target.value)} style={{ padding: '0.375rem 0.5rem', fontSize: '0.775rem', width: '100%' }}>
            {DETAILS.map(d => <option key={d.ko} value={d.ko}>{d.ko}</option>)}
          </select>
        </div>

        {/* Row 9: Camera Gear & Lens mm (2 columns) */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
          <div className="form-group">
            <label style={{ fontSize: '0.65rem' }}>카메라 장비</label>
            <select value={camera} onChange={(e) => setCamera(e.target.value)} style={{ padding: '0.375rem 0.5rem', fontSize: '0.775rem' }}>
              {CAMERAS.map(c => <option key={c.ko} value={c.ko}>{c.ko}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label style={{ fontSize: '0.65rem' }}>렌즈 화각</label>
            <select value={lensMm} onChange={(e) => setLensMm(e.target.value)} style={{ padding: '0.375rem 0.5rem', fontSize: '0.775rem' }}>
              {LENS_MMS.map(l => <option key={l.ko} value={l.ko}>{l.ko}</option>)}
            </select>
          </div>
        </div>

        {/* Row 10: Lens Type (1 column - Full width since lens models have extremely long text) */}
        <div className="form-group">
          <label style={{ fontSize: '0.65rem' }}>렌즈 종류</label>
          <select value={lensType} onChange={(e) => setLensType(e.target.value)} style={{ padding: '0.375rem 0.5rem', fontSize: '0.775rem', width: '100%' }}>
            {LENS_TYPES.map(t => <option key={t.ko} value={t.ko}>{t.ko}</option>)}
          </select>
        </div>

        {/* Row 11: Cinema Color Grading / De-cast (1 column - Full width) */}
        <div className="form-group">
          <label style={{ fontSize: '0.65rem', color: '#059669', fontWeight: 700 }}>시네마 색보정 / 색끼 제거 (De-cast)</label>
          <select value={colorGrade} onChange={(e) => setColorGrade(e.target.value)} style={{ padding: '0.375rem 0.5rem', fontSize: '0.775rem', width: '100%', borderColor: '#059669' }}>
            {MODEL_COLOR_GRADES.map(g => <option key={g.ko} value={g.ko}>{g.ko}</option>)}
          </select>
        </div>

        {/* Row 11.5: Anti-Degradation / Lossless Quality Lock (1 column - Full width) */}
        <div className="form-group">
          <label style={{ fontSize: '0.65rem', color: '#dc2626', fontWeight: 700 }}>화질 열화 방지 / 무손실 마스터 락 (Anti-Degradation)</label>
          <select value={antiDegrade} onChange={(e) => setAntiDegrade(e.target.value)} style={{ padding: '0.375rem 0.5rem', fontSize: '0.775rem', width: '100%', borderColor: '#dc2626' }}>
            {MODEL_ANTI_DEGRADATION.map(a => <option key={a.ko} value={a.ko}>{a.ko}</option>)}
          </select>
        </div>

        {/* Custom model description (Translates!) */}
        <div className="form-group">
          <label style={{ fontSize: '0.65rem', fontWeight: 700 }}>의상 및 추가 인물 묘사 (한글)</label>
          <textarea
            value={customModelDesc}
            onChange={(e) => setCustomModelDesc(e.target.value)}
            placeholder="예: 노란색 겨울 스웨터를 입고 따뜻한 커피 잔을 들고 있음"
            style={{ width: '100%', minHeight: '42px', fontSize: '0.75rem', padding: '0.375rem 0.5rem', borderRadius: '4px', border: '1px solid var(--border-color)', resize: 'vertical' }}
          />
        </div>

        {/* Compile & Translate Button */}
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={handleAssembleAndTranslate}
          disabled={loading}
          style={{ width: '100%', display: 'flex', gap: '0.25rem', justifyContent: 'center', fontWeight: 600, padding: '0.5rem' }}
        >
          <Languages size={12} className={loading ? 'animate-spin' : ''} />
          {loading ? '조립 및 번역 중...' : geminiApiKey ? '인물 프롬프트 조립 & 번역 (Gemini)' : '인물 프롬프트 조립 & 번역 (MyMemory)'}
        </button>
      </div>

      {/* Warning about Negative Words */}
      <div style={{ display: 'flex', gap: '0.375rem', padding: '0.5rem 0.75rem', backgroundColor: '#fef2f2', border: '1px solid #fee2e2', borderRadius: '6px', alignItems: 'flex-start', marginTop: '0.5rem' }}>
        <AlertTriangle size={14} style={{ color: 'var(--danger-color)', flexShrink: 0, marginTop: '1px' }} />
        <p style={{ fontSize: '0.65rem', color: '#991b1b', lineHeight: '1.3' }}>
          <strong>금지 필터 적용:</strong> perfect skin, smooth, flawless, airbrushed, professional 등은 플라스틱 인형 같은 인위성을 주므로 철저히 자동 필터링됩니다.
        </p>
      </div>

      {/* Output Boxes */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
        {/* Midjourney */}
        <div className="prompt-box" style={{ padding: '0.5rem' }}>
          <div className="prompt-box-header" style={{ marginBottom: '2px' }}>
            <span className="prompt-badge badge-mj" style={{ fontSize: '0.55rem' }}>Midjourney Model</span>
            <button type="button" className="btn btn-text btn-sm" style={{ padding: '2px' }} onClick={() => copyToClipboard(activeMj, 'Midjourney')}>
              <Copy size={10} />
            </button>
          </div>
          <textarea
            className="prompt-text"
            value={activeMj}
            onChange={(e) => {
              setCustomMjPrompt(e.target.value);
              setIsMjEdited(true);
            }}
            style={{ width: '100%', minHeight: '50px', border: 'none', background: 'transparent', fontSize: '0.725rem', fontFamily: 'monospace', resize: 'vertical', outline: 'none', padding: 0 }}
            placeholder="Midjourney 프롬프트 편집..."
          />
        </div>

        {/* NanoBanana */}
        <div className="prompt-box" style={{ padding: '0.5rem' }}>
          <div className="prompt-box-header" style={{ marginBottom: '2px' }}>
            <span className="prompt-badge badge-nb" style={{ fontSize: '0.55rem' }}>NanoBanana Model</span>
            <button type="button" className="btn btn-text btn-sm" style={{ padding: '2px' }} onClick={() => copyToClipboard(activeNb, 'NanoBanana')}>
              <Copy size={10} />
            </button>
          </div>
          <textarea
            className="prompt-text"
            value={activeNb}
            onChange={(e) => {
              setCustomNbPrompt(e.target.value);
              setIsNbEdited(true);
            }}
            style={{ width: '100%', minHeight: '50px', border: 'none', background: 'transparent', fontSize: '0.725rem', fontFamily: 'monospace', resize: 'vertical', outline: 'none', padding: 0 }}
            placeholder="NanoBanana 프롬프트 편집..."
          />
        </div>

        {/* ComfyUI */}
        <div className="prompt-box" style={{ padding: '0.5rem' }}>
          <div className="prompt-box-header" style={{ marginBottom: '2px' }}>
            <span className="prompt-badge badge-cf" style={{ fontSize: '0.55rem' }}>ComfyUI Model</span>
            <button type="button" className="btn btn-text btn-sm" style={{ padding: '2px' }} onClick={() => copyToClipboard(activeCf, 'ComfyUI')}>
              <Copy size={10} />
            </button>
          </div>
          <textarea
            className="prompt-text"
            value={activeCf}
            onChange={(e) => {
              setCustomCfPrompt(e.target.value);
              setIsCfEdited(true);
            }}
            style={{ width: '100%', minHeight: '50px', border: 'none', background: 'transparent', fontSize: '0.725rem', fontFamily: 'monospace', resize: 'vertical', outline: 'none', padding: 0 }}
            placeholder="ComfyUI 프롬프트 편집..."
          />
        </div>

        {/* ComfyUI Grok */}
        <div className="prompt-box" style={{ padding: '0.5rem' }}>
          <div className="prompt-box-header" style={{ marginBottom: '2px' }}>
            <span className="prompt-badge" style={{ backgroundColor: '#1e293b', color: '#f8fafc', fontSize: '0.55rem' }}>ComfyUI Grok Model</span>
            <button type="button" className="btn btn-text btn-sm" style={{ padding: '2px' }} onClick={() => copyToClipboard(activeGk, 'ComfyUI Grok')}>
              <Copy size={10} />
            </button>
          </div>
          <textarea
            className="prompt-text"
            value={activeGk}
            onChange={(e) => {
              setCustomGkPrompt(e.target.value);
              setIsGkEdited(true);
            }}
            style={{ width: '100%', minHeight: '50px', border: 'none', background: 'transparent', fontSize: '0.725rem', fontFamily: 'monospace', resize: 'vertical', outline: 'none', padding: 0 }}
            placeholder="ComfyUI Grok 프롬프트 편집..."
          />
        </div>

        {/* Seedance */}
        <div className="prompt-box" style={{ padding: '0.5rem' }}>
          <div className="prompt-box-header" style={{ marginBottom: '2px' }}>
            <span className="prompt-badge" style={{ backgroundColor: '#4f46e5', color: '#ffffff', fontSize: '0.55rem' }}>Seedance Model</span>
            <button type="button" className="btn btn-text btn-sm" style={{ padding: '2px' }} onClick={() => copyToClipboard(activeSd, 'Seedance')}>
              <Copy size={10} />
            </button>
          </div>
          <textarea
            className="prompt-text"
            value={activeSd}
            onChange={(e) => {
              setCustomSdPrompt(e.target.value);
              setIsSdEdited(true);
            }}
            style={{ width: '100%', minHeight: '50px', border: 'none', background: 'transparent', fontSize: '0.725rem', fontFamily: 'monospace', resize: 'vertical', outline: 'none', padding: 0 }}
            placeholder="Seedance 프롬프트 편집..."
          />
        </div>

        {/* LTX Video */}
        <div className="prompt-box" style={{ padding: '0.5rem' }}>
          <div className="prompt-box-header" style={{ marginBottom: '2px' }}>
            <span className="prompt-badge" style={{ backgroundColor: '#ec4899', color: '#ffffff', fontSize: '0.55rem' }}>LTX Video Model</span>
            <button type="button" className="btn btn-text btn-sm" style={{ padding: '2px' }} onClick={() => copyToClipboard(activeLx, 'LTX Video')}>
              <Copy size={10} />
            </button>
          </div>
          <textarea
            className="prompt-text"
            value={activeLx}
            onChange={(e) => {
              setCustomLxPrompt(e.target.value);
              setIsLxEdited(true);
            }}
            style={{ width: '100%', minHeight: '50px', border: 'none', background: 'transparent', fontSize: '0.725rem', fontFamily: 'monospace', resize: 'vertical', outline: 'none', padding: 0 }}
            placeholder="LTX Video 프롬프트 편집..."
          />
        </div>

        {/* Flux Image Edit */}
        <div className="prompt-box" style={{ padding: '0.5rem' }}>
          <div className="prompt-box-header" style={{ marginBottom: '2px' }}>
            <span className="prompt-badge" style={{ backgroundColor: '#ff7a00', color: '#ffffff', fontSize: '0.55rem' }}>Flux Image Edit Model</span>
            <button type="button" className="btn btn-text btn-sm" style={{ padding: '2px' }} onClick={() => copyToClipboard(activeFx, 'Flux Image Edit')}>
              <Copy size={10} />
            </button>
          </div>
          <textarea
            className="prompt-text"
            value={activeFx}
            onChange={(e) => {
              setCustomFxPrompt(e.target.value);
              setIsFxEdited(true);
            }}
            style={{ width: '100%', minHeight: '50px', border: 'none', background: 'transparent', fontSize: '0.725rem', fontFamily: 'monospace', resize: 'vertical', outline: 'none', padding: 0 }}
            placeholder="Flux Image Edit 프롬프트 편집..."
          />
        </div>

        {/* Kling Video */}
        <div className="prompt-box" style={{ padding: '0.5rem' }}>
          <div className="prompt-box-header" style={{ marginBottom: '2px' }}>
            <span className="prompt-badge" style={{ backgroundColor: '#8b5cf6', color: '#ffffff', fontSize: '0.55rem' }}>Kling Video Model</span>
            <button type="button" className="btn btn-text btn-sm" style={{ padding: '2px' }} onClick={() => copyToClipboard(activeKl, 'Kling Video')}>
              <Copy size={10} />
            </button>
          </div>
          <textarea
            className="prompt-text"
            value={activeKl}
            onChange={(e) => {
              setCustomKlPrompt(e.target.value);
              setIsKlEdited(true);
            }}
            style={{ width: '100%', minHeight: '50px', border: 'none', background: 'transparent', fontSize: '0.725rem', fontFamily: 'monospace', resize: 'vertical', outline: 'none', padding: 0 }}
            placeholder="Kling Video 프롬프트 편집..."
          />
        </div>

        {/* MiniMax H3 */}
        <div className="prompt-box" style={{ padding: '0.5rem' }}>
          <div className="prompt-box-header" style={{ marginBottom: '2px' }}>
            <span className="prompt-badge" style={{ backgroundColor: '#06b6d4', color: '#ffffff', fontSize: '0.55rem' }}>MiniMax H3 Model</span>
            <button type="button" className="btn btn-text btn-sm" style={{ padding: '2px' }} onClick={() => copyToClipboard(activeMx, 'MiniMax')}>
              <Copy size={10} />
            </button>
          </div>
          <textarea
            className="prompt-text"
            value={activeMx}
            onChange={(e) => {
              setCustomMxPrompt(e.target.value);
              setIsMxEdited(true);
            }}
            style={{ width: '100%', minHeight: '50px', border: 'none', background: 'transparent', fontSize: '0.725rem', fontFamily: 'monospace', resize: 'vertical', outline: 'none', padding: 0 }}
            placeholder="MiniMax Hailuo H3 프롬프트 편집..."
          />
        </div>

        {/* ChatGPT DALL-E */}
        <div className="prompt-box" style={{ padding: '0.5rem' }}>
          <div className="prompt-box-header" style={{ marginBottom: '2px' }}>
            <span className="prompt-badge" style={{ backgroundColor: '#10a37f', color: '#ffffff', fontSize: '0.55rem' }}>ChatGPT (DALL-E 3) Model</span>
            <button type="button" className="btn btn-text btn-sm" style={{ padding: '2px' }} onClick={() => copyToClipboard(activeGpt, 'ChatGPT')}>
              <Copy size={10} />
            </button>
          </div>
          <textarea
            className="prompt-text"
            value={activeGpt}
            onChange={(e) => {
              setCustomGptPrompt(e.target.value);
              setIsGptEdited(true);
            }}
            style={{ width: '100%', minHeight: '50px', border: 'none', background: 'transparent', fontSize: '0.725rem', fontFamily: 'monospace', resize: 'vertical', outline: 'none', padding: 0 }}
            placeholder="ChatGPT / DALL-E 프롬프트 편집..."
          />
        </div>

        {/* Cinema Color Grading / De-cast */}
        <div className="prompt-box" style={{ padding: '0.5rem' }}>
          <div className="prompt-box-header" style={{ marginBottom: '2px' }}>
            <span className="prompt-badge" style={{ backgroundColor: '#059669', color: '#ffffff', fontSize: '0.55rem' }}>Cinema Color Grading (De-cast)</span>
            <button type="button" className="btn btn-text btn-sm" style={{ padding: '2px' }} onClick={() => copyToClipboard(activeCg, 'Cinema Color Grading')}>
              <Copy size={10} />
            </button>
          </div>
          <textarea
            className="prompt-text"
            value={activeCg}
            onChange={(e) => {
              setCustomCgPrompt(e.target.value);
              setIsCgEdited(true);
            }}
            style={{ width: '100%', minHeight: '64px', border: 'none', background: 'transparent', fontSize: '0.725rem', fontFamily: 'monospace', resize: 'vertical', outline: 'none', padding: 0 }}
            placeholder="색보정 / 색끼 제거(De-cast) 전용 프롬프트 편집..."
          />
        </div>

        {/* Anti-Degradation / Lossless Quality Lock */}
        <div className="prompt-box" style={{ padding: '0.5rem' }}>
          <div className="prompt-box-header" style={{ marginBottom: '2px' }}>
            <span className="prompt-badge" style={{ backgroundColor: '#dc2626', color: '#ffffff', fontSize: '0.55rem' }}>Anti-Degradation (열화 방지 & 무손실 락)</span>
            <button type="button" className="btn btn-text btn-sm" style={{ padding: '2px' }} onClick={() => copyToClipboard(activeAd, 'Anti-Degradation')}>
              <Copy size={10} />
            </button>
          </div>
          <textarea
            className="prompt-text"
            value={activeAd}
            onChange={(e) => {
              setCustomAdPrompt(e.target.value);
              setIsAdEdited(true);
            }}
            style={{ width: '100%', minHeight: '64px', border: 'none', background: 'transparent', fontSize: '0.725rem', fontFamily: 'monospace', resize: 'vertical', outline: 'none', padding: 0 }}
            placeholder="화질 열화 방지 / 무손실 마스터 락 전용 프롬프트 편집..."
          />
        </div>

        {(isMjEdited || isNbEdited || isCfEdited || isGkEdited || isSdEdited || isLxEdited || isFxEdited || isKlEdited || isMxEdited || isGptEdited || isCgEdited || isAdEdited || customModelDesc || referencePhoto) && (
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.125rem' }}>
            <button
              type="button"
              className="btn btn-text btn-sm"
              style={{ fontSize: '0.65rem', textDecoration: 'underline', display: 'flex', gap: '0.125rem', alignItems: 'center' }}
              onClick={handleResetCustomPrompts}
            >
              <RotateCcw size={10} /> 기본 프롬프트로 초기화
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
