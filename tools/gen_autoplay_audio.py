#!/usr/bin/env python3
"""자동재생 회화 학습용 오디오 클립 생성 (macOS 전용: `say` + ffmpeg 필요, 남자 화자는 edge-tts).

화면이 잠기면 모바일 브라우저가 Web Speech API 재생을 멈추므로,
자동재생 모드는 미리 만든 mp3를 <audio>로 재생한다. 클립 뒤에는 무음이 붙어 있어
JS 타이머 없이 'ended' 이벤트만으로 다음 클립을 이어 재생할 수 있다.

사용법 (저장소 루트에서):
    python3 tools/gen_autoplay_audio.py zh

출력:
    data/<lang>/audio/<id>.mp3
    data/<lang>/audio/manifest.json   { "A|문장": "<id>", "B|문장": "<id>", "ko|문장": "<id>" }

이미 있는 파일은 건너뛰므로, 데이터를 고친 뒤 다시 실행하면 바뀐 문장만 생성된다.
안내 문구는 app.js의 AUTOPLAY_PHRASES와 반드시 같아야 한다 (다르면 브라우저 TTS로 대체됨).
"""
import hashlib
import json
import os
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from spoken_text import spoken  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# 언어별 설정: foreign 필드, 화자별 음성, 말하기 속도(wpm)
# 음성이 dict이면 edge-tts로 생성 (pip install edge-tts). 남자 화자(B)는 드라마 대본의
# 남자 주인공 목소리(dramas.json의 minjun)와 같게 맞춘다.
LANG_CONFIG = {
    'zh': {
        'field': 'chinese',
        'voices': {'A': 'Tingting', 'B': {'voice': 'zh-CN-YunxiNeural', 'rate': '-10%', 'pitch': '+0Hz'}},
        'rate': 150,
    },
    # 스페인어: 여자(A)·남자(B) 모두 edge-tts. 남자는 스페인어 드라마 남자 주인공과 같은 목소리
    'es': {
        'field': 'spanish',
        'voices': {'A': {'voice': 'es-ES-ElviraNeural', 'rate': '-10%', 'pitch': '+0Hz'},
                   'B': {'voice': 'es-ES-AlvaroNeural', 'rate': '-10%', 'pitch': '+0Hz'}},
        'rate': 150,
    },
    'ja': {
        'field': 'japanese',
        'voices': {'A': {'voice': 'ja-JP-NanamiNeural', 'rate': '-10%', 'pitch': '+0Hz'},
                   'B': {'voice': 'ja-JP-KeitaNeural', 'rate': '-10%', 'pitch': '+0Hz'}},
        'rate': 150,
    },
    'fr': {
        'field': 'french',
        'voices': {'A': {'voice': 'fr-FR-DeniseNeural', 'rate': '-10%', 'pitch': '+0Hz'},
                   'B': {'voice': 'fr-FR-HenriNeural', 'rate': '-10%', 'pitch': '+0Hz'}},
        'rate': 150,
    },
    'vi': {
        'field': 'vietnamese',
        'voices': {'A': {'voice': 'vi-VN-HoaiMyNeural', 'rate': '-10%', 'pitch': '+0Hz'},
                   'B': {'voice': 'vi-VN-NamMinhNeural', 'rate': '-10%', 'pitch': '+0Hz'}},
        'rate': 150,
    },
    'ar': {
        'field': 'arabic',
        'voices': {'A': {'voice': 'ar-SA-ZariyahNeural', 'rate': '-10%', 'pitch': '+0Hz'},
                   'B': {'voice': 'ar-SA-HamedNeural', 'rate': '-10%', 'pitch': '+0Hz'}},
        'rate': 150,
    },
    # 라틴어: 라틴어 음성이 없어 이탈리아어 음성 + 철자 변환(spoken_text.py)으로 고전 발음에 가깝게 읽음
    'la': {
        'field': 'latin',
        'voices': {'A': {'voice': 'it-IT-IsabellaNeural', 'rate': '-10%', 'pitch': '+0Hz'},
                   'B': {'voice': 'it-IT-DiegoNeural', 'rate': '-10%', 'pitch': '+0Hz'}},
        'rate': 150,
    },
}
KO_VOICE = 'Yuna'
KO_RATE = 185

# 클립 뒤에 붙이는 무음(초): 다음 소리까지의 간격
PAD = {'A': 0.5, 'B': 0.5, 'ko': 0.8, 'announce': 1.0}

# app.js의 AUTOPLAY_PHRASES와 동일하게 유지
def phrase_level(title):
    return f'{title} 상황입니다.'

def phrase_next(title):
    return f'다음 레벨은 {title} 상황입니다.'

