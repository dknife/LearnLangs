// ============================================================
// app.js — Multi-language Conversation Learning App
// Supports Chinese (zh) and Spanish (es)
// ============================================================

// ------------------------------------------------------------
// 0. Language Configuration
// ------------------------------------------------------------
const LANGS = {
  zh: {
    code: 'zh',
    name: '中文',
    nameKr: '중국어',
    emoji: '🐼',
    progressKey: 'learnChinese_progress',
    ttsLang: 'zh-CN',
    ttsRate: 0.85,
    foreignField: 'chinese',
    pronField: 'pinyin',
    titleField: 'titleCn',
    quizLabels: {
      vocab: '단어 시험',
      foreign_to_kr: '중국어 → 한국어',
      kr_to_foreign: '한국어 → 중국어',
    },
  },
  es: {
    code: 'es',
    name: 'Español',
    nameKr: '스페인어',
    emoji: '🇪🇸',
    progressKey: 'learnSpanish_progress',
    ttsLang: 'es-ES',
    ttsRate: 0.9,
    foreignField: 'spanish',
    pronField: 'pronunciation',
    titleField: 'titleEs',
    quizLabels: {
      vocab: '단어 시험',
      foreign_to_kr: '스페인어 → 한국어',
      kr_to_foreign: '한국어 → 스페인어',
    },
  },
  fr: {
    code: 'fr',
    name: 'Français',
    nameKr: '프랑스어',
    emoji: '🇫🇷',
    progressKey: 'learnFrench_progress',
    ttsLang: 'fr-FR',
    ttsRate: 0.9,
    foreignField: 'french',
    pronField: 'pronunciation',
    titleField: 'titleFr',
    quizLabels: {
      vocab: '단어 시험',
      foreign_to_kr: '프랑스어 → 한국어',
      kr_to_foreign: '한국어 → 프랑스어',
    },
  },
  ja: {
    code: 'ja',
    name: '日本語',
    nameKr: '일본어',
    emoji: '🇯🇵',
    progressKey: 'learnJapanese_progress',
    ttsLang: 'ja-JP',
    ttsRate: 0.9,
    foreignField: 'japanese',
    pronField: 'reading',
    titleField: 'titleJa',
    quizLabels: {
      vocab: '단어 시험',
      foreign_to_kr: '일본어 → 한국어',
      kr_to_foreign: '한국어 → 일본어',
    },
  },
  sw: {
    code: 'sw',
    name: 'Kiswahili',
    nameKr: '스와힐리어',
    emoji: '🇰🇪',
    progressKey: 'learnSwahili_progress',
    ttsLang: 'sw',
    ttsRate: 0.9,
    foreignField: 'swahili',
    pronField: 'pronunciation',
    titleField: 'titleSw',
    quizLabels: {
      vocab: '단어 시험',
      foreign_to_kr: '스와힐리어 → 한국어',
      kr_to_foreign: '한국어 → 스와힐리어',
    },
  },
  ar: {
    code: 'ar',
    name: 'العربية',
    nameKr: '아랍어',
    emoji: '🇸🇦',
    progressKey: 'learnArabic_progress',
    ttsLang: 'ar-SA',
    ttsRate: 0.85,
    foreignField: 'arabic',
    pronField: 'romanization',
    titleField: 'titleAr',
    quizLabels: {
      vocab: '단어 시험',
      foreign_to_kr: '아랍어 → 한국어',
      kr_to_foreign: '한국어 → 아랍어',
    },
  },
  th: {
    code: 'th',
    name: 'ภาษาไทย',
    nameKr: '태국어',
    emoji: '🇹🇭',
    progressKey: 'learnThai_progress',
    ttsLang: 'th-TH',
    ttsRate: 0.85,
    foreignField: 'thai',
    pronField: 'pronunciation',
    titleField: 'titleTh',
    quizLabels: {
      vocab: '단어 시험',
      foreign_to_kr: '태국어 → 한국어',
      kr_to_foreign: '한국어 → 태국어',
    },
  },
  vi: {
    code: 'vi',
    name: 'Tiếng Việt',
    nameKr: '베트남어',
    emoji: '🇻🇳',
    progressKey: 'learnVietnamese_progress',
    ttsLang: 'vi-VN',
    ttsRate: 0.9,
    foreignField: 'vietnamese',
    pronField: 'pronunciation',
    titleField: 'titleVi',
    quizLabels: {
      vocab: '단어 시험',
      foreign_to_kr: '베트남어 → 한국어',
      kr_to_foreign: '한국어 → 베트남어',
    },
  },
  ru: {
    code: 'ru',
    name: 'Русский',
    nameKr: '러시아어',
    emoji: '🇷🇺',
    progressKey: 'learnRussian_progress',
    ttsLang: 'ru-RU',
    ttsRate: 0.9,
    foreignField: 'russian',
    pronField: 'pronunciation',
    titleField: 'titleRu',
    quizLabels: {
      vocab: '단어 시험',
      foreign_to_kr: '러시아어 → 한국어',
      kr_to_foreign: '한국어 → 러시아어',
    },
  },
  la: {
    code: 'la',
    name: 'Latina',
    nameKr: '라틴어',
    emoji: '🏛️',
    progressKey: 'learnLatin_progress',
    ttsLang: 'la',
    ttsRate: 0.85,
    foreignField: 'latin',
    pronField: 'pronunciation',
    titleField: 'titleLa',
    quizLabels: {
      vocab: '단어 시험',
      foreign_to_kr: '라틴어 → 한국어',
      kr_to_foreign: '한국어 → 라틴어',
    },
  },
};

// ------------------------------------------------------------
// 0-0.5. Language Introduction Data
// ------------------------------------------------------------
const LANG_INTROS = {
  zh: {
    countries: '중국, 대만, 싱가포르, 말레이시아',
    countriesEmoji: '🇨🇳🇹🇼🇸🇬🇲🇾',
    speakers: '약 14억 명 (모국어 기준 세계 1위)',
    features: [
      '성조 언어: 4개의 성조(1성~4성)로 같은 발음도 뜻이 달라집니다',
      '한자 기반: 간체자(중국 대륙)와 번체자(대만, 홍콩)를 사용합니다',
      '어순: 주어-동사-목적어(SVO) 순서로 한국어와 다릅니다',
      '문법이 비교적 단순: 시제 변화, 격 변화가 없고 어순과 조사로 의미를 전달합니다'
    ],
    reading: [
      '병음(Pīnyīn): 한자의 발음을 로마자로 표기한 체계입니다',
      'ā á ǎ à — 각각 1성(평평), 2성(올림), 3성(내렸다올림), 4성(내림)',
      '성조를 틀리면 전혀 다른 뜻이 됩니다: mā(엄마) vs mǎ(말) vs mà(욕하다)',
      'zh, ch, sh는 한국어에 없는 권설음으로 혀를 말아 발음합니다'
    ],
    basicWords: [
      { word: '你好', pron: 'nǐ hǎo / 니하오', meaning: '안녕하세요' },
      { word: '谢谢', pron: 'xiè xie / 시에시에', meaning: '감사합니다' },
      { word: '对不起', pron: 'duì bu qǐ / 뚜이부치', meaning: '죄송합니다' },
      { word: '再见', pron: 'zài jiàn / 짜이찌엔', meaning: '안녕히 가세요' },
      { word: '是', pron: 'shì / 스', meaning: '~이다' },
      { word: '我', pron: 'wǒ / 워', meaning: '나' }
    ],
    sentenceStructure: [
      { pattern: '주어 + 是 + 명사', example: '我是韩国人 (Wǒ shì Hánguó rén)', meaning: '나는 한국인입니다' },
      { pattern: '주어 + 동사 + 목적어', example: '我喝咖啡 (Wǒ hē kāfēi)', meaning: '나는 커피를 마신다' },
      { pattern: '주어 + 很 + 형용사', example: '天气很好 (Tiānqì hěn hǎo)', meaning: '날씨가 좋다' }
    ]
  },
  es: {
    countries: '스페인, 멕시코, 콜롬비아, 아르헨티나, 페루, 칠레',
    countriesEmoji: '🇪🇸🇲🇽🇨🇴🇦🇷🇵🇪🇨🇱',
    speakers: '약 5억 9천만 명 (모국어 기준 세계 4위)',
    features: [
      '로마자 기반: 영어와 같은 알파벳을 사용하며 ñ(에녜)가 추가됩니다',
      '동사 변화가 풍부: 인칭(1·2·3인칭)과 시제에 따라 동사 어미가 변합니다',
      '명사에 성(性)이 있음: 모든 명사가 남성형 또는 여성형으로 나뉩니다',
      '발음이 규칙적: 철자와 발음의 대응이 일정하여 읽기가 비교적 쉽습니다'
    ],
    reading: [
      '모음은 a, e, i, o, u 다섯 가지이며 항상 같은 소리로 발음됩니다',
      'j는 [ㅎ] 소리, ll은 [ㅇ/ㅈ] 소리, ñ는 [ㄴㅑ] 소리로 발음합니다',
      'h는 묵음이며 발음하지 않습니다: hola → [올라]',
      '강세 규칙: 모음·n·s로 끝나면 끝에서 두 번째 음절, 그 외는 마지막 음절에 강세'
    ],
    basicWords: [
      { word: 'Hola', pron: '올라', meaning: '안녕하세요' },
      { word: 'Gracias', pron: '그라시아스', meaning: '감사합니다' },
      { word: 'Perdón', pron: '페르돈', meaning: '죄송합니다' },
      { word: 'Adiós', pron: '아디오스', meaning: '안녕히 가세요' },
      { word: 'Sí', pron: '시', meaning: '네' },
      { word: 'No', pron: '노', meaning: '아니오' }
    ],
    sentenceStructure: [
      { pattern: '주어 + ser + 명사/형용사', example: 'Yo soy coreano', meaning: '나는 한국인입니다' },
      { pattern: '주어 + 동사 + 목적어', example: 'Yo bebo café', meaning: '나는 커피를 마신다' },
      { pattern: '주어 + estar + 형용사', example: 'El clima está bien', meaning: '날씨가 좋다' }
    ]
  },
  fr: {
    countries: '프랑스, 캐나다(퀘벡), 벨기에, 스위스, 코트디부아르, 세네갈',
    countriesEmoji: '🇫🇷🇨🇦🇧🇪🇨🇭🇨🇮🇸🇳',
    speakers: '약 3억 2천만 명 (모국어 + 제2언어 포함)',
    features: [
      '로마자 기반: 영어와 같은 알파벳에 악센트 기호(é, è, ê, ë, ç 등)가 추가됩니다',
      '동사 변화가 복잡: 인칭·시제·법에 따라 동사 어미가 세밀하게 변합니다',
      '명사에 성(性)이 있음: 남성형(le)과 여성형(la)으로 나뉘며 관사가 달라집니다',
      '연음(Liaison): 단어 끝 자음이 다음 단어의 모음과 연결되어 발음됩니다'
    ],
    reading: [
      '끝 자음은 대부분 묵음: paris → [파리], petit → [프티]',
      'r은 목 뒤에서 내는 소리로 한국어에 없는 발음입니다',
      '비모음이 중요: an/en [앙], on [옹], in [앵], un [엥] 등 코를 울려 발음합니다',
      'ou [우], au/eau [오], eu [외], oi [와] 등 모음 조합의 규칙을 익혀야 합니다'
    ],
    basicWords: [
      { word: 'Bonjour', pron: '봉주르', meaning: '안녕하세요' },
      { word: 'Merci', pron: '메르시', meaning: '감사합니다' },
      { word: 'Pardon', pron: '파르동', meaning: '죄송합니다' },
      { word: 'Au revoir', pron: '오 르부아르', meaning: '안녕히 가세요' },
      { word: 'Oui', pron: '위', meaning: '네' },
      { word: 'Non', pron: '농', meaning: '아니오' }
    ],
    sentenceStructure: [
      { pattern: '주어 + être + 명사/형용사', example: 'Je suis coréen(ne)', meaning: '나는 한국인입니다' },
      { pattern: '주어 + 동사 + 목적어', example: 'Je bois du café', meaning: '나는 커피를 마신다' },
      { pattern: '주어 + 동사 + 형용사', example: 'Il fait beau', meaning: '날씨가 좋다' }
    ]
  },
  ja: {
    countries: '일본',
    countriesEmoji: '🇯🇵',
    speakers: '약 1억 2,500만 명',
    features: [
      '3종류 문자 체계: 히라가나(あ), 가타카나(ア), 한자(漢字)를 혼용합니다',
      '어순이 한국어와 동일: 주어-목적어-동사(SOV) 순서로 한국어 화자에게 유리합니다',
      '조사 사용: 은/는(は), 을/를(を), 이/가(が) 등 한국어와 유사한 조사 체계가 있습니다',
      '경어 체계: 존경어·겸양어·정중어 등 한국어처럼 복잡한 높임말 체계가 있습니다'
    ],
    reading: [
      '히라가나: 46자의 기본 문자로 일본어 고유어와 문법 요소를 표기합니다',
      '가타카나: 외래어, 의성어, 강조 표현에 사용되며 히라가나와 1:1 대응됩니다',
      '한자: 음독(중국식 읽기)과 훈독(일본식 읽기) 두 가지 읽는 방법이 있습니다',
      '장음과 촉음: 장음(おう→오우)과 촉음(っ→작은 つ)의 길이 차이에 주의해야 합니다'
    ],
    basicWords: [
      { word: 'こんにちは', pron: 'konnichiwa / 곤니치와', meaning: '안녕하세요' },
      { word: 'ありがとう', pron: 'arigatō / 아리가토우', meaning: '감사합니다' },
      { word: 'すみません', pron: 'sumimasen / 스미마셍', meaning: '죄송합니다' },
      { word: 'さようなら', pron: 'sayōnara / 사요우나라', meaning: '안녕히 가세요' },
      { word: 'はい', pron: 'hai / 하이', meaning: '네' },
      { word: 'いいえ', pron: 'iie / 이이에', meaning: '아니오' }
    ],
    sentenceStructure: [
      { pattern: '주어 + は + 명사 + です', example: '私は韓国人です (Watashi wa Kankokujin desu)', meaning: '나는 한국인입니다' },
      { pattern: '주어 + は + 목적어 + を + 동사', example: '私はコーヒーを飲みます (Watashi wa kōhī o nomimasu)', meaning: '나는 커피를 마십니다' },
      { pattern: '명사 + は + 형용사 + です', example: '天気はいいです (Tenki wa ii desu)', meaning: '날씨가 좋습니다' }
    ]
  },
  sw: {
    countries: '탄자니아, 케냐, 우간다, 콩고민주공화국, 르완다',
    countriesEmoji: '🇹🇿🇰🇪🇺🇬🇨🇩🇷🇼',
    speakers: '약 1억~1억 5천만 명 (모국어 + 제2언어 포함)',
    features: [
      '반투어족 언어: 아프리카 동부의 공용어이자 아프리카연합(AU) 공식 언어입니다',
      '명사 클래스 체계: 명사가 18개의 클래스로 분류되며 접두사가 달라집니다',
      '교착어적 특성: 동사에 주어·시제·목적어 등의 정보가 접사로 붙습니다',
      '아랍어 차용어가 많음: 오랜 교역으로 아랍어에서 온 어휘가 상당수 있습니다'
    ],
    reading: [
      '로마자 표기: 라틴 알파벳을 사용하여 읽기가 비교적 쉽습니다',
      '발음이 매우 규칙적: 철자 그대로 읽으면 되며 묵음이 거의 없습니다',
      '모음은 a[아], e[에], i[이], o[오], u[우] 다섯 가지로 일정합니다',
      "ng'은 비음으로 [응]에 가까운 소리이며 ny는 [니]에 가까운 소리입니다"
    ],
    basicWords: [
      { word: 'Habari', pron: '하바리', meaning: '안녕하세요 (소식이 어때요?)' },
      { word: 'Asante', pron: '아산테', meaning: '감사합니다' },
      { word: 'Pole', pron: '폴레', meaning: '죄송합니다 / 유감입니다' },
      { word: 'Kwaheri', pron: '콰헤리', meaning: '안녕히 가세요' },
      { word: 'Ndiyo', pron: '은디요', meaning: '네' },
      { word: 'Hapana', pron: '하파나', meaning: '아니오' }
    ],
    sentenceStructure: [
      { pattern: '주어접사 + ni + 명사', example: 'Mimi ni Mkorea', meaning: '나는 한국인입니다' },
      { pattern: '주어접사 + 시제접사 + 동사', example: 'Ninakunywa kahawa', meaning: '나는 커피를 마신다' },
      { pattern: '명사 + 형용사', example: 'Hali ya hewa ni nzuri', meaning: '날씨가 좋다' }
    ]
  },
  ar: {
    countries: '사우디아라비아, 이집트, 모로코, 이라크, 아랍에미리트, 요르단',
    countriesEmoji: '🇸🇦🇪🇬🇲🇦🇮🇶🇦🇪🇯🇴',
    speakers: '약 4억 2천만 명 (모국어 + 제2언어 포함)',
    features: [
      '오른쪽에서 왼쪽(RTL)으로 쓰고 읽는 독특한 표기 방향을 가집니다',
      '아랍 문자: 28개 자음 문자로 이루어지며 글자가 위치에 따라 형태가 변합니다',
      '어근 체계: 대부분의 단어가 3개 자음 어근에서 파생되어 어휘 확장이 체계적입니다',
      '표준 아랍어와 방언: 공식 석상의 표준어(후스하)와 지역별 구어(암미야)가 다릅니다'
    ],
    reading: [
      '아랍 문자는 28개 자음으로 구성되며 단모음은 기본적으로 표기하지 않습니다',
      '모음 부호(하라캇): 파트하(아), 담마(우), 카스라(이) 등으로 모음을 나타냅니다',
      '글자 연결: 각 글자는 독립형·어두형·어중형·어말형 최대 4가지 형태가 있습니다',
      '인후음과 강조음: ع(아인), ح(하), ق(까프) 등 목 깊은 곳에서 내는 소리가 있습니다'
    ],
    basicWords: [
      { word: 'مرحبا', pron: 'marhaba / 마르하바', meaning: '안녕하세요' },
      { word: 'شكراً', pron: 'shukran / 슈크란', meaning: '감사합니다' },
      { word: 'آسف', pron: 'āsif / 아시프', meaning: '죄송합니다' },
      { word: 'مع السلامة', pron: "ma'a s-salāma / 마아 쌀라마", meaning: '안녕히 가세요' },
      { word: 'نعم', pron: "na'am / 나암", meaning: '네' },
      { word: 'لا', pron: 'lā / 라', meaning: '아니오' }
    ],
    sentenceStructure: [
      { pattern: '주어 + 명사 (명사문)', example: 'أنا كوري (Anā Kūrī)', meaning: '나는 한국인입니다' },
      { pattern: '동사 + 주어 + 목적어 (동사문)', example: 'أشرب القهوة (Ashrabu al-qahwa)', meaning: '나는 커피를 마신다' },
      { pattern: '명사 + 형용사', example: 'الطقس جميل (Aṭ-ṭaqsu jamīl)', meaning: '날씨가 좋다' }
    ]
  },
  th: {
    countries: '태국',
    countriesEmoji: '🇹🇭',
    speakers: '약 6,900만 명',
    features: [
      '성조 언어: 5개의 성조(평성·저성·하강·고성·상승)로 의미가 구별됩니다',
      '태국 고유 문자: 44개 자음자와 32개 모음 기호로 구성된 독자적 문자를 사용합니다',
      '단어 사이 띄어쓰기 없음: 문장 내 단어 경계를 표시하지 않아 읽기 연습이 필요합니다',
      '고립어적 특성: 동사 변화나 어미 변화가 없으며 어순과 보조어로 문법 관계를 표현합니다'
    ],
    reading: [
      '자음은 저자음·중자음·고자음 세 그룹으로 나뉘며 성조 규칙에 영향을 줍니다',
      '모음은 자음의 위·아래·앞·뒤 등 다양한 위치에 표기됩니다',
      '성조 부호: ่(마이엑), ้(마이토), ๊(마이뜨리), ๋(마이짜따와) 등으로 성조를 표시합니다',
      '장모음과 단모음의 길이 차이가 의미를 구별하므로 정확한 발음이 중요합니다'
    ],
    basicWords: [
      { word: 'สวัสดี', pron: 'sawatdii / 싸왓디', meaning: '안녕하세요' },
      { word: 'ขอบคุณ', pron: 'khɔ̀ɔp khun / 컵쿤', meaning: '감사합니다' },
      { word: 'ขอโทษ', pron: 'khɔ̌ɔ thôot / 커톳', meaning: '죄송합니다' },
      { word: 'ลาก่อน', pron: 'laa kɔ̀ɔn / 라꼰', meaning: '안녕히 가세요' },
      { word: 'ใช่', pron: 'châi / 차이', meaning: '네' },
      { word: 'ไม่', pron: 'mâi / 마이', meaning: '아니오' }
    ],
    sentenceStructure: [
      { pattern: '주어 + เป็น + 명사', example: 'ฉันเป็นคนเกาหลี (Chǎn pen khon Kaolǐi)', meaning: '나는 한국인입니다' },
      { pattern: '주어 + 동사 + 목적어', example: 'ฉันดื่มกาแฟ (Chǎn dùum kaafɛɛ)', meaning: '나는 커피를 마신다' },
      { pattern: '명사 + 형용사', example: 'อากาศดี (Aakàat dii)', meaning: '날씨가 좋다' }
    ]
  },
  vi: {
    countries: '베트남',
    countriesEmoji: '🇻🇳',
    speakers: '약 8,500만 명',
    features: [
      '라틴 문자 기반: 알파벳에 성조 부호와 특수 문자(ơ, ư, đ 등)를 추가한 쯔꾸옥응으를 사용합니다',
      '성조 언어: 6개의 성조로 같은 철자도 성조에 따라 완전히 다른 뜻이 됩니다',
      '고립어적 특성: 단어의 형태 변화가 없으며 어순과 보조어로 문법 관계를 나타냅니다',
      '한자어 차용: 한국어처럼 한자에서 유래한 한월어(漢越語)가 전체 어휘의 약 60%를 차지합니다'
    ],
    reading: [
      '6개 성조: 평성(a), 현성(à), 예성(á), 물음성(ả), 넘어짐성(ã), 무거운성(ạ)',
      '라틴 알파벳 기반이지만 d는 [z], đ는 [d] 소리로 영어와 다릅니다',
      '모음이 풍부: a, ă, â, e, ê, i, o, ô, ơ, u, ư 등 11개의 모음 문자가 있습니다',
      'nh[니], ng/ngh[응], tr[쯔], gi[지] 등 자음 조합의 발음 규칙을 익혀야 합니다'
    ],
    basicWords: [
      { word: 'Xin chào', pron: '신 짜오', meaning: '안녕하세요' },
      { word: 'Cảm ơn', pron: '깜 언', meaning: '감사합니다' },
      { word: 'Xin lỗi', pron: '신 로이', meaning: '죄송합니다' },
      { word: 'Tạm biệt', pron: '땀 비엣', meaning: '안녕히 가세요' },
      { word: 'Vâng', pron: '방', meaning: '네' },
      { word: 'Không', pron: '콩', meaning: '아니오' }
    ],
    sentenceStructure: [
      { pattern: '주어 + là + 명사', example: 'Tôi là người Hàn Quốc', meaning: '나는 한국인입니다' },
      { pattern: '주어 + 동사 + 목적어', example: 'Tôi uống cà phê', meaning: '나는 커피를 마신다' },
      { pattern: '명사 + 형용사', example: 'Thời tiết đẹp', meaning: '날씨가 좋다' }
    ]
  },
  ru: {
    countries: '러시아, 벨라루스, 카자흐스탄, 키르기스스탄',
    countriesEmoji: '🇷🇺🇧🇾🇰🇿🇰🇬',
    speakers: '약 2억 5천만 명 (모국어 + 제2언어 포함)',
    features: [
      '키릴 문자: 33개의 키릴 알파벳을 사용하며 라틴 문자와 형태가 다릅니다',
      '격 변화: 명사·형용사·대명사가 6개의 격(주격~전치격)에 따라 어미가 변합니다',
      '동사 상(Aspect): 완료상과 불완료상으로 동사의 완결 여부를 구별합니다',
      '강세가 중요: 같은 철자라도 강세 위치에 따라 의미가 달라질 수 있습니다'
    ],
    reading: [
      '키릴 문자는 33자로 구성: 모음 10자, 자음 21자, 부호 2자(ъ, ь)',
      '일부 글자는 라틴 문자와 비슷하지만 소리가 다릅니다: Н=[ㄴ], Р=[ㄹ], С=[ㅅ]',
      '경자음과 연자음: ь(연음 부호)가 붙으면 자음이 부드러워집니다',
      '모음 약화: 강세가 없는 о는 [아]에 가깝게 발음됩니다 (молоко → 말라꼬)'
    ],
    basicWords: [
      { word: 'Привет', pron: '쁘리벳', meaning: '안녕 (비격식)' },
      { word: 'Спасибо', pron: '스빠시바', meaning: '감사합니다' },
      { word: 'Извините', pron: '이즈비니쩨', meaning: '죄송합니다' },
      { word: 'До свидания', pron: '다 스비다니야', meaning: '안녕히 가세요' },
      { word: 'Да', pron: '다', meaning: '네' },
      { word: 'Нет', pron: '녯', meaning: '아니오' }
    ],
    sentenceStructure: [
      { pattern: '주어 + 명사 (be 생략)', example: 'Я кореец (Ya koreyets)', meaning: '나는 한국인입니다' },
      { pattern: '주어 + 동사 + 목적어', example: 'Я пью кофе (Ya pyyu kofe)', meaning: '나는 커피를 마신다' },
      { pattern: '명사 + 형용사', example: 'Погода хорошая (Pogoda khoroshaya)', meaning: '날씨가 좋다' }
    ]
  },
  la: {
    countries: '바티칸 시국 (공식 언어), 고대 로마 제국의 언어',
    countriesEmoji: '🇻🇦🏛️',
    speakers: '현대 모국어 화자 없음 (학술·종교·법률 분야에서 사용)',
    features: [
      '인도유럽어족의 고전 언어: 로마 제국의 공용어로, 프랑스어·스페인어·이탈리아어 등의 모어입니다',
      '격 변화가 풍부: 명사·형용사가 6개의 격과 성·수에 따라 변합니다',
      '자유로운 어순: 격 변화로 문법 관계를 나타내어 어순이 비교적 자유롭습니다',
      '동사 활용이 복잡: 인칭·수·시제·법·태에 따라 어미가 변합니다'
    ],
    reading: [
      '라틴 알파벳: 현대 영어 알파벳의 원형으로 23자를 사용합니다 (J, U, W 없음)',
      '발음이 매우 규칙적: 모든 글자를 철자대로 읽으며 묵음이 거의 없습니다',
      'c는 항상 [ㅋ], g는 항상 [ㄱ], v는 [우/ㅂ] 소리입니다 (고전 발음 기준)',
      '이중모음: ae=[아이], oe=[오이], au=[아우]로 발음합니다'
    ],
    basicWords: [
      { word: 'Salve', pron: '살웨', meaning: '안녕하세요' },
      { word: 'Gratias tibi', pron: '그라티아스 티비', meaning: '감사합니다' },
      { word: 'Ignosce', pron: '이그노스게', meaning: '용서하세요' },
      { word: 'Vale', pron: '왈레', meaning: '안녕히 가세요' },
      { word: 'Ita', pron: '이타', meaning: '네' },
      { word: 'Non', pron: '논', meaning: '아니오' }
    ],
    sentenceStructure: [
      { pattern: '주어 + 명사(주격)', example: 'Coreanus sum', meaning: '나는 한국인입니다' },
      { pattern: '주어 + 목적어(대격) + 동사', example: 'Coffeum bibo', meaning: '나는 커피를 마신다' },
      { pattern: '명사 + 형용사', example: 'Caelum bonum est', meaning: '날씨가 좋다' }
    ]
  }
};

