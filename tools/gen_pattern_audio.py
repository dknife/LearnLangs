#!/usr/bin/env python3
"""중급 회화 코스(유형별 연습)용 오디오 클립 생성 (edge-tts 필요, OS 무관).

기기에 해당 언어 TTS 음성이 없으면 Web Speech API가 소리를 내지 못하므로,
유형별 연습은 미리 만든 mp3를 <audio>로 재생하고 클립이 없을 때만 브라우저 TTS로 대체한다.

사용법 (저장소 루트에서):
    pip install edge-tts
    python tools/gen_pattern_audio.py zh

출력:
    data/<lang>/pattern-audio/<id>.mp3
    data/<lang>/pattern-audio/manifest.json   { "문장": "<id>" }

이미 있는 파일은 건너뛰므로, patterns.json을 고친 뒤 다시 실행하면 바뀐 문장만 생성된다.
"""
import asyncio
import hashlib
import json
import os
import sys

import edge_tts

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from spoken_text import spoken  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# 언어별 edge-tts 음성 설정
LANG_CONFIG = {
    'zh': {'voice': 'zh-CN-XiaoxiaoNeural', 'rate': '-15%'},
    'es': {'voice': 'es-ES-ElviraNeural', 'rate': '-10%'},
    'ja': {'voice': 'ja-JP-NanamiNeural', 'rate': '-10%'},
    'fr': {'voice': 'fr-FR-DeniseNeural', 'rate': '-10%'},
    'vi': {'voice': 'vi-VN-HoaiMyNeural', 'rate': '-10%'},
    'ar': {'voice': 'ar-SA-ZariyahNeural', 'rate': '-10%'},
    # 라틴어 음성이 없어 이탈리아어 음성으로 읽음 (spoken_text.py가 고전 발음에 맞게 철자 변환)
    'la': {'voice': 'it-IT-IsabellaNeural', 'rate': '-10%'},
}

CONCURRENCY = 4


def clip_id(text):
    return hashlib.sha1(f'pattern|{text}'.encode('utf-8')).hexdigest()[:16]


async def render(sem, voice, rate, text, out):
    if os.path.exists(out):
        return False
    async with sem:
        tmp = out + '.tmp.mp3'
        for attempt in range(5):  # 서비스가 가끔 연결을 끊으므로 재시도
            try:
                await edge_tts.Communicate(spoken(voice, text), voice, rate=rate).save(tmp)
                break
            except Exception:
                if attempt == 4:
                    raise
                await asyncio.sleep(3 * (attempt + 1))
        os.replace(tmp, out)
    return True


async def main(lang):
    cfg = LANG_CONFIG[lang]
    data_dir = os.path.join(ROOT, 'data', lang)
    out_dir = os.path.join(data_dir, 'pattern-audio')
    os.makedirs(out_dir, exist_ok=True)

    data = json.load(open(os.path.join(data_dir, 'patterns.json'), encoding='utf-8'))
    texts = []
    for p in data['patterns']:
        for ex in p['examples']:
            if ex.get('foreign') and ex['foreign'] not in texts:
                texts.append(ex['foreign'])

    manifest = {t: clip_id(t) for t in texts}

    sem = asyncio.Semaphore(CONCURRENCY)
    jobs = [render(sem, cfg['voice'], cfg['rate'], t, os.path.join(out_dir, f'{cid}.mp3'))
            for t, cid in manifest.items()]
    created = sum(await asyncio.gather(*jobs))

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
        asyncio.run(main(code))