PHRASE_LISTEN = '회화를 들려드립니다. 듣고 이해해 보세요.'
PHRASE_DONE = '모든 레벨의 회화를 마쳤습니다. 수고하셨습니다.'


def clip_id(role, text, voice):
    # edge-tts 음성은 음성 설정까지 해시에 넣어, 음성을 바꾸면 클립이 새로 생성되게 한다
    tag = '' if isinstance(voice, str) else f"{voice['voice']}|{voice['rate']}|{voice['pitch']}|"
    return hashlib.sha1(f'{tag}{role}|{text}'.encode('utf-8')).hexdigest()[:16]


def synth(voice, rate, text, out):
    if isinstance(voice, str):
        for attempt in range(3):  # say가 가끔 멈추므로 시간 제한 후 재시도
            try:
                subprocess.run(['say', '-v', voice, '-r', str(rate), '-o', out, text], check=True, timeout=60)
                return
            except subprocess.TimeoutExpired:
                if attempt == 2:
                    raise
    import asyncio
    import edge_tts
    import time
    for attempt in range(6):  # 서비스가 가끔 연결을 끊으므로 간격을 두고 재시도
        try:
            asyncio.run(edge_tts.Communicate(spoken(voice['voice'], text), voice['voice'], rate=voice['rate'], pitch=voice['pitch']).save(out))
            if os.path.getsize(out) > 0:
                return
        except Exception:
            if attempt == 5:
                raise
        time.sleep(3 * (attempt + 1))


def render(job):
    role, text, voice, rate, pad, out = job
    if os.path.exists(out):
        return False
    with tempfile.TemporaryDirectory() as tmp:
        src = os.path.join(tmp, 'a.aiff' if isinstance(voice, str) else 'a.mp3')
        synth(voice, rate, text, src)
        subprocess.run([
            'ffmpeg', '-loglevel', 'error', '-y', '-i', src,
            '-af', f'adelay=50,apad=pad_dur={pad}',
            '-ac', '1', '-ar', '22050', '-b:a', '32k', out + '.tmp.mp3',
        ], check=True)
        os.replace(out + '.tmp.mp3', out)
    return True


def main(lang):
    cfg = LANG_CONFIG[lang]
    data_dir = os.path.join(ROOT, 'data', lang)
    out_dir = os.path.join(data_dir, 'audio')
    os.makedirs(out_dir, exist_ok=True)

    meta = json.load(open(os.path.join(data_dir, 'meta.json'), encoding='utf-8'))
    entries = {}  # key -> (role, text, voice, rate, pad)

    def add(role, text, pad_key=None):
        if not text:
            return
        if role == 'ko':
            voice, rate = KO_VOICE, KO_RATE
        else:
            voice, rate = cfg['voices'][role], cfg['rate']
        entries[f'{role}|{text}'] = (role, text, voice, rate, PAD[pad_key or role])

    for n in range(1, meta['totalLevels'] + 1):
        level = json.load(open(os.path.join(data_dir, f'level{n:02d}.json'), encoding='utf-8'))
        for conv in level.get('conversations', []):
            role = 'B' if conv.get('speaker') == 'B' else 'A'
            for v in conv.get('variants') or [conv]:
                add(role, v.get(cfg['field']))
                add('ko', v.get('korean'))
        title = meta['titles'][str(n)]
        add('ko', phrase_level(title), 'announce')
        add('ko', phrase_next(title), 'announce')
    add('ko', PHRASE_LISTEN, 'announce')
    add('ko', PHRASE_DONE, 'announce')

    manifest = {}
    jobs = []
    for key, (role, text, voice, rate, pad) in entries.items():
        cid = clip_id(role, text, voice)
        manifest[key] = cid
        jobs.append((role, text, voice, rate, pad, os.path.join(out_dir, f'{cid}.mp3')))

    with ThreadPoolExecutor(max_workers=os.cpu_count() or 4) as ex:
        created = sum(ex.map(render, jobs))

    # 더 이상 쓰이지 않는 클립 삭제
    keep = {f'{cid}.mp3' for cid in manifest.values()}
    removed = 0
    for f in os.listdir(out_dir):
        if f.endswith('.mp3') and f not in keep:
            os.remove(os.path.join(out_dir, f))
            removed += 1

    with open(os.path.join(out_dir, 'manifest.json'), 'w', encoding='utf-8') as fp:
        json.dump(manifest, fp, ensure_ascii=False, separators=(',', ':'), sort_keys=True)

    print(f'{lang}: {len(manifest)} clips ({created} created, {removed} removed)')


if __name__ == '__main__':
    for code in sys.argv[1:] or ['zh']:
        main(code)