// ------------------------------------------------------------
// 0-0.6. Language Alphabet / Phonetic Guide Data
// ------------------------------------------------------------
const LANG_ALPHABETS = {
  zh: {
    title: '중국어 병음 (Pīnyīn)',
    description: '병음은 한자의 발음을 로마자로 표기한 체계입니다. 성모(자음) 21개 + 운모(모음) 36개 + 성조 4개로 구성됩니다.',
    sections: [
      { name: '성모 — 순음 (입술소리)', chars: [
        { char: 'b', pron: '뽀', note: '[ㅂ] 무기음, 한국어 ㅂ과 유사' },
        { char: 'p', pron: '포', note: '[ㅍ] 유기음, 한국어 ㅍ과 유사' },
        { char: 'm', pron: '모', note: '[ㅁ] 비음' },
        { char: 'f', pron: '포', note: '[ㅍ] 윗니+아랫입술 마찰음' }
      ]},
      { name: '성모 — 설첨음 (혀끝소리)', chars: [
        { char: 'd', pron: '뜨', note: '[ㄷ] 무기음' },
        { char: 't', pron: '트', note: '[ㅌ] 유기음' },
        { char: 'n', pron: '느', note: '[ㄴ] 비음' },
        { char: 'l', pron: '르', note: '[ㄹ] 설측음' }
      ]},
      { name: '성모 — 설근음 (혀뿌리소리)', chars: [
        { char: 'g', pron: '꺼', note: '[ㄱ] 무기음' },
        { char: 'k', pron: '커', note: '[ㅋ] 유기음' },
        { char: 'h', pron: '허', note: '[ㅎ] 마찰음' }
      ]},
      { name: '성모 — 설면음 (혀면소리)', chars: [
        { char: 'j', pron: '지', note: '[ㅈ] 무기음, i/ü 앞에서만' },
        { char: 'q', pron: '치', note: '[ㅊ] 유기음, i/ü 앞에서만' },
        { char: 'x', pron: '시', note: '[ㅅ/ㅆ] 마찰음, i/ü 앞에서만' }
      ]},
      { name: '성모 — 권설음 (혀말이소리)', chars: [
        { char: 'zh', pron: '쯔', note: '[ㅈ] 혀를 말아 올려 발음, 무기음' },
        { char: 'ch', pron: '츠', note: '[ㅊ] 혀를 말아 올려 발음, 유기음' },
        { char: 'sh', pron: '스', note: '[ㅅ] 혀를 말아 올려 발음' },
        { char: 'r', pron: '르', note: '혀를 말아 올린 유성 마찰음' }
      ]},
      { name: '성모 — 설치음 (혀+이소리)', chars: [
        { char: 'z', pron: '쯔', note: '[ㅈ/ㅉ] 무기음' },
        { char: 'c', pron: '츠', note: '[ㅊ] 유기음' },
        { char: 's', pron: '쓰', note: '[ㅅ/ㅆ] 마찰음' }
      ]},
      { name: '단운모 (단모음)', chars: [
        { char: 'a', pron: '아', note: '입을 크게 벌린 [아]' },
        { char: 'o', pron: '오', note: '입을 둥글게 모은 [오]' },
        { char: 'e', pron: '어', note: '[어]에 가까운 소리' },
        { char: 'i', pron: '이', note: '[이], zh/ch/sh/r 뒤에서 [으]' },
        { char: 'u', pron: '우', note: '입을 둥글게 모은 [우]' },
        { char: 'ü', pron: '위', note: '입을 [우] 모양으로 하고 [이] 발음' }
      ]},
      { name: '복운모 (복합모음)', chars: [
        { char: 'ai', pron: '아이', note: '[아이]' },
        { char: 'ei', pron: '에이', note: '[에이]' },
        { char: 'ao', pron: '아오', note: '[아오]' },
        { char: 'ou', pron: '오우', note: '[오우]' },
        { char: 'ia', pron: '이아', note: '[이아]' },
        { char: 'ie', pron: '이에', note: '[이에]' },
        { char: 'iu', pron: '이우', note: '[이오우]' },
        { char: 'ua', pron: '우아', note: '[우아]' },
        { char: 'uo', pron: '우오', note: '[우오]' },
        { char: 'ui', pron: '우이', note: '[우에이]' },
        { char: 'üe', pron: '위에', note: '[위에]' }
      ]},
      { name: '비운모 (콧소리 모음)', chars: [
        { char: 'an', pron: '안', note: '[-안]' },
        { char: 'en', pron: '은', note: '[-언]' },
        { char: 'in', pron: '인', note: '[-인]' },
        { char: 'un', pron: '운', note: '[-운]' },
        { char: 'ün', pron: '윈', note: '[-윈]' },
        { char: 'ang', pron: '앙', note: '[-앙] 콧소리' },
        { char: 'eng', pron: '엉', note: '[-엉] 콧소리' },
        { char: 'ing', pron: '잉', note: '[-잉] 콧소리' },
        { char: 'ong', pron: '옹', note: '[-옹] 콧소리' }
      ]},
      { name: '성조 (四声)', chars: [
        { char: 'ā (1성)', pron: '아—', note: '높고 평평하게 유지 (55)' },
        { char: 'á (2성)', pron: '아↗', note: '중간에서 위로 올림 (35)' },
        { char: 'ǎ (3성)', pron: '아↘↗', note: '내려갔다 올라옴 (214)' },
        { char: 'à (4성)', pron: '아↘', note: '위에서 아래로 급하게 내림 (51)' },
        { char: 'a (경성)', pron: '아', note: '짧고 가볍게 발음, 부호 없음' }
      ]}
    ],
    tips: [
      '성조가 가장 중요합니다: mā(엄마) vs má(삼) vs mǎ(말) vs mà(욕하다)',
      'j, q, x 뒤의 ü는 u로 표기합니다: ju=jü, qu=qü, xu=xü',
      'zh, ch, sh, r은 한국어에 없는 권설음으로 혀를 말아 발음합니다',
      'b, d, g는 유성음이 아니라 무기음입니다 (영어와 다름)'
    ]
  },
  es: {
    title: '스페인어 알파벳',
    description: '스페인어는 27개의 알파벳을 사용합니다. 영어 알파벳에 ñ(에녜)이 추가됩니다.',
    sections: [
      { name: '모음 (Vocales)', chars: [
        { char: 'A a', pron: '아', note: '항상 [아] 소리' },
        { char: 'E e', pron: '에', note: '항상 [에] 소리' },
        { char: 'I i', pron: '이', note: '항상 [이] 소리' },
        { char: 'O o', pron: '오', note: '항상 [오] 소리' },
        { char: 'U u', pron: '우', note: '항상 [우] 소리, gu/qu 뒤에서 묵음일 수 있음' }
      ]},
      { name: '자음 (Consonantes)', chars: [
        { char: 'B b', pron: '베', note: '영어 b와 유사, 어중에서는 약하게 발음' },
        { char: 'C c', pron: '세', note: 'e/i 앞에서 [ㅅ](중남미)/[ㅆ](스페인), 나머지 [ㅋ]' },
        { char: 'D d', pron: '데', note: '어중에서 약화' },
        { char: 'F f', pron: '에페', note: '영어 f와 동일' },
        { char: 'G g', pron: '헤', note: 'e/i 앞에서 [ㅎ], 나머지 [ㄱ]' },
        { char: 'H h', pron: '아체', note: '항상 묵음, 소리 없음' },
        { char: 'J j', pron: '호타', note: '항상 [ㅎ] 소리 (강한 ㅎ)' },
        { char: 'K k', pron: '카', note: '외래어에서만 사용, [ㅋ] 소리' },
        { char: 'L l', pron: '엘레', note: '영어 l과 유사' },
        { char: 'M m', pron: '에메', note: '영어 m과 동일' },
        { char: 'N n', pron: '에네', note: '영어 n과 동일' },
        { char: 'Ñ ñ', pron: '에녜', note: '[니] 소리, español → 에스파뇰' },
        { char: 'P p', pron: '페', note: '영어 p와 유사, 기식 없음' },
        { char: 'Q q', pron: '꾸', note: '항상 qu로 쓰이며 [ㅋ] 소리, u는 묵음' },
        { char: 'R r', pron: '에레', note: '어두에서 굴림 소리, 어중 단타' },
        { char: 'S s', pron: '에세', note: '항상 [ㅅ] 소리' },
        { char: 'T t', pron: '테', note: '영어 t와 유사, 기식 없음' },
        { char: 'V v', pron: '우베', note: 'b와 거의 동일하게 발음' },
        { char: 'W w', pron: '우베 도블레', note: '외래어에서만 사용' },
        { char: 'X x', pron: '에키스', note: '[ㅋㅅ] 또는 [ㅅ] 소리' },
        { char: 'Y y', pron: '예', note: '자음 [ㅇ/ㅈ], 단독 모음 [이]' },
        { char: 'Z z', pron: '세타', note: '[ㅅ](중남미) 또는 [θ](스페인)' }
      ]}
    ],
    tips: ['스페인어는 철자와 발음이 거의 일치하여 읽기가 쉽습니다', 'rr은 혀를 굴리는 강한 진동음입니다 (perro: 뻬로)', 'll은 지역에 따라 [ㅇ], [ㅈ], [ㅅ] 등으로 발음됩니다', 'h는 항상 묵음입니다 (hola → 올라)']
  },
  fr: {
    title: '프랑스어 알파벳',
    description: '프랑스어는 26개의 알파벳을 사용합니다. 영어와 같은 글자지만 발음이 매우 다르며, 악센트 부호가 추가됩니다.',
    sections: [
      { name: '모음 (Voyelles)', chars: [
        { char: 'A a', pron: '아', note: '[아] 소리' },
        { char: 'E e', pron: '으', note: '약한 [으], 위치에 따라 묵음 가능' },
        { char: 'I i', pron: '이', note: '[이] 소리' },
        { char: 'O o', pron: '오', note: '[오] 소리' },
        { char: 'U u', pron: '위', note: '[위] 소리, 입술을 둥글게 모으고 [이]' },
        { char: 'Y y', pron: '이그렉', note: '모음 [이] 또는 반모음 역할' }
      ]},
      { name: '자음 (Consonnes)', chars: [
        { char: 'B b', pron: '베', note: '영어 b와 동일' },
        { char: 'C c', pron: '세', note: 'e/i 앞에서 [ㅅ], 나머지 [ㅋ]' },
        { char: 'D d', pron: '데', note: '영어 d와 유사, 어말에서 묵음' },
        { char: 'F f', pron: '에프', note: '영어 f와 동일' },
        { char: 'G g', pron: '제', note: 'e/i 앞에서 [ㅈ], 나머지 [ㄱ]' },
        { char: 'H h', pron: '아슈', note: '항상 묵음' },
        { char: 'J j', pron: '지', note: '[ㅈ] 소리' },
        { char: 'K k', pron: '카', note: '외래어에서 사용' },
        { char: 'L l', pron: '엘', note: '영어 l과 유사' },
        { char: 'M m', pron: '엠', note: '영어 m과 동일' },
        { char: 'N n', pron: '엔', note: '영어 n과 동일' },
        { char: 'P p', pron: '페', note: '영어 p와 유사' },
        { char: 'Q q', pron: '퀴', note: '항상 qu로 쓰이며 [ㅋ] 소리' },
        { char: 'R r', pron: '에르', note: '목젖 진동음' },
        { char: 'S s', pron: '에스', note: '모음 사이 [ㅈ], 나머지 [ㅅ]' },
        { char: 'T t', pron: '테', note: '어말에서 보통 묵음' },
        { char: 'V v', pron: '베', note: '영어 v와 동일' },
        { char: 'W w', pron: '두블르베', note: '외래어에서 사용' },
        { char: 'X x', pron: '익스', note: '[ㅋㅅ] 또는 [ㄱㅈ] 소리' },
        { char: 'Z z', pron: '제드', note: '[ㅈ] 소리' }
      ]},
      { name: '악센트 부호 (Accents)', chars: [
        { char: 'é', pron: '에', note: 'accent aigu: 닫힌 [에]' },
        { char: 'è', pron: '에', note: 'accent grave: 열린 [에]' },
        { char: 'ê', pron: '에', note: 'accent circonflexe: 열린 [에]' },
        { char: 'ë', pron: '에', note: 'tréma: 앞 모음과 분리 발음' },
        { char: 'à', pron: '아', note: '동음이의어 구별용 (a/à)' },
        { char: 'â', pron: '아', note: '약간 긴 [아]' },
        { char: 'ù', pron: '위', note: '동음이의어 구별용 (ou/où)' },
        { char: 'û', pron: '위', note: '약간 긴 [위]' },
        { char: 'î', pron: '이', note: '약간 긴 [이]' },
        { char: 'ô', pron: '오', note: '닫힌 [오]' },
        { char: 'ç', pron: '쎄디유', note: 'a/o/u 앞에서 c를 [ㅅ]으로, français → 프랑세' }
      ]}
    ],
    tips: ['어말 자음(d, t, s, x, z, p 등)은 대부분 묵음입니다', '비모음: an/en=[앙], on=[옹], in=[앵], un=[엥]', 'ch=[슈], ph=[프], gn=[니] 등 조합 발음에 주의하세요', '연음(liaison)으로 어말 묵음 자음이 다음 모음과 연결됩니다']
  },
  ja: {
    title: '일본어 가나',
    description: '일본어는 히라가나와 가타카나 각 46자를 사용합니다. 히라가나는 일반 표기, 가타카나는 외래어 표기에 주로 씁니다.',
    sections: [
      { name: 'あ행 (모음)', chars: [
        { char: 'あ ア', pron: '아', note: 'a' }, { char: 'い イ', pron: '이', note: 'i' }, { char: 'う ウ', pron: '우', note: 'u' }, { char: 'え エ', pron: '에', note: 'e' }, { char: 'お オ', pron: '오', note: 'o' }
      ]},
      { name: 'か행', chars: [
        { char: 'か カ', pron: '카', note: 'ka' }, { char: 'き キ', pron: '키', note: 'ki' }, { char: 'く ク', pron: '쿠', note: 'ku' }, { char: 'け ケ', pron: '케', note: 'ke' }, { char: 'こ コ', pron: '코', note: 'ko' }
      ]},
      { name: 'さ행', chars: [
        { char: 'さ サ', pron: '사', note: 'sa' }, { char: 'し シ', pron: '시', note: 'shi' }, { char: 'す ス', pron: '스', note: 'su' }, { char: 'せ セ', pron: '세', note: 'se' }, { char: 'そ ソ', pron: '소', note: 'so' }
      ]},
      { name: 'た행', chars: [
        { char: 'た タ', pron: '타', note: 'ta' }, { char: 'ち チ', pron: '치', note: 'chi' }, { char: 'つ ツ', pron: '츠', note: 'tsu' }, { char: 'て テ', pron: '테', note: 'te' }, { char: 'と ト', pron: '토', note: 'to' }
      ]},
      { name: 'な행', chars: [
        { char: 'な ナ', pron: '나', note: 'na' }, { char: 'に ニ', pron: '니', note: 'ni' }, { char: 'ぬ ヌ', pron: '누', note: 'nu' }, { char: 'ね ネ', pron: '네', note: 'ne' }, { char: 'の ノ', pron: '노', note: 'no' }
      ]},
      { name: 'は행', chars: [
        { char: 'は ハ', pron: '하', note: 'ha (조사일 때 wa)' }, { char: 'ひ ヒ', pron: '히', note: 'hi' }, { char: 'ふ フ', pron: '후', note: 'fu' }, { char: 'へ ヘ', pron: '헤', note: 'he (조사일 때 e)' }, { char: 'ほ ホ', pron: '호', note: 'ho' }
      ]},
      { name: 'ま행', chars: [
        { char: 'ま マ', pron: '마', note: 'ma' }, { char: 'み ミ', pron: '미', note: 'mi' }, { char: 'む ム', pron: '무', note: 'mu' }, { char: 'め メ', pron: '메', note: 'me' }, { char: 'も モ', pron: '모', note: 'mo' }
      ]},
      { name: 'や행', chars: [
        { char: 'や ヤ', pron: '야', note: 'ya' }, { char: 'ゆ ユ', pron: '유', note: 'yu' }, { char: 'よ ヨ', pron: '요', note: 'yo' }
      ]},
      { name: 'ら행', chars: [
        { char: 'ら ラ', pron: '라', note: 'ra' }, { char: 'り リ', pron: '리', note: 'ri' }, { char: 'る ル', pron: '루', note: 'ru' }, { char: 'れ レ', pron: '레', note: 're' }, { char: 'ろ ロ', pron: '로', note: 'ro' }
      ]},
      { name: 'わ행 + ん', chars: [
        { char: 'わ ワ', pron: '와', note: 'wa' }, { char: 'を ヲ', pron: '오', note: 'wo (조사 전용)' }, { char: 'ん ン', pron: '응/은/엄', note: 'n' }
      ]},
      { name: '탁음 (濁音)', chars: [
        { char: 'が ガ', pron: '가', note: 'ga' }, { char: 'ぎ ギ', pron: '기', note: 'gi' }, { char: 'ぐ グ', pron: '구', note: 'gu' }, { char: 'げ ゲ', pron: '게', note: 'ge' }, { char: 'ご ゴ', pron: '고', note: 'go' },
        { char: 'ざ ザ', pron: '자', note: 'za' }, { char: 'じ ジ', pron: '지', note: 'ji' }, { char: 'ず ズ', pron: '즈', note: 'zu' }, { char: 'ぜ ゼ', pron: '제', note: 'ze' }, { char: 'ぞ ゾ', pron: '조', note: 'zo' },
        { char: 'だ ダ', pron: '다', note: 'da' }, { char: 'ぢ ヂ', pron: '지', note: 'ji' }, { char: 'づ ヅ', pron: '즈', note: 'zu' }, { char: 'で デ', pron: '데', note: 'de' }, { char: 'ど ド', pron: '도', note: 'do' },
        { char: 'ば バ', pron: '바', note: 'ba' }, { char: 'び ビ', pron: '비', note: 'bi' }, { char: 'ぶ ブ', pron: '부', note: 'bu' }, { char: 'べ ベ', pron: '베', note: 'be' }, { char: 'ぼ ボ', pron: '보', note: 'bo' }
      ]},
      { name: '반탁음 (半濁音)', chars: [
        { char: 'ぱ パ', pron: '파', note: 'pa' }, { char: 'ぴ ピ', pron: '피', note: 'pi' }, { char: 'ぷ プ', pron: '푸', note: 'pu' }, { char: 'ぺ ペ', pron: '페', note: 'pe' }, { char: 'ぽ ポ', pron: '포', note: 'po' }
      ]}
    ],
    tips: ['히라가나는 일상 표기, 가타카나는 외래어·의성어·강조에 사용합니다', '탁음(゛)은 점 두 개, 반탁음(゜)은 동그라미를 붙입니다', 'し(shi), ち(chi), つ(tsu), ふ(fu)는 로마자 표기가 불규칙합니다', '장음은 히라가나에서 모음 추가, 가타카나에서 ー를 씁니다']
  },
  sw: {
    title: '스와힐리어 알파벳',
    description: '스와힐리어는 라틴 알파벳을 사용하며, 발음이 매우 규칙적입니다.',
    sections: [
      { name: '모음 (Vokali)', chars: [
        { char: 'A a', pron: '아', note: '항상 [아]' }, { char: 'E e', pron: '에', note: '항상 [에]' }, { char: 'I i', pron: '이', note: '항상 [이]' }, { char: 'O o', pron: '오', note: '항상 [오]' }, { char: 'U u', pron: '우', note: '항상 [우]' }
      ]},
      { name: '자음 (Konsonanti)', chars: [
        { char: 'B b', pron: '브', note: '영어 b' }, { char: 'C c', pron: '츠', note: 'ch 조합으로 주로 사용' }, { char: 'D d', pron: '드', note: '영어 d' }, { char: 'F f', pron: '프', note: '영어 f' },
        { char: 'G g', pron: '그', note: '항상 [ㄱ]' }, { char: 'H h', pron: '흐', note: '가볍게 [ㅎ]' }, { char: 'J j', pron: '즈', note: '영어 j [ㅈ]' }, { char: 'K k', pron: '크', note: '영어 k' },
        { char: 'L l', pron: '을', note: '영어 l' }, { char: 'M m', pron: '음', note: '음절 형성 가능 (mtoto)' }, { char: 'N n', pron: '은', note: '음절 형성 가능 (nchi)' }, { char: 'P p', pron: '프', note: '영어 p' },
        { char: 'R r', pron: '르', note: '혀끝 탄설음' }, { char: 'S s', pron: '스', note: '항상 [ㅅ]' }, { char: 'T t', pron: '트', note: '영어 t' }, { char: 'V v', pron: '브', note: '영어 v' },
        { char: 'W w', pron: '우', note: '반모음 [w]' }, { char: 'Y y', pron: '이', note: '반모음 [j]' }, { char: 'Z z', pron: '즈', note: '영어 z' }
      ]},
      { name: '특수 자음 조합', chars: [
        { char: 'ch', pron: '치', note: '영어 ch와 동일' }, { char: 'dh', pron: '드', note: '영어 this의 th' }, { char: 'gh', pron: '그', note: '목구멍 마찰음' },
        { char: 'kh', pron: '크', note: '강한 기식음' }, { char: 'mb', pron: '음브', note: '비음+파열음' }, { char: 'nd', pron: '은드', note: '비음+파열음' },
        { char: 'ng', pron: '응그', note: '비음+파열음' }, { char: "ng'", pron: '응', note: '비음만' }, { char: 'nj', pron: '은즈', note: '비음+파찰음' },
        { char: 'ny', pron: '니', note: '구개 비음' }, { char: 'sh', pron: '쉬', note: '영어 sh와 동일' }, { char: 'th', pron: '스', note: '영어 think의 th' }
      ]}
    ],
    tips: ['철자와 발음이 거의 완벽하게 일치합니다', '강세는 거의 항상 끝에서 두 번째 음절에 옵니다', 'm-, n-으로 시작하는 비음 접두사는 독립 음절을 형성합니다', '아랍어 차용어로 인해 dh, gh, kh, th 같은 조합이 있습니다']
  },
  ar: {
    title: '아랍어 알파벳',
    description: '아랍어는 28개의 자음 글자를 사용하며, 오른쪽에서 왼쪽으로 씁니다. 모음은 부호(하라캇)로 표시합니다.',
    sections: [
      { name: '기본 글자 (1~7)', chars: [
        { char: 'ا', pron: '알리프', note: 'a 또는 장모음 [아]' }, { char: 'ب', pron: '바', note: 'b 소리' }, { char: 'ت', pron: '타', note: 't 소리' },
        { char: 'ث', pron: '싸', note: 'th (think의 th)' }, { char: 'ج', pron: '짐', note: 'j 소리' }, { char: 'ح', pron: '하', note: '강한 h, 목구멍 마찰' }, { char: 'خ', pron: '하', note: 'kh 소리, 목구멍 마찰음' }
      ]},
      { name: '기본 글자 (8~14)', chars: [
        { char: 'د', pron: '달', note: 'd 소리' }, { char: 'ذ', pron: '잘', note: 'dh (this의 th)' }, { char: 'ر', pron: '라', note: 'r 소리, 탄설음' },
        { char: 'ز', pron: '자이', note: 'z 소리' }, { char: 'س', pron: '신', note: 's 소리' }, { char: 'ش', pron: '쉰', note: 'sh 소리' }, { char: 'ص', pron: '싸드', note: '강조 s' }
      ]},
      { name: '기본 글자 (15~21)', chars: [
        { char: 'ض', pron: '다드', note: '강조 d' }, { char: 'ط', pron: '따', note: '강조 t' }, { char: 'ظ', pron: '자', note: '강조 dh/z' },
        { char: 'ع', pron: '아인', note: '목구멍 유성 마찰음' }, { char: 'غ', pron: '가인', note: 'gh, 목젖 마찰음' }, { char: 'ف', pron: '파', note: 'f 소리' }, { char: 'ق', pron: '까프', note: 'q, 목젖 파열음' }
      ]},
      { name: '기본 글자 (22~28)', chars: [
        { char: 'ك', pron: '카프', note: 'k 소리' }, { char: 'ل', pron: '람', note: 'l 소리' }, { char: 'م', pron: '밈', note: 'm 소리' },
        { char: 'ن', pron: '눈', note: 'n 소리' }, { char: 'ه', pron: '하', note: 'h, 가벼운 날숨' }, { char: 'و', pron: '와우', note: 'w 또는 장모음 [우]' }, { char: 'ي', pron: '야', note: 'y 또는 장모음 [이]' }
      ]},
      { name: '모음 부호 (하라캇)', chars: [
        { char: 'فَ', pron: '파', note: '파트하: 짧은 [아]' }, { char: 'فِ', pron: '피', note: '카스라: 짧은 [이]' }, { char: 'فُ', pron: '푸', note: '담마: 짧은 [우]' },
        { char: 'فْ', pron: '프', note: '수쿤: 모음 없음' }, { char: 'فّ', pron: '프프', note: '샷다: 자음 겹침' }
      ]}
    ],
    tips: ['오른쪽에서 왼쪽으로 읽고 씁니다', '글자는 어두·어중·어말·독립형 4가지 형태가 있습니다', '강조음(ص, ض, ط, ظ)은 혀를 뒤로 말아 발음합니다', '일상 텍스트에는 모음 부호를 생략하는 경우가 많습니다']
  },
  th: {
    title: '태국어 자모',
    description: '태국어는 44개의 자음과 다양한 모음 기호를 사용합니다. 자음은 중자음·고자음·저자음 3그룹으로 나뉩니다.',
    sections: [
      { name: '중자음 (9자)', chars: [
        { char: 'ก', pron: '꼬 까이', note: 'k/g, 닭' }, { char: 'จ', pron: '쩌 짠', note: 'j/ch, 접시' }, { char: 'ฎ', pron: '도 차다', note: 'd/t, 왕관' },
        { char: 'ฏ', pron: '또 빠딱', note: 't, 창' }, { char: 'ด', pron: '도 덱', note: 'd/t, 어린이' }, { char: 'ต', pron: '또 따오', note: 't, 거북이' },
        { char: 'บ', pron: '보 바이마이', note: 'b/p, 잎' }, { char: 'ป', pron: '뽀 쁠라', note: 'p, 물고기' }, { char: 'อ', pron: '어 앙', note: '성문음/묵음, 대야' }
      ]},
      { name: '고자음 (11자)', chars: [
        { char: 'ข', pron: '커 카이', note: 'kh, 달걀' }, { char: 'ฃ', pron: '커 쿠앗', note: 'kh (미사용)' }, { char: 'ฉ', pron: '처 칭', note: 'ch, 심벌즈' },
        { char: 'ฐ', pron: '터 탄', note: 'th, 받침대' }, { char: 'ถ', pron: '터 퉁', note: 'th, 자루' }, { char: 'ผ', pron: '퍼 픙', note: 'ph, 벌' },
        { char: 'ฝ', pron: '퍼 파', note: 'f, 뚜껑' }, { char: 'ศ', pron: '서 살라', note: 's, 정자' }, { char: 'ษ', pron: '서 르시', note: 's, 은둔자' },
        { char: 'ส', pron: '서 스아', note: 's, 호랑이' }, { char: 'ห', pron: '허 힙', note: 'h, 상자' }
      ]},
      { name: '저자음 (24자)', chars: [
        { char: 'ค', pron: '커 콰이', note: 'kh, 물소' }, { char: 'ฅ', pron: '커 콘', note: 'kh (미사용)' }, { char: 'ฆ', pron: '커 라캉', note: 'kh, 종' },
        { char: 'ง', pron: '응어 응우', note: 'ng, 뱀' }, { char: 'ช', pron: '처 창', note: 'ch, 코끼리' }, { char: 'ซ', pron: '서 소', note: 's, 쇠사슬' },
        { char: 'ฌ', pron: '처 끄쩡', note: 'ch, 나무' }, { char: 'ญ', pron: '여 잉', note: 'y, 여인' }, { char: 'ฑ', pron: '터 몬토', note: 'th' },
        { char: 'ฒ', pron: '터 푸타오', note: 'th, 노인' }, { char: 'ณ', pron: '너 넨', note: 'n, 사미승' }, { char: 'ท', pron: '터 타한', note: 'th, 군인' },
        { char: 'ธ', pron: '터 통', note: 'th, 깃발' }, { char: 'น', pron: '너 누', note: 'n, 쥐' }, { char: 'พ', pron: '퍼 판', note: 'ph, 쟁반' },
        { char: 'ฟ', pron: '퍼 판', note: 'f, 이빨' }, { char: 'ภ', pron: '퍼 삼파오', note: 'ph, 범선' }, { char: 'ม', pron: '머 마', note: 'm, 말' },
        { char: 'ย', pron: '여 약', note: 'y, 거인' }, { char: 'ร', pron: '러 르아', note: 'r, 배' }, { char: 'ล', pron: '러 링', note: 'l, 원숭이' },
        { char: 'ว', pron: '워 왠', note: 'w, 반지' }, { char: 'ฬ', pron: '러 쭐라', note: 'l, 연' }, { char: 'ฮ', pron: '허 녹훅', note: 'h, 부엉이' }
      ]},
      { name: '기본 모음', chars: [
        { char: '-า', pron: '아:', note: '장모음 [아]' }, { char: '-ะ', pron: '아', note: '단모음 [아]' }, { char: '-ิ', pron: '이', note: '단모음 [이]' }, { char: '-ี', pron: '이:', note: '장모음 [이]' },
        { char: '-ุ', pron: '우', note: '단모음 [우]' }, { char: '-ู', pron: '우:', note: '장모음 [우]' }, { char: '-ึ', pron: '으', note: '단모음 [으]' }, { char: '-ื', pron: '으:', note: '장모음 [으]' },
        { char: 'เ-', pron: '에:', note: '장모음 [에]' }, { char: 'แ-', pron: '애:', note: '장모음 [애]' }, { char: 'โ-', pron: '오:', note: '장모음 [오]' },
        { char: 'เ-อ', pron: '어:', note: '장모음 [어]' }, { char: 'ไ-', pron: '아이', note: '이중모음' }, { char: 'ใ-', pron: '아이', note: '이중모음 (20개 단어만)' }
      ]}
    ],
    tips: ['자음 그룹(중·고·저)에 따라 성조 규칙이 달라집니다', '모음은 자음의 위·아래·앞·뒤에 붙으며 위치가 다양합니다', '장모음과 단모음의 길이 차이가 의미를 구별합니다', '받침(종성)으로 쓰일 때 자음 소리가 달라질 수 있습니다']
  },
  vi: {
    title: '베트남어 알파벳',
    description: '베트남어는 29개의 라틴 알파벳을 사용하며, 6개의 성조 부호가 있습니다.',
    sections: [
      { name: '모음 (Nguyên âm)', chars: [
        { char: 'A a', pron: '아', note: '입을 크게 벌린 [아]' }, { char: 'Ă ă', pron: '아', note: '짧은 [아]' }, { char: 'Â â', pron: '어', note: '[어]에 가까운 소리' },
        { char: 'E e', pron: '에', note: '넓은 [에]' }, { char: 'Ê ê', pron: '에', note: '좁은 [에]' }, { char: 'I i', pron: '이', note: '[이]' },
        { char: 'O o', pron: '오', note: '넓은 [오]' }, { char: 'Ô ô', pron: '오', note: '좁은 [오]' }, { char: 'Ơ ơ', pron: '어', note: '[어]' },
        { char: 'U u', pron: '우', note: '[우]' }, { char: 'Ư ư', pron: '으', note: '[으]' }, { char: 'Y y', pron: '이', note: '[이], i와 동일' }
      ]},
      { name: '자음 (Phụ âm)', chars: [
        { char: 'B b', pron: '버', note: '[ㅂ] 내파음' }, { char: 'C c', pron: '꺼', note: '[ㅋ/ㄲ]' }, { char: 'D d', pron: '저/이어', note: '북부 [ㅈ], 남부 [j]' },
        { char: 'Đ đ', pron: '더', note: '[ㄷ], 영어 d' }, { char: 'G g', pron: '거', note: '[ㄱ]' }, { char: 'H h', pron: '허', note: '[ㅎ]' },
        { char: 'K k', pron: '까', note: '[ㅋ/ㄲ], e/ê/i/y 앞에서' }, { char: 'L l', pron: '러', note: '[ㄹ]' }, { char: 'M m', pron: '머', note: '[ㅁ]' },
        { char: 'N n', pron: '너', note: '[ㄴ]' }, { char: 'P p', pron: '퍼', note: '[ㅂ], 주로 받침이나 ph' }, { char: 'Q q', pron: '꿔', note: 'qu로 [ㅋ우]' },
        { char: 'R r', pron: '러', note: '북부 [ㅈ], 남부 [ɹ]' }, { char: 'S s', pron: '서', note: '[ㅅ]' }, { char: 'T t', pron: '터', note: '[ㄷ]' },
        { char: 'V v', pron: '버', note: '북부 [v], 남부 [j]' }, { char: 'X x', pron: '써', note: '[ㅅ], 영어 s' }
      ]},
      { name: '성조 부호 (6성)', chars: [
        { char: 'a (없음)', pron: '평성', note: '높고 평평하게 — ma: 유령' },
        { char: 'à (huyền)', pron: '하강', note: '낮고 내려가는 소리 — mà: 그런데' },
        { char: 'á (sắc)', pron: '상승', note: '높이 올라가는 소리 — má: 뺨' },
        { char: 'ả (hỏi)', pron: '하강상승', note: '내려갔다 올라가는 — mả: 무덤' },
        { char: 'ã (ngã)', pron: '상승끊김', note: '올라가다 끊기는 — mã: 코드' },
        { char: 'ạ (nặng)', pron: '하강끊김', note: '낮고 급히 끊기는 — mạ: 모종' }
      ]}
    ],
    tips: ['6성조는 의미를 완전히 바꾸므로 성조 연습이 가장 중요합니다', '남부와 북부 발음 차이가 크며, d, r, s, v, gi 등이 다릅니다', 'ph=[ㅍ], th=[ㅌ], kh=[ㅋ], nh=[니], ng/ngh=[ㅇ] 등 자음 조합에 주의하세요', 'ă는 a의 짧은 버전, â는 a의 중앙화된 버전입니다']
  },
  ru: {
    title: '러시아어 알파벳 (Кириллица)',
    description: '러시아어는 33개의 키릴 문자를 사용합니다. 모음 10자, 자음 21자, 부호 2자로 구성됩니다.',
    sections: [
      { name: '모음 (Гласные) — 10자', chars: [
        { char: 'А а', pron: '아', note: '강세 시 [아], 비강세 시에도 [아]' },
        { char: 'Е е', pron: '예', note: '[예], 비강세 시 [이]에 가까움' },
        { char: 'Ё ё', pron: '요', note: '항상 강세, [요]' },
        { char: 'И и', pron: '이', note: '[이]' },
        { char: 'О о', pron: '오', note: '강세 시 [오], 비강세 시 [아]' },
        { char: 'У у', pron: '우', note: '[우]' },
        { char: 'Ы ы', pron: '으이', note: '한국어에 없는 소리, [으]와 [이] 사이' },
        { char: 'Э э', pron: '에', note: '[에]' },
        { char: 'Ю ю', pron: '유', note: '[유]' },
        { char: 'Я я', pron: '야', note: '[야], 비강세 시 약화' }
      ]},
      { name: '자음 (Согласные) — 21자', chars: [
        { char: 'Б б', pron: '브', note: 'b, 영어 b' },
        { char: 'В в', pron: '브', note: 'v, 영어 v' },
        { char: 'Г г', pron: '그', note: 'g, 항상 [ㄱ]' },
        { char: 'Д д', pron: '드', note: 'd, 영어 d' },
        { char: 'Ж ж', pron: '쥐', note: 'zh, 영어 vision의 s' },
        { char: 'З з', pron: '즈', note: 'z, 영어 z' },
        { char: 'К к', pron: '크', note: 'k, 영어 k' },
        { char: 'Л л', pron: '을', note: 'l, 영어 l' },
        { char: 'М м', pron: '음', note: 'm, 영어 m' },
        { char: 'Н н', pron: '은', note: 'n, 영어 n (라틴 H와 다름!)' },
        { char: 'П п', pron: '프', note: 'p, 영어 p' },
        { char: 'Р р', pron: '르', note: 'r, 혀끝 진동음 (라틴 P와 다름!)' },
        { char: 'С с', pron: '스', note: 's, 영어 s (라틴 C와 다름!)' },
        { char: 'Т т', pron: '트', note: 't, 영어 t' },
        { char: 'Ф ф', pron: '프', note: 'f, 영어 f' },
        { char: 'Х х', pron: '흐', note: 'kh, 목구멍 마찰음 (라틴 X와 다름!)' },
        { char: 'Ц ц', pron: '츠', note: 'ts, [ㅊ]에 가까움' },
        { char: 'Ч ч', pron: '치', note: 'ch, 영어 ch' },
        { char: 'Ш ш', pron: '쉬', note: 'sh, 영어 sh (경자음)' },
        { char: 'Щ щ', pron: '시', note: 'shch, 부드러운 [시]' },
        { char: 'Й й', pron: '이 끄랏꼬예', note: 'y, 짧은 [이], 반모음' }
      ]},
      { name: '부호 (Знаки) — 2자', chars: [
        { char: 'Ъ ъ', pron: '경음 부호', note: '앞 자음과 뒤 모음을 분리, 소리 없음' },
        { char: 'Ь ь', pron: '연음 부호', note: '앞 자음을 연자음(부드럽게)으로 만듦' }
      ]}
    ],
    tips: [
      '라틴 문자와 형태가 같지만 소리가 다른 글자에 주의: Н=[ㄴ], Р=[ㄹ], С=[ㅅ], В=[ㅂ/v], Х=[ㅎ]',
      '강세 없는 О는 [아]로 발음됩니다 (모음 약화): Москва → 마스크바',
      '유성 자음은 어말에서 무성화됩니다: город → 고라트',
      '연음 부호(ь)가 붙으면 자음을 부드럽게 발음합니다'
    ]
  },
  la: {
    title: '라틴어 알파벳',
    description: '라틴어는 23개의 알파벳을 사용합니다 (고전 라틴어 기준). 현대 J, U, W는 사용하지 않습니다.',
    sections: [
      { name: '모음 (Vocales)', chars: [
        { char: 'A a', pron: '아', note: '장단 구별: ā(길게), ă(짧게)' },
        { char: 'E e', pron: '에', note: '장단 구별: ē(길게), ĕ(짧게)' },
        { char: 'I i', pron: '이', note: '모음 [이], 모음 앞에서 반모음 [j]' },
        { char: 'O o', pron: '오', note: '장단 구별: ō(길게), ŏ(짧게)' },
        { char: 'V v', pron: '우', note: '고전 발음에서 모음 [우], 자음 [w]' }
      ]},
      { name: '자음 (Consonantes)', chars: [
        { char: 'B b', pron: '브', note: '영어 b' },
        { char: 'C c', pron: '크', note: '항상 [ㅋ], 영어 k (고전 발음)' },
        { char: 'D d', pron: '드', note: '영어 d' },
        { char: 'F f', pron: '프', note: '영어 f' },
        { char: 'G g', pron: '그', note: '항상 [ㄱ], 영어 g (고전 발음)' },
        { char: 'H h', pron: '흐', note: '약한 [ㅎ], 거의 묵음에 가까움' },
        { char: 'K k', pron: '크', note: '드물게 사용, Kalendae 등' },
        { char: 'L l', pron: '을', note: '영어 l' },
        { char: 'M m', pron: '음', note: '영어 m' },
        { char: 'N n', pron: '은', note: '영어 n' },
        { char: 'P p', pron: '프', note: '영어 p' },
        { char: 'Q q', pron: '크', note: '항상 QV(qu)로 쓰이며 [ㅋ우]' },
        { char: 'R r', pron: '르', note: '혀끝 탄설음' },
        { char: 'S s', pron: '스', note: '항상 [ㅅ], 유성화 없음' },
        { char: 'T t', pron: '트', note: '항상 [ㅌ], ti도 [티]' },
        { char: 'X x', pron: '크스', note: '[ㅋㅅ] 소리' },
        { char: 'Z z', pron: '즈', note: '그리스어 차용어에서만 사용' }
      ]},
      { name: '이중모음 (Diphthongi)', chars: [
        { char: 'AE ae', pron: '아이', note: '고전: [아이], 중세: [에]' },
        { char: 'OE oe', pron: '오이', note: '고전: [오이], 중세: [에]' },
        { char: 'AV au', pron: '아우', note: '[아우]' },
        { char: 'EI ei', pron: '에이', note: '[에이]' },
        { char: 'EV eu', pron: '에우', note: '[에우]' }
      ]}
    ],
    tips: [
      '고전 라틴어에서 C는 항상 [ㅋ], G는 항상 [ㄱ]입니다 (Caesar → 카이사르)',
      'V는 모음일 때 [우], 자음일 때 [w]입니다 (VENI → 웨니)',
      '모든 글자를 철자대로 읽으며 묵음이 거의 없습니다',
      '장모음과 단모음의 길이 차이가 의미와 문법에 영향을 줍니다'
    ]
  }
};

