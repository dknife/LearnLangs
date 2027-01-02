# LearnLangs - 외국어 생활회화 학습 웹서비스

## 프로젝트 개요
한국어 사용자를 위한 다국어 생활회화 학습 SPA. 7개 언어 × 25단계. GitHub Pages(https://dknife.github.io/LearnLangs/)로 배포되는 백엔드·빌드 없는 정적 사이트.

| 코드 | 언어 | 외국어 필드 | 발음 필드 | 제목 필드 | TTS |
|---|---|---|---|---|---|
| zh | 중국어 | `chinese` | `pinyin` | `titleCn` | zh-CN |
| es | 스페인어 | `spanish` | `pronunciation` | `titleEs` | es-ES |
| fr | 프랑스어 | `french` | `pronunciation` | `titleFr` | fr-FR |
| ja | 일본어 | `japanese` | `reading` | `titleJa` | ja-JP |
| ar | 아랍어 | `arabic` | `romanization` | `titleAr` | ar-SA |
| vi | 베트남어 | `vietnamese` | `pronunciation` | `titleVi` | vi-VN |
| la | 라틴어 | `latin` | `pronunciation` | `titleLa` | la |

## 기술 스택
- 순수 HTML/CSS/바닐라 JS (프레임워크·번들러·패키지 매니저 없음)
- Web Speech API (TTS)
- localStorage (진도·통계·설정)
- GitHub Pages + GitHub Actions 배포
- PWA (설치형 웹 앱, 오프라인 지원): `manifest.webmanifest` + 서비스 워커 `sw.js`

## 파일 구조
```
index.html           ← 엔트리 포인트 (헤더, <main id="app">, 푸터)
app.js               ← 설정·라우팅·렌더링·퀴즈 로직 전체
grammar-data.js      ← 문법 레벨 2~10 데이터 (GRAMMAR_EXTRA, 자동 생성된 한 줄 파일)
style.css            ← 전체 스타일
manifest.webmanifest ← PWA 앱 정보 (이름·아이콘·standalone)
sw.js                ← 서비스 워커 (오프라인 캐시, 아래 "PWA" 참고)
icons/               ← 앱 아이콘 (icon-192/512.png, apple-touch-icon.png)
images/              ← 마스코트(Louis.png, Harry.jpg), 페이지 랜덤 사진(img001~031.jpg)
data/{lang}/
  meta.json          ← totalLevels, 레벨별 한국어 제목
  level01~25.json    ← 레벨별 대화·어휘
  vocab.json         ← 단어장 (한글 초성 색인용)
  patterns.json      ← 중급 회화 코스 유형별 연습 데이터 (zh, es, ja, fr, la, vi, ar)
  pattern-audio/     ← 유형별 연습 mp3 클립 + manifest.json (zh, es, ja, fr, la, vi, ar)
  dramas.json        ← 중급 회화 코스 드라마 대본 읽기 데이터 (zh, es, ja, fr, la, vi, ar)
  drama-audio/       ← 드라마 대사·핵심 표현 mp3 클립 + manifest.json (zh, es, ja, fr, la, vi, ar)
  news.json          ← 고급 회화 코스 뉴스 보도 읽기 데이터 (zh, es, ja, fr, la, vi, ar)
  news-audio/        ← 뉴스 문장·주요 단어 mp3 클립 + manifest.json (zh, es, ja, fr, la, vi, ar)
  images/            ← 레슨/퀴즈 배경 이미지 (zh, es, fr, ja만 있음)
.github/workflows/deploy.yml
tools/gen_autoplay_audio.py ← 자동재생용 오디오 생성 스크립트 (macOS 전용, 배포되지 않음)
tools/gen_pattern_audio.py  ← 유형별 연습용 오디오 생성 스크립트 (edge-tts, OS 무관, 배포되지 않음)
tools/gen_drama_audio.py    ← 드라마 대본 읽기용 배역별 오디오 생성 스크립트 (edge-tts, 배포되지 않음)
tools/gen_news_audio.py     ← 뉴스 보도 읽기용 앵커·단어 오디오 생성 스크립트 (edge-tts, 배포되지 않음)
tools/spoken_text.py        ← 생성 스크립트 공통: TTS 입력 변환 (라틴어 → 이탈리아어 음성용 철자)
DESIGN.md            ← 디자인 가이드
WORKLOG.md           ← 과거 작업 기록 (일부 내용은 현재 구조와 다름)
```
`index.html`이 `grammar-data.js` → `app.js` 순서로 로드하며, `app.js`가 `GRAMMAR_EXTRA`를 `GRAMMAR_DATA`에 병합한다.

## app.js 구성
- `LANGS` — 언어별 코드/이름/이모지/progressKey/TTS/필드명/퀴즈 라벨
- `LANG_INTROS` — 언어 소개 페이지 내용
- `LANG_ALPHABETS` — 문자·알파벳표
- `GRAMMAR_TOPICS`, `GRAMMAR_DATA` — 문법 레벨 1 (2~10은 `grammar-data.js`)
- `DataLoader` — `meta.json`/레벨 JSON fetch 및 캐시
- `Progress` — 언어별 학습 진도 (`LANGS[lang].progressKey`, 예: `learnChinese_progress`)
- `PatternProgress` / `DramaProgress` / `NewsProgress` — 유형별 연습 / 드라마 대본 읽기 / 뉴스 보도 완료 기록 (`learnLangs_patterns_{lang}`, `learnLangs_dramas_{lang}`, `learnLangs_news_{lang}`, `makeCourseProgress`로 생성)
- `Trophies` — 방문/언어별 방문 통계 (`learnLangs_stats`)
- TTS — `speakForeign`, 자동 읽기 토글 (`learnLangs_autoTTS`)
- `render*` 함수 — 각 화면 렌더링

## 라우팅 (해시 기반, `handleRoute`)
| 해시 | 화면 |
|---|---|
| `#/` | 언어 선택 (`renderLangSelect`) |
| `#/{lang}` | 언어 소개 (`renderLangIntro`) — 상단 학습 모드 롤링 픽커(`renderCoursePicker`/`initCoursePicker`) |
| `#/{lang}/autoplay` | 자동재생 회화 학습 (`renderAutoPlay`, 현재 `AUTOPLAY_LANGS = ['zh', 'es', 'ja', 'fr', 'la', 'vi', 'ar']`만 노출) |
| `#/{lang}/intermediate` | 중급 회화 코스(유형별) — 유형 목록 (`renderIntermediate`, `INTERMEDIATE_LANGS = ['zh', 'es', 'ja', 'fr', 'la', 'vi', 'ar']`만) |
| `#/{lang}/pattern/N` | 유형별 연습 드릴 (`renderPatternDrill`) |
| `#/{lang}/dramas` | 중급 회화 코스(대본) — 작품 목록 (`renderDramaCourse`) |
| `#/{lang}/drama/{작품id}/N` | 드라마 대본 읽기 N화 (`renderDramaEpisode`) |
| `#/{lang}/drama/{작품id}/N/watch` | 드라마 자막 재생 모드 (`renderDramaWatch`, `?auto=1`이면 바로 재생) |
| `#/{lang}/drama/N(/watch)` | 예전 주소 → `shanghai` 작품으로 리다이렉트 |
| `#/{lang}/advanced` | 고급 회화 코스(뉴스 보도) — 기사 목록 (`renderAdvanced`, `ADVANCED_LANGS = ['zh', 'es', 'ja', 'fr', 'la', 'vi', 'ar']`만) |
| `#/{lang}/news/N` | 뉴스 기사 읽기 (`renderNewsArticle`) |
| `#/{lang}/news/N/vocab` | 기사 주요 단어 학습: 단어 카드 → 확인 퀴즈 (`renderNewsVocab`) |
| `#/{lang}/levels` | 레벨 목록 (`renderHome`) |
| `#/{lang}/lesson/N` | 대화 학습 (`renderLesson`) |
| `#/{lang}/quiz/N` | 퀴즈 (`renderQuiz`) |
| `#/{lang}/result/N?...` | 결과 (`renderResult`) |
| `#/{lang}/grammar/N` | 문법 (`renderGrammar`) |
| `#/{lang}/alphabet` | 문자표 (`renderAlphabet`) |
| `#/{lang}/vocab/{자음}` | 단어장 (`renderVocab`) |

## 레벨 JSON 형식
```json
{
  "level": 1, "title": "인사 & 자기소개", "titleCn": "...", "description": "...",
  "conversations": [{ "speaker": "A", "variants": [{ "chinese": "...", "pinyin": "...", "korean": "..." }] }],
  "vocabulary": [{ "chinese": "...", "pinyin": "...", "korean": "..." }],
  "quiz": [...]
}
```
- 대화 각 줄은 여러 `variants` 중 하나가 랜덤 선택됨
- 필드명은 언어별로 다름 (위 표 참고)
- `quiz` 필드는 현재 `app.js`에서 사용하지 않음 (퀴즈는 자동 생성)

## 핵심 로직
- 퀴즈는 레벨 데이터에서 매번 자동 생성: 단어 4 + 외국어→한국어 3 + 한국어→외국어 3 = 10문제
- 통과 기준: 8문제 이상 (`PASS_THRESHOLD = 8`)
- 모든 레벨 자유 접근, 통과한 레벨은 아이콘에 대각선 PASS 리본 표시

### 중급·고급 코스 공통 (zh, es, ja, fr, la, vi, ar)
- 모든 언어(중국어·스페인어·일본어·프랑스어·라틴어·베트남어·아랍어)가 같은 구성: 유형별 12개, 드라마 5편(28화), 뉴스 12편, 자동재생. 화면 코드는 언어 공통이고 데이터·오디오만 언어별
- 발음 표기: zh는 병음, ar은 로마자(기존 레벨 데이터처럼, 단어 안 함자는 '), es·ja·fr·la·vi는 한글 발음(기존 레벨 데이터와 같은 방식, vi의 -anh은 '아잉'으로 통일: thành 타잉, bánh 바잉). 화면 라벨은 `pronLabel(langCode)`. 유형 데이터의 발음 필드는 `pron`(예전 zh 데이터는 `pinyin`, 둘 다 지원)
- es 드라마: `madrid`(일상, 8화)·`oficina`(직장)·`viaje`(여행)·`detective`(추리)·`telenovela`(텔레노벨라). 배역 id 접두어 `md_`/`of_`/`vj_`/`dt_`/`tn_`
- ja 드라마: `tokyo`(일상, 8화)·`office`(직장, 오사카)·`travel`(규슈 여행)·`detective`(가마쿠라 추리)·`jidaigeki`(사극). 일본어 음성은 Keita(남)·Nanami(여) 둘뿐이라 배역은 pitch·rate로 구분(작품 안에서 같은 조합 금지)
- fr 드라마: `paris`(일상, 8화)·`bureau`(리옹 직장)·`voyage`(남프랑스 여행)·`detective`(브르타뉴 추리)·`epee`(17세기 검객 활극). 배역 id 접두어 `pa_`/`bu_`/`vo_`/`dt_`/`ep_`. `fr-CH-FabriceNeural`은 edge-tts에서 생성이 실패해 쓰지 않음
- la 드라마: `roma`(현대 로마 라틴어 여름학교, 8화)·`pompeii`(폼페이 분식집 직장)·`iter`(아피아 가도 여행)·`detective`(수부라 추리)·`gladiator`(카푸아 검투사 활극). 배역 id 접두어 `rm_`/`pm_`/`it_`/`dt_`/`gl_`. 라틴어 고전 발음 한글 표기(c=ㅋ, v=ㅂ, ae=아에)
- vi 드라마: `hanoi`(일상, 8화)·`congty`(호찌민 직장)·`mientrung`(중부 여행)·`detective`(메콩 델타 추리)·`kiemhiep`(무협). 접두어 `hn_`/`ct_`/`mt_`/`dt_`/`kh_`. 베트남어 음성은 NamMinh(남)·HoaiMy(여) 둘뿐이라 pitch·rate로 구분
- ar 드라마(표준 아랍어): `amman`(일상, 8화)·`sharika`(두바이 직장)·`rihla`(모로코 여행)·`detective`(알렉산드리아 추리)·`sahra`(사막 활극). 접두어 `am_`/`sh_`/`rh_`/`dt_`/`sa_`. 아랍어 문장은 `style.css`의 `unicode-bidi: plaintext` 규칙으로 오른쪽→왼쪽 표시
- **라틴어 음성**: edge-tts에 라틴어 음성이 없어 이탈리아어 `it-IT-DiegoNeural`(남)·`it-IT-IsabellaNeural`(여)만 사용(배역은 pitch·rate로 구분). 생성 스크립트들이 `tools/spoken_text.py`의 `spoken()`으로 합성 입력만 이탈리아어 철자로 바꿔(ce→che, ge→ghe, ph→f, ch→c 등) 고전 발음에 가깝게 읽힘. 매니페스트 키는 원문 그대로
- 뉴스 주요 단어 강조(`newsMarkVocab`)는 한자·가나가 든 단어는 부분 일치, 그 외(띄어쓰기 언어)는 단어 경계로만 찾음(대소문자 무시). 아랍어는 접두사(و·ب·ل·ال)가 붙은 형태와 일치하지 않으므로 `word`를 본문 토큰 그대로 씀
- 남자 목소리 통일: 자동재생 남자 화자(B) = 그 언어 드라마 남자 주인공 목소리 (zh `zh-CN-YunxiNeural`, es `es-ES-AlvaroNeural`, ja `ja-JP-KeitaNeural`, fr `fr-FR-HenriNeural`, la `it-IT-DiegoNeural`, vi `vi-VN-NamMinhNeural`, ar `ar-SA-HamedNeural`)
- 언어 추가 시: `data/{lang}/patterns.json`·`dramas.json`·`news.json` 생성, 세 `*_LANGS`에 코드 추가, 4개 생성 스크립트의 언어별 음성 설정(`LANG_CONFIG`/`EXPR_VOICE`/`VOCAB_VOICE`) 추가 후 오디오 생성

### 학습 모드 롤링 픽커 (언어 소개 페이지)
- 📘 초급 기초 회화(레벨 목록, 모든 언어) / 🎧 초급 자동 재생 회화 / 🧩 중급 회화 코스(유형별) / 🎬 중급 회화 코스(대본) / 📰 고급 회화 코스(뉴스)를 휠(스크롤 스냅 + rotateX)로 골라 "시작하기". 항목은 `courseOptions()` (`AUTOPLAY_LANGS`, `INTERMEDIATE_LANGS`, `ADVANCED_LANGS`에 따라 노출), 마지막 선택은 `learnLangs_coursePick`. 페이지 아래 "학습 시작하기"(`#introStart`)도 현재 선택을 따라감
- 항목 높이 56px — `COURSE_PICK_ITEM_H`와 `style.css`의 `.cp-item`/`.cp-pad`/`.cp-band`가 같아야 함

### 중급 회화 코스 — 유형별 연습
- 하나의 문장 유형(예: "除了…以外", "我觉得…")을 다양한 단어로 변형한 문장 8개로 연습
- 데이터는 `data/{lang}/patterns.json` — 언어와 무관하게 `foreign`/`pron`/`korean` 공통 필드 사용 (문법 데이터와 같은 방식)
- 드릴 방식: 한국어 문장 제시 → 말해 보기 → "표현 확인"으로 외국어·발음 공개(자동 발음 재생) → 다음 변형. 전부 끝나면 전체 문장 복습 목록 + 완료 기록
- 발음 재생은 미리 생성한 mp3(`data/{lang}/pattern-audio/*.mp3` + `manifest.json`)를 우선 사용하고, 클립이 없으면 Web Speech API로 대체 (`PatternAudio`) — 기기에 해당 언어 TTS 음성이 없으면 Web Speech가 무음이기 때문
- 오디오 생성: `pip install edge-tts` 후 `python tools/gen_pattern_audio.py zh`. **patterns.json의 문장을 바꾸면 다시 실행할 것**
- 완료한 유형은 `PatternProgress`(localStorage `learnLangs_patterns_{lang}`)에 저장되어 목록에 ✓ 배지 표시
- 다른 언어에 켜려면 `data/{lang}/patterns.json` 생성 + `INTERMEDIATE_LANGS`에 코드 추가 + 생성 스크립트 `LANG_CONFIG`에 음성 추가 후 오디오 생성

### 중급 회화 코스 — 대본 (드라마 대본 읽기)
- 오리지널 미니 드라마 5편 (실제 드라마 대본은 저작권 때문에 쓰지 않음). 유형별 연습의 12개 유형이 대사에 녹아 있음
  - `shanghai` 上海，你好！(일상, 8화) · `office` 菜鸟上班记(직장, 5화) · `travel` 云南，出发！(여행, 5화) · `detective` 胡同侦探社(추리, 5화) · `wuxia` 江湖客栈(무협, 5화)
- 데이터 `data/{lang}/dramas.json`: `series[]` = `{id, title, pron, korean, genre, icon, description, characters[], episodes[]}`
  - `characters[]` = `{id, name, pron, korean, desc, icon, voice: {voice, rate, pitch}}` — **배역 id는 작품이 달라도 겹치면 안 됨**(오디오 매니페스트 키), 새 작품은 접두어 사용(`of_`, `tr_`, `dt_`, `wx_`)
  - `episodes[]` = `{id, icon, title, titlePron, korean, summary, lines[], expressions[], questions[]}` — `lines[]` = `{speaker, foreign, pron, korean}` 또는 지문 `{direction}`, `questions[]` = `{q, options, answer(0부터)}`
- 완료 기록 id는 `작품id:화` (`dramaDoneKey`). 예전 숫자 기록은 `shanghai:N`으로 변환. 작품 마지막 화의 "다음"은 다음 작품 1화 (`findDramaEpisode`)
- 화면: 대본은 외국어만 표시 → 줄별 "해석 보기" 또는 "병음/해석 모두 보기" 토글(`learnLangs_dramaView`) → 전체 듣기(배역별 목소리로 차례 재생, 현재 줄 강조) → 핵심 표현 → 내용 이해 문제. 문제를 모두 풀면 `DramaProgress`에 완료 기록
- 오디오: `python tools/gen_drama_audio.py zh` (edge-tts). 매니페스트 키는 `배역id|대사`, 핵심 표현은 `_expr|표현`(앱의 `DRAMA_EXPR_SPEAKER`와 같아야 함). 배역 목소리는 `dramas.json`의 `characters[].voice`, 표현 내레이터는 스크립트의 `EXPR_VOICE`. **dramas.json의 대사·배역을 바꾸면 다시 실행할 것**
- 자막 재생 모드(`renderDramaWatch`): 대본을 처음부터 자동 재생하며 현재 대사를 자막(중국어/병음/한국어 각각 켜고 끄기)으로 크게 표시, 바로 앞 대사는 흐리게 함께 표시. 지문은 장면 카드로 `DRAMA_WATCH_DIRECTION_MS` 동안 보여 줌. 일시정지/이전·다음 대사/속도(0.75·1·1.25x)/키보드(스페이스, ←→)/Media Session 지원. 끝나면 "다음 화 자동 재생" 설정 시 카운트다운 후 `#/{lang}/drama/N+1/watch?auto=1`로 이동. 설정은 `learnLangs_dramaWatchView`. 타이머·키 리스너·wake lock 정리는 `handleRoute()`의 `stopDramaWatch()`
- `PatternAudio.playUrl(url, fallbackText, onEnd, rate)` / `PatternAudio.speak(text, onEnd)`로 연속 재생. 다른 재생이 시작되거나 `stop()`되면 이전 onEnd는 호출되지 않음

### 고급 회화 코스 — 뉴스 보도 읽기
- 학습용으로 만든 가상 뉴스 기사 12편(분야별 1편). 화면에 "학습용 가상 기사" 표시 — 실존 인물·기업 이름은 쓰지 않음
- 데이터 `data/{lang}/news.json`: `anchors` = `{앵커id: {voice, rate, pitch}}`, `articles[]` = `{id, icon, category, anchor, title, titlePron, korean, summary, paragraphs[[{foreign, pron, korean}]], vocab[], questions[]}`
  - `vocab[]` = `{word, pron, korean, example: {foreign, pron, korean}}` — `word`는 기사 본문에 그대로 들어 있어야 함(본문에서 밑줄로 강조)
- 기사 화면: 외국어 본문 → 문장을 누르면 병음·해석 표시, 병음/해석 모두 보기 토글(`learnLangs_newsView`), 전체 듣기(앵커 목소리, 읽는 문장의 해석 자동 표시, 속도 0.8·1·1.2x) → 주요 단어 → 내용 이해 문제. 문제를 모두 풀면 `read:N` 완료
- 단어 학습 화면: 단어 카드(뜻 확인 → 알아요 / 다시 볼래요) → 단어↔뜻 퀴즈. `NEWS_VOCAB_PASS`(8) 이상이면 `vocab:N` 완료
- 오디오: `python tools/gen_news_audio.py zh`. 매니페스트 키는 `앵커id|문장`, 단어·예문은 `_vocab|텍스트`(앱의 `NEWS_VOCAB_SPEAKER`와 같아야 함). **news.json을 바꾸면 다시 실행할 것**

### 자동재생 회화 학습 (`AutoPlay`)
- 시작 레벨 선택 → 레벨마다: 문장별 비슷한 표현 2개(원문 variant[0] + 나머지 중 랜덤 1개, `AUTOPLAY_VARIANTS_PER_LINE`) 외국어 → 한국어 해석 → "회화를 들려드립니다. 듣고 이해해 보세요." → 원문 대화(variant[0]) 외국어만 → "다음 레벨은 ○○ 상황입니다." → 아직 안 들은 레벨 중 랜덤
- 재생은 미리 생성한 mp3(`data/{lang}/audio/*.mp3` + `manifest.json`)를 하나의 `<audio>`로 이어 재생 → 화면 잠금/화면보호기 중에도 계속 재생, 잠금 화면 컨트롤(Media Session) 지원. 클립 끝에 무음 간격이 포함되어 있어 타이머를 쓰지 않음
- 오디오 생성: `python3 tools/gen_autoplay_audio.py zh` (macOS `say` + ffmpeg 필요, 남자 화자 B는 edge-tts `zh-CN-YunxiNeural` — 드라마 남자 주인공과 같은 목소리라 edge-tts도 설치 필요). **대화 데이터나 `meta.json` 제목을 바꾸면 다시 실행할 것** — 클립이 없는 문장은 Web Speech API로 대체되며 그 경우 화면 잠금 시 멈출 수 있음
- 안내 문구는 `app.js`의 `AUTOPLAY_PHRASES`와 생성 스크립트의 문구가 같아야 함
- 한 번에 한 곳에서만 재생(BroadcastChannel로 다른 탭 재생 중지), 탭을 닫으면(pagehide) 정지
- 일시정지/재개, 다음 레벨 건너뛰기, 그만하기 지원. 라우트가 바뀌면 `handleRoute()`에서 `AutoPlay.stop()`
- 다른 언어에도 켜려면 `AUTOPLAY_LANGS`에 코드 추가 + 생성 스크립트 `LANG_CONFIG`에 음성 설정 추가 후 오디오 생성

### PWA (설치·오프라인)
- `index.html`이 `sw.js`를 등록. 헤더 "📲 앱 설치" 버튼은 `beforeinstallprompt`가 올 때만 보임(`initInstallButton`), iOS는 언어 소개의 오프라인 카드에 "공유 → 홈 화면에 추가" 안내
- 캐시 전략(`sw.js`): 앱 코드(html/js/css)·데이터 JSON은 네트워크 우선(4초 넘거나 실패하면 캐시), mp3·이미지는 캐시 우선(한 번 들은 문장은 자동 저장). `<audio>`의 Range 요청은 캐시 파일을 잘라 206으로 응답(Safari 필수). 설치 시 앱 코드와 7개 언어 `meta.json`을 미리 저장 → 첫 화면은 항상 오프라인에서 열림
- 캐시 이름: `ll-shell-{VERSION}`(앱 코드, 배포마다 교체), `ll-data`(JSON), `ll-media`(mp3·이미지), `ll-fonts`. 키는 쿼리 없는 절대 URL. `VERSION`의 `__VERSION__`은 `deploy.yml`이 타임스탬프로 치환
- 언어 전체 내려받기(`Offline`, 언어 소개 페이지 `#offlineCard`): 매니페스트 4개에서 mp3 목록을 만들어 `ll-data`/`ll-media`에 직접 저장(요청에 `X-LL-Offline` 헤더 → 서비스 워커는 통과). 기록은 `learnLangs_offline`. 언어당 약 41~50MB. "업데이트"는 빠진 파일만 받고 JSON은 새로 받음
- 데이터를 못 불러오면(오프라인인데 저장 안 된 언어) `routeSafely()`가 안내 화면 표시. 드라마·뉴스 로더는 네트워크 오류를 던지고, 오디오 매니페스트는 오프라인 실패를 캐시하지 않음
- 새 언어를 추가하면 `sw.js`의 `LANG_CODES`에도 추가. 새 최상위 파일은 `SHELL_FILES`와 `deploy.yml`에 추가

## 주의사항
- 변경은 `app.js`, `style.css`, `grammar-data.js`, `data/` JSON을 직접 수정
- `main`에 push하면 GitHub Actions가 자동 배포. 배포 시 `index.html`의 `style.css`/`app.js`/`grammar-data.js` 참조에 `?v=타임스탬프`가 붙고, 위 파일들과 `data/`, `images/`만 `_site/`로 복사됨 → 새 최상위 파일을 추가하면 `deploy.yml`의 복사 목록에도 추가할 것
- 로컬 확인: 저장소 루트에서 `python3 -m http.server` 후 http://localhost:8000 (fetch 때문에 `file://`로는 동작하지 않음)

## 새 언어 추가 시
1. `data/{lang}/`에 `meta.json`, `level01~25.json`, `vocab.json` 생성
2. `app.js`의 `LANGS`, `LANG_INTROS`, `LANG_ALPHABETS`, `GRAMMAR_DATA`에 항목 추가
3. `grammar-data.js`의 `GRAMMAR_EXTRA`에 레벨 2~10 추가
4. `handleRoute()`의 라우트 정규식들(`(zh|es|fr|ja|ar|vi|la)`)에 언어 코드 추가 — 여러 곳에 하드코딩되어 있음
5. `index.html`의 description 등 언어 수 표기 확인