// ------------------------------------------------------------
// 0-0.7. Grammar Topics & Data
// ------------------------------------------------------------
const GRAMMAR_TOPICS = [
  { id: 1, title: '기본 문장 구조', icon: '📝' },
  { id: 2, title: '명사와 수식어', icon: '📦' },
  { id: 3, title: '대명사와 기본 동사', icon: '🏃' },
  { id: 4, title: '형용사와 부사', icon: '🎨' },
  { id: 5, title: '시제 표현', icon: '⏳' },
  { id: 6, title: '의문문과 부정문', icon: '❓' },
  { id: 7, title: '전치사/조사/격', icon: '🔗' },
  { id: 8, title: '복합문', icon: '🔀' },
  { id: 9, title: '수동태/조건문', icon: '🔄' },
  { id: 10, title: '경어/문체/고급', icon: '🎓' }
];

const GRAMMAR_DATA = {
  zh: { 1: { title: '기본 문장 구조', sections: [
    { name: '기본 어순 (SVO)', explanation: '중국어는 영어와 같은 주어-동사-목적어(SVO) 어순을 따릅니다. 주어가 먼저 오고, 동사가 그 뒤에, 목적어가 마지막에 옵니다. 어순이 비교적 고정되어 있어 문장 구조를 익히기 쉽습니다.', examples: [
      { foreign: '我学中文。', pron: '워 쉬에 중원', korean: '나는 중국어를 배운다.' },
      { foreign: '他吃饭。', pron: '타 츠 판', korean: '그는 밥을 먹는다.' },
      { foreign: '她看书。', pron: '타 칸 슈', korean: '그녀는 책을 본다.' }
    ]},
    { name: '"~이다" 표현 (是)', explanation: '중국어에서 "A는 B이다"라고 말할 때 是(shì)를 사용합니다. 是는 시제나 인칭에 따라 변하지 않습니다. 형용사 술어문에서는 是를 쓰지 않고 很(hěn)을 사용합니다.', examples: [
      { foreign: '我是学生。', pron: '워 스 쉬에셩', korean: '나는 학생이다.' },
      { foreign: '他是老师。', pron: '타 스 라오스', korean: '그는 선생님이다.' },
      { foreign: '这是我的书。', pron: '쩌 스 워더 슈', korean: '이것은 내 책이다.' }
    ]},
    { name: '기본 동작문', explanation: '중국어 동사는 시제, 인칭, 수에 따라 변화하지 않습니다. 동사 원형을 그대로 사용하며, 시제는 부사나 조사(了, 过, 在 등)로 표현합니다.', examples: [
      { foreign: '我喝咖啡。', pron: '워 허 카페이', korean: '나는 커피를 마신다.' },
      { foreign: '他写信。', pron: '타 시에 신', korean: '그는 편지를 쓴다.' },
      { foreign: '我们说英语。', pron: '워먼 슈오 잉위', korean: '우리는 영어를 말한다.' }
    ]},
    { name: '부정문 (不 / 没)', explanation: '기본 부정은 不(bù)를 동사 앞에 놓습니다. 과거 경험의 부정에는 没(méi)을 사용합니다. 有(yǒu)의 부정은 항상 没有(méiyǒu)를 씁니다.', examples: [
      { foreign: '我不是老师。', pron: '워 부 스 라오스', korean: '나는 선생님이 아니다.' },
      { foreign: '他不喝酒。', pron: '타 부 허 지우', korean: '그는 술을 마시지 않는다.' },
      { foreign: '我没有钱。', pron: '워 메이요우 치엔', korean: '나는 돈이 없다.' }
    ]},
    { name: '의문문 (吗)', explanation: '가장 간단한 의문문은 평서문 끝에 吗(ma)를 붙이는 것입니다. 어순 변화 없이 吗만 추가하면 됩니다.', examples: [
      { foreign: '你是学生吗？', pron: '니 스 쉬에셩 마', korean: '당신은 학생입니까?' },
      { foreign: '他喝茶吗？', pron: '타 허 차 마', korean: '그는 차를 마십니까?' },
      { foreign: '你吃饭了吗？', pron: '니 츠 판 러 마', korean: '밥 먹었습니까?' }
    ]}
  ]}},
  es: { 1: { title: '기본 문장 구조', sections: [
    { name: '기본 어순 (SVO)', explanation: '스페인어는 기본적으로 주어-동사-목적어(SVO) 어순을 따릅니다. 주어 대명사는 동사 활용으로 주어를 알 수 있기 때문에 자주 생략됩니다.', examples: [
      { foreign: 'Yo estudio español.', pron: '요 에스뚜디오 에스빠뇰', korean: '나는 스페인어를 공부한다.' },
      { foreign: 'Ella come una manzana.', pron: '에야 꼬메 우나 만사나', korean: '그녀는 사과를 먹는다.' },
      { foreign: 'Él bebe agua.', pron: '엘 베베 아구아', korean: '그는 물을 마신다.' }
    ]},
    { name: '"~이다" 표현 (ser / estar)', explanation: '스페인어에는 "~이다"에 해당하는 동사가 두 개 있습니다. ser는 본질적 특성(직업, 국적)에, estar는 일시적 상태(위치, 감정)에 사용합니다.', examples: [
      { foreign: 'Yo soy estudiante.', pron: '요 소이 에스뚜디안떼', korean: '나는 학생이다.' },
      { foreign: 'Ella es profesora.', pron: '에야 에스 쁘로페소라', korean: '그녀는 선생님이다.' },
      { foreign: 'Él está en casa.', pron: '엘 에스따 엔 까사', korean: '그는 집에 있다.' }
    ]},
    { name: '기본 동작문', explanation: '스페인어 동사는 주어의 인칭과 수에 따라 반드시 활용해야 합니다. -ar, -er, -ir 세 가지 동사 유형이 있습니다.', examples: [
      { foreign: 'Yo hablo coreano.', pron: '요 아블로 꼬레아노', korean: '나는 한국어를 말한다.' },
      { foreign: 'Tú comes pan.', pron: '뚜 꼬메스 빤', korean: '너는 빵을 먹는다.' },
      { foreign: 'Ella escribe una carta.', pron: '에야 에스끄리베 우나 까르따', korean: '그녀는 편지를 쓴다.' }
    ]},
    { name: '부정문 (no)', explanation: '동사 바로 앞에 no를 놓으면 됩니다. 이중 부정이 가능합니다: No tengo nada(나는 아무것도 없다).', examples: [
      { foreign: 'Yo no soy profesor.', pron: '요 노 소이 쁘로페소르', korean: '나는 선생님이 아니다.' },
      { foreign: 'Él no come carne.', pron: '엘 노 꼬메 까르네', korean: '그는 고기를 먹지 않는다.' },
      { foreign: 'No tengo dinero.', pron: '노 뗑고 디네로', korean: '나는 돈이 없다.' }
    ]},
    { name: '의문문 (¿...?)', explanation: '문장 앞에 역물음표(¿)를, 끝에 물음표(?)를 붙입니다. 평서문에 억양만 올려도 질문이 됩니다.', examples: [
      { foreign: '¿Eres estudiante?', pron: '에레스 에스뚜디안떼', korean: '너는 학생이니?' },
      { foreign: '¿Hablas español?', pron: '아블라스 에스빠뇰', korean: '스페인어를 말하니?' },
      { foreign: '¿Tienes hermanos?', pron: '띠에네스 에르마노스', korean: '형제가 있니?' }
    ]}
  ]}},
  fr: { 1: { title: '기본 문장 구조', sections: [
    { name: '기본 어순 (SVO)', explanation: '프랑스어는 주어-동사-목적어(SVO) 어순을 따릅니다. 주어 대명사를 생략하지 않습니다.', examples: [
      { foreign: 'Je parle français.', pron: '쥬 빠를 프홍세', korean: '나는 프랑스어를 말한다.' },
      { foreign: 'Elle mange une pomme.', pron: '엘 몽쥬 윈 뽐', korean: '그녀는 사과를 먹는다.' },
      { foreign: 'Il boit de l\'eau.', pron: '일 브와 드 로', korean: '그는 물을 마신다.' }
    ]},
    { name: '"~이다" 표현 (être)', explanation: 'être는 불규칙 동사입니다: je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont.', examples: [
      { foreign: 'Je suis étudiant.', pron: '쥬 스위 에뛰디앙', korean: '나는 학생이다.' },
      { foreign: 'Elle est professeur.', pron: '엘 에 프로페쇠르', korean: '그녀는 선생님이다.' },
      { foreign: 'Nous sommes coréens.', pron: '누 솜 코레앙', korean: '우리는 한국 사람이다.' }
    ]},
    { name: '기본 동작문', explanation: '동사는 -er, -ir, -re 세 그룹으로 나뉩니다. -er 동사 현재형: je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent.', examples: [
      { foreign: 'Je mange du pain.', pron: '쥬 몽쥬 뒤 빵', korean: '나는 빵을 먹는다.' },
      { foreign: 'Tu écris une lettre.', pron: '뛰 에크리 윈 레트르', korean: '너는 편지를 쓴다.' },
      { foreign: 'Ils boivent du café.', pron: '일 브와브 뒤 카페', korean: '그들은 커피를 마신다.' }
    ]},
    { name: '부정문 (ne...pas)', explanation: '동사를 ne와 pas로 감쌉니다. 구어에서는 ne를 생략하는 경우가 많지만 문어에서는 필수입니다.', examples: [
      { foreign: 'Je ne suis pas professeur.', pron: '쥬 느 스위 빠 프로페쇠르', korean: '나는 선생님이 아니다.' },
      { foreign: 'Il ne mange pas de viande.', pron: '일 느 몽쥬 빠 드 비앙드', korean: '그는 고기를 먹지 않는다.' },
      { foreign: 'Elle n\'a pas d\'argent.', pron: '엘 나 빠 다르정', korean: '그녀는 돈이 없다.' }
    ]},
    { name: '의문문 (est-ce que)', explanation: '문장 앞에 Est-ce que를 붙이거나, 억양을 올리거나, 주어-동사를 도치합니다.', examples: [
      { foreign: 'Est-ce que tu es étudiant ?', pron: '에스크 뛰 에 에뛰디앙', korean: '너는 학생이니?' },
      { foreign: 'Tu parles français ?', pron: '뛰 빠를 프홍세', korean: '프랑스어를 말하니?' },
      { foreign: 'Avez-vous des enfants ?', pron: '아베 부 데 정퐁', korean: '자녀가 있으신가요?' }
    ]}
  ]}},
  ja: { 1: { title: '기본 문장 구조', sections: [
    { name: '기본 어순 (SOV)', explanation: '일본어는 주어-목적어-동사(SOV) 어순입니다. 동사가 항상 문장 끝에 옵니다. 주어 뒤에는 は(wa), 목적어 뒤에는 を(wo)를 붙입니다.', examples: [
      { foreign: '私は日本語を勉強します。', pron: '와타시와 니혼고오 벤쿄시마스', korean: '나는 일본어를 공부합니다.' },
      { foreign: '彼はご飯を食べます。', pron: '카레와 고항오 타베마스', korean: '그는 밥을 먹습니다.' },
      { foreign: '彼女は水を飲みます。', pron: '카노조와 미즈오 노미마스', korean: '그녀는 물을 마십니다.' }
    ]},
    { name: '"~이다" 표현 (です)', explanation: '"A는 B이다"는 です(desu)를 사용합니다. 반말로는 だ(da)를 씁니다.', examples: [
      { foreign: '私は学生です。', pron: '와타시와 가쿠세이데스', korean: '나는 학생입니다.' },
      { foreign: '彼は先生です。', pron: '카레와 센세이데스', korean: '그는 선생님입니다.' },
      { foreign: '彼女は韓国人です。', pron: '카노조와 칸코쿠진데스', korean: '그녀는 한국 사람입니다.' }
    ]},
    { name: '기본 동작문', explanation: '동사는 ます형(정중형)을 사용합니다. 1그룹(五段), 2그룹(一段), 3그룹(불규칙)으로 나뉩니다.', examples: [
      { foreign: '私はコーヒーを飲みます。', pron: '와타시와 코히오 노미마스', korean: '나는 커피를 마십니다.' },
      { foreign: '彼は手紙を書きます。', pron: '카레와 테가미오 카키마스', korean: '그는 편지를 씁니다.' },
      { foreign: '私たちは英語を話します。', pron: '와타시타치와 에이고오 하나시마스', korean: '우리는 영어를 말합니다.' }
    ]},
    { name: '부정문 (ません / ではありません)', explanation: '동사 부정: ます→ません. "~이 아니다": ではありません(정중), じゃない(반말).', examples: [
      { foreign: '私は先生ではありません。', pron: '와타시와 센세이데와 아리마셍', korean: '나는 선생님이 아닙니다.' },
      { foreign: '彼は肉を食べません。', pron: '카레와 니쿠오 타베마셍', korean: '그는 고기를 먹지 않습니다.' },
      { foreign: '私はお金がありません。', pron: '와타시와 오카네가 아리마셍', korean: '나는 돈이 없습니다.' }
    ]},
    { name: '의문문 (か)', explanation: '문장 끝에 か(ka)를 붙이면 의문문이 됩니다. 대답: はい(네) / いいえ(아니오).', examples: [
      { foreign: 'あなたは学生ですか。', pron: '아나타와 가쿠세이데스카', korean: '당신은 학생입니까?' },
      { foreign: '日本語を話しますか。', pron: '니혼고오 하나시마스카', korean: '일본어를 말합니까?' },
      { foreign: 'これは本ですか。', pron: '코레와 혼데스카', korean: '이것은 책입니까?' }
    ]}
  ]}},
  sw: { 1: { title: '기본 문장 구조', sections: [
    { name: '기본 어순 (SVO)', explanation: '스와힐리어는 SVO 어순입니다. 동사에 주어 접두사가 붙어 주어를 나타냅니다: ni-(나), u-(너), a-(그/그녀), tu-(우리), wa-(그들).', examples: [
      { foreign: 'Ninasoma Kiswahili.', pron: '니나소마 키스와힐리', korean: '나는 스와힐리어를 공부한다.' },
      { foreign: 'Anakula chakula.', pron: '아나쿨라 차쿨라', korean: '그는 음식을 먹는다.' },
      { foreign: 'Tunasoma vitabu.', pron: '투나소마 비타부', korean: '우리는 책을 읽는다.' }
    ]},
    { name: '"~이다" 표현 (ni)', explanation: '"A는 B이다"는 ni를 사용합니다. ni는 변하지 않는 연결사입니다.', examples: [
      { foreign: 'Mimi ni mwanafunzi.', pron: '미미 니 므와나푼지', korean: '나는 학생이다.' },
      { foreign: 'Yeye ni mwalimu.', pron: '예예 니 므왈리무', korean: '그는 선생님이다.' },
      { foreign: 'Sisi ni Wakorea.', pron: '시시 니 와코레아', korean: '우리는 한국 사람이다.' }
    ]},
    { name: '동사 구조 (주어접두사+시제+어근)', explanation: '동사는 주어접두사 + 시제표지 + 동사어근으로 구성됩니다. 현재진행 시제표지: -na-. 예: ni+na+soma = ninasoma.', examples: [
      { foreign: 'Ninakunywa chai.', pron: '니나쿤이와 차이', korean: '나는 차를 마신다.' },
      { foreign: 'Unaandika barua.', pron: '우나안디카 바루아', korean: '너는 편지를 쓴다.' },
      { foreign: 'Ananunua chakula.', pron: '아나누누아 차쿨라', korean: '그는 음식을 산다.' }
    ]},
    { name: '부정문 (si- / ha-)', explanation: '부정은 주어접두사를 바꿉니다: ni-→si-, u-→hu-, a-→ha-, tu-→hatu-, wa-→hawa-.', examples: [
      { foreign: 'Mimi si mwalimu.', pron: '미미 시 므왈리무', korean: '나는 선생님이 아니다.' },
      { foreign: 'Hali nyama.', pron: '할리 니아마', korean: '그는 고기를 먹지 않는다.' },
      { foreign: 'Sina pesa.', pron: '시나 페사', korean: '나는 돈이 없다.' }
    ]},
    { name: '의문문 (je? / 억양)', explanation: '평서문 끝에 억양을 올리거나 je를 붙입니다. 대답: ndiyo(네) / hapana(아니오).', examples: [
      { foreign: 'Wewe ni mwanafunzi?', pron: '웨웨 니 므와나푼지', korean: '너는 학생이니?' },
      { foreign: 'Je, unasema Kiswahili?', pron: '제, 우나세마 키스와힐리', korean: '스와힐리어를 말하니?' },
      { foreign: 'Una ndugu?', pron: '우나 은두구', korean: '형제가 있니?' }
    ]}
  ]}},
  ar: { 1: { title: '기본 문장 구조', sections: [
    { name: '기본 어순 (VSO / 명사문)', explanation: '동사문에서는 동사-주어-목적어(VSO), 명사문(동사 없는 문장)에서는 주어-술어 순서입니다. 오른쪽에서 왼쪽으로 읽습니다.', examples: [
      { foreign: 'يدرسُ الطالبُ العربيةَ.', pron: '야드루수 앗탈리부 알아라비야', korean: '학생은 아랍어를 공부한다.' },
      { foreign: 'يأكلُ الولدُ الطعامَ.', pron: '야쿨루 알왈라두 앗타아마', korean: '소년은 음식을 먹는다.' },
      { foreign: 'نقرأُ الكتبَ.', pron: '나크라우 알쿠투바', korean: '우리는 책을 읽는다.' }
    ]},
    { name: '"~이다" 표현 (계사 생략)', explanation: '현재형에서 "~이다"를 사용하지 않습니다. "나는 학생이다"를 "나 학생"이라고 합니다. 과거에만 كان(카나)을 씁니다.', examples: [
      { foreign: 'أنا طالبٌ.', pron: '아나 탈리분', korean: '나는 학생이다.' },
      { foreign: 'هي مُعلِّمةٌ.', pron: '히야 무알리마툰', korean: '그녀는 선생님이다.' },
      { foreign: 'نحنُ كوريّون.', pron: '나흐누 쿠리윤', korean: '우리는 한국 사람이다.' }
    ]},
    { name: '기본 동작문', explanation: '동사는 인칭, 성별, 수에 따라 변합니다. 현재형은 접두사를 붙여 만듭니다: أ-(나), ت-(너/그녀), ي-(그), ن-(우리).', examples: [
      { foreign: 'أشربُ القهوةَ.', pron: '아슈라부 알카흐와', korean: '나는 커피를 마신다.' },
      { foreign: 'يكتبُ رسالةً.', pron: '약투부 리살라탄', korean: '그는 편지를 쓴다.' },
      { foreign: 'نتكلّمُ الإنجليزيةَ.', pron: '나타칼라무 알잉길리지야', korean: '우리는 영어를 말한다.' }
    ]},
    { name: '부정문 (لا / ليس)', explanation: '현재형 부정: 동사 앞에 لا(라). 명사문 부정: ليس(레이사, ~이 아니다).', examples: [
      { foreign: 'أنا لستُ مُعلِّماً.', pron: '아나 라스투 무알리만', korean: '나는 선생님이 아니다.' },
      { foreign: 'لا يأكلُ اللحمَ.', pron: '라 야쿨루 알라흐마', korean: '그는 고기를 먹지 않는다.' },
      { foreign: 'ليس عندي مالٌ.', pron: '레이사 인디 말룬', korean: '나는 돈이 없다.' }
    ]},
    { name: '의문문 (هل)', explanation: '문장 앞에 هل(할)을 붙입니다. 대답: نعم(나암, 네) / لا(라, 아니오).', examples: [
      { foreign: 'هل أنتَ طالبٌ؟', pron: '할 안타 탈리분', korean: '당신은 학생입니까?' },
      { foreign: 'هل تتكلّمُ العربيةَ؟', pron: '할 타타칼라무 알아라비야', korean: '아랍어를 말합니까?' },
      { foreign: 'هل يأكلُ الأرزَ؟', pron: '할 야쿨루 알아루자', korean: '그는 밥을 먹습니까?' }
    ]}
  ]}},
  th: { 1: { title: '기본 문장 구조', sections: [
    { name: '기본 어순 (SVO)', explanation: '태국어는 SVO 어순입니다. 동사는 시제, 인칭, 수에 따라 변하지 않습니다. 시제는 보조사(จะ 미래, แล้ว 과거)로 표현합니다.', examples: [
      { foreign: 'ผมเรียนภาษาไทย', pron: '폼 리안 파사 타이', korean: '나는 태국어를 공부한다.' },
      { foreign: 'เขากินข้าว', pron: '카오 낀 카오', korean: '그는 밥을 먹는다.' },
      { foreign: 'เราอ่านหนังสือ', pron: '라오 안 낭스', korean: '우리는 책을 읽는다.' }
    ]},
    { name: '"~이다" 표현 (เป็น)', explanation: 'เป็น(뻰)은 명사 연결에만 사용합니다. 형용사 술어문에서는 쓰지 않고 형용사를 직접 씁니다.', examples: [
      { foreign: 'ผมเป็นนักเรียน', pron: '폼 뻰 낙리안', korean: '나는 학생이다.' },
      { foreign: 'เขาเป็นครู', pron: '카오 뻰 크루', korean: '그는 선생님이다.' },
      { foreign: 'เราเป็นคนเกาหลี', pron: '라오 뻰 콘 까올리', korean: '우리는 한국 사람이다.' }
    ]},
    { name: '기본 동작문', explanation: '동사는 활용이 없어 원형을 그대로 사용합니다. 존칭은 ครับ(크랍, 남성)이나 ค่ะ(카, 여성)를 문장 끝에 붙입니다.', examples: [
      { foreign: 'ผมดื่มกาแฟ', pron: '폼 듬 까페', korean: '나는 커피를 마신다.' },
      { foreign: 'เขาเขียนจดหมาย', pron: '카오 키안 졷마이', korean: '그는 편지를 쓴다.' },
      { foreign: 'เธอซื้อของ', pron: '터 쓰 콩', korean: '그녀는 물건을 산다.' }
    ]},
    { name: '부정문 (ไม่)', explanation: '동사 앞에 ไม่(마이)를 놓습니다. "~이 아니다"는 ไม่ใช่(마이 차이)를 사용합니다.', examples: [
      { foreign: 'ผมไม่ใช่ครู', pron: '폼 마이차이 크루', korean: '나는 선생님이 아니다.' },
      { foreign: 'เขาไม่กินเนื้อ', pron: '카오 마이 낀 느아', korean: '그는 고기를 먹지 않는다.' },
      { foreign: 'ฉันไม่มีเงิน', pron: '찬 마이 미 응은', korean: '나는 돈이 없다.' }
    ]},
    { name: '의문문 (ไหม)', explanation: '평서문 끝에 ไหม(마이)를 붙입니다. 대답: ใช่(차이, 네) / ไม่ใช่(마이차이, 아니오).', examples: [
      { foreign: 'คุณเป็นนักเรียนไหม', pron: '쿤 뻰 낙리안 마이', korean: '당신은 학생입니까?' },
      { foreign: 'คุณพูดภาษาไทยไหม', pron: '쿤 풋 파사 타이 마이', korean: '태국어를 말합니까?' },
      { foreign: 'คุณมีพี่น้องไหม', pron: '쿤 미 피농 마이', korean: '형제가 있습니까?' }
    ]}
  ]}},
  vi: { 1: { title: '기본 문장 구조', sections: [
    { name: '기본 어순 (SVO)', explanation: '베트남어는 SVO 어순입니다. 동사는 변화하지 않으며, 시제는 부사(đã 과거, đang 진행, sẽ 미래)로 표현합니다.', examples: [
      { foreign: 'Tôi học tiếng Việt.', pron: '또이 혹 띠엥 비엣', korean: '나는 베트남어를 배운다.' },
      { foreign: 'Anh ấy ăn cơm.', pron: '아잉 어이 안 껌', korean: '그는 밥을 먹는다.' },
      { foreign: 'Cô ấy uống nước.', pron: '꼬 어이 우엉 느억', korean: '그녀는 물을 마신다.' }
    ]},
    { name: '"~이다" 표현 (là)', explanation: 'là는 모든 인칭에 동일하게 씁니다. 형용사 술어문에서는 là를 쓰지 않습니다.', examples: [
      { foreign: 'Tôi là sinh viên.', pron: '또이 라 싱 비엔', korean: '나는 학생이다.' },
      { foreign: 'Cô ấy là giáo viên.', pron: '꼬 어이 라 자오 비엔', korean: '그녀는 선생님이다.' },
      { foreign: 'Chúng tôi là người Hàn Quốc.', pron: '쭝 또이 라 응어이 한 꾸억', korean: '우리는 한국 사람이다.' }
    ]},
    { name: '기본 동작문', explanation: '동사는 활용이 전혀 없습니다. 인칭대명사가 나이·성별·관계에 따라 다양합니다: tôi, anh, chị, em 등.', examples: [
      { foreign: 'Tôi uống cà phê.', pron: '또이 우엉 까 페', korean: '나는 커피를 마신다.' },
      { foreign: 'Anh ấy viết thư.', pron: '아잉 어이 비엣 트', korean: '그는 편지를 쓴다.' },
      { foreign: 'Chúng tôi nói tiếng Anh.', pron: '쭝 또이 노이 띠엥 아잉', korean: '우리는 영어를 말한다.' }
    ]},
    { name: '부정문 (không)', explanation: '동사 앞에 không을 놓습니다. "~이 아니다"는 không phải là, "없다"는 không có입니다.', examples: [
      { foreign: 'Tôi không phải là giáo viên.', pron: '또이 콩 파이 라 자오 비엔', korean: '나는 선생님이 아니다.' },
      { foreign: 'Anh ấy không ăn thịt.', pron: '아잉 어이 콩 안 틱', korean: '그는 고기를 먹지 않는다.' },
      { foreign: 'Tôi không có tiền.', pron: '또이 콩 꼬 띠엔', korean: '나는 돈이 없다.' }
    ]},
    { name: '의문문 (...không?)', explanation: '문장 끝에 không을 붙입니다. 확인: ...phải không? 대답: có(네) / không(아니오).', examples: [
      { foreign: 'Bạn là sinh viên phải không?', pron: '반 라 싱 비엔 파이 콩', korean: '당신은 학생이지요?' },
      { foreign: 'Bạn nói tiếng Việt không?', pron: '반 노이 띠엥 비엣 콩', korean: '베트남어를 말합니까?' },
      { foreign: 'Bạn có anh chị em không?', pron: '반 꼬 아잉 찌 엠 콩', korean: '형제자매가 있습니까?' }
    ]}
  ]}},
  ru: { 1: { title: '기본 문장 구조', sections: [
    { name: '기본 어순 (SVO, 유연)', explanation: '기본 어순은 SVO이지만, 격변화 덕분에 어순이 매우 유연합니다. 어순을 바꿔도 의미는 같지만 강조점이 달라집니다.', examples: [
      { foreign: 'Я изучаю русский язык.', pron: '야 이주차유 루스키 야지크', korean: '나는 러시아어를 공부한다.' },
      { foreign: 'Он ест хлеб.', pron: '온 예스트 흘렙', korean: '그는 빵을 먹는다.' },
      { foreign: 'Она пьёт воду.', pron: '아나 피욧 보두', korean: '그녀는 물을 마신다.' }
    ]},
    { name: '"~이다" 표현 (현재형 생략)', explanation: '현재형에서 "~이다"(быть)를 생략합니다. "나는 학생이다"를 Я студент(나 학생)이라고 합니다.', examples: [
      { foreign: 'Я студент.', pron: '야 스투젠트', korean: '나는 학생이다.' },
      { foreign: 'Она учительница.', pron: '아나 우치쩰니짜', korean: '그녀는 선생님이다.' },
      { foreign: 'Мы корейцы.', pron: '므이 까레이찌', korean: '우리는 한국 사람이다.' }
    ]},
    { name: '기본 동작문', explanation: '동사는 인칭과 수에 따라 변합니다: я пью, ты пьёшь, он пьёт, мы пьём, они пьют. 목적어는 대격으로 변합니다.', examples: [
      { foreign: 'Я пью кофе.', pron: '야 피유 코페', korean: '나는 커피를 마신다.' },
      { foreign: 'Он пишет письмо.', pron: '온 피셰트 피시모', korean: '그는 편지를 쓴다.' },
      { foreign: 'Она покупает еду.', pron: '아나 빠쿠파옛 예두', korean: '그녀는 음식을 산다.' }
    ]},
    { name: '부정문 (не)', explanation: '동사 앞에 не(녜)를 놓습니다. "없다"는 нет, "~이 아니다"도 не를 씁니다.', examples: [
      { foreign: 'Я не учитель.', pron: '야 녜 우치쩰', korean: '나는 선생님이 아니다.' },
      { foreign: 'Он не ест мясо.', pron: '온 녜 예스트 먀사', korean: '그는 고기를 먹지 않는다.' },
      { foreign: 'У меня нет денег.', pron: '우 미냐 녯 제녝', korean: '나는 돈이 없다.' }
    ]},
    { name: '의문문 (억양)', explanation: '평서문의 억양을 올려서 만듭니다. 어순 변화가 필요 없습니다. 대답: Да(다, 네) / Нет(녯, 아니오).', examples: [
      { foreign: 'Ты студент?', pron: '뜨이 스투젠트', korean: '너는 학생이니?' },
      { foreign: 'Ты говоришь по-русски?', pron: '뜨이 가바리쉬 빠루스키', korean: '러시아어를 말하니?' },
      { foreign: 'У тебя есть братья?', pron: '우 찌뱌 예스찌 브라찌야', korean: '형제가 있니?' }
    ]}
  ]}},
  la: { 1: { title: '기본 문장 구조', sections: [
    { name: '기본 어순 (SOV, 유연)', explanation: '기본 어순은 SOV이지만, 격변화로 어순이 매우 자유롭습니다. 동사가 문장 끝에 오는 것이 전형적입니다.', examples: [
      { foreign: 'Puer linguam Latinam discit.', pron: '푸에르 링구암 라티남 디스킷', korean: '소년은 라틴어를 배운다.' },
      { foreign: 'Puella librum legit.', pron: '푸엘라 리브룸 레깃', korean: '소녀는 책을 읽는다.' },
      { foreign: 'Aquam bibimus.', pron: '아쿠암 비비무스', korean: '우리는 물을 마신다.' }
    ]},
    { name: '"~이다" 표현 (sum, es, est)', explanation: 'esse 동사: sum(나), es(너), est(그/그녀), sumus(우리), estis(너희), sunt(그들).', examples: [
      { foreign: 'Discipulus sum.', pron: '디스키풀루스 숨', korean: '나는 학생이다.' },
      { foreign: 'Magister est.', pron: '마기스테르 에스트', korean: '그는 선생님이다.' },
      { foreign: 'Coreani sumus.', pron: '코레아니 수무스', korean: '우리는 한국 사람이다.' }
    ]},
    { name: '기본 동작문', explanation: '동사는 인칭과 수에 따라 활용합니다. 1변화(-are): amo, amas, amat, amamus, amatis, amant. 목적어는 대격을 씁니다.', examples: [
      { foreign: 'Aquam bibo.', pron: '아쿠암 비보', korean: '나는 물을 마신다.' },
      { foreign: 'Epistulam scribit.', pron: '에피스툴람 스크리빗', korean: '그는 편지를 쓴다.' },
      { foreign: 'Cibum emit.', pron: '키붐 에밋', korean: '그녀는 음식을 산다.' }
    ]},
    { name: '부정문 (non)', explanation: '동사 앞에 non을 놓습니다. "아무것도 ~않다"는 nihil, "결코 ~않다"는 numquam입니다.', examples: [
      { foreign: 'Magister non sum.', pron: '마기스테르 논 숨', korean: '나는 선생님이 아니다.' },
      { foreign: 'Carnem non edit.', pron: '카르넴 논 에딧', korean: '그는 고기를 먹지 않는다.' },
      { foreign: 'Pecuniam non habeo.', pron: '페쿠니암 논 하베오', korean: '나는 돈이 없다.' }
    ]},
    { name: '의문문 (-ne)', explanation: '문장 첫 단어 끝에 -ne를 붙입니다. 긍정 기대: nonne, 부정 기대: num. 대답: ita(네) / non(아니오).', examples: [
      { foreign: 'Esne discipulus?', pron: '에스네 디스키풀루스', korean: '너는 학생이니?' },
      { foreign: 'Loquerisne Latine?', pron: '로퀘리스네 라티네', korean: '라틴어를 말하니?' },
      { foreign: 'Habesne fratres?', pron: '하베스네 프라트레스', korean: '형제가 있니?' }
    ]}
  ]}}
};

// Merge GRAMMAR_EXTRA (levels 2-10) into GRAMMAR_DATA
if (typeof GRAMMAR_EXTRA !== 'undefined') {
  for (const lang of Object.keys(GRAMMAR_EXTRA)) {
    if (!GRAMMAR_DATA[lang]) GRAMMAR_DATA[lang] = {};
    for (const level of Object.keys(GRAMMAR_EXTRA[lang])) {
      GRAMMAR_DATA[lang][level] = GRAMMAR_EXTRA[lang][level];
    }
  }
}

// ------------------------------------------------------------
// 0-1. Data Loader (fetch JSON from data/{lang}/)
// ------------------------------------------------------------
const DataLoader = {
  _metaCache: {},   // { zh: { totalLevels, titles, icons }, es: ... }
  _levelCache: {},  // { 'zh-1': { ... }, 'es-3': { ... } }
  _patternCache: {}, // { zh: { title, description, patterns: [...] } }
  _patternManifestCache: {}, // { zh: { '문장': 'clipId' } | null }
  _dramaCache: {},  // { zh: { series, characters, episodes: [...] } | null }
  _dramaManifestCache: {}, // { zh: { '배역|대사': 'clipId' } | null }
  _newsCache: {},          // { zh: { articles: [...] } | null }
  _newsManifestCache: {},  // { zh: { '앵커|문장': 'clipId' } | null }

  async loadMeta(langCode) {
    if (this._metaCache[langCode]) return this._metaCache[langCode];
    const resp = await fetch(`data/${langCode}/meta.json`);
    const meta = await resp.json();
    this._metaCache[langCode] = meta;
    return meta;
  },

  async loadLevel(langCode, level) {
    const key = `${langCode}-${level}`;
    if (this._levelCache[key]) return this._levelCache[key];
    const num = String(level).padStart(2, '0');
    const resp = await fetch(`data/${langCode}/level${num}.json`);
    const data = await resp.json();
    this._levelCache[key] = data;
    return data;
  },

  async getTotal(langCode) {
    const meta = await this.loadMeta(langCode);
    return meta.totalLevels;
  },

  async getTitles(langCode) {
    const meta = await this.loadMeta(langCode);
    return meta.titles;
  },

  async getIcons(langCode) {
    const meta = await this.loadMeta(langCode);
    return meta.icons;
  },

  async loadPatterns(langCode) {
    if (this._patternCache[langCode]) return this._patternCache[langCode];
    const resp = await fetch(`data/${langCode}/patterns.json`);
    const data = await resp.json();
    this._patternCache[langCode] = data;
    return data;
  },

  // 유형별 연습 오디오 매니페스트 (없으면 null → 브라우저 TTS로 대체)
  async loadPatternManifest(langCode) {
    if (langCode in this._patternManifestCache) return this._patternManifestCache[langCode];
    let manifest = null;
    try {
      const resp = await fetch(`data/${langCode}/pattern-audio/manifest.json`);
      if (resp.ok) manifest = await resp.json();
    } catch {}
    this._patternManifestCache[langCode] = manifest;
    return manifest;
  },

  // 드라마 대본 읽기 데이터 (없으면 null)
  async loadDramas(langCode) {
    if (langCode in this._dramaCache) return this._dramaCache[langCode];
    let data = null;
    try {
      const resp = await fetch(`data/${langCode}/dramas.json`);
      if (resp.ok) data = await resp.json();
    } catch {}
    this._dramaCache[langCode] = data;
    return data;
  },

  // 드라마 오디오 매니페스트: { '배역 id|대사': clipId } (없으면 null → 브라우저 TTS로 대체)
  async loadDramaManifest(langCode) {
    if (langCode in this._dramaManifestCache) return this._dramaManifestCache[langCode];
    let manifest = null;
    try {
      const resp = await fetch(`data/${langCode}/drama-audio/manifest.json`);
      if (resp.ok) manifest = await resp.json();
    } catch {}
    this._dramaManifestCache[langCode] = manifest;
    return manifest;
  },

  // 고급 회화 코스(뉴스 보도) 데이터 (없으면 null)
  async loadNews(langCode) {
    if (langCode in this._newsCache) return this._newsCache[langCode];
    let data = null;
    try {
      const resp = await fetch(`data/${langCode}/news.json`);
      if (resp.ok) data = await resp.json();
    } catch {}
    this._newsCache[langCode] = data;
    return data;
  },

  // 뉴스 오디오 매니페스트: { '앵커 id|문장': clipId, '_vocab|단어': clipId } (없으면 null)
  async loadNewsManifest(langCode) {
    if (langCode in this._newsManifestCache) return this._newsManifestCache[langCode];
    let manifest = null;
    try {
      const resp = await fetch(`data/${langCode}/news-audio/manifest.json`);
      if (resp.ok) manifest = await resp.json();
    } catch {}
    this._newsManifestCache[langCode] = manifest;
    return manifest;
  },
};

let currentLang = null; // set by router

function getLang() {
  return LANGS[currentLang] || LANGS.zh;
}

// ------------------------------------------------------------
// 1. Progress Manager (per-language)
// ------------------------------------------------------------
const Progress = {
  _stores: {},

  _getStore(langCode) {
    const key = LANGS[langCode]?.progressKey || 'learnChinese_progress';
    if (!this._stores[key]) {
      let data = null;
      try {
        const saved = localStorage.getItem(key);
        if (saved) data = JSON.parse(saved);
      } catch {}
      this._stores[key] = data || { completedLevels: [], scores: {} };
    }
    return { key, data: this._stores[key] };
  },

  _save(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  },

  isLevelAvailable() { return true; },

  isLevelCompleted(level) {
    const { data } = this._getStore(currentLang);
    return data.completedLevels.includes(level);
  },

  completeLevel(level, score) {
    const { key, data } = this._getStore(currentLang);
    if (!data.completedLevels.includes(level)) {
      data.completedLevels.push(level);
    }
    data.scores[level] = score;
    this._save(key, data);
  },

  getScore(level) {
    const { data } = this._getStore(currentLang);
    return data.scores[level] ?? null;
  },

  getTotalProgress() {
    const { data } = this._getStore(currentLang);
    return data.completedLevels.length;
  },
};

// ------------------------------------------------------------
// 1a. 중급 회화 코스 Progress — per-language
//   PatternProgress: 유형별 연습 완료 (learnLangs_patterns_{lang})
//   DramaProgress:   드라마 대본 읽기 완료 (learnLangs_dramas_{lang})
// ------------------------------------------------------------
function makeCourseProgress(prefix, migrate) {
  return {
    _cache: {},

    _key(langCode) { return `${prefix}${langCode}`; },

    _load(langCode) {
      const key = this._key(langCode);
      if (!this._cache[key]) {
        let data = null;
        try {
          const saved = localStorage.getItem(key);
          if (saved) data = JSON.parse(saved);
        } catch {}
        this._cache[key] = data || { completed: [] };
        if (migrate) this._cache[key].completed = this._cache[key].completed.map(migrate);
      }
      return this._cache[key];
    },

    isCompleted(langCode, id) {
      return this._load(langCode).completed.includes(id);
    },

    complete(langCode, id) {
      const data = this._load(langCode);
      if (!data.completed.includes(id)) data.completed.push(id);
      try { localStorage.setItem(this._key(langCode), JSON.stringify(data)); } catch {}
    },

    completedCount(langCode) {
      return this._load(langCode).completed.length;
    },
  };
}

const PatternProgress = makeCourseProgress('learnLangs_patterns_');
// 완료 id는 '작품id:화' (예: 'shanghai:3'). 작품이 하나뿐이던 때의 숫자 기록은 shanghai로 간주
const DramaProgress = makeCourseProgress('learnLangs_dramas_', id => typeof id === 'number' ? `shanghai:${id}` : id);
// 고급 회화 코스(뉴스): 'read:N' = 기사 읽기 완료, 'vocab:N' = 주요 단어 퀴즈 통과
const NewsProgress = makeCourseProgress('learnLangs_news_');

// ------------------------------------------------------------
// 1b. Trophy / Badge System
// ------------------------------------------------------------
const Trophies = {
  _key: 'learnLangs_stats',
  _data: null,

  _load() {
    if (this._data) return this._data;
    try {
      const s = localStorage.getItem(this._key);
      if (s) this._data = JSON.parse(s);
    } catch {}
    if (!this._data) this._data = { visits: 0, langVisits: {} };
    return this._data;
  },

  _save() {
    try { localStorage.setItem(this._key, JSON.stringify(this._data)); } catch {}
  },

  recordVisit() {
    const d = this._load();
    d.visits = (d.visits || 0) + 1;
    this._save();
  },

  recordLangVisit(langCode) {
    const d = this._load();
    if (!d.langVisits) d.langVisits = {};
    d.langVisits[langCode] = (d.langVisits[langCode] || 0) + 1;
    this._save();
  },

  getStats(metaTotals) {
    const d = this._load();
    const langCodes = Object.keys(LANGS);
    const totalCompleted = langCodes.reduce((sum, code) => {
      return sum + Progress._getStore(code).data.completedLevels.length;
    }, 0);
    const langsAccessed = Object.keys(d.langVisits || {}).filter(k => (d.langVisits[k] || 0) > 0).length;
    const langsCompleted = langCodes.filter((code, i) => {
      const completed = Progress._getStore(code).data.completedLevels.length;
      const total = metaTotals ? metaTotals[i] : 25;
      return completed >= total;
    }).length;
    const perfectScores = langCodes.reduce((sum, code) => {
      const scores = Progress._getStore(code).data.scores;
      return sum + Object.values(scores).filter(s => s === 10).length;
    }, 0);
    return {
      visits: d.visits || 0,
      langVisits: d.langVisits || {},
      langsAccessed,
      totalCompleted,
      langsCompleted,
      perfectScores
    };
  },

  // Returns all badge definitions grouped by category, with earned status
  getAllBadges(metaTotals) {
    const s = this.getStats(metaTotals);
    return [
      { category: '접속', badges: [
        { icon: '🌱', title: '첫 발걸음', desc: '첫 접속', earned: s.visits >= 1 },
        { icon: '🔥', title: '꾸준한 학습자', desc: '10회 접속', earned: s.visits >= 10 },
        { icon: '💎', title: '학습 중독', desc: '30회 접속', earned: s.visits >= 30 },
        { icon: '👑', title: '레전드', desc: '100회 접속', earned: s.visits >= 100 },
      ]},
      { category: '탐험', badges: [
        { icon: '🧭', title: '언어 탐험가', desc: '3개 언어 학습', earned: s.langsAccessed >= 3 },
        { icon: '🌍', title: '세계 여행자', desc: '5개 언어 학습', earned: s.langsAccessed >= 5 },
        { icon: '🌐', title: '글로벌 마스터', desc: '전 언어 학습', earned: s.langsAccessed >= 10 },
      ]},
      { category: '통과', badges: [
        { icon: '⭐', title: '첫 통과', desc: '첫 레벨 클리어', earned: s.totalCompleted >= 1 },
        { icon: '🏅', title: '실력자', desc: '총 10레벨 통과', earned: s.totalCompleted >= 10 },
        { icon: '🏆', title: '달인', desc: '총 50레벨 통과', earned: s.totalCompleted >= 50 },
        { icon: '🎖️', title: '그랜드 마스터', desc: '총 100레벨 통과', earned: s.totalCompleted >= 100 },
      ]},
      { category: '만점', badges: [
        { icon: '💯', title: '완벽주의자', desc: '첫 만점', earned: s.perfectScores >= 1 },
        { icon: '🎯', title: '명사수', desc: '만점 10회', earned: s.perfectScores >= 10 },
      ]},
      { category: '정복', badges: [
        { icon: '🗻', title: '정복자', desc: '1개 언어 전 레벨 통과', earned: s.langsCompleted >= 1 },
        { icon: '🐉', title: '전설', desc: '5개 언어 정복', earned: s.langsCompleted >= 5 },
        { icon: '✨', title: '올 클리어', desc: '전 언어 정복', earned: s.langsCompleted >= 10 },
      ]},
    ];
  }
};

// Record visit on app load
Trophies.recordVisit();

// ------------------------------------------------------------
// 2. Router
// ------------------------------------------------------------
function navigate(path) {
  window.location.hash = '#' + path;
}

function randomPhotoHTML() {
  const n = Math.floor(Math.random() * 31) + 1;
  return `<div class="page-photo"><img src="images/img${String(n).padStart(3, '0')}.jpg" alt=""></div>`;
}

async function handleRoute() {
  const hash = window.location.hash || '#/';
  let match;

  AutoPlay.stop();
  PatternAudio.stop();
  stopDramaWatch();

  // Language-prefixed routes: #/zh/... or #/es/...
  match = hash.match(/^#\/(zh|es|fr|ja|sw|ar|th|vi|ru|la)\/result\/(\d+)\??(.*)?$/);
  if (match) {
    currentLang = match[1];
    const level = parseInt(match[2]);
    const searchParams = new URLSearchParams(match[3] || '');
    await renderResult(level, searchParams);
    return;
  }

  match = hash.match(/^#\/(zh|es|fr|ja|sw|ar|th|vi|ru|la)\/quiz\/(\d+)$/);
  if (match) {
    currentLang = match[1];
    await renderQuiz(parseInt(match[2]));
    return;
  }

  match = hash.match(/^#\/(zh|es|fr|ja|sw|ar|th|vi|ru|la)\/lesson\/(\d+)$/);
  if (match) {
    currentLang = match[1];
    await renderLesson(parseInt(match[2]));
    return;
  }

  // Language grammar page: #/zh/grammar/1, etc.
  match = hash.match(/^#\/(zh|es|fr|ja|sw|ar|th|vi|ru|la)\/grammar\/(\d+)$/);
  if (match) {
    currentLang = match[1];
    renderGrammar(match[1], parseInt(match[2]));
    return;
  }

  // Language alphabet page: #/es/alphabet, etc.
  match = hash.match(/^#\/(zh|es|fr|ja|sw|ar|th|vi|ru|la)\/alphabet$/);
  if (match) {
    currentLang = match[1];
    renderAlphabet(match[1]);
    return;
  }

  // Language vocab page: #/zh/vocab, #/zh/vocab/ㄱ, etc.
  match = hash.match(/^#\/(zh|es|fr|ja|sw|ar|th|vi|ru|la)\/vocab(?:\/(.+))?$/);
  if (match) {
    currentLang = match[1];
    const jaumParam = match[2] ? decodeURIComponent(match[2]) : 'ㄱ';
    await renderVocab(jaumParam);
    return;
  }

  // Intermediate course home: #/zh/intermediate
  match = hash.match(/^#\/(zh|es|fr|ja|sw|ar|th|vi|ru|la)\/intermediate$/);
  if (match) {
    currentLang = match[1];
    await renderIntermediate(match[1]);
    return;
  }

  // Pattern drill (유형별 연습): #/zh/pattern/1
  match = hash.match(/^#\/(zh|es|fr|ja|sw|ar|th|vi|ru|la)\/pattern\/(\d+)$/);
  if (match) {
    currentLang = match[1];
    await renderPatternDrill(match[1], parseInt(match[2]));
    return;
  }

  // Advanced course (고급 회화 코스 — 뉴스 보도): #/zh/advanced, #/zh/news/1, #/zh/news/1/vocab
  match = hash.match(/^#\/(zh|es|fr|ja|sw|ar|th|vi|ru|la)\/advanced$/);
  if (match) {
    currentLang = match[1];
    await renderAdvanced(match[1]);
    return;
  }
  match = hash.match(/^#\/(zh|es|fr|ja|sw|ar|th|vi|ru|la)\/news\/(\d+)(\/vocab)?$/);
  if (match) {
    currentLang = match[1];
    if (match[3]) await renderNewsVocab(match[1], parseInt(match[2]));
    else await renderNewsArticle(match[1], parseInt(match[2]));
    return;
  }

  // Drama course home (중급 회화 코스 — 대본): #/zh/dramas
  match = hash.match(/^#\/(zh|es|fr|ja|sw|ar|th|vi|ru|la)\/dramas$/);
  if (match) {
    currentLang = match[1];
    await renderDramaCourse(match[1]);
    return;
  }

  // Drama watch mode (자막 재생): #/zh/drama/shanghai/1/watch, 다음 화 자동 진행 시 ?auto=1
  match = hash.match(/^#\/(zh|es|fr|ja|sw|ar|th|vi|ru|la)\/drama\/([a-z][a-z0-9_-]*)\/(\d+)\/watch(?:\?.*)?$/);
  if (match) {
    currentLang = match[1];
    await renderDramaWatch(match[1], match[2], parseInt(match[3]));
    return;
  }

  // Drama script reading (드라마 대본 읽기): #/zh/drama/shanghai/1
  match = hash.match(/^#\/(zh|es|fr|ja|sw|ar|th|vi|ru|la)\/drama\/([a-z][a-z0-9_-]*)\/(\d+)$/);
  if (match) {
    currentLang = match[1];
    await renderDramaEpisode(match[1], match[2], parseInt(match[3]));
    return;
  }

  // 예전 주소(작품이 하나뿐이던 때): #/zh/drama/1(/watch) → 첫 작품(shanghai)으로
  match = hash.match(/^#\/(zh|es|fr|ja|sw|ar|th|vi|ru|la)\/drama\/(\d+)(\/watch)?$/);
  if (match) {
    history.replaceState(null, '', `#/${match[1]}/drama/shanghai/${match[2]}${match[3] || ''}`);
    await handleRoute();
    return;
  }

  // Language levels page: #/zh/levels, #/es/levels, etc.
  match = hash.match(/^#\/(zh|es|fr|ja|sw|ar|th|vi|ru|la)\/autoplay$/);
  if (match) {
    currentLang = match[1];
    await renderAutoPlay(match[1]);
    return;
  }

  match = hash.match(/^#\/(zh|es|fr|ja|sw|ar|th|vi|ru|la)\/levels$/);
  if (match) {
    currentLang = match[1];
    await renderHome();
    return;
  }

  // Language intro page: #/zh, #/es, etc.
  match = hash.match(/^#\/(zh|es|fr|ja|sw|ar|th|vi|ru|la)$/);
  if (match) {
    currentLang = match[1];
    Trophies.recordLangVisit(match[1]);
    await renderLangIntro(match[1]);
    return;
  }

  // Legacy name aliases
  const legacyMap = { '#/chinese': 'zh', '#/spanish': 'es', '#/french': 'fr', '#/japanese': 'ja', '#/swahili': 'sw', '#/arabic': 'ar', '#/thai': 'th', '#/vietnamese': 'vi', '#/russian': 'ru', '#/latin': 'la' };
  if (legacyMap[hash]) {
    currentLang = legacyMap[hash];
    await renderLangIntro(currentLang);
    return;
  }

  // Legacy routes without language prefix → Chinese
  match = hash.match(/^#\/result\/(\d+)\??(.*)?$/);
  if (match) {
    currentLang = 'zh';
    await renderResult(parseInt(match[1]), new URLSearchParams(match[2] || ''));
    return;
  }
  match = hash.match(/^#\/quiz\/(\d+)$/);
  if (match) {
    currentLang = 'zh';
    await renderQuiz(parseInt(match[1]));
    return;
  }
  match = hash.match(/^#\/lesson\/(\d+)$/);
  if (match) {
    currentLang = 'zh';
    await renderLesson(parseInt(match[1]));
    return;
  }

  // Landing: language selection
  currentLang = null;
  await renderLangSelect();
}

// Page transition wrapper
async function handleRouteWithTransition() {
  const app = document.getElementById('app');
  // Exit: slide left
  app.classList.add('page-exit');
  await new Promise(r => setTimeout(r, 250));
  // Route change (new content)
  await handleRoute();
  app.classList.remove('page-exit');
  // Enter: children drop in with random delay & duration
  const children = app.querySelectorAll(':scope > *, :scope > * > .intro-section, :scope > * > .alpha-section, :scope > * > .alpha-tips');
  let maxEnd = 0;
  children.forEach((el, i) => {
    const delay = i * 0.06 + Math.random() * 0.12;
    const dur = 0.8 + Math.random() * 0.4;
    el.style.animation = `dropIn ${dur}s cubic-bezier(0.25, 1, 0.5, 1) ${delay}s both`;
    maxEnd = Math.max(maxEnd, (delay + dur) * 1000);
  });
  setTimeout(() => {
    children.forEach(el => el.style.animation = '');
  }, maxEnd + 50);
}

window.addEventListener('hashchange', handleRouteWithTransition);

// ------------------------------------------------------------
// TTS — Multi-language speech (Web Speech API)
// ------------------------------------------------------------
const _ttsVoices = {};

function findVoice(langCode) {
  const voices = window.speechSynthesis.getVoices();
  const lang = LANGS[langCode];
  if (!lang) return null;
  const ttsLang = lang.ttsLang;

  // Exact match
  let voice = voices.find(v => v.lang === ttsLang);
  if (voice) return voice;
  // Prefix match
  voice = voices.find(v => v.lang.startsWith(ttsLang.split('-')[0]));
  if (voice) return voice;
  // For Chinese, also try cmn
  if (langCode === 'zh') {
    voice = voices.find(v => v.lang.startsWith('cmn'));
    if (voice) return voice;
  }
  return null;
}

function speakForeign(text, onEnd) {
  if (!('speechSynthesis' in window) || !currentLang) { if (onEnd) onEnd(); return; }
  window.speechSynthesis.cancel();
  const lang = getLang();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang.ttsLang;
  utterance.rate = lang.ttsRate;
  if (!_ttsVoices[currentLang]) _ttsVoices[currentLang] = findVoice(currentLang);
  if (_ttsVoices[currentLang]) utterance.voice = _ttsVoices[currentLang];
  if (onEnd) utterance.onend = onEnd;
  window.speechSynthesis.speak(utterance);
}

// 자동 음성 재생 설정 (localStorage에서 복원)
let _autoTTS = false;
try { _autoTTS = localStorage.getItem('learnLangs_autoTTS') === 'true'; } catch {}
function setAutoTTS(val) { _autoTTS = val; try { localStorage.setItem('learnLangs_autoTTS', val ? 'true' : 'false'); } catch {} }

// 음성 목록이 비동기로 로드되므로 미리 요청
if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    Object.keys(LANGS).forEach(code => { _ttsVoices[code] = findVoice(code); });
  };
  window.speechSynthesis.getVoices();
}

function ttsButton(text) {
  return `<button class="tts-btn" data-tts="${text.replace(/"/g, '&quot;')}" title="발음 듣기">🔊</button>`;
}

// ------------------------------------------------------------
// Helper functions
// ------------------------------------------------------------
function renderProgressBar(current, total, label) {
  const pct = total > 0 ? Math.round((current / total) * 100) : 0;
  return `
    <div class="progress-bar-wrapper">
      ${label ? `<div class="progress-label">${label}</div>` : ''}
      <div class="progress-track">
        <div class="progress-fill" style="width: ${pct}%"></div>
      </div>
    </div>
  `;
}

function createConfetti() {
  const container = document.createElement('div');
  container.className = 'confetti-container';
  const colors = ['#FA5D29', '#222222', '#EDEDED', '#0693E3', '#7BDCB5', '#FFF083', '#BE185D', '#3B5998'];
  for (let i = 0; i < 50; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + '%';
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = Math.random() * 2 + 's';
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
    container.appendChild(piece);
  }
  document.body.appendChild(container);
  setTimeout(() => {
    if (container.parentNode) container.parentNode.removeChild(container);
  }, 3000);
}

// ------------------------------------------------------------
// renderLangSelect() — Language selection landing page
// ------------------------------------------------------------
async function renderLangSelect() {
  hideLessonBg();
  const app = document.getElementById('app');
  const langCodes = Object.keys(LANGS);
  const metas = await Promise.all(langCodes.map(code => DataLoader.loadMeta(code)));

  const langData = langCodes.map((code, i) => {
    const lang = LANGS[code];
    const progress = Progress._getStore(code).data.completedLevels.length;
    const total = metas[i].totalLevels;
    return { code, lang, progress, total };
  });

  // Build wheel items
  let itemsHTML = langData.map((d, i) => `
    <div class="wheel-item" data-index="${i}" data-code="${d.code}">
      <span class="wheel-item-emoji">${d.lang.emoji}</span>
      <div class="wheel-item-info">
        <span class="wheel-item-name">${d.lang.name}</span>
        <span class="wheel-item-kr">${d.lang.nameKr}</span>
      </div>
      <span class="wheel-item-progress">${d.progress}/${d.total}</span>
    </div>
  `).join('');

  // Trophy section
  const metaTotals = metas.map(m => m.totalLevels);
  const badgeGroups = Trophies.getAllBadges(metaTotals);
  const stats = Trophies.getStats(metaTotals);
  const earnedTotal = badgeGroups.reduce((s, g) => s + g.badges.filter(b => b.earned).length, 0);
  const totalBadges = badgeGroups.reduce((s, g) => s + g.badges.length, 0);

  const statsHTML = `<div class="trophy-stats">
    <span class="trophy-stat">${earnedTotal}/${totalBadges} 배지</span>
    <span class="trophy-stat-sep">|</span>
    <span class="trophy-stat">${stats.visits}회 접속</span>
    <span class="trophy-stat-sep">|</span>
    <span class="trophy-stat">${stats.langsAccessed}개 언어</span>
    <span class="trophy-stat-sep">|</span>
    <span class="trophy-stat">${stats.totalCompleted}레벨 통과</span>
  </div>`;

  const badgesHTML = badgeGroups.map(g => {
    const earned = g.badges.filter(b => b.earned);
    if (earned.length === 0) return '';
    const stackHTML = earned.map((b, i) => `<span class="trophy-stack-icon" style="z-index:${earned.length - i}">${b.icon}</span>`).join('');
    const listHTML = earned.map(b =>
      `<div class="trophy-row earned">
        <span class="trophy-row-icon">${b.icon}</span>
        <span class="trophy-row-title">${b.title}</span>
        <span class="trophy-row-desc">${b.desc}</span>
      </div>`
    ).join('');
    return `<div class="trophy-group">
      <div class="trophy-group-header">
        <div class="trophy-stack">${stackHTML}</div>
        <span class="trophy-group-name">${g.category}</span>
      </div>
      <div class="trophy-group-list">${listHTML}</div>
    </div>`;
  }).join('');

  app.innerHTML = `
    <div class="lang-select-page">
      <h1 class="lang-select-title">어떤 언어를 배울까요?</h1>
      <p class="lang-select-subtitle">스크롤하여 언어를 선택하세요</p>
      <div class="wheel-container" id="wheelContainer">
        <div class="wheel-highlight"></div>
        <div class="wheel-mask wheel-mask-top"></div>
        <div class="wheel-mask wheel-mask-bottom"></div>
        <div class="wheel-track" id="wheelTrack">
          ${itemsHTML}
        </div>
      </div>
      <a id="wheelSelectBtn" class="wheel-select-btn" href="#/${langData[0].code}">
        ${langData[0].lang.nameKr} 시작하기
      </a>
      <div class="lang-select-tts-toggle">
        <label class="tts-switch">
          <input type="checkbox" id="langSelectAutoTTS" ${_autoTTS ? 'checked' : ''}>
          <span class="tts-slider"></span>
        </label>
        <span class="lang-select-tts-label" id="langSelectTTSLabel">자동 음성 ${_autoTTS ? 'ON' : 'OFF'}</span>
      </div>
      <div class="mascot-section">
        <img src="images/${Math.random() < 0.5 ? 'Louis.png' : 'Harry.jpg'}" alt="mascot" class="mascot-img">
      </div>
      <div class="trophy-section">
        <h2 class="trophy-heading">나의 학습 배지</h2>
        ${statsHTML}
        ${badgesHTML}
      </div>
    </div>
  `;

  // --- Wheel scroll logic ---
  const container = document.getElementById('wheelContainer');
  const track = document.getElementById('wheelTrack');
  const btn = document.getElementById('wheelSelectBtn');
  const ITEM_H = 72;
  const count = langData.length;
  let currentIndex = Math.floor(Math.random() * count);
  let scrollY = 0;
  let velocity = 0;
  let lastY = 0;
  let lastTime = 0;
  let isDragging = false;

  function clampIndex(idx) { return Math.max(0, Math.min(count - 1, idx)); }

  function updateWheel(animate) {
    scrollY = -currentIndex * ITEM_H;
    if (animate) {
      track.style.transition = 'transform 0.3s cubic-bezier(0.23, 1, 0.32, 1)';
    } else {
      track.style.transition = 'none';
    }
    track.style.transform = `translateY(${scrollY}px)`;

    track.querySelectorAll('.wheel-item').forEach((el, i) => {
      const dist = Math.abs(i - currentIndex);
      if (dist === 0) {
        el.classList.add('wheel-item-active');
        el.style.opacity = '1';
        el.style.transform = 'scale(1)';
      } else if (dist === 1) {
        el.classList.remove('wheel-item-active');
        el.style.opacity = '0.45';
        el.style.transform = 'scale(0.88)';
      } else {
        el.classList.remove('wheel-item-active');
        el.style.opacity = '0.2';
        el.style.transform = 'scale(0.78)';
      }
    });

    const d = langData[currentIndex];
    btn.href = `#/${d.code}`;
    btn.textContent = `${d.lang.nameKr} 시작하기`;
  }

  function snapToNearest() {
    currentIndex = clampIndex(Math.round(-scrollY / ITEM_H));
    updateWheel(true);
  }

  // Touch — preventDefault to stop browser scroll
  container.addEventListener('touchstart', (e) => {
    e.preventDefault();
    isDragging = true;
    lastY = e.touches[0].clientY;
    lastTime = Date.now();
    velocity = 0;
    track.style.transition = 'none';
  }, { passive: false });

  container.addEventListener('touchmove', (e) => {
    e.preventDefault();
    if (!isDragging) return;
    const y = e.touches[0].clientY;
    const dy = y - lastY;
    const now = Date.now();
    velocity = dy / (now - lastTime || 1);
    lastY = y;
    lastTime = now;
    scrollY += dy;
    track.style.transform = `translateY(${scrollY}px)`;
  }, { passive: false });

  container.addEventListener('touchend', (e) => {
    e.preventDefault();
    isDragging = false;
    scrollY += velocity * 120;
    snapToNearest();
  });

  // Mouse wheel
  container.addEventListener('wheel', (e) => {
    e.preventDefault();
    currentIndex = clampIndex(currentIndex + (e.deltaY > 0 ? 1 : -1));
    updateWheel(true);
  }, { passive: false });

  // Click on item to select
  track.querySelectorAll('.wheel-item').forEach(el => {
    el.addEventListener('click', () => {
      currentIndex = parseInt(el.dataset.index);
      updateWheel(true);
    });
  });

  // Mouse drag
  let mouseDown = false;
  container.addEventListener('mousedown', (e) => {
    mouseDown = true;
    lastY = e.clientY;
    lastTime = Date.now();
    velocity = 0;
    track.style.transition = 'none';
    e.preventDefault();
  });
  document.addEventListener('mousemove', (e) => {
    if (!mouseDown) return;
    const dy = e.clientY - lastY;
    const now = Date.now();
    velocity = dy / (now - lastTime || 1);
    lastY = e.clientY;
    lastTime = now;
    scrollY += dy;
    track.style.transform = `translateY(${scrollY}px)`;
  });
  document.addEventListener('mouseup', () => {
    if (!mouseDown) return;
    mouseDown = false;
    scrollY += velocity * 120;
    snapToNearest();
  });

  // Initial render
  updateWheel(false);

  // TTS toggle
  const langTTSSwitch = document.getElementById('langSelectAutoTTS');
  if (langTTSSwitch) {
    langTTSSwitch.addEventListener('change', (e) => {
      setAutoTTS(e.target.checked);
      const label = document.getElementById('langSelectTTSLabel');
      if (label) label.textContent = '자동 음성 ' + (_autoTTS ? 'ON' : 'OFF');
    });
  }
}

// ------------------------------------------------------------
// renderAlphabet() — Alphabet / phonetic guide page
// ------------------------------------------------------------
function renderAlphabet(langCode) {
  hideLessonBg();
  const app = document.getElementById('app');
  const alpha = LANG_ALPHABETS[langCode];
  if (!alpha) { window.location.hash = `#/${langCode}`; return; }

  // Extract the TTS-friendly character from display string
  function ttsChar(charStr) {
    // Remove leading dash for Thai vowels like "-า"
    const cleaned = charStr.replace(/^-/, '').trim();
    // For paired forms like "А а", use the lowercase (second) form to avoid TTS announcing "capital letter..."
    const parts = cleaned.split(/\s+/);
    if (parts.length >= 2) return parts[1];
    return parts[0];
  }

  const sectionsHTML = alpha.sections.map(sec => `
    <div class="alpha-section">
      <h3 class="alpha-section-name">${sec.name}</h3>
      <div class="alpha-grid">
        ${sec.chars.map(c => `
          <div class="alpha-cell" data-tts="${ttsChar(c.char).replace(/"/g, '&quot;')}">
            <span class="alpha-char">${c.char}</span>
            <span class="alpha-pron">${c.pron}</span>
            <span class="alpha-note">${c.note}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  const tipsHTML = alpha.tips.map(t => `<li>${t}</li>`).join('');

  app.innerHTML = `
    <div class="alpha-page">
      <a class="alpha-back" href="#/${langCode}">← 돌아가기</a>
      <h1 class="alpha-title">${alpha.title}</h1>
      ${randomPhotoHTML()}
      <p class="alpha-desc">${alpha.description}</p>
      ${sectionsHTML}
      <div class="alpha-tips">
        <h3 class="alpha-section-name">발음 팁</h3>
        <ul class="intro-list">${tipsHTML}</ul>
      </div>
      <a class="alpha-back-bottom" href="#/${langCode}">← 소개 페이지로 돌아가기</a>
    </div>
  `;

  // TTS on alphabet cell click
  app.querySelectorAll('.alpha-cell[data-tts]').forEach(cell => {
    cell.addEventListener('click', () => {
      const text = cell.dataset.tts;
      if (text) speakForeign(text);
    });
  });
}

// ------------------------------------------------------------
// renderGrammar() — Grammar explanation page
// ------------------------------------------------------------
function renderGrammar(langCode, level) {
  hideLessonBg();
  const app = document.getElementById('app');
  const lang = LANGS[langCode];
  const data = GRAMMAR_DATA[langCode] && GRAMMAR_DATA[langCode][level];
  if (!data) {
    app.innerHTML = `<div class="grammar-page"><p>아직 준비 중인 문법입니다.</p><a class="alpha-back" href="#/${langCode}/levels">← 돌아가기</a></div>`;
    return;
  }

  const sectionsHTML = data.sections.map(sec => `
    <div class="grammar-section">
      <h3 class="grammar-section-name">${sec.name}</h3>
      <p class="grammar-explanation">${sec.explanation}</p>
      <div class="grammar-examples">
        ${sec.examples.map(ex => `
          <div class="grammar-example">
            <span class="grammar-ex-foreign" data-tts="${ex.foreign.replace(/"/g, '&quot;')}">${ex.foreign}</span>
            <span class="grammar-ex-pron">${ex.pron}</span>
            <span class="grammar-ex-korean">${ex.korean}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  const topic = GRAMMAR_TOPICS.find(t => t.id === level);

  app.innerHTML = `
    <div class="grammar-page">
      <a class="alpha-back" href="#/${langCode}/levels">← 레벨 선택으로</a>
      <h1 class="grammar-title">${lang.emoji} ${topic ? topic.icon : ''} ${data.title}</h1>
      ${randomPhotoHTML()}
      <p class="grammar-subtitle">${lang.nameKr} 문법 ${level}단계</p>
      ${sectionsHTML}
      <a class="alpha-back-bottom" href="#/${langCode}/levels">← 레벨 선택으로 돌아가기</a>
    </div>
  `;

  // TTS on example click
  app.querySelectorAll('.grammar-ex-foreign[data-tts]').forEach(el => {
    el.addEventListener('click', () => {
      if (el.dataset.tts) speakForeign(el.dataset.tts);
    });
  });
}

// ------------------------------------------------------------
// renderLangIntro() — Language introduction page
// ------------------------------------------------------------
async function renderLangIntro(langCode) {
  hideLessonBg();
  const app = document.getElementById('app');
  const lang = LANGS[langCode];
  const intro = LANG_INTROS[langCode];
  if (!intro) { await renderHome(); return; }

  const featuresHTML = intro.features.map(f => `<li>${f}</li>`).join('');
  const readingHTML = intro.reading.map(r => `<li>${r}</li>`).join('');
  const wordsHTML = intro.basicWords.map(w => `
    <div class="intro-word-card" data-tts="${w.word.replace(/"/g, '&quot;')}">
      <span class="intro-word-foreign">${w.word}</span>
      <span class="intro-word-pron">${w.pron}</span>
      <span class="intro-word-meaning">${w.meaning}</span>
    </div>
  `).join('');
  const sentenceHTML = intro.sentenceStructure.map(s => {
    // Extract foreign text before parenthesis for TTS
    const ttsText = s.example.replace(/\s*\(.*\)$/, '').trim();
    return `
    <div class="intro-sentence-card">
      <span class="intro-sentence-pattern">${s.pattern}</span>
      <span class="intro-sentence-example">${s.example} <span class="intro-tts-btn" data-tts="${ttsText.replace(/"/g, '&quot;')}">🔊</span></span>
      <span class="intro-sentence-meaning">${s.meaning}</span>
    </div>
  `;
  }).join('');

  app.innerHTML = `
    <div class="intro-page">
      ${renderCoursePicker(langCode)}
      <div class="intro-header">
        <span class="intro-emoji">${lang.emoji}</span>
        <h1 class="intro-title">${lang.name}</h1>
        <p class="intro-title-kr">${lang.nameKr}</p>
      </div>
      ${randomPhotoHTML()}
      <div class="intro-section">
        <h2 class="intro-section-title">사용 국가</h2>
        <p class="intro-countries">${intro.countriesEmoji}</p>
        <p class="intro-countries-text">${intro.countries}</p>
        <p class="intro-speakers">${intro.speakers}</p>
      </div>

      <div class="intro-section">
        <h2 class="intro-section-title">언어의 특징</h2>
        <ul class="intro-list">${featuresHTML}</ul>
      </div>

      <div class="intro-section">
        <h2 class="intro-section-title">읽는 방법</h2>
        <ul class="intro-list">${readingHTML}</ul>
        ${LANG_ALPHABETS[langCode] ? `<a class="intro-alphabet-btn" href="#/${langCode}/alphabet">${LANG_ALPHABETS[langCode].title} 보기</a>` : ''}
      </div>

      <div class="intro-section">
        <h2 class="intro-section-title">기초 단어</h2>
        <div class="intro-words-grid">${wordsHTML}</div>
      </div>

      <div class="intro-section">
        <h2 class="intro-section-title">기초 문장 구조</h2>
        <div class="intro-sentences">${sentenceHTML}</div>
      </div>

      <a class="intro-skip-btn" id="introStart" href="#/${langCode}/levels">학습 시작하기</a>
    </div>
  `;
  initCoursePicker(langCode);

  // TTS on word card click
  app.querySelectorAll('.intro-word-card[data-tts]').forEach(card => {
    card.addEventListener('click', () => {
      if (card.dataset.tts) speakForeign(card.dataset.tts);
    });
  });

  // TTS on sentence speaker icon click
  app.querySelectorAll('.intro-tts-btn[data-tts]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (btn.dataset.tts) speakForeign(btn.dataset.tts);
    });
  });
}

// ------------------------------------------------------------
// AutoPlay — 듣기 전용 자동재생 회화 학습
// 시작 레벨부터 레벨을 랜덤하게(중복 없이) 돌며
//   1) 각 대화 문장을 비슷한 표현 2개(variant)씩 외국어 → 한국어 순으로 읽고
//   2) "회화를 들려드립니다..." 후 원문 대화(variant[0])를 외국어로만 재생
//   3) "다음 레벨은 ○○ 상황입니다." 안내 후 다음 레벨로 진행
// ------------------------------------------------------------
const AUTOPLAY_LANGS = ['zh', 'es', 'ja', 'fr', 'la'];

// ------------------------------------------------------------
// 학습 모드 롤링 픽커 (언어 소개 페이지)
// 휠을 굴려(스크롤·스와이프·방향키) 모드를 고르고 "시작하기"로 이동. 마지막 선택은 기억한다.
// ------------------------------------------------------------
const COURSE_PICK_KEY = 'learnLangs_coursePick';
const COURSE_PICK_ITEM_H = 56; // .cp-item 높이(px) — style.css와 같아야 함

function courseOptions(langCode) {
  // 모든 언어 공통: 초급 기초 회화(레벨 학습)가 맨 앞. 나머지는 준비된 언어만
  const opts = [{ id: 'basic', icon: '📘', label: '초급 기초 회화', desc: '주제별 25단계 회화를 레벨마다 배우고 퀴즈로 확인해요.', href: `#/${langCode}/levels` }];
  if (AUTOPLAY_LANGS.includes(langCode)) {
    opts.push({ id: 'autoplay', icon: '🎧', label: '초급 자동 재생 회화', desc: '레벨을 고르고 듣기만 하세요. 화면이 꺼져도 계속 재생돼요.', href: `#/${langCode}/autoplay` });
  }
  if (INTERMEDIATE_LANGS.includes(langCode)) {
    opts.push({ id: 'patterns', icon: '🧩', label: '중급 회화 코스 (유형별)', desc: '핵심 문장 유형 하나를 다양한 단어로 바꿔 가며 말해 봐요.', href: `#/${langCode}/intermediate` });
    opts.push({ id: 'dramas', icon: '🎬', label: '중급 회화 코스 (대본)', desc: '여러 장르의 드라마 대본을 읽고 해석해요. 자막 재생도 할 수 있어요.', href: `#/${langCode}/dramas` });
  }
  if (ADVANCED_LANGS.includes(langCode)) {
    opts.push({ id: 'news', icon: '📰', label: '고급 회화 코스 (뉴스)', desc: '뉴스 보도문을 읽고 해석한 뒤, 주요 단어를 따로 익혀요.', href: `#/${langCode}/advanced` });
  }
  return opts;
}

function renderCoursePicker(langCode) {
  const opts = courseOptions(langCode);
  if (!opts.length) return '';
  return `
    <div class="course-picker">
      <p class="cp-label">학습 모드 선택</p>
      <div class="cp-wheel-wrap">
        <div class="cp-band"></div>
        <div class="cp-wheel" id="cpWheel" tabindex="0" role="listbox" aria-label="학습 모드">
          <div class="cp-pad"></div>
          ${opts.map((o, i) => `<div class="cp-item" role="option" data-i="${i}"><span class="cp-item-icon">${o.icon}</span>${o.label}</div>`).join('')}
          <div class="cp-pad"></div>
        </div>
      </div>
      <p class="cp-desc" id="cpDesc"></p>
      <a class="cp-go" id="cpGo" href="${opts[0].href}">시작하기 →</a>
    </div>
  `;
}

function initCoursePicker(langCode) {
  const wheel = document.getElementById('cpWheel');
  if (!wheel) return;
  const opts = courseOptions(langCode);
  const items = [...wheel.querySelectorAll('.cp-item')];
  const desc = document.getElementById('cpDesc');
  const go = document.getElementById('cpGo');
  const bottom = document.getElementById('introStart'); // 페이지 아래 "학습 시작하기"도 선택을 따라감
  let selected = -1;

  const select = i => {
    if (i === selected) return;
    selected = i;
    items.forEach((el, j) => el.setAttribute('aria-selected', j === i ? 'true' : 'false'));
    desc.textContent = opts[i].desc;
    go.href = opts[i].href;
    if (bottom) {
      bottom.href = opts[i].href;
      bottom.innerHTML = `학습 시작하기<span class="intro-skip-sub">${opts[i].icon} ${opts[i].label}</span>`;
    }
    try { localStorage.setItem(COURSE_PICK_KEY, opts[i].id); } catch {}
  };

  // 휠처럼 보이도록 가운데에서 멀어질수록 기울이고 흐리게
  const update = () => {
    const pos = wheel.scrollTop / COURSE_PICK_ITEM_H;
    items.forEach((el, j) => {
      const d = Math.max(-2, Math.min(2, j - pos));
      el.style.transform = `rotateX(${-d * 28}deg) scale(${1 - Math.abs(d) * 0.08})`;
      el.style.opacity = String(1 - Math.min(1, Math.abs(d)) * 0.55);
    });
    select(Math.max(0, Math.min(items.length - 1, Math.round(pos))));
  };
  const scrollToItem = (i, smooth) => wheel.scrollTo({ top: i * COURSE_PICK_ITEM_H, behavior: smooth ? 'smooth' : 'auto' });

  wheel.addEventListener('scroll', update, { passive: true });
  items.forEach((el, i) => el.addEventListener('click', () => {
    if (i === selected) window.location.hash = opts[i].href;
    else scrollToItem(i, true);
  }));
  wheel.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); scrollToItem(Math.min(items.length - 1, selected + 1), true); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); scrollToItem(Math.max(0, selected - 1), true); }
    else if (e.key === 'Enter') { window.location.hash = opts[selected].href; }
  });

  let saved = null;
  try { saved = localStorage.getItem(COURSE_PICK_KEY); } catch {}
  const start = Math.max(0, opts.findIndex(o => o.id === saved));
  scrollToItem(start, false);
  update();
  select(start); // 스크롤 위치가 아직 반영되지 않은 경우 대비
}

// 중급 회화 코스(유형별 연습)가 준비된 언어 — data/{lang}/patterns.json 필요
const INTERMEDIATE_LANGS = ['zh', 'es', 'ja', 'fr', 'la'];
// 고급 회화 코스(뉴스 보도)가 준비된 언어 — data/{lang}/news.json 필요
const ADVANCED_LANGS = ['zh', 'es', 'ja', 'fr', 'la'];
// 중급·고급 코스 화면의 발음 표기 이름 (중국어만 병음)
const pronLabel = langCode => langCode === 'zh' ? '병음' : '발음';

// 유형별 연습 오디오 재생: 미리 생성한 mp3 클립을 우선 재생하고,
// 클립이 없거나 재생에 실패하면 브라우저 TTS(speakForeign)로 대체한다.
// (기기에 해당 언어 음성이 없으면 Web Speech API가 소리를 내지 못하기 때문)
// onEnd: 재생이 끝나면 호출 (다른 재생이 시작되거나 stop()되면 호출되지 않음)
const PatternAudio = {
  _audio: null,
  _token: 0,

  playUrl(url, fallbackText, onEnd, rate = 1) {
    const token = ++this._token;
    const done = () => { if (token === this._token && onEnd) onEnd(); };
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    if (!this._audio) this._audio = new Audio();
    const a = this._audio;
    a.pause();
    a.onended = done;
    a.src = url;
    a.defaultPlaybackRate = rate;
    a.playbackRate = rate;
    const p = a.play();
    if (p && p.catch) p.catch(() => {
      if (token !== this._token) return;
      if (fallbackText) speakForeign(fallbackText, done);
      else done();
    });
  },

  // 클립이 없을 때: 브라우저 TTS로 읽고 끝나면 onEnd
  speak(text, onEnd) {
    const token = ++this._token;
    if (this._audio) { this._audio.pause(); this._audio.onended = null; }
    speakForeign(text, () => { if (token === this._token && onEnd) onEnd(); });
  },

  // 재생 중인 클립의 속도 변경 (드라마 자막 재생 모드)
  setRate(rate) {
    if (this._audio) { this._audio.defaultPlaybackRate = rate; this._audio.playbackRate = rate; }
  },

  stop() {
    this._token++;
    if (this._audio) { this._audio.pause(); this._audio.onended = null; }
  },
};

// tools/gen_autoplay_audio.py 의 문구와 반드시 같아야 함 (다르면 브라우저 TTS로 대체)
const AUTOPLAY_PHRASES = {
  level: title => `${title} 상황입니다.`,
  next: title => `다음 레벨은 ${title} 상황입니다.`,
  listen: '회화를 들려드립니다. 듣고 이해해 보세요.',
  done: '모든 레벨의 회화를 마쳤습니다. 수고하셨습니다.',
};

// 사용자 제스처 안에서 <audio>를 깨우기 위한 0.1초 무음 WAV
const SILENT_WAV = (() => {
  const n = 800, buf = new Uint8Array(44 + n), dv = new DataView(buf.buffer);
  const str = (o, s) => [...s].forEach((c, i) => buf[o + i] = c.charCodeAt(0));
  str(0, 'RIFF'); dv.setUint32(4, 36 + n, true); str(8, 'WAVEfmt ');
  dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
  dv.setUint32(24, 8000, true); dv.setUint32(28, 8000, true); dv.setUint16(32, 1, true); dv.setUint16(34, 8, true);
  str(36, 'data'); dv.setUint32(40, n, true); buf.fill(128, 44);
  return 'data:audio/wav;base64,' + btoa(String.fromCharCode(...buf));
})();

// 문장 학습에 쓸 표현: 원문(첫 variant) + 나머지 중 무작위 1개 = 2개
// (원문은 마지막 '회화 듣기'에서도 쓰이므로 항상 포함)
const AUTOPLAY_VARIANTS_PER_LINE = 2;
function pickStudyVariants(conv) {
  const all = conv.variants && conv.variants.length ? conv.variants : [conv];
  const rest = all.slice(1).sort(() => Math.random() - 0.5);
  return [all[0], ...rest].slice(0, AUTOPLAY_VARIANTS_PER_LINE);
}

function findKoreanVoice() {
  const voices = window.speechSynthesis.getVoices();
  return voices.find(v => v.lang === 'ko-KR') || voices.find(v => v.lang.startsWith('ko')) || null;
}

// 재생 방식
//  - 기본: data/{lang}/audio/ 의 미리 만든 mp3를 하나의 <audio>로 이어 재생.
//    화면이 잠기거나 화면보호기가 떠도 계속 재생되고, 잠금 화면에 재생 컨트롤(Media Session)이 표시됨.
//    클립 끝에 무음 간격이 들어 있어 타이머 없이 'ended' 이벤트만으로 다음 클립으로 넘어감
//    (백그라운드에서는 타이머가 멈추거나 늦어질 수 있기 때문).
//  - 클립이 없는 문장은 Web Speech API로 대체 (이 경우 화면 잠금 시 멈출 수 있음).
const AutoPlay = {
  _session: 0,        // 증가할 때마다 이전 재생 루프가 무효화됨
  _paused: false,
  _resume: null,
  _skip: false,
  _interrupt: null,   // 현재 재생 중인 문장을 '끊김'으로 끝내는 함수
  _utterance: null,   // GC로 onend가 사라지는 Chrome 버그 방지용 참조
  _audio: null,
  _clipPlaying: false,
  _manifests: {},
  _manifest: null,
  _lang: null,
  _ui: null,
  _wakeLock: null,
  active: false,

  audio() {
    if (!this._audio) {
      this._audio = new Audio();
      this._audio.preload = 'auto';
    }
    return this._audio;
  },

  // 반드시 클릭 핸들러 안에서 동기적으로 호출 (iOS/모바일 자동재생 제한 해제)
  unlock() {
    const a = this.audio();
    a.src = SILENT_WAV;
    a.play().catch(() => {});
    if ('speechSynthesis' in window) window.speechSynthesis.speak(new SpeechSynthesisUtterance(''));
  },

  async _loadManifest(langCode) {
    if (langCode in this._manifests) return this._manifests[langCode];
    let m = null;
    try {
      const r = await fetch(`data/${langCode}/audio/manifest.json`);
      if (r.ok) m = await r.json();
    } catch {}
    this._manifests[langCode] = m;
    return m;
  },

  stop() {
    this._session++;
    this.active = false;
    this._paused = false;
    this._skip = false;
    if (this._interrupt) { const f = this._interrupt; this._interrupt = null; f(); }
    if (this._resume) { const r = this._resume; this._resume = null; r(); }
    if (this._audio) this._audio.pause();
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    if (this._wakeLock) { this._wakeLock.release().catch(() => {}); this._wakeLock = null; }
    this._clearMediaSession();
  },

  async _acquireWakeLock(session) {
    try {
      if (!('wakeLock' in navigator) || this._wakeLock) return;
      const lock = await navigator.wakeLock.request('screen');
      if (session === this._session && this.active) {
        this._wakeLock = lock;
        lock.addEventListener('release', () => { if (this._wakeLock === lock) this._wakeLock = null; });
      } else lock.release().catch(() => {});
    } catch {}
  },

  // ---- Media Session (잠금 화면 / 알림창 컨트롤) ----
  _setupMediaSession() {
    if (!('mediaSession' in navigator)) return;
    const ms = navigator.mediaSession;
    const set = (action, fn) => { try { ms.setActionHandler(action, fn); } catch {} };
    set('play', () => this.resume());
    set('pause', () => this.pause());
    set('nexttrack', () => this.skipLevel());
  },
  _clearMediaSession() {
    if (!('mediaSession' in navigator)) return;
    const ms = navigator.mediaSession;
    ['play', 'pause', 'nexttrack'].forEach(a => { try { ms.setActionHandler(a, null); } catch {} });
    ms.playbackState = 'none';
    ms.metadata = null;
  },
  _setMediaTitle(title) {
    if (!('mediaSession' in navigator) || typeof MediaMetadata === 'undefined') return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title,
      artist: `LearnLangs · ${LANGS[this._lang].nameKr} 자동재생 회화`,
      artwork: [{ src: 'images/Louis.png', type: 'image/png' }],
    });
    navigator.mediaSession.playbackState = this._paused ? 'paused' : 'playing';
  },

  // ---- 한 문장 재생 ----
  // role: 'A' | 'B' (외국어 화자) | 'ko' (한국어)
  async _say(session, text, role) {
    if (!text) return;
    const id = this._manifest && this._manifest[`${role}|${text}`];
    while (true) {
      await this._waitIfPaused(session);
      if (session !== this._session || this._skip) return;
      const finished = id ? await this._playClip(id, text, role) : await this._speak(text, role);
      this._interrupt = null;
      if (finished || session !== this._session || this._skip) return;
      // TTS가 일시정지로 끊긴 경우 → 재개 후 같은 문장을 다시 읽음
    }
  },

  _playClip(id, text, role) {
    return new Promise(resolve => {
      const a = this.audio();
      let done = false;
      let fellBack = false;
      const finish = ok => {
        if (done) return;
        done = true;
        this._clipPlaying = false;
        a.onended = a.onerror = null;
        resolve(ok);
      };
      // 로드 실패 시 'error' 이벤트와 play() 거부가 둘 다 올 수 있으므로 대체 재생은 한 번만
      const fallback = () => {
        if (done || fellBack) return;
        fellBack = true;
        a.onended = a.onerror = null;
        this._clipPlaying = false;
        a.pause();
        this._speak(text, role).then(finish);
      };
      a.onended = () => finish(true);
      a.onerror = fallback;
      this._interrupt = () => { a.pause(); finish(false); };
      this._clipPlaying = true;
      a.src = `data/${this._lang}/audio/${id}.mp3`;
      a.play().catch(err => {
        if (err.name === 'AbortError') return; // 일시정지·건너뛰기 등으로 중단됨
        fallback();                            // 재생 불가 → TTS로 대체
      });
    });
  },

  _speak(text, role) {
    if (!('speechSynthesis' in window)) return Promise.resolve(true);
    return new Promise(resolve => {
      let done = false;
      const finish = ok => { if (!done) { done = true; resolve(ok); } };
      const u = new SpeechSynthesisUtterance(text);
      if (role === 'ko') {
        u.lang = 'ko-KR';
        u.rate = 1.0;
        const kv = findKoreanVoice();
        if (kv) u.voice = kv;
      } else {
        const lang = LANGS[this._lang];
        u.lang = lang.ttsLang;
        u.rate = lang.ttsRate;
        if (!_ttsVoices[this._lang]) _ttsVoices[this._lang] = findVoice(this._lang);
        if (_ttsVoices[this._lang]) u.voice = _ttsVoices[this._lang];
        u.pitch = role === 'B' ? 1.15 : 0.95;
      }
      u.onend = () => finish(true);
      u.onerror = () => finish(true);
      this._utterance = u;
      this._interrupt = () => { finish(false); window.speechSynthesis.cancel(); };
      window.speechSynthesis.speak(u);
    });
  },

  // 문장 사이 간격. 오디오 클립에는 간격이 이미 들어 있으므로 타이머를 쓰지 않음.
  async _gap(session, ms) {
    if (!this._manifest) await new Promise(r => setTimeout(r, ms));
    await this._waitIfPaused(session);
  },

  async _waitIfPaused(session) {
    while (this._paused && session === this._session) {
      await new Promise(r => { this._resume = r; });
    }
  },

  pause() {
    if (!this.active || this._paused) return;
    this._paused = true;
    if (this._clipPlaying) this._audio.pause();          // 클립은 그 자리에서 멈췄다가 이어 재생
    else if (this._interrupt) this._interrupt();         // TTS는 끊고 재개 시 다시 읽음
    if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'paused';
    if (this._ui) this._ui.onPaused(true);
  },

  resume() {
    if (!this.active || !this._paused) return;
    this._paused = false;
    if (this._clipPlaying) this._audio.play().catch(() => {});
    if (this._resume) { const r = this._resume; this._resume = null; r(); }
    if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'playing';
    if (this._ui) this._ui.onPaused(false);
  },

  skipLevel() {
    if (!this.active || this._skipDisabled) return;
    this._skip = true;
    if (this._interrupt) this._interrupt();
    if (this._paused) this.resume();
  },

  async start(langCode, startLevel, ui) {
    this.stop();
    const session = this._session;
    // 다른 탭/창에서 재생 중이면 그쪽을 멈춤 (동시에 두 곳에서 재생되어 겹치지 않도록)
    if (AUTOPLAY_CHANNEL) AUTOPLAY_CHANNEL.postMessage('started');
    const alive = () => session === this._session;
    this.active = true;
    this._lang = langCode;
    // 다른 페이지로 이동해 정지된 뒤에는 (사라진) 화면을 갱신하지 않음
    ui = new Proxy(ui, { get: (t, k) => (...a) => { if (alive()) t[k](...a); } });
    this._ui = ui;
    this._acquireWakeLock(session);
    this._setupMediaSession();

    const total = await DataLoader.getTotal(langCode);
    const titles = await DataLoader.getTitles(langCode);
    this._manifest = await this._loadManifest(langCode);
    // 화면이 잠긴 뒤 네트워크가 느려져도 끊기지 않도록 모든 레벨 데이터를 미리 받아 둠
    const levels = {};
    await Promise.all(Array.from({ length: total }, (_, i) => i + 1).map(async n => {
      levels[n] = await DataLoader.loadLevel(langCode, n);
    }));
    if (!alive()) return;

    const ff = LANGS[langCode].foreignField;
    const pf = LANGS[langCode].pronField;
    const roleOf = speaker => (speaker === 'B' ? 'B' : 'A');
    const visited = new Set();

    let level = startLevel;
    this._skipDisabled = true;
    ui.onAnnounce(level, titles[level], 0, total);
    this._setMediaTitle(`레벨 ${level} · ${titles[level]}`);
    await this._say(session, AUTOPLAY_PHRASES.level(titles[level]), 'ko');

    while (alive()) {
      visited.add(level);
      this._skip = false;
      this._skipDisabled = false;
      const convs = levels[level].conversations || [];
      ui.onLevel(level, titles[level], visited.size, total);

      // 1) 문장별 외국어 → 한국어
      for (let i = 0; i < convs.length && alive() && !this._skip; i++) {
        const c = convs[i];
        const variants = pickStudyVariants(c);
        for (let v = 0; v < variants.length && alive() && !this._skip; v++) {
          const line = variants[v];
          ui.onLine({ phase: 'study', speaker: c.speaker, foreign: line[ff], pron: line[pf], korean: line.korean,
            index: i, count: convs.length, variant: v, variantCount: variants.length });
          await this._say(session, line[ff], roleOf(c.speaker));
          if (!alive() || this._skip) break;
          await this._gap(session, 350);
          ui.onKorean();
          await this._say(session, line.korean, 'ko');
          if (!alive() || this._skip) break;
          await this._gap(session, 700);
        }
      }

      // 2) 원문 대화 듣기
      if (alive() && !this._skip) {
        ui.onPhase('listen');
        await this._say(session, AUTOPLAY_PHRASES.listen, 'ko');
        await this._gap(session, 800);
        for (let i = 0; i < convs.length && alive() && !this._skip; i++) {
          const c = convs[i];
          const line = c.variants && c.variants.length ? c.variants[0] : c;
          ui.onLine({ phase: 'listen', speaker: c.speaker, foreign: line[ff], pron: line[pf], korean: line.korean,
            index: i, count: convs.length });
          await this._say(session, line[ff], roleOf(c.speaker));
          await this._gap(session, 600);
        }
      }
      if (!alive()) return;
      this._skip = false;
      this._skipDisabled = true;

      // 3) 다음 레벨 (방문하지 않은 레벨 중 랜덤)
      const remaining = [];
      for (let n = 1; n <= total; n++) if (!visited.has(n)) remaining.push(n);
      if (remaining.length === 0) {
        ui.onFinish(visited.size);
        this._setMediaTitle('모든 레벨 완료');
        await this._say(session, AUTOPLAY_PHRASES.done, 'ko');
        if (alive()) this.stop();
        return;
      }
      level = remaining[Math.floor(Math.random() * remaining.length)];
      ui.onAnnounce(level, titles[level], visited.size, total);
      this._setMediaTitle(`레벨 ${level} · ${titles[level]}`);
      await this._gap(session, 800);
      await this._say(session, AUTOPLAY_PHRASES.next(titles[level]), 'ko');
      await this._gap(session, 800);
    }
  },
};

// 한 번에 한 곳에서만 재생: 다른 탭/창에서 재생을 시작하면 이 탭의 재생은 멈춤
const AUTOPLAY_CHANNEL = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('learnlangs-autoplay') : null;
if (AUTOPLAY_CHANNEL) {
  AUTOPLAY_CHANNEL.onmessage = e => {
    if (e.data === 'started' && AutoPlay.active) {
      if (AutoPlay._ui) AutoPlay._ui.onStoppedElsewhere(); // stop() 이후엔 ui 호출이 무시되므로 먼저 호출
      AutoPlay.stop();
    }
  };
}
// 탭을 닫거나 페이지를 떠나면 재생 종료 (화면 잠금·백그라운드 전환은 계속 재생)
window.addEventListener('pagehide', () => AutoPlay.stop());

// 화면이 다시 켜지면 화면 꺼짐 방지(Wake Lock)를 다시 요청 (브라우저가 숨김 시 자동 해제함)
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && AutoPlay.active) AutoPlay._acquireWakeLock(AutoPlay._session);
});

async function renderAutoPlay(langCode) {
  hideLessonBg();
  const app = document.getElementById('app');
  const lang = LANGS[langCode];
  const titles = await DataLoader.getTitles(langCode);
  const total = await DataLoader.getTotal(langCode);

  const levelsHTML = Array.from({ length: total }, (_, i) => i + 1).map(n => `
    <button class="ap-level" data-level="${n}">
      <span class="ap-level-num">${n}</span>
      <span class="ap-level-title">${titles[n]}</span>
    </button>
  `).join('');

  app.innerHTML = `
    <div class="ap-page">
      <a href="#/${langCode}" class="back-link">← ${lang.nameKr} 홈</a>
      <h1 class="ap-title">🎧 초급 자동 재생 회화</h1>
      <div class="ap-select">
        <p class="ap-desc">시작할 레벨을 고르세요. 그 레벨부터 아직 듣지 않은 레벨을 무작위로 이어서 재생합니다.
          각 문장을 ${lang.nameKr} → 한국어 순으로 읽어 준 뒤, 마지막에 원문 대화를 들려드립니다.
          화면이 꺼지거나 잠겨도 계속 재생되며, 잠금 화면에서 일시정지·다음 레벨을 조작할 수 있습니다.</p>
        <div class="ap-levels">${levelsHTML}</div>
      </div>
      <div class="ap-player" hidden>
        <div class="ap-status">
          <span class="ap-status-level"></span>
          <span class="ap-status-count"></span>
        </div>
        <div class="ap-phase"></div>
        <div class="ap-card">
          <span class="ap-speaker"></span>
          <p class="ap-foreign"></p>
          <p class="ap-pron"></p>
          <p class="ap-korean"></p>
        </div>
        <div class="ap-progress"><div class="ap-progress-fill"></div></div>
        <div class="ap-controls">
          <button class="ap-btn ap-btn-pause">⏸ 일시정지</button>
          <button class="ap-btn ap-btn-skip">⏭ 다음 레벨</button>
          <button class="ap-btn ap-btn-stop">⏹ 그만하기</button>
        </div>
      </div>
    </div>
  `;

  const $ = sel => app.querySelector(sel);
  const selectEl = $('.ap-select');
  const playerEl = $('.ap-player');
  const pauseBtn = $('.ap-btn-pause');
  const skipBtn = $('.ap-btn-skip');

  const showCard = (speaker, foreign, pron, korean) => {
    $('.ap-speaker').textContent = speaker || '';
    $('.ap-speaker').className = 'ap-speaker' + (speaker ? ` ap-speaker-${speaker}` : '');
    $('.ap-foreign').textContent = foreign || '';
    $('.ap-pron').textContent = pron || '';
    $('.ap-korean').textContent = korean || '';
    $('.ap-korean').classList.remove('ap-korean-show');
  };

  const ui = {
    onAnnounce(level, title, done, totalLv) {
      $('.ap-status-level').textContent = `다음: 레벨 ${level}`;
      $('.ap-status-count').textContent = `${done} / ${totalLv} 레벨 완료`;
      $('.ap-phase').textContent = '다음 상황 안내';
      showCard('', title, '', '');
      $('.ap-progress-fill').style.width = '0%';
      skipBtn.disabled = true;
    },
    onLevel(level, title, nth, totalLv) {
      $('.ap-status-level').textContent = `레벨 ${level} · ${title}`;
      $('.ap-status-count').textContent = `${nth} / ${totalLv}번째 레벨`;
      skipBtn.disabled = false;
    },
    onPhase(phase) {
      if (phase === 'listen') {
        $('.ap-phase').textContent = '회화 듣기 — 듣고 이해해 보세요';
        showCard('', '🎧', '', '');
      }
    },
    onLine(info) {
      if (info.phase === 'study') {
        $('.ap-phase').textContent = `문장 학습 ${info.index + 1} / ${info.count}` +
          (info.variantCount > 1 ? ` · 표현 ${info.variant + 1} / ${info.variantCount}` : '');
        showCard(info.speaker, info.foreign, info.pron, info.korean);
        const step = info.index * info.variantCount + info.variant + 1;
        $('.ap-progress-fill').style.width = `${(step / (info.count * info.variantCount)) * 100}%`;
      } else {
        $('.ap-phase').textContent = `회화 듣기 ${info.index + 1} / ${info.count}`;
        showCard(info.speaker, info.foreign, '', '');
        $('.ap-progress-fill').style.width = `${((info.index + 1) / info.count) * 100}%`;
      }
    },
    onPaused(paused) {
      pauseBtn.textContent = paused ? '▶ 계속 듣기' : '⏸ 일시정지';
    },
    onKorean() {
      $('.ap-korean').classList.add('ap-korean-show');
    },
    onStoppedElsewhere() {
      playerEl.hidden = true;
      selectEl.hidden = false;
      $('.ap-desc').textContent = '다른 탭(창)에서 자동재생을 시작해서 이곳의 재생을 멈췄습니다. 레벨을 고르면 여기서 다시 시작합니다.';
    },
    onFinish(count) {
      $('.ap-status-level').textContent = '🎉 모든 레벨 완료';
      $('.ap-status-count').textContent = `${count}개 레벨`;
      $('.ap-phase').textContent = '수고하셨습니다!';
      showCard('', '🎉', '', '');
      pauseBtn.disabled = true;
      skipBtn.disabled = true;
    },
  };

  const backToSelect = () => {
    AutoPlay.stop();
    playerEl.hidden = true;
    selectEl.hidden = false;
  };

  app.querySelectorAll('.ap-level').forEach(btn => {
    btn.addEventListener('click', () => {
      // 모바일 자동재생 제한: 사용자 제스처 안에서 오디오를 한 번 깨워 둠
      AutoPlay.unlock();
      selectEl.hidden = true;
      playerEl.hidden = false;
      pauseBtn.disabled = false;
      pauseBtn.textContent = '⏸ 일시정지';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      AutoPlay.start(langCode, parseInt(btn.dataset.level), ui).then(() => {
        if (!AutoPlay.active) pauseBtn.disabled = true;
      });
    });
  });

  pauseBtn.addEventListener('click', () => {
    if (AutoPlay._paused) AutoPlay.resume();
    else AutoPlay.pause();
  });
  skipBtn.addEventListener('click', () => AutoPlay.skipLevel());
  $('.ap-btn-stop').addEventListener('click', backToSelect);

}

// ------------------------------------------------------------
// renderVocab() — Vocabulary practice page (all levels)
// ------------------------------------------------------------
// 한글 초성 추출 (14개 기본 자음으로 매핑)
const CHOSUNG_LIST = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const CHOSUNG_MAP = {'ㄱ':'ㄱ','ㄲ':'ㄱ','ㄴ':'ㄴ','ㄷ':'ㄷ','ㄸ':'ㄷ','ㄹ':'ㄹ','ㅁ':'ㅁ','ㅂ':'ㅂ','ㅃ':'ㅂ','ㅅ':'ㅅ','ㅆ':'ㅅ','ㅇ':'ㅇ','ㅈ':'ㅈ','ㅉ':'ㅈ','ㅊ':'ㅊ','ㅋ':'ㅋ','ㅌ':'ㅌ','ㅍ':'ㅍ','ㅎ':'ㅎ'};
const JAUM_14 = ['ㄱ','ㄴ','ㄷ','ㄹ','ㅁ','ㅂ','ㅅ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];

function getChosung(ch) {
  const code = ch.charCodeAt(0);
  if (code >= 0xAC00 && code <= 0xD7A3) {
    const idx = Math.floor((code - 0xAC00) / 588);
    return CHOSUNG_MAP[CHOSUNG_LIST[idx]] || 'ㅎ';
  }
  return 'ㅎ';
}

// vocab 데이터 캐시 (언어별)
let _vocabCache = {};

async function loadVocabData(langCode) {
  if (_vocabCache[langCode]) return _vocabCache[langCode];
  const lang = LANGS[langCode];
  let allVocab = [];
  try {
    const resp = await fetch(`data/${langCode}/vocab.json`);
    if (resp.ok) {
      const vocabData = await resp.json();
      allVocab = vocabData.map(v => ({
        foreign: v[lang.foreignField],
        korean: v.korean
      }));
    }
  } catch (e) {}

  if (allVocab.length === 0) {
    const meta = await DataLoader.loadMeta(langCode);
    for (let i = 1; i <= meta.totalLevels; i++) {
      try {
        const data = await DataLoader.loadLevel(langCode, i);
        if (data && data.vocabulary) {
          data.vocabulary.forEach(v => {
            allVocab.push({ foreign: v[lang.foreignField], korean: v.korean });
          });
        }
      } catch (e) {}
    }
  }

  allVocab.sort((a, b) => a.korean.localeCompare(b.korean, 'ko'));

  // Group by chosung
  const groups = {};
  JAUM_14.forEach(j => groups[j] = []);
  allVocab.forEach(v => {
    const j = getChosung(v.korean.charAt(0));
    groups[j].push(v);
  });

  _vocabCache[langCode] = { all: allVocab, groups };
  return _vocabCache[langCode];
}

async function renderVocab(jaum) {
  hideLessonBg();
  const app = document.getElementById('app');
  const lang = getLang();
  const data = await loadVocabData(currentLang);
  const vocabList = data.groups[jaum] || [];

  // Consonant nav
  const navHTML = JAUM_14.map(j => {
    const cls = j === jaum ? 'vocab-jaum active' : 'vocab-jaum';
    return `<a class="${cls}" href="#/${currentLang}/vocab/${encodeURIComponent(j)}">${j}</a>`;
  }).join('');

  const topBar = `<div class="vocab-bar">
    <a class="vocab-back-btn" href="#/${currentLang}/levels">학습 페이지로</a>
    <div class="auto-tts-toggle">
      <label class="tts-switch">
        <input type="checkbox" class="vocabAutoTTS" ${_autoTTS ? 'checked' : ''}>
        <span class="tts-slider"></span>
      </label>
      <span class="auto-tts-label vocabTTSLabel">자동음성 ${_autoTTS ? 'ON' : 'OFF'}</span>
    </div>
  </div>`;

  app.innerHTML = `
    <div class="vocab-page">
      ${topBar}
      ${randomPhotoHTML()}
      <div class="vocab-jaum-nav">${navHTML}</div>
      <div class="vocab-grid"></div>
      <div class="vocab-jaum-nav">${navHTML}</div>
      ${topBar}
    </div>
  `;

  const grid = app.querySelector('.vocab-grid');
  const frag = document.createDocumentFragment();
  vocabList.forEach((v, idx) => {
    const tmp = document.createElement('div');
    tmp.innerHTML = `<div class="vocab-card" data-idx="${idx}">
      <div class="vocab-card-inner">
        <div class="vocab-card-front">
          <span class="vocab-korean">${v.korean}</span>
        </div>
        <div class="vocab-card-back" data-foreign="${v.foreign.replace(/"/g, '&quot;')}">
          <span class="vocab-foreign">${v.foreign}</span>
        </div>
      </div>
    </div>`;
    const card = tmp.firstElementChild;
    card.addEventListener('click', () => {
      const wasFlipped = card.classList.contains('flipped');
      card.classList.toggle('flipped');
      if (!wasFlipped && _autoTTS) {
        const backEl = card.querySelector('.vocab-card-back');
        const text = backEl ? backEl.getAttribute('data-foreign') : '';
        if (text) speakForeign(text);
      }
    });
    frag.appendChild(card);
  });
  grid.appendChild(frag);

  // AutoTTS toggles (top + bottom)
  app.querySelectorAll('.vocabAutoTTS').forEach(sw => {
    sw.addEventListener('change', (e) => {
      setAutoTTS(e.target.checked);
      app.querySelectorAll('.vocabAutoTTS').forEach(s => s.checked = _autoTTS);
      app.querySelectorAll('.vocabTTSLabel').forEach(l => l.textContent = '자동음성 ' + (_autoTTS ? 'ON' : 'OFF'));
    });
  });
}

// ------------------------------------------------------------
// renderHome() — Level grid (language-aware)
// ------------------------------------------------------------
// ------------------------------------------------------------
// 중급 회화 코스 — 유형별 연습
// 하나의 문장 유형(패턴)을 다양한 단어로 변형하며 연습한다.
// 데이터: data/{lang}/patterns.json (foreign/pron/korean 공통 필드)
// ------------------------------------------------------------
async function renderIntermediate(langCode) {
  hideLessonBg();
  const app = document.getElementById('app');
  const lang = LANGS[langCode];

  if (!INTERMEDIATE_LANGS.includes(langCode)) {
    app.innerHTML = `
      <div class="pattern-page">
        <a class="alpha-back" href="#/${langCode}">← 돌아가기</a>
        <p>아직 준비 중인 코스입니다.</p>
      </div>
    `;
    return;
  }

  const data = await DataLoader.loadPatterns(langCode);
  const patterns = data.patterns;
  const completedCount = patterns.filter(p => PatternProgress.isCompleted(langCode, p.id)).length;

  const cardsHTML = patterns.map(p => {
    const done = PatternProgress.isCompleted(langCode, p.id);
    return `
      <a class="pattern-card ${done ? 'pattern-card-done' : ''}" href="#/${langCode}/pattern/${p.id}">
        <span class="pattern-card-icon">${p.icon}</span>
        <span class="pattern-card-body">
          <span class="pattern-card-pattern">${p.pattern}</span>
          <span class="pattern-card-korean">${p.korean}</span>
        </span>
        ${done ? '<span class="pattern-card-badge">✓ 완료</span>' : '<span class="pattern-card-count">' + p.examples.length + '문장</span>'}
      </a>
    `;
  }).join('');

  app.innerHTML = `
    <div class="pattern-page">
      <a class="vocab-back-btn" href="#/${langCode}">← ${lang.nameKr} 홈으로</a>
      <div class="pattern-course-header">
        <h1 class="pattern-course-title">🧩 중급 회화 코스 <span class="course-kind">유형별</span></h1>
        <p class="pattern-course-sub">${data.title} — ${data.description}</p>
      </div>
      ${renderProgressBar(completedCount, patterns.length, `${completedCount} / ${patterns.length} 유형 완료`)}
      <div class="pattern-list">
        ${cardsHTML}
      </div>
      <a class="course-cross-link" href="#/${langCode}/dramas">🎬 익힌 유형을 드라마 대본에서 확인해 보세요 — 중급 회화 코스(대본) →</a>
    </div>
  `;
}

// 중급 회화 코스(대본): 작품(시리즈) 목록 → 에피소드
async function renderDramaCourse(langCode) {
  hideLessonBg();
  const app = document.getElementById('app');
  const lang = LANGS[langCode];

  const data = INTERMEDIATE_LANGS.includes(langCode) ? await DataLoader.loadDramas(langCode) : null;
  if (!data) {
    app.innerHTML = `
      <div class="pattern-page">
        <a class="alpha-back" href="#/${langCode}">← 돌아가기</a>
        <p>아직 준비 중인 코스입니다.</p>
      </div>
    `;
    return;
  }

  const allEps = data.series.flatMap(s => s.episodes.map(e => ({ s, e })));
  const totalDone = allEps.filter(({ s, e }) => DramaProgress.isCompleted(langCode, dramaDoneKey(s, e))).length;
  // 처음 펼쳐 둘 작품: 아직 다 끝내지 않은 첫 작품
  const openId = (data.series.find(s => s.episodes.some(e => !DramaProgress.isCompleted(langCode, dramaDoneKey(s, e)))) || data.series[0]).id;

  const seriesHTML = data.series.map(s => {
    const done = s.episodes.filter(e => DramaProgress.isCompleted(langCode, dramaDoneKey(s, e))).length;
    const cast = s.characters.map(c => c.icon).join('');
    const epCards = s.episodes.map(e => {
      const epDone = DramaProgress.isCompleted(langCode, dramaDoneKey(s, e));
      const lineCount = e.lines.filter(l => l.foreign).length;
      return `
        <a class="pattern-card ${epDone ? 'pattern-card-done' : ''}" href="${dramaHref(langCode, s, e)}">
          <span class="pattern-card-icon">${e.icon}</span>
          <span class="pattern-card-body">
            <span class="pattern-card-pattern">${e.title}</span>
            <span class="pattern-card-korean">${e.korean}</span>
          </span>
          ${epDone ? '<span class="pattern-card-badge">✓ 완료</span>' : '<span class="pattern-card-count">대사 ' + lineCount + '줄</span>'}
        </a>
      `;
    }).join('');
    return `
      <details class="series-card card-game" ${s.id === openId ? 'open' : ''}>
        <summary class="series-summary">
          <span class="series-icon">${s.icon}</span>
          <span class="series-body">
            <span class="series-title">${s.title} <span class="series-genre">${s.genre}</span></span>
            <span class="series-sub">${s.pron} · ${s.korean}</span>
            <span class="series-meta">${cast} · 전 ${s.episodes.length}화 · ${done}화 완료</span>
          </span>
          <span class="series-chevron">▾</span>
        </summary>
        <p class="series-desc">${s.description}</p>
        <a class="dw-entry-btn" href="${dramaHref(langCode, s, s.episodes[0], true)}">🎬 자막 보며 1화부터 자동 재생<span>대사가 자막과 함께 이어서 재생되고, 다음 화로 자동으로 넘어가요</span></a>
        <div class="pattern-list">${epCards}</div>
      </details>
    `;
  }).join('');

  app.innerHTML = `
    <div class="pattern-page">
      <a class="vocab-back-btn" href="#/${langCode}">← ${lang.nameKr} 홈으로</a>
      <div class="pattern-course-header">
        <h1 class="pattern-course-title">🎬 중급 회화 코스 <span class="course-kind">대본</span></h1>
        <p class="pattern-course-sub">${data.description}</p>
      </div>
      <p class="course-step-tip">💡 <a href="#/${langCode}/intermediate">중급 회화 코스(유형별)</a>를 먼저 연습하면 대본이 훨씬 잘 읽혀요.</p>
      ${renderProgressBar(totalDone, allEps.length, `${totalDone} / ${allEps.length} 화 완료 · 작품 ${data.series.length}편`)}
      <div class="series-list">${seriesHTML}</div>
    </div>
  `;
}

async function renderPatternDrill(langCode, patternId) {
  hideLessonBg();
  const app = document.getElementById('app');
  const lang = LANGS[langCode];

  let data = null;
  if (INTERMEDIATE_LANGS.includes(langCode)) {
    data = await DataLoader.loadPatterns(langCode);
  }
  const pattern = data && data.patterns.find(p => p.id === patternId);
  if (!pattern) {
    app.innerHTML = `
      <div class="pattern-page">
        <a class="alpha-back" href="#/${langCode}/intermediate">← 돌아가기</a>
        <p>해당 유형을 찾을 수 없습니다.</p>
      </div>
    `;
    return;
  }

  const examples = pattern.examples;
  const nextPattern = data.patterns.find(p => p.id === patternId + 1) || null;
  const manifest = await DataLoader.loadPatternManifest(langCode);
  let idx = 0;
  let revealed = false;
  let finished = false;

  // mp3 클립 우선, 없으면 브라우저 TTS (레슨과 같은 50ms 지연으로 렌더 직후 끊김 방지)
  const clipUrl = t => (manifest && manifest[t]) ? `data/${langCode}/pattern-audio/${manifest[t]}.mp3` : '';
  const audioBtn = t => `<button class="tts-btn" data-tts="${t.replace(/"/g, '&quot;')}"${clipUrl(t) ? ` data-clip="${clipUrl(t)}"` : ''} title="발음 듣기">🔊</button>`;
  const playExample = t => {
    const url = clipUrl(t);
    if (url) PatternAudio.playUrl(url, t);
    else setTimeout(() => speakForeign(t), 50);
  };

  const headerHTML = `
    <a class="vocab-back-btn" href="#/${langCode}/intermediate">← 유형 목록으로</a>
    <div class="pattern-drill-header card-game">
      <div class="pattern-drill-icon">${pattern.icon}</div>
      <h1 class="pattern-drill-pattern">${pattern.pattern}</h1>
      <p class="pattern-drill-pinyin">${pattern.pron || pattern.pinyin}</p>
      <p class="pattern-drill-korean">${pattern.korean}</p>
      <p class="pattern-drill-explanation">${pattern.explanation}</p>
      <div class="pattern-drill-structure">${pattern.structure}</div>
    </div>
  `;

  function render() {
    if (finished) {
      PatternProgress.complete(langCode, pattern.id);
      const listHTML = examples.map(ex => `
        <div class="pattern-review-row">
          <span class="pattern-review-foreign">${ex.foreign} ${audioBtn(ex.foreign)}</span>
          <span class="pattern-review-pron">${ex.pron}</span>
          <span class="pattern-review-korean">${ex.korean}</span>
        </div>
      `).join('');
      app.innerHTML = `
        <div class="pattern-page">
          ${headerHTML}
          <div class="pattern-done-banner card-game">
            <div class="pattern-done-emoji">🎉</div>
            <h2 class="pattern-done-title">이 유형을 모두 연습했어요!</h2>
            <p class="pattern-done-sub">${examples.length}개의 변형 문장을 복습해 보세요.</p>
          </div>
          <div class="pattern-review-list">${listHTML}</div>
          <div class="pattern-drill-actions">
            <a class="btn-game btn-primary" href="#/${langCode}/intermediate">유형 목록으로</a>
            ${nextPattern ? `<a class="btn-game btn-success" href="#/${langCode}/pattern/${nextPattern.id}">다음 유형: ${nextPattern.pattern} →</a>` : ''}
          </div>
        </div>
      `;
      createConfetti();
      return;
    }

    const ex = examples[idx];
    const isLast = idx === examples.length - 1;

    const cardHTML = revealed
      ? `
        <div class="pattern-drill-card card-game">
          <p class="pattern-drill-step">변형 ${idx + 1} / ${examples.length}</p>
          <p class="pattern-drill-prompt">${ex.korean}</p>
          <div class="pattern-drill-answer">
            <p class="pattern-drill-foreign">${ex.foreign} ${audioBtn(ex.foreign)}</p>
            <p class="pattern-drill-pron">${ex.pron}</p>
          </div>
          <button class="btn-game btn-success pattern-next-btn" id="patternNextBtn">
            ${isLast ? '연습 완료 🎉' : '다음 변형 →'}
          </button>
        </div>
      `
      : `
        <div class="pattern-drill-card card-game">
          <p class="pattern-drill-step">변형 ${idx + 1} / ${examples.length}</p>
          <p class="pattern-drill-prompt">${ex.korean}</p>
          <p class="pattern-drill-hint">🗣️ 위 문장을 ${lang.nameKr}로 말해 보세요</p>
          <button class="btn-game btn-primary pattern-reveal-btn" id="patternRevealBtn">표현 확인</button>
        </div>
      `;

    app.innerHTML = `
      <div class="pattern-page">
        ${headerHTML}
        ${renderProgressBar(idx + (revealed ? 1 : 0), examples.length, `연습 진행: ${idx + (revealed ? 1 : 0)} / ${examples.length}`)}
        ${cardHTML}
      </div>
    `;

    const revealBtn = document.getElementById('patternRevealBtn');
    if (revealBtn) {
      revealBtn.addEventListener('click', () => {
        revealed = true;
        render();
        playExample(examples[idx].foreign);
      });
    }

    const nextBtn = document.getElementById('patternNextBtn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (isLast) {
          finished = true;
        } else {
          idx += 1;
          revealed = false;
        }
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  render();
}

// ------------------------------------------------------------
// 중급 회화 코스 2단계 — 드라마 대본 읽기
// 대본(외국어만)을 읽고 해석해 본 뒤 줄별/전체로 병음·해석을 확인,
// 배역별 목소리로 전체 듣기, 핵심 표현 정리, 내용 이해 문제로 마무리한다.
// 데이터: data/{lang}/dramas.json, 오디오: data/{lang}/drama-audio/ (tools/gen_drama_audio.py)
// ------------------------------------------------------------
const DRAMA_EXPR_SPEAKER = '_expr'; // tools/gen_drama_audio.py 의 EXPR_SPEAKER와 같아야 함
const DRAMA_VIEW_KEY = 'learnLangs_dramaView';

// 시리즈·에피소드 찾기. next: 같은 시리즈 다음 화, 마지막 화면 다음 작품의 1화
function findDramaEpisode(data, seriesId, epId) {
  if (!data) return null;
  const si = data.series.findIndex(s => s.id === seriesId);
  if (si < 0) return null;
  const series = data.series[si];
  const ep = series.episodes.find(e => e.id === epId);
  if (!ep) return null;
  let next = null;
  const n = series.episodes.find(e => e.id === epId + 1);
  if (n) next = { series, ep: n, label: `다음 화: ${n.korean}` };
  else if (data.series[si + 1]) {
    const ns = data.series[si + 1];
    next = { series: ns, ep: ns.episodes[0], label: `다음 작품: ${ns.title} ${ns.episodes[0].korean}` };
  }
  return { series, ep, next };
}
const dramaHref = (langCode, series, ep, watch) => `#/${langCode}/drama/${series.id}/${ep.id}${watch ? '/watch' : ''}`;
const dramaDoneKey = (series, ep) => `${series.id}:${ep.id}`;

async function renderDramaEpisode(langCode, seriesId, epId) {
  hideLessonBg();
  const app = document.getElementById('app');
  const lang = LANGS[langCode];

  const data = INTERMEDIATE_LANGS.includes(langCode) ? await DataLoader.loadDramas(langCode) : null;
  const found = findDramaEpisode(data, seriesId, epId);
  const ep = found && found.ep;
  if (!ep) {
    app.innerHTML = `
      <div class="pattern-page">
        <a class="alpha-back" href="#/${langCode}/dramas">← 돌아가기</a>
        <p>해당 에피소드를 찾을 수 없습니다.</p>
      </div>
    `;
    return;
  }

  const manifest = await DataLoader.loadDramaManifest(langCode);
  const { series, next: nextEp } = found;
  const chars = Object.fromEntries(series.characters.map(c => [c.id, c]));
  const lines = ep.lines;
  const attr = t => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

  const clipUrl = (speaker, text) => {
    const id = manifest && manifest[`${speaker}|${text}`];
    return id ? `data/${langCode}/drama-audio/${id}.mp3` : '';
  };
  const audioBtn = (speaker, text) => {
    const url = clipUrl(speaker, text);
    return `<button class="tts-btn" data-tts="${attr(text)}"${url ? ` data-clip="${url}"` : ''} title="발음 듣기">🔊</button>`;
  };

  // 보기 설정 (병음/해석 전체 표시) — 기본은 둘 다 숨김: 먼저 스스로 읽고 해석해 보기
  let view = { pron: false, korean: false };
  try { view = { ...view, ...JSON.parse(localStorage.getItem(DRAMA_VIEW_KEY) || '{}') }; } catch {}

  const castIds = [...new Set(lines.filter(l => l.speaker).map(l => l.speaker))];
  const castHTML = castIds.map(id => {
    const c = chars[id];
    return c ? `<span class="drama-cast-chip" title="${attr(c.desc)}">${c.icon} ${c.name}<small>${c.korean} · ${c.desc}</small></span>` : '';
  }).join('');

  const scriptHTML = lines.map((l, i) => {
    if (!l.foreign) return `<p class="drama-direction">🎬 ${l.direction}</p>`;
    const c = chars[l.speaker] || { icon: '🗣️', name: l.speaker, korean: '' };
    return `
      <div class="drama-line" data-idx="${i}">
        <div class="drama-speaker">
          <span class="drama-speaker-icon">${c.icon}</span>
          <span class="drama-speaker-name">${c.name}</span>
          <span class="drama-speaker-kr">${c.korean}</span>
        </div>
        <div class="drama-bubble">
          <p class="drama-foreign">${l.foreign} ${audioBtn(l.speaker, l.foreign)}</p>
          <p class="drama-pron">${l.pron}</p>
          <p class="drama-korean">${l.korean}</p>
          <button class="drama-reveal-btn" data-idx="${i}">해석 보기</button>
        </div>
      </div>
    `;
  }).join('');

  const exprHTML = (ep.expressions || []).map(ex => `
    <div class="pattern-review-row">
      <span class="pattern-review-foreign">${ex.foreign} ${audioBtn(DRAMA_EXPR_SPEAKER, ex.foreign)}</span>
      <span class="pattern-review-pron">${ex.pron}</span>
      <span class="drama-expr-korean">${ex.korean}</span>
      ${ex.note ? `<span class="pattern-review-korean">${ex.note}</span>` : ''}
    </div>
  `).join('');

  const questions = ep.questions || [];
  const quizHTML = questions.map((q, qi) => `
    <div class="drama-q card-game" data-q="${qi}">
      <p class="drama-q-text">Q${qi + 1}. ${q.q}</p>
      <div class="drama-q-options">
        ${q.options.map((o, oi) => `<button class="drama-opt" data-q="${qi}" data-o="${oi}">${o}</button>`).join('')}
      </div>
    </div>
  `).join('');

  app.innerHTML = `
    <div class="pattern-page drama-page">
      <a class="vocab-back-btn" href="#/${langCode}/dramas">← 작품 목록으로</a>
      <div class="pattern-drill-header card-game">
        <p class="drama-series">${series.title} · ${series.korean}</p>
        <div class="pattern-drill-icon">${ep.icon}</div>
        <h1 class="pattern-drill-pattern">${ep.title}</h1>
        <p class="pattern-drill-pinyin">${ep.titlePron}</p>
        <p class="pattern-drill-korean">${ep.korean}</p>
        <p class="pattern-drill-explanation">${ep.summary}</p>
        <div class="drama-cast">${castHTML}</div>
      </div>

      <a class="dw-entry-btn" href="${dramaHref(langCode, series, ep, true)}">🎬 자막 보며 자동 재생<span>대본을 처음부터 끝까지 자막과 함께 들어요</span></a>

      <h2 class="drama-section-title">📜 대본 읽기</h2>
      <p class="drama-guide">먼저 ${lang.nameKr}만 보고 뜻을 생각해 보세요. 각 대사의 <b>해석 보기</b>로 발음과 해석을 확인할 수 있어요.</p>
      <div class="drama-toolbar">
        <button class="btn-game btn-primary drama-play-btn" id="dramaPlayAll">▶ 전체 듣기</button>
        <label class="drama-toggle"><input type="checkbox" id="dramaShowPron" ${view.pron ? 'checked' : ''}> ${pronLabel(langCode)} 모두 보기</label>
        <label class="drama-toggle"><input type="checkbox" id="dramaShowKorean" ${view.korean ? 'checked' : ''}> 해석 모두 보기</label>
      </div>
      <div class="drama-script ${view.pron ? 'show-pron' : ''} ${view.korean ? 'show-korean' : ''}" id="dramaScript">
        ${scriptHTML}
      </div>

      ${exprHTML ? `
      <h2 class="drama-section-title">🔑 핵심 표현</h2>
      <div class="pattern-review-list">${exprHTML}</div>` : ''}

      ${quizHTML ? `
      <h2 class="drama-section-title">✅ 내용 이해 확인</h2>
      <div class="drama-quiz">${quizHTML}</div>` : ''}
      <div id="dramaResult"></div>

      <div class="pattern-drill-actions drama-bottom-actions" id="dramaNav">
        <a class="btn-game btn-primary" href="#/${langCode}/dramas">작품 목록으로</a>
        ${nextEp ? `<a class="btn-game btn-success" href="${dramaHref(langCode, nextEp.series, nextEp.ep)}">${nextEp.label} →</a>` : ''}
      </div>
    </div>
  `;

  const scriptEl = document.getElementById('dramaScript');
  const playBtn = document.getElementById('dramaPlayAll');

  // ── 병음/해석 전체 보기 토글
  const saveView = () => { try { localStorage.setItem(DRAMA_VIEW_KEY, JSON.stringify(view)); } catch {} };
  document.getElementById('dramaShowPron').addEventListener('change', e => {
    view.pron = e.target.checked; scriptEl.classList.toggle('show-pron', view.pron); saveView();
  });
  document.getElementById('dramaShowKorean').addEventListener('change', e => {
    view.korean = e.target.checked; scriptEl.classList.toggle('show-korean', view.korean); saveView();
  });

  // ── 전체 듣기: 대사를 배역별 클립으로 차례로 재생하며 현재 줄 강조
  let chain = 0;      // 0이면 정지 상태. 재생할 때마다 증가해 이전 체인을 무효화
  const highlight = i => {
    scriptEl.querySelectorAll('.drama-line.playing').forEach(el => el.classList.remove('playing'));
    if (i == null) return;
    const el = scriptEl.querySelector(`.drama-line[data-idx="${i}"]`);
    if (el) { el.classList.add('playing'); el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  };
  const stopAll = () => {
    if (!chain) return;
    chain = 0;
    PatternAudio.stop();
    highlight(null);
    playBtn.textContent = '▶ 전체 듣기';
  };
  const playFrom = (i, myChain) => {
    if (myChain !== chain || !scriptEl.isConnected) return;
    while (i < lines.length && !lines[i].foreign) i++;
    if (i >= lines.length) { stopAll(); return; }
    highlight(i);
    const l = lines[i];
    const next = () => setTimeout(() => playFrom(i + 1, myChain), 450);
    const url = clipUrl(l.speaker, l.foreign);
    if (url) PatternAudio.playUrl(url, l.foreign, next);
    else PatternAudio.speak(l.foreign, next);
  };
  playBtn.addEventListener('click', () => {
    if (chain) { stopAll(); return; }
    chain = Date.now();
    playBtn.textContent = '■ 정지';
    playFrom(0, chain);
  });

  // ── 줄별 해석 보기 / 개별 듣기(전체 듣기 중이면 멈춤 — 개별 재생은 전역 .tts-btn 핸들러가 담당)
  app.querySelector('.drama-page').addEventListener('click', e => {
    if (e.target.closest('.tts-btn')) { stopAll(); return; }
    const reveal = e.target.closest('.drama-reveal-btn');
    if (reveal) {
      const line = reveal.closest('.drama-line');
      const on = line.classList.toggle('revealed');
      reveal.textContent = on ? '해석 숨기기' : '해석 보기';
    }
  });

  // ── 내용 이해 문제: 모두 풀면 결과 표시 + 완료 기록
  const answers = new Array(questions.length).fill(null);
  app.querySelectorAll('.drama-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      const qi = +btn.dataset.q, oi = +btn.dataset.o;
      if (answers[qi] !== null) return;
      answers[qi] = oi;
      const correct = questions[qi].answer;
      const box = btn.closest('.drama-q');
      box.querySelectorAll('.drama-opt').forEach(b => {
        b.disabled = true;
        const o = +b.dataset.o;
        if (o === correct) b.classList.add('correct');
        else if (o === oi) b.classList.add('wrong');
      });
      box.classList.add(oi === correct ? 'answered-correct' : 'answered-wrong');

      if (answers.every(a => a !== null)) {
        const score = answers.filter((a, i) => a === questions[i].answer).length;
        const perfect = score === questions.length;
        DramaProgress.complete(langCode, dramaDoneKey(series, ep));
        document.getElementById('dramaResult').innerHTML = `
          <div class="pattern-done-banner card-game">
            <div class="pattern-done-emoji">${perfect ? '🎉' : '👏'}</div>
            <h2 class="pattern-done-title">${ep.korean} 완료!</h2>
            <p class="pattern-done-sub">내용 이해 ${score} / ${questions.length} 정답${perfect ? ' — 완벽해요!' : ' — 틀린 문제는 대본에서 다시 확인해 보세요.'}</p>
          </div>
        `;
        if (perfect) createConfetti();
        document.getElementById('dramaResult').scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
    });
  });
}

// ------------------------------------------------------------
// 드라마 자막 재생 모드: 대본을 자동으로 이어 재생하며 현재 대사를 자막으로 크게 보여 준다.
// 지문은 장면 카드로 잠시 보여 주고 넘어가며, 끝나면 (설정 시) 다음 화로 자동 진행한다.
// ------------------------------------------------------------
const DRAMA_WATCH_VIEW_KEY = 'learnLangs_dramaWatchView';
const DRAMA_WATCH_RATES = [0.75, 1, 1.25];
const DRAMA_WATCH_LINE_GAP = 700;      // 대사 사이 간격(ms)
const DRAMA_WATCH_DIRECTION_MS = 2600; // 지문 표시 시간(ms)
const DRAMA_WATCH_NEXT_EP_SEC = 5;     // 다음 화 자동 진행 카운트다운(초)
let _dramaWatchCleanup = null;         // 라우트가 바뀌면 handleRoute()에서 호출

function stopDramaWatch() {
  if (_dramaWatchCleanup) { const f = _dramaWatchCleanup; _dramaWatchCleanup = null; f(); }
}

async function renderDramaWatch(langCode, seriesId, epId) {
  hideLessonBg();
  const app = document.getElementById('app');

  const data = INTERMEDIATE_LANGS.includes(langCode) ? await DataLoader.loadDramas(langCode) : null;
  const found = findDramaEpisode(data, seriesId, epId);
  const ep = found && found.ep;
  if (!ep) {
    app.innerHTML = `
      <div class="pattern-page">
        <a class="alpha-back" href="#/${langCode}/dramas">← 돌아가기</a>
        <p>해당 에피소드를 찾을 수 없습니다.</p>
      </div>
    `;
    return;
  }

  const manifest = await DataLoader.loadDramaManifest(langCode);
  const { series, next: nextEp } = found;
  const chars = Object.fromEntries(series.characters.map(c => [c.id, c]));
  const lines = ep.lines;
  const spokenTotal = lines.filter(l => l.foreign).length;
  const clipUrl = l => {
    const id = manifest && manifest[`${l.speaker}|${l.foreign}`];
    return id ? `data/${langCode}/drama-audio/${id}.mp3` : '';
  };

  // 자막 설정: 외국어/발음/한국어 표시, 재생 속도, 다음 화 자동 진행
  let view = { foreign: true, pron: true, korean: true, rate: 1, autoNext: true };
  try { view = { ...view, ...JSON.parse(localStorage.getItem(DRAMA_WATCH_VIEW_KEY) || '{}') }; } catch {}
  if (!DRAMA_WATCH_RATES.includes(view.rate)) view.rate = 1;
  const saveView = () => { try { localStorage.setItem(DRAMA_WATCH_VIEW_KEY, JSON.stringify(view)); } catch {} };

  app.innerHTML = `
    <div class="pattern-page dw-page">
      <div class="dw-topbar">
        <a class="vocab-back-btn" href="${dramaHref(langCode, series, ep)}">← 대본으로</a>
        <a class="vocab-back-btn" href="#/${langCode}/dramas">작품 목록</a>
      </div>
      <div class="dw-screen" id="dwScreen">
        <div class="dw-bg-icon">${ep.icon}</div>
        <div class="dw-head">
          <span class="dw-series">${series.title}</span>
          <span class="dw-ep">${ep.title}</span>
        </div>
        <div class="dw-stage" id="dwStage"></div>
        <div class="dw-progress"><div class="dw-progress-fill" id="dwProgress"></div></div>
      </div>
      <div class="dw-controls">
        <button class="dw-ctrl" id="dwPrev" title="이전 대사">⏮</button>
        <button class="dw-ctrl dw-ctrl-main" id="dwPlay" title="재생/일시정지">▶</button>
        <button class="dw-ctrl" id="dwNext" title="다음 대사">⏭</button>
        <button class="dw-ctrl dw-rate" id="dwRate" title="재생 속도">${view.rate}x</button>
      </div>
      <div class="dw-options">
        <span class="dw-options-label">자막</span>
        <label class="drama-toggle"><input type="checkbox" data-opt="foreign" ${view.foreign ? 'checked' : ''}> ${LANGS[langCode].nameKr}</label>
        <label class="drama-toggle"><input type="checkbox" data-opt="pron" ${view.pron ? 'checked' : ''}> ${pronLabel(langCode)}</label>
        <label class="drama-toggle"><input type="checkbox" data-opt="korean" ${view.korean ? 'checked' : ''}> 한국어</label>
        <label class="drama-toggle dw-autonext"><input type="checkbox" data-opt="autoNext" ${view.autoNext ? 'checked' : ''}> 다음 화 자동 재생</label>
      </div>
      <p class="dw-hint">스페이스: 재생/일시정지 · ←/→: 이전/다음 대사</p>
    </div>
  `;

  const screen = document.getElementById('dwScreen');
  const stage = document.getElementById('dwStage');
  const progressEl = document.getElementById('dwProgress');
  const playBtn = document.getElementById('dwPlay');
  const rateBtn = document.getElementById('dwRate');

  let idx = 0;           // 현재 lines 인덱스
  let playing = false;
  let ended = false;
  let token = 0;         // 진행 중인 타이머/콜백 무효화용
  let timer = null;
  let countdown = null;
  let wakeLock = null;

  const applyView = () => {
    screen.classList.toggle('hide-foreign', !view.foreign);
    screen.classList.toggle('hide-pron', !view.pron);
    screen.classList.toggle('hide-korean', !view.korean);
  };
  applyView();

  const spokenIndex = i => lines.slice(0, i + 1).filter(l => l.foreign).length;

  function showLine(i) {
    const l = lines[i];
    progressEl.style.width = `${(spokenIndex(i) / spokenTotal) * 100}%`;
    if (!l.foreign) {
      stage.innerHTML = `<div class="dw-direction">🎬 ${l.direction}</div>`;
      return;
    }
    const c = chars[l.speaker] || { icon: '🗣️', name: l.speaker, korean: '' };
    // 바로 앞 대사를 흐리게 함께 보여 주어 흐름을 잡기 쉽게 (앞이 지문이면 장면이 바뀐 것이므로 생략)
    const prev = lines[i - 1];
    let prevHTML = '';
    if (prev && prev.foreign) {
      const pc = chars[prev.speaker] || { name: prev.speaker };
      prevHTML = `<div class="dw-prev"><b>${pc.name}</b> ${prev.foreign}<span class="dw-sub-korean"> · ${prev.korean}</span></div>`;
    }
    stage.innerHTML = `
      ${prevHTML}
      <div class="dw-line">
        <div class="dw-speaker"><span class="dw-speaker-icon">${c.icon}</span>${c.name}<small>${c.korean}</small></div>
        <p class="dw-sub-foreign">${l.foreign}</p>
        <p class="dw-sub-pron">${l.pron}</p>
        <p class="dw-sub-korean">${l.korean}</p>
      </div>
      <div class="dw-counter">${spokenIndex(i)} / ${spokenTotal}</div>
    `;
  }

  function showEnd() {
    ended = true;
    setPlaying(false);
    progressEl.style.width = '100%';
    stage.innerHTML = `
      <div class="dw-end">
        <div class="dw-end-title">— ${ep.korean} 끝 —</div>
        ${nextEp && view.autoNext ? `<p class="dw-end-sub" id="dwCountdown">${DRAMA_WATCH_NEXT_EP_SEC}초 후 ${nextEp.label}</p>` : ''}
        <div class="dw-end-actions">
          <button class="btn-game btn-primary" id="dwReplay">↺ 다시 보기</button>
          ${nextEp ? `<a class="btn-game btn-success" href="${dramaHref(langCode, nextEp.series, nextEp.ep, true)}">${nextEp.series === series ? '다음 화' : '다음 작품'} ▶</a>` : ''}
          <a class="btn-game btn-primary" href="${dramaHref(langCode, series, ep)}">대본·문제 풀기</a>
        </div>
      </div>
    `;
    document.getElementById('dwReplay').addEventListener('click', () => { clearCountdown(); start(0); });
    if (nextEp && view.autoNext) {
      let left = DRAMA_WATCH_NEXT_EP_SEC;
      countdown = setInterval(() => {
        left -= 1;
        const el = document.getElementById('dwCountdown');
        if (!el || !el.isConnected) { clearCountdown(); return; }
        if (left <= 0) { clearCountdown(); window.location.hash = `${dramaHref(langCode, nextEp.series, nextEp.ep, true)}?auto=1`; return; }
        el.textContent = `${left}초 후 ${nextEp.label}`;
      }, 1000);
    }
  }

  const clearCountdown = () => { if (countdown) { clearInterval(countdown); countdown = null; } };
  const clearTimer = () => { if (timer) { clearTimeout(timer); timer = null; } };

  function setPlaying(v) {
    playing = v;
    playBtn.textContent = v ? '⏸' : '▶';
    screen.classList.toggle('paused', !v && !ended);
    if (v) requestWakeLock(); else releaseWakeLock();
    if ('mediaSession' in navigator) navigator.mediaSession.playbackState = v ? 'playing' : 'paused';
  }

  // i번째 줄을 보여 주고(재생 중이면) 소리를 낸 뒤 다음 줄로
  function step(i) {
    const my = ++token;
    clearTimer();
    PatternAudio.stop();
    if (i >= lines.length) { showEnd(); return; }
    idx = i;
    ended = false;
    showLine(i);
    if (!playing) return;
    const l = lines[i];
    const advance = delay => {
      if (my !== token || !screen.isConnected) return;
      timer = setTimeout(() => { if (my === token && playing && screen.isConnected) step(i + 1); }, delay);
    };
    if (!l.foreign) { advance(DRAMA_WATCH_DIRECTION_MS / view.rate); return; }
    const url = clipUrl(l);
    const done = () => advance(DRAMA_WATCH_LINE_GAP / view.rate);
    if (url) PatternAudio.playUrl(url, l.foreign, done, view.rate);
    else PatternAudio.speak(l.foreign, done);
  }

  function start(i) { clearCountdown(); setPlaying(true); step(i); }
  function pause() { token++; clearTimer(); PatternAudio.stop(); setPlaying(false); }
  function togglePlay() {
    if (ended) { start(0); return; }
    if (playing) pause(); else start(idx); // 재개 시 현재 대사를 처음부터 다시
  }
  // 이전/다음: 지문은 건너뛰고 대사 단위로 이동
  function jump(dir) {
    clearCountdown();
    let i = ended ? lines.length : idx;
    do { i += dir; } while (i >= 0 && i < lines.length && !lines[i].foreign);
    if (i < 0) i = lines.findIndex(l => l.foreign);
    if (i >= lines.length) { if (dir > 0) { pause(); showEnd(); } return; }
    ended = false;
    step(i);
  }

  async function requestWakeLock() {
    try {
      if (!('wakeLock' in navigator) || wakeLock) return;
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => { wakeLock = null; });
    } catch {}
  }
  function releaseWakeLock() { if (wakeLock) { wakeLock.release().catch(() => {}); wakeLock = null; } }

  playBtn.addEventListener('click', togglePlay);
  document.getElementById('dwPrev').addEventListener('click', () => jump(-1));
  document.getElementById('dwNext').addEventListener('click', () => jump(1));
  screen.addEventListener('click', e => { if (!e.target.closest('a, button')) togglePlay(); });
  rateBtn.addEventListener('click', () => {
    view.rate = DRAMA_WATCH_RATES[(DRAMA_WATCH_RATES.indexOf(view.rate) + 1) % DRAMA_WATCH_RATES.length];
    rateBtn.textContent = `${view.rate}x`;
    PatternAudio.setRate(view.rate);
    saveView();
  });
  app.querySelectorAll('.dw-options input').forEach(cb => cb.addEventListener('change', () => {
    view[cb.dataset.opt] = cb.checked;
    applyView();
    saveView();
    if (cb.dataset.opt === 'autoNext' && !cb.checked) {
      clearCountdown();
      const el = document.getElementById('dwCountdown');
      if (el) el.remove();
    }
  }));

  const onKey = e => {
    if (e.target.closest && e.target.closest('input, textarea')) return;
    if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
    else if (e.key === 'ArrowLeft') jump(-1);
    else if (e.key === 'ArrowRight') jump(1);
  };
  document.addEventListener('keydown', onKey);

  if ('mediaSession' in navigator) {
    const ms = navigator.mediaSession;
    try {
      ms.metadata = new MediaMetadata({ title: `${ep.title} ${ep.korean}`, artist: series.title, album: 'LearnLangs 드라마 대본 읽기' });
      ms.setActionHandler('play', () => { if (!playing) togglePlay(); });
      ms.setActionHandler('pause', () => { if (playing) pause(); });
      ms.setActionHandler('previoustrack', () => jump(-1));
      ms.setActionHandler('nexttrack', () => jump(1));
    } catch {}
  }

  _dramaWatchCleanup = () => {
    token++;
    clearTimer();
    clearCountdown();
    releaseWakeLock();
    document.removeEventListener('keydown', onKey);
    if ('mediaSession' in navigator) {
      try {
        ['play', 'pause', 'previoustrack', 'nexttrack'].forEach(a => navigator.mediaSession.setActionHandler(a, null));
        navigator.mediaSession.metadata = null;
      } catch {}
    }
  };

  // 다음 화 자동 진행(?auto=1)으로 들어왔으면 바로 재생, 아니면 첫 줄을 보여 주고 대기
  if (window.location.hash.includes('auto=1')) start(0);
  else {
    showLine(0);
    stage.insertAdjacentHTML('beforeend', `<div class="dw-start-hint">▶ 를 누르면 자막과 함께 재생됩니다</div>`);
    screen.classList.add('paused');
  }
}

// ------------------------------------------------------------
// 고급 회화 코스 — 뉴스 보도 읽기 (data/{lang}/news.json)
// 기사 읽기(문장을 누르면 해석) → 전체 듣기(앵커 목소리, 현재 문장 해석 자동 표시) → 내용 이해
// 주요 단어는 #/{lang}/news/N/vocab 에서 카드 → 퀴즈로 따로 학습
// ------------------------------------------------------------
const NEWS_VOCAB_SPEAKER = '_vocab'; // tools/gen_news_audio.py 의 VOCAB_SPEAKER와 같아야 함
const NEWS_VIEW_KEY = 'learnLangs_newsView';
const NEWS_RATES = [0.8, 1, 1.2];
const NEWS_VOCAB_PASS = 8; // 단어 퀴즈 10문제 중 통과 기준

const newsHref = (langCode, art, vocab) => `#/${langCode}/news/${art.id}${vocab ? '/vocab' : ''}`;
const newsShuffle = arr => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const newsAttr = t => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

function newsClipUrl(langCode, manifest, speaker, text) {
  const id = manifest && manifest[`${speaker}|${text}`];
  return id ? `data/${langCode}/news-audio/${id}.mp3` : '';
}
function newsAudioBtn(langCode, manifest, speaker, text) {
  const url = newsClipUrl(langCode, manifest, speaker, text);
  return `<button class="tts-btn" data-tts="${newsAttr(text)}"${url ? ` data-clip="${url}"` : ''} title="발음 듣기">🔊</button>`;
}

// 문장 안의 주요 단어 강조 (긴 단어부터, 이미 감싼 부분은 건너뜀)
// 띄어쓰기가 있는 언어는 단어 경계에서만 찾는다 (예: 'red'가 'redes' 안에서 걸리지 않게)
function newsFindWord(text, w) {
  const esc = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = /[\u3040-\u30ff\u3400-\u9fff]/.test(w) ? new RegExp(esc, 'g') : new RegExp(`(?<![\\p{L}\\p{M}])${esc}(?![\\p{L}\\p{M}])`, 'gu');
  return re;
}
function newsMarkVocab(text, vocab) {
  const words = vocab.map((v, i) => ({ w: v.word, i })).sort((a, b) => b.w.length - a.w.length);
  let parts = [{ t: text }];
  for (const { w, i } of words) {
    const out = [];
    for (const p of parts) {
      if (p.i != null) { out.push(p); continue; }
      const re = newsFindWord(p.t, w);
      let last = 0, m;
      while ((m = re.exec(p.t))) {
        if (m.index > last) out.push({ t: p.t.slice(last, m.index) });
        out.push({ t: m[0], i });
        last = m.index + m[0].length;
      }
      if (last < p.t.length) out.push({ t: p.t.slice(last) });
    }
    parts = out;
  }
  return parts.map(p => p.i != null ? `<mark class="news-word" data-v="${p.i}">${p.t}</mark>` : p.t).join('');
}

async function renderAdvanced(langCode) {
  hideLessonBg();
  const app = document.getElementById('app');
  const lang = LANGS[langCode];
  const data = ADVANCED_LANGS.includes(langCode) ? await DataLoader.loadNews(langCode) : null;
  if (!data) {
    app.innerHTML = `
      <div class="pattern-page">
        <a class="alpha-back" href="#/${langCode}">← 돌아가기</a>
        <p>아직 준비 중인 코스입니다.</p>
      </div>
    `;
    return;
  }

  const arts = data.articles;
  const readDone = arts.filter(a => NewsProgress.isCompleted(langCode, `read:${a.id}`)).length;
  const vocabDone = arts.filter(a => NewsProgress.isCompleted(langCode, `vocab:${a.id}`)).length;
  const cards = arts.map(a => {
    const r = NewsProgress.isCompleted(langCode, `read:${a.id}`);
    const v = NewsProgress.isCompleted(langCode, `vocab:${a.id}`);
    return `
      <div class="news-card card-game ${r && v ? 'news-card-done' : ''}">
        <a class="news-card-main" href="${newsHref(langCode, a)}">
          <span class="news-card-icon">${a.icon}</span>
          <span class="news-card-body">
            <span class="news-card-cat">${a.category}</span>
            <span class="news-card-title">${a.title}</span>
            <span class="news-card-korean">${a.korean}</span>
          </span>
        </a>
        <div class="news-card-actions">
          <a class="news-card-btn ${r ? 'done' : ''}" href="${newsHref(langCode, a)}">📖 기사 읽기${r ? ' ✓' : ''}</a>
          <a class="news-card-btn ${v ? 'done' : ''}" href="${newsHref(langCode, a, true)}">📚 주요 단어 ${a.vocab.length}개${v ? ' ✓' : ''}</a>
        </div>
      </div>
    `;
  }).join('');

  app.innerHTML = `
    <div class="pattern-page">
      <a class="vocab-back-btn" href="#/${langCode}">← ${lang.nameKr} 홈으로</a>
      <div class="pattern-course-header">
        <h1 class="pattern-course-title">📰 고급 회화 코스 <span class="course-kind">뉴스 보도</span></h1>
        <p class="pattern-course-sub">${data.description}</p>
      </div>
      <p class="course-step-tip">💡 기사를 먼저 읽고 해석해 본 뒤, <b>주요 단어</b>를 카드와 퀴즈로 따로 익혀 보세요. 모든 기사는 학습용으로 만든 가상 보도입니다.</p>
      ${renderProgressBar(readDone, arts.length, `기사 ${readDone} / ${arts.length} 읽음 · 단어 학습 ${vocabDone} / ${arts.length} 통과`)}
      <div class="news-list">${cards}</div>
    </div>
  `;
}

async function renderNewsArticle(langCode, artId) {
  hideLessonBg();
  const app = document.getElementById('app');
  const lang = LANGS[langCode];
  const data = ADVANCED_LANGS.includes(langCode) ? await DataLoader.loadNews(langCode) : null;
  const idx = data ? data.articles.findIndex(a => a.id === artId) : -1;
  if (idx < 0) {
    app.innerHTML = `
      <div class="pattern-page">
        <a class="alpha-back" href="#/${langCode}/advanced">← 돌아가기</a>
        <p>해당 기사를 찾을 수 없습니다.</p>
      </div>
    `;
    return;
  }
  const art = data.articles[idx];
  const nextArt = data.articles[idx + 1];
  const manifest = await DataLoader.loadNewsManifest(langCode);
  const btn = (speaker, text) => newsAudioBtn(langCode, manifest, speaker, text);

  let view = { pron: false, korean: false, rate: 1 };
  try { view = { ...view, ...JSON.parse(localStorage.getItem(NEWS_VIEW_KEY) || '{}') }; } catch {}
  if (!NEWS_RATES.includes(view.rate)) view.rate = 1;
  const saveView = () => { try { localStorage.setItem(NEWS_VIEW_KEY, JSON.stringify(view)); } catch {} };

  const sentences = art.paragraphs.flat();
  let si = 0;
  const bodyHTML = art.paragraphs.map(par => `
    <div class="news-para">
      ${par.map(s => {
        const i = si++;
        return `
          <div class="news-sent" data-idx="${i}" role="button" tabindex="0" title="눌러서 해석 보기">
            <p class="news-foreign">${newsMarkVocab(s.foreign, art.vocab)} ${btn(art.anchor, s.foreign)}</p>
            <p class="news-pron">${s.pron}</p>
            <p class="news-korean">${s.korean}</p>
          </div>
        `;
      }).join('')}
    </div>
  `).join('');

  const vocabHTML = art.vocab.map((v, i) => `
    <div class="news-vocab-chip" data-v="${i}">
      <span class="nv-word">${v.word}</span>
      <span class="nv-pron">${v.pron}</span>
      <span class="nv-korean">${v.korean}</span>
    </div>
  `).join('');

  const questions = art.questions || [];
  const quizHTML = questions.map((q, qi) => `
    <div class="drama-q card-game" data-q="${qi}">
      <p class="drama-q-text">Q${qi + 1}. ${q.q}</p>
      <div class="drama-q-options">
        ${q.options.map((o, oi) => `<button class="drama-opt" data-q="${qi}" data-o="${oi}">${o}</button>`).join('')}
      </div>
    </div>
  `).join('');

  app.innerHTML = `
    <div class="pattern-page news-page">
      <a class="vocab-back-btn" href="#/${langCode}/advanced">← 기사 목록으로</a>
      <article class="news-article card-game">
        <div class="news-head">
          <span class="news-cat">${art.icon} ${art.category}</span>
          <span class="news-fiction">학습용 가상 기사</span>
        </div>
        <h1 class="news-title">${art.title} ${btn(art.anchor, art.title)}</h1>
        <p class="news-title-pron">${art.titlePron}</p>
        <details class="news-title-kr"><summary>제목 해석 · 요약 보기</summary><p><b>${art.korean}</b></p><p>${art.summary}</p></details>

        <div class="drama-toolbar news-toolbar">
          <button class="btn-game btn-primary drama-play-btn" id="newsPlay">▶ 전체 듣기</button>
          <button class="news-rate-btn" id="newsRate" title="재생 속도">${view.rate}x</button>
          <label class="drama-toggle"><input type="checkbox" id="newsShowPron" ${view.pron ? 'checked' : ''}> ${pronLabel(langCode)} 모두</label>
          <label class="drama-toggle"><input type="checkbox" id="newsShowKorean" ${view.korean ? 'checked' : ''}> 해석 모두</label>
        </div>
        <p class="drama-guide">${lang.nameKr} 기사를 먼저 읽어 보고, <b>문장을 누르면</b> ${pronLabel(langCode)}과 해석이 나타나요. 전체 듣기 중에는 읽고 있는 문장의 해석이 자동으로 보여요. <mark class="news-word">밑줄 단어</mark>는 주요 단어예요.</p>
        <div class="news-body ${view.pron ? 'show-pron' : ''} ${view.korean ? 'show-korean' : ''}" id="newsBody">
          ${bodyHTML}
        </div>
      </article>

      <h2 class="drama-section-title">📚 주요 단어 ${art.vocab.length}개</h2>
      <div class="news-vocab-grid">${vocabHTML}</div>
      <a class="dw-entry-btn" href="${newsHref(langCode, art, true)}">📚 주요 단어 따로 학습하기<span>단어 카드로 뜻과 예문을 익히고 퀴즈로 확인해요</span></a>

      ${quizHTML ? `
      <h2 class="drama-section-title">✅ 내용 이해 확인</h2>
      <div class="drama-quiz">${quizHTML}</div>` : ''}
      <div id="newsResult"></div>

      <div class="pattern-drill-actions drama-bottom-actions">
        <a class="btn-game btn-primary" href="#/${langCode}/advanced">기사 목록으로</a>
        ${nextArt ? `<a class="btn-game btn-success" href="${newsHref(langCode, nextArt)}">다음 기사: ${nextArt.korean} →</a>` : ''}
      </div>
    </div>
  `;

  const body = document.getElementById('newsBody');
  const playBtn = document.getElementById('newsPlay');
  const rateBtn = document.getElementById('newsRate');

  document.getElementById('newsShowPron').addEventListener('change', e => {
    view.pron = e.target.checked; body.classList.toggle('show-pron', view.pron); saveView();
  });
  document.getElementById('newsShowKorean').addEventListener('change', e => {
    view.korean = e.target.checked; body.classList.toggle('show-korean', view.korean); saveView();
  });
  rateBtn.addEventListener('click', () => {
    view.rate = NEWS_RATES[(NEWS_RATES.indexOf(view.rate) + 1) % NEWS_RATES.length];
    rateBtn.textContent = `${view.rate}x`;
    PatternAudio.setRate(view.rate);
    saveView();
  });

  // ── 전체 듣기: 앵커 목소리로 문장을 차례로 재생, 현재 문장 강조 + 해석 표시
  let chain = 0;
  const highlight = i => {
    body.querySelectorAll('.news-sent.playing').forEach(el => el.classList.remove('playing'));
    if (i == null) return;
    const el = body.querySelector(`.news-sent[data-idx="${i}"]`);
    if (el) { el.classList.add('playing'); el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  };
  const stopAll = () => {
    if (!chain) return;
    chain = 0;
    PatternAudio.stop();
    highlight(null);
    playBtn.textContent = '▶ 전체 듣기';
  };
  const playFrom = (i, myChain) => {
    if (myChain !== chain || !body.isConnected) return;
    if (i >= sentences.length) { stopAll(); return; }
    highlight(i);
    const s = sentences[i];
    const next = () => setTimeout(() => playFrom(i + 1, myChain), 500);
    const url = newsClipUrl(langCode, manifest, art.anchor, s.foreign);
    if (url) PatternAudio.playUrl(url, s.foreign, next, view.rate);
    else PatternAudio.speak(s.foreign, next);
  };
  playBtn.addEventListener('click', () => {
    if (chain) { stopAll(); return; }
    chain = Date.now();
    playBtn.textContent = '■ 정지';
    playFrom(0, chain);
  });

  // ── 문장 누르면 해석 토글 / 주요 단어 누르면 아래 단어 카드로 강조
  const toggleSent = el => el.classList.toggle('revealed');
  app.querySelector('.news-page').addEventListener('click', e => {
    if (e.target.closest('.tts-btn')) { stopAll(); return; }
    const word = e.target.closest('.news-word[data-v]');
    if (word) {
      const chip = app.querySelector(`.news-vocab-chip[data-v="${word.dataset.v}"]`);
      if (chip) {
        chip.classList.remove('flash'); void chip.offsetWidth; chip.classList.add('flash');
        const v = art.vocab[+word.dataset.v];
        const url = newsClipUrl(langCode, manifest, NEWS_VOCAB_SPEAKER, v.word);
        if (!chain) { if (url) PatternAudio.playUrl(url, v.word); else PatternAudio.speak(v.word); }
        word.title = `${v.pron} · ${v.korean}`;
      }
    }
    const sent = e.target.closest('.news-sent');
    if (sent && !word) toggleSent(sent);
  });
  body.addEventListener('keydown', e => {
    const sent = e.target.closest('.news-sent');
    if (sent && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggleSent(sent); }
  });

  // ── 내용 이해 문제
  const answers = new Array(questions.length).fill(null);
  app.querySelectorAll('.drama-opt').forEach(b0 => {
    b0.addEventListener('click', () => {
      const qi = +b0.dataset.q, oi = +b0.dataset.o;
      if (answers[qi] !== null) return;
      answers[qi] = oi;
      const correct = questions[qi].answer;
      const box = b0.closest('.drama-q');
      box.querySelectorAll('.drama-opt').forEach(b => {
        b.disabled = true;
        const o = +b.dataset.o;
        if (o === correct) b.classList.add('correct');
        else if (o === oi) b.classList.add('wrong');
      });
      box.classList.add(oi === correct ? 'answered-correct' : 'answered-wrong');
      if (answers.every(a => a !== null)) {
        const score = answers.filter((a, i) => a === questions[i].answer).length;
        const perfect = score === questions.length;
        NewsProgress.complete(langCode, `read:${art.id}`);
        const vocabDone = NewsProgress.isCompleted(langCode, `vocab:${art.id}`);
        document.getElementById('newsResult').innerHTML = `
          <div class="pattern-done-banner card-game">
            <div class="pattern-done-emoji">${perfect ? '🎉' : '👏'}</div>
            <h2 class="pattern-done-title">기사 읽기 완료!</h2>
            <p class="pattern-done-sub">내용 이해 ${score} / ${questions.length} 정답${perfect ? ' — 완벽해요!' : ' — 틀린 문제는 기사에서 다시 확인해 보세요.'}</p>
            ${vocabDone ? '' : `<a class="btn-game btn-success" href="${newsHref(langCode, art, true)}">📚 이제 주요 단어 익히기 →</a>`}
          </div>
        `;
        if (perfect) createConfetti();
        document.getElementById('newsResult').scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
    });
  });
}

async function renderNewsVocab(langCode, artId) {
  hideLessonBg();
  const app = document.getElementById('app');
  const data = ADVANCED_LANGS.includes(langCode) ? await DataLoader.loadNews(langCode) : null;
  const art = data && data.articles.find(a => a.id === artId);
  if (!art) {
    app.innerHTML = `
      <div class="pattern-page">
        <a class="alpha-back" href="#/${langCode}/advanced">← 돌아가기</a>
        <p>해당 기사를 찾을 수 없습니다.</p>
      </div>
    `;
    return;
  }
  const manifest = await DataLoader.loadNewsManifest(langCode);
  const vocab = art.vocab;
  const play = text => {
    const url = newsClipUrl(langCode, manifest, NEWS_VOCAB_SPEAKER, text);
    if (url) PatternAudio.playUrl(url, text); else PatternAudio.speak(text);
  };
  const btn = text => newsAudioBtn(langCode, manifest, NEWS_VOCAB_SPEAKER, text);

  app.innerHTML = `
    <div class="pattern-page news-vocab-page">
      <a class="vocab-back-btn" href="${newsHref(langCode, art)}">← 기사로 돌아가기</a>
      <div class="pattern-drill-header card-game">
        <p class="drama-series">📰 ${art.category} · 주요 단어 학습</p>
        <h1 class="pattern-drill-pattern news-vocab-headline">${art.title}</h1>
        <p class="pattern-drill-korean">${art.korean}</p>
        <div class="nvq-steps"><span class="nvq-step" id="stepCards">① 단어 카드</span><span class="nvq-step" id="stepQuiz">② 확인 퀴즈</span></div>
      </div>
      <div id="nvStage"></div>
      <h2 class="drama-section-title">📋 단어 목록</h2>
      <div class="pattern-review-list">
        ${vocab.map(v => `
          <div class="pattern-review-row">
            <span class="pattern-review-foreign">${v.word} ${btn(v.word)}</span>
            <span class="pattern-review-pron">${v.pron}</span>
            <span class="drama-expr-korean">${v.korean}</span>
            ${v.example ? `<span class="pattern-review-korean">${v.example.foreign} ${btn(v.example.foreign)}<br><small>${v.example.pron}</small><br>${v.example.korean}</span>` : ''}
          </div>
        `).join('')}
      </div>
    </div>
  `;
  const stage = document.getElementById('nvStage');
  const setStep = s => {
    document.getElementById('stepCards').classList.toggle('active', s === 1);
    document.getElementById('stepQuiz').classList.toggle('active', s === 2);
  };

  // ── ① 단어 카드: 단어 → 뜻 확인 → 알아요(다음) / 다시 볼래요(뒤로 보냄)
  const startCards = () => {
    setStep(1);
    const queue = vocab.map((_, i) => i);
    const seen = new Set();
    const show = () => {
      if (!stage.isConnected) return;
      if (!queue.length) { startQuiz(); return; }
      const v = vocab[queue[0]];
      seen.add(queue[0]);
      stage.innerHTML = `
        <div class="nv-card card-game">
          <p class="nv-count">알게 된 단어 ${vocab.length - queue.length} / ${vocab.length}</p>
          <div class="nv-front">${v.word}</div>
          <div class="nv-back" hidden>
            <p class="nv-back-pron">${v.pron} ${btn(v.word)}</p>
            <p class="nv-back-korean">${v.korean}</p>
            ${v.example ? `
            <div class="nv-example">
              <p>${newsMarkVocab(v.example.foreign, [v]).replace(/ data-v="0"/g, '')} ${btn(v.example.foreign)}</p>
              <p class="nv-ex-pron">${v.example.pron}</p>
              <p class="nv-ex-korean">${v.example.korean}</p>
            </div>` : ''}
          </div>
          <div class="pattern-drill-actions">
            <button class="btn-game btn-primary" id="nvReveal">뜻 확인</button>
            <button class="btn-game" id="nvAgain" hidden>다시 볼래요</button>
            <button class="btn-game btn-success" id="nvKnow" hidden>알아요 →</button>
          </div>
          <button class="nv-skip" id="nvSkip">카드 건너뛰고 퀴즈로 →</button>
        </div>
      `;
      const reveal = () => {
        stage.querySelector('.nv-back').hidden = false;
        document.getElementById('nvReveal').hidden = true;
        document.getElementById('nvAgain').hidden = false;
        document.getElementById('nvKnow').hidden = false;
        play(v.word);
      };
      document.getElementById('nvReveal').addEventListener('click', reveal);
      stage.querySelector('.nv-front').addEventListener('click', reveal);
      document.getElementById('nvKnow').addEventListener('click', () => { queue.shift(); show(); });
      document.getElementById('nvAgain').addEventListener('click', () => { queue.push(queue.shift()); show(); });
      document.getElementById('nvSkip').addEventListener('click', startQuiz);
    };
    show();
  };

  // ── ② 확인 퀴즈: 단어 → 뜻 / 뜻 → 단어를 번갈아 10문제(단어 수만큼)
  const startQuiz = () => {
    setStep(2);
    PatternAudio.stop();
    const order = newsShuffle(vocab.map((_, i) => i));
    let qn = 0, score = 0;
    const ask = () => {
      if (!stage.isConnected) return;
      if (qn >= order.length) { finish(); return; }
      const vi = order[qn];
      const v = vocab[vi];
      const toKorean = qn % 2 === 0;
      const opts = newsShuffle([vi, ...newsShuffle(vocab.map((_, i) => i).filter(i => i !== vi)).slice(0, 3)]);
      stage.innerHTML = `
        <div class="nv-card card-game">
          <p class="nv-count">문제 ${qn + 1} / ${order.length} · 정답 ${score}</p>
          <p class="nv-q-label">${toKorean ? '이 단어의 뜻은?' : '이 뜻에 맞는 단어는?'}</p>
          <div class="nv-front ${toKorean ? '' : 'nv-front-kr'}">${toKorean ? v.word : v.korean}</div>
          <div class="drama-q-options nv-options">
            ${opts.map(o => `<button class="drama-opt" data-o="${o}">${toKorean ? vocab[o].korean : vocab[o].word}</button>`).join('')}
          </div>
          <p class="nv-feedback" id="nvFeedback"></p>
        </div>
      `;
      stage.querySelectorAll('.drama-opt').forEach(b => b.addEventListener('click', () => {
        const ok = +b.dataset.o === vi;
        if (ok) score++;
        stage.querySelectorAll('.drama-opt').forEach(x => {
          x.disabled = true;
          if (+x.dataset.o === vi) x.classList.add('correct');
          else if (x === b) x.classList.add('wrong');
        });
        document.getElementById('nvFeedback').innerHTML = `${ok ? '⭕ 정답!' : '❌ 오답'} <b>${v.word}</b> ${v.pron} — ${v.korean}`;
        play(v.word);
        setTimeout(() => { qn++; ask(); }, ok ? 1300 : 2300);
      }));
    };
    const finish = () => {
      const passed = score >= Math.min(NEWS_VOCAB_PASS, order.length);
      if (passed) NewsProgress.complete(langCode, `vocab:${art.id}`);
      stage.innerHTML = `
        <div class="pattern-done-banner card-game">
          <div class="pattern-done-emoji">${passed ? '🎉' : '💪'}</div>
          <h2 class="pattern-done-title">${passed ? '주요 단어 학습 통과!' : '조금만 더 연습해 봐요'}</h2>
          <p class="pattern-done-sub">${score} / ${order.length} 정답 · 통과 기준 ${Math.min(NEWS_VOCAB_PASS, order.length)}개</p>
          <div class="pattern-drill-actions">
            <button class="btn-game btn-primary" id="nvRetry">${passed ? '다시 학습하기' : '카드부터 다시'}</button>
            <a class="btn-game btn-success" href="${newsHref(langCode, art)}">기사 다시 읽기 →</a>
          </div>
        </div>
      `;
      if (passed) createConfetti();
      document.getElementById('nvRetry').addEventListener('click', startCards);
    };
    ask();
  };

  startCards();
}

async function renderHome() {
  hideLessonBg();
  const app = document.getElementById('app');
  const lang = getLang();
  const completedCount = Progress.getTotalProgress();
  const meta = await DataLoader.loadMeta(currentLang);
  const TOTAL = meta.totalLevels;
  const titles = meta.titles;
  const icons = meta.icons;

  const levels = Array.from({ length: TOTAL }, (_, i) => i + 1);
  const rows = [];
  for (let i = 0; i < levels.length; i += 5) {
    rows.push(levels.slice(i, i + 5));
  }

  let gridHTML = '';
  rows.forEach((row, rowIndex) => {
    const orderedRow = rowIndex % 2 === 0 ? row : [...row].reverse();
    gridHTML += '<div class="level-row">';
    orderedRow.forEach((level) => {
      const completed = Progress.isLevelCompleted(level);
      const available = Progress.isLevelAvailable(level);
      const status = completed ? 'completed' : available ? 'available' : 'locked';
      const icon = icons[level - 1] || '📚';
      const title = titles[level] || '';
      const statusClass = { locked: 'level-locked', available: 'level-available', completed: 'level-completed' }[status];
      const clickable = status !== 'locked';

      gridHTML += `
        <div class="level-card" ${clickable ? `data-level="${level}"` : ''}>
          <div class="level-node-wrapper">
            <div class="level-node ${statusClass}">
              ${status === 'locked' ? '<span class="level-icon">🔒</span>' : `<span class="level-icon">${icon}</span>`}
            </div>
            ${status === 'completed' ? '<div class="pass-ribbon"><span>PASS</span></div>' : ''}
          </div>
          <span class="level-label">
            ${status === 'locked'
              ? `<span class="level-label-locked">Lv.${level}</span>`
              : `<span class="level-label-${status}">${title}</span>`
            }
          </span>
        </div>
      `;
    });
    gridHTML += '</div>';
  });

  app.innerHTML = `
    <div class="home-page">
      <div class="home-header">
        <div class="home-title-row">
          <h1 class="home-title">${lang.emoji} ${lang.name} — ${lang.nameKr} 레벨 선택</h1>
          <a class="vocab-back-btn" href="#/${currentLang}">언어 소개</a>
        </div>
        ${randomPhotoHTML()}
        <div class="home-progress">
          ${renderProgressBar(completedCount, TOTAL, `${completedCount} / ${TOTAL} 레벨 완료`)}
        </div>
      </div>
      <div class="grammar-home-section">
        <h2 class="grammar-home-title">주제별 회화 학습</h2>
      </div>
      <div class="level-grid">
        ${gridHTML}
      </div>
      ${INTERMEDIATE_LANGS.includes(currentLang) ? `
      <div class="grammar-home-section">
        <h2 class="grammar-home-title">중급 회화 코스</h2>
        <div class="grammar-home-grid">
          <a class="grammar-home-btn vocab-practice-btn" href="#/${currentLang}/intermediate">🧩 중급 회화 코스 (유형별)</a>
          <a class="grammar-home-btn vocab-practice-btn" href="#/${currentLang}/dramas">🎬 중급 회화 코스 (대본)</a>
        </div>
      </div>` : ''}
      ${ADVANCED_LANGS.includes(currentLang) ? `
      <div class="grammar-home-section">
        <h2 class="grammar-home-title">고급 회화 코스</h2>
        <div class="grammar-home-grid">
          <a class="grammar-home-btn vocab-practice-btn" href="#/${currentLang}/advanced">📰 고급 회화 코스 (뉴스 보도)</a>
        </div>
      </div>` : ''}
      <div class="grammar-home-section">
        <h2 class="grammar-home-title">어휘 연습</h2>
        <div class="grammar-home-grid">
          <a class="grammar-home-btn vocab-practice-btn" href="#/${currentLang}/vocab">📖 어휘연습: 한국어 — ${lang.nameKr}</a>
        </div>
      </div>
      <div class="grammar-home-section">
        <h2 class="grammar-home-title">문법 다루기</h2>
        <div class="grammar-home-grid">
          ${GRAMMAR_TOPICS.map(t => {
            const hasData = GRAMMAR_DATA[currentLang] && GRAMMAR_DATA[currentLang][t.id];
            return `<a class="grammar-home-btn ${hasData ? '' : 'grammar-home-btn-disabled'}" ${hasData ? `href="#/${currentLang}/grammar/${t.id}"` : ''}>${t.icon} ${t.title}</a>`;
          }).join('')}
        </div>
      </div>
    </div>
  `;

  const grid = app.querySelector('.level-grid');
  if (grid) {
    grid.addEventListener('click', function (e) {
      const card = e.target.closest('[data-level]');
      if (card) {
        const level = parseInt(card.getAttribute('data-level'));
        navigate(`/${currentLang}/lesson/${level}`);
      }
    });
  }
}

// ------------------------------------------------------------
// renderLesson(level) — Conversation lesson (language-aware)
// ------------------------------------------------------------
async function renderLesson(level) {
  showLessonBg(currentLang);
  const app = document.getElementById('app');
  const lang = getLang();
  const levelData = await DataLoader.loadLevel(currentLang, level);
  const ff = lang.foreignField; // e.g. 'chinese' or 'spanish'
  const pf = lang.pronField;   // e.g. 'pinyin' or 'pronunciation'
  const titles = await DataLoader.getTitles(currentLang);

  if (!levelData) {
    app.innerHTML = `
      <div class="error-page">
        <div class="error-emoji">😥</div>
        <h2 class="error-title">레벨을 찾을 수 없습니다</h2>
        <p class="error-text">레벨 ${level} 데이터가 존재하지 않습니다.</p>
        <a href="#/${currentLang}" class="btn-game btn-primary">홈으로 돌아가기</a>
      </div>
    `;
    return;
  }

  const rawConversations = levelData.conversations || [];
  const vocabulary = levelData.vocabulary || [];
  const TOTAL_ROUNDS = 3;
  let currentRound = 1;
  let conversations = pickVariants(rawConversations);
  const totalBubbles = conversations.length;
  let visibleCount = 0;

  function pickVariants(raw) {
    return raw.map(conv => {
      if (conv.variants && conv.variants.length > 0) {
        const pick = conv.variants[Math.floor(Math.random() * conv.variants.length)];
        return { speaker: conv.speaker, ...pick };
      }
      return conv;
    });
  }

  function render() {
    const allRevealed = visibleCount >= totalBubbles;
    const isLastRound = currentRound >= TOTAL_ROUNDS;

    let bubblesHTML = '';
    conversations.slice(0, visibleCount).forEach((conv) => {
      const isA = conv.speaker === 'A';
      const foreignText = conv[ff];
      const pronText = conv[pf];
      bubblesHTML += `
        <div class="bubble-row ${isA ? 'bubble-row-left' : 'bubble-row-right'}">
          <div class="bubble ${isA ? 'bubble-a' : 'bubble-b'}">
            <div class="bubble-speaker">${isA ? '👤 A' : '👥 B'}</div>
            <p class="bubble-chinese ${conv.highlight ? 'bubble-highlight' : ''}">${foreignText} ${ttsButton(foreignText)}</p>
            <p class="bubble-pinyin">${pronText}</p>
            <p class="bubble-korean">${conv.korean}</p>
          </div>
        </div>
      `;
    });

    let vocabHTML = '';
    if (allRevealed && isLastRound && vocabulary.length > 0) {
      vocabHTML = `
        <div class="vocab-section animate-slide-up">
          <div class="vocab-header">
            <span class="vocab-icon">📝</span>
            <h2 class="vocab-title">핵심 단어</h2>
          </div>
          <div class="vocab-grid">
            ${vocabulary.map((word) => `
              <div class="vocab-card card-game">
                <p class="vocab-chinese">${word[ff]} ${ttsButton(word[ff])}</p>
                <p class="vocab-pinyin">${word[pf]}</p>
                <p class="vocab-korean">${word.korean}</p>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    let bottomBtnHTML = '';
    if (allRevealed && isLastRound) {
      bottomBtnHTML = `
        <div class="lesson-quiz-btn animate-slide-up">
          <button class="btn-game btn-success quiz-start-btn" id="startQuizBtn">🎯 퀴즈 시작</button>
        </div>
      `;
    } else if (allRevealed && !isLastRound) {
      bottomBtnHTML = `
        <div class="lesson-quiz-btn animate-slide-up">
          <button class="btn-game btn-next-round" id="nextRoundBtn">다음 대화 시나리오로 (${currentRound} / ${TOTAL_ROUNDS})</button>
        </div>
      `;
    }

    let revealBtnHTML = '';
    if (!allRevealed) {
      revealBtnHTML = `
        <div class="lesson-reveal-btn">
          <button class="btn-game btn-primary reveal-next-btn" id="revealNextBtn">
            다음 대화 보기 (${visibleCount + 1} / ${totalBubbles})
          </button>
        </div>
      `;
    }

    let roundDots = '';
    for (let i = 1; i <= TOTAL_ROUNDS; i++) {
      const cls = i < currentRound ? 'round-dot completed' : i === currentRound ? 'round-dot active' : 'round-dot';
      roundDots += `<span class="${cls}">${i}</span>`;
    }

    const foreignTitle = levelData[lang.titleField] || '';

    app.innerHTML = `
      <div class="lesson-page">
        <div class="lesson-container">
          <a href="#/${currentLang}/levels" class="vocab-back-btn">학습 페이지로</a>
          <div class="lesson-header card-game">
            <div class="lesson-header-top">
              <span class="lesson-level-badge">${level}</span>
              <div class="lesson-header-info">
                <h1 class="lesson-title">${levelData.title}</h1>
                <p class="lesson-title-cn">${foreignTitle}</p>
              </div>
            </div>
            ${levelData.description ? `<p class="lesson-description">${levelData.description}</p>` : ''}
            <div class="lesson-header-bottom">
              <div class="round-indicator">
                <span class="round-label">대화</span>
                ${roundDots}
              </div>
              <div class="auto-tts-toggle">
                <label class="tts-switch">
                  <input type="checkbox" id="autoTTSSwitch" ${_autoTTS ? 'checked' : ''}>
                  <span class="tts-slider"></span>
                </label>
                <span class="auto-tts-label">자동 음성 ${_autoTTS ? 'ON' : 'OFF'}</span>
              </div>
            </div>
          </div>

          ${renderProgressBar(visibleCount, totalBubbles, `대화 ${currentRound}/${TOTAL_ROUNDS} — 진행: ${visibleCount} / ${totalBubbles}`)}
        </div>

        <div class="lesson-container bubbles-container">
          ${bubblesHTML}
        </div>

        <div class="lesson-container">
          ${revealBtnHTML}
          ${vocabHTML}
          ${bottomBtnHTML}
        </div>
      </div>
    `;

    const autoTTSSwitch = document.getElementById('autoTTSSwitch');
    if (autoTTSSwitch) {
      autoTTSSwitch.addEventListener('change', (e) => {
        setAutoTTS(e.target.checked);
        const label = document.querySelector('.auto-tts-label');
        if (label) label.textContent = '자동 음성 ' + (_autoTTS ? 'ON' : 'OFF');
      });
    }

    function scrollToLastBubble() {
      setTimeout(() => {
        const bubbles = document.querySelectorAll('.bubble-row');
        if (bubbles.length > 0) {
          bubbles[bubbles.length - 1].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 50);
    }

    // 초기 로드 시 마지막 대화로 스크롤
    scrollToLastBubble();

    const revealBtn = document.getElementById('revealNextBtn');
    if (revealBtn) {
      revealBtn.addEventListener('click', () => {
        if (visibleCount < totalBubbles) {
          visibleCount++;
          render();
          scrollToLastBubble();
          if (_autoTTS && visibleCount > 0) {
            setTimeout(() => speakForeign(conversations[visibleCount - 1][ff]), 50);
          }
        }
      });
    }

    const nextRoundBtn = document.getElementById('nextRoundBtn');
    if (nextRoundBtn) {
      nextRoundBtn.addEventListener('click', () => {
        currentRound++;
        conversations = pickVariants(rawConversations);
        visibleCount = 1;
        render();
        scrollToLastBubble();
        setTimeout(() => {
          if (_autoTTS) speakForeign(conversations[0][ff]);
        }, 300);
      });
    }

    const quizBtn = document.getElementById('startQuizBtn');
    if (quizBtn) {
      quizBtn.addEventListener('click', () => {
        navigate(`/${currentLang}/quiz/${level}`);
      });
    }
  }

  visibleCount = 1;
  render();
  if (_autoTTS) {
    const speakFirst = () => speakForeign(conversations[0][ff]);
    // 음성 목록이 이미 로드되었으면 바로 재생, 아니면 로드 후 재생
    if (window.speechSynthesis && window.speechSynthesis.getVoices().length > 0) {
      setTimeout(speakFirst, 400);
    } else if (window.speechSynthesis) {
      const onReady = () => {
        window.speechSynthesis.removeEventListener('voiceschanged', onReady);
        setTimeout(speakFirst, 200);
      };
      window.speechSynthesis.addEventListener('voiceschanged', onReady);
    }
  }
}

// ------------------------------------------------------------
// renderQuiz(level) — Quiz (language-aware)
// ------------------------------------------------------------
async function renderQuiz(level) {
  showLessonBg(currentLang);
  const app = document.getElementById('app');
  const lang = getLang();
  const levelData = await DataLoader.loadLevel(currentLang, level);
  const ff = lang.foreignField;
  const pf = lang.pronField;
  const titles = await DataLoader.getTitles(currentLang);

  if (!levelData) {
    app.innerHTML = `
      <div class="error-page">
        <div class="error-emoji">😵</div>
        <h1 class="error-title">퀴즈를 찾을 수 없습니다</h1>
        <p class="error-text">레벨 ${level} 데이터가 존재하지 않습니다.</p>
        <a href="#/${currentLang}" class="btn-game btn-primary">홈으로 돌아가기</a>
      </div>
    `;
    return;
  }

  const rawConvs = levelData.conversations || [];
  const allSentences = rawConvs.map(conv => {
    if (conv.variants && conv.variants.length > 0) {
      const pick = conv.variants[Math.floor(Math.random() * conv.variants.length)];
      return { speaker: conv.speaker, ...pick };
    }
    return conv;
  });

  // 1) 단어 시험 4문제
  const vocab = levelData.vocabulary || [];
  const shuffledVocab = [...vocab].sort(() => Math.random() - 0.5);
  const vocabQuestions = shuffledVocab.slice(0, 4).map(word => {
    const wrongAnswers = vocab
      .filter(w => w.korean !== word.korean)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map(w => w.korean);
    const options = [...wrongAnswers];
    const answerIdx = Math.floor(Math.random() * 4);
    options.splice(answerIdx, 0, word.korean);
    return {
      type: 'vocab',
      question: `${word[ff]} (${word[pf]})`,
      tts: word[ff],
      options,
      answer: answerIdx
    };
  });

  // 2) 외국어→한국어 3문제
  const shuffledSentences = [...allSentences].sort(() => Math.random() - 0.5);
  const foreignToKrQuestions = shuffledSentences.slice(0, 3).map(sent => {
    const wrongAnswers = allSentences
      .filter(s => s.korean !== sent.korean)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map(s => s.korean);
    const options = [...wrongAnswers];
    const answerIdx = Math.floor(Math.random() * 4);
    options.splice(answerIdx, 0, sent.korean);
    return {
      type: 'foreign_to_kr',
      question: sent[ff],
      tts: sent[ff],
      options,
      answer: answerIdx
    };
  });

  // 3) 한국어→외국어 3문제
  const remainingSentences = shuffledSentences.slice(3);
  const krToForeignPool = remainingSentences.length >= 3 ? remainingSentences : [...allSentences].sort(() => Math.random() - 0.5);
  const krToForeignQuestions = krToForeignPool.slice(0, 3).map(sent => {
    const wrongAnswers = allSentences
      .filter(s => s[ff] !== sent[ff])
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map(s => s[ff]);
    const options = [...wrongAnswers];
    const answerIdx = Math.floor(Math.random() * 4);
    options.splice(answerIdx, 0, sent[ff]);
    return {
      type: 'kr_to_foreign',
      question: sent.korean,
      options,
      answer: answerIdx
    };
  });

  const questions = [...vocabQuestions, ...foreignToKrQuestions, ...krToForeignQuestions];
  const totalQuestions = questions.length;
  const OPTION_LABELS = ['A', 'B', 'C', 'D'];

  let currentQuestion = 0;
  let selected = null;
  let score = 0;

  function render() {
    const question = questions[currentQuestion];
    const typeLabel = lang.quizLabels[question.type] || question.type;

    let optionsHTML = '';
    question.options.forEach((option, index) => {
      let optClass = 'quiz-option';
      if (selected !== null) {
        if (selected === index && index === question.answer) optClass += ' quiz-correct';
        else if (selected === index) optClass += ' quiz-wrong';
        else if (index === question.answer) optClass += ' quiz-correct';
        else optClass += ' quiz-option-default';
      } else {
        optClass += ' quiz-option-default';
      }
      optionsHTML += `
        <button class="${optClass}" data-option="${index}" ${selected !== null ? 'disabled' : ''}>
          <span class="quiz-option-label">${OPTION_LABELS[index]}</span>
          <span>${option}</span>
        </button>
      `;
    });

    let feedbackHTML = '';
    if (selected !== null) {
      if (selected === question.answer) {
        feedbackHTML = '<div class="quiz-feedback animate-fade-in"><p class="quiz-feedback-correct">정답입니다! 🎉</p></div>';
      } else {
        feedbackHTML = `<div class="quiz-feedback animate-fade-in"><p class="quiz-feedback-wrong">오답! 정답은 <span class="quiz-feedback-answer">${question.options[question.answer]}</span></p></div>`;
      }
    }

    app.innerHTML = `
      <div class="quiz-page">
        <div class="quiz-header">
          <span class="quiz-level-info">레벨 ${level} — ${titles[level] || ''}</span>
          <span class="quiz-counter">${currentQuestion + 1} / ${totalQuestions}</span>
        </div>

        ${renderProgressBar(currentQuestion + 1, totalQuestions)}

        <div class="quiz-type-badge-wrapper">
          <span class="quiz-type-badge">${typeLabel}</span>
        </div>

        <div class="quiz-question">
          <h2 class="quiz-question-text">${question.question}${question.tts ? ' ' + ttsButton(question.tts) : ''}</h2>
        </div>

        <div class="quiz-options" id="quizOptions">
          ${optionsHTML}
        </div>

        ${feedbackHTML}

        <div class="quiz-score-indicator">
          현재 점수: ${score} / ${currentQuestion + (selected !== null ? 1 : 0)}
        </div>
      </div>
    `;

    if (_autoTTS && selected === null && question.tts) {
      setTimeout(() => speakForeign(question.tts), 100);
    }

    const optionsContainer = document.getElementById('quizOptions');
    if (optionsContainer) {
      optionsContainer.addEventListener('click', function (e) {
        if (selected !== null) return;
        const btn = e.target.closest('[data-option]');
        if (!btn) return;

        const index = parseInt(btn.getAttribute('data-option'));
        selected = index;
        if (index === question.answer) score++;
        const newScore = score;
        window.speechSynthesis.cancel();
        render();

        setTimeout(() => {
          if (currentQuestion + 1 < totalQuestions) {
            currentQuestion++;
            selected = null;
            render();
          } else {
            navigate(`/${currentLang}/result/${level}?score=${newScore}&total=${totalQuestions}`);
          }
        }, 1500);
      });
    }
  }

  render();
}

// ------------------------------------------------------------
// renderResult(level, searchParams) — Result (language-aware)
// ------------------------------------------------------------
async function renderResult(level, searchParams) {
  const app = document.getElementById('app');
  const lang = getLang();
  const scoreVal = parseInt(searchParams.get('score')) || 0;
  const total = parseInt(searchParams.get('total')) || 5;
  const PASS_THRESHOLD = 8;
  const TOTAL_QUESTIONS = 10;
  const passed = scoreVal >= PASS_THRESHOLD;
  const totalLevels = await DataLoader.getTotal(currentLang);
  const isLastLevel = level >= totalLevels;
  const nextLevel = level + 1;

  if (passed) {
    Progress.completeLevel(level, scoreVal);
    createConfetti();
  }

  let buttonsHTML = '';
  if (passed) {
    if (!isLastLevel) {
      buttonsHTML += `<button class="result-btn result-btn-next" data-action="next">다음 레벨 &rarr;</button>`;
    }
    buttonsHTML += `<button class="result-btn result-btn-home-pass" data-action="home">홈으로</button>`;
  } else {
    buttonsHTML += `
      <button class="result-btn result-btn-retry" data-action="retry">다시 도전</button>
      <button class="result-btn result-btn-review" data-action="review">복습하기</button>
      <button class="result-btn result-btn-home-fail" data-action="home">홈으로</button>
    `;
  }

  app.innerHTML = `
    <div class="result-page">
      ${randomPhotoHTML()}
      <div class="result-card-wrapper">
        <div class="result-card ${passed ? 'result-card-pass' : 'result-card-fail'}">
          <div class="result-top-bar ${passed ? 'result-top-bar-pass' : 'result-top-bar-fail'}"></div>
          <div class="result-content">
            <div class="result-emoji animate-bounce">${passed ? '🎉' : '😅'}</div>
            <h1 class="result-title ${passed ? 'result-title-pass' : 'result-title-fail'}">
              ${passed ? '축하합니다!' : '아쉬워요!'}
            </h1>
            <p class="result-subtitle">
              ${passed ? `레벨 ${level}을 통과했어요!` : `레벨 ${level} 통과 기준에 못 미쳤어요.`}
            </p>
            <div class="result-score-circle ${passed ? 'result-score-pass' : 'result-score-fail'}">
              <div>
                <span class="result-score-num ${passed ? 'result-score-num-pass' : 'result-score-num-fail'}">${scoreVal}</span>
                <span class="result-score-total ${passed ? 'result-score-total-pass' : 'result-score-total-fail'}">/${total}</span>
              </div>
            </div>
            <p class="result-pass-info">통과 기준: ${PASS_THRESHOLD}/${TOTAL_QUESTIONS} (${Math.round((PASS_THRESHOLD / TOTAL_QUESTIONS) * 100)}%)</p>
            <div class="result-buttons" id="resultButtons">${buttonsHTML}</div>
          </div>
          <div class="result-corner result-corner-left">
            <div class="result-corner-shape ${passed ? 'result-corner-pass' : 'result-corner-fail-left'}"></div>
          </div>
          <div class="result-corner result-corner-right">
            <div class="result-corner-shape ${passed ? 'result-corner-pass-right' : 'result-corner-fail-right'}"></div>
          </div>
        </div>
      </div>
    </div>
  `;

  const btnContainer = document.getElementById('resultButtons');
  if (btnContainer) {
    btnContainer.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      switch (btn.getAttribute('data-action')) {
        case 'next': navigate(`/${currentLang}/lesson/${nextLevel}`); break;
        case 'retry': navigate(`/${currentLang}/quiz/${level}`); break;
        case 'review': navigate(`/${currentLang}/lesson/${level}`); break;
        case 'home': navigate(`/${currentLang}`); break;
      }
    });
  }
}

// ------------------------------------------------------------
// Background image overlay
// ------------------------------------------------------------
let _bgOverlay = null;

function showLessonBg(langCode) {
  if (!_bgOverlay) {
    _bgOverlay = document.createElement('div');
    _bgOverlay.id = 'lesson-bg-overlay';
    document.body.appendChild(_bgOverlay);
  }
  const num = String(Math.floor(Math.random() * 5) + 1).padStart(3, '0');
  _bgOverlay.style.backgroundImage = `url('data/${langCode}/images/${num}.jpg')`;
  _bgOverlay.style.display = 'block';
}

function hideLessonBg() {
  if (_bgOverlay) _bgOverlay.style.display = 'none';
}

// ------------------------------------------------------------
// Init on DOMContentLoaded
// ------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  handleRoute();

  // Global TTS click delegation — data-clip(mp3)이 있으면 클립 재생, 없으면 브라우저 TTS
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.tts-btn');
    if (btn) {
      e.preventDefault();
      e.stopPropagation();
      if (btn.dataset.clip) PatternAudio.playUrl(btn.dataset.clip, btn.getAttribute('data-tts'));
      else speakForeign(btn.getAttribute('data-tts'));
    }
  });
});
