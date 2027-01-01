#!/usr/bin/env python3
"""중급 회화 코스(드라마 대본 읽기)용 오디오 클립 생성 (edge-tts 필요, OS 무관).

배역마다 다른 목소리로 대사를 읽어 data/<lang>/drama-audio/ 에 저장한다.
클립이 없는 대사는 앱에서 브라우저 TTS(Web Speech API)로 대체된다.

사용법 (저장소 루트에서):
    pip install edge-tts
    python tools/gen_drama_audio.py zh

출력:
    data/<lang>/drama-audio/<id>.mp3
    data/<lang>/drama-audio/manifest.json   { "<배역 id>|<대사>": "<id>" }
    (핵심 표현은 배역 id 대신 '_expr' 내레이터로 생성)

이미 있는 파일은 건너뛰므로, dramas.json을 고친 뒤 다시 실행하면 바뀐 대사만 생성된다.
배역의 목소리 설정(dramas.json의 characters[].voice)을 바꾸면 클립 id가 바뀌어 해당 배역 대사가 다시 생성된다.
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

# 핵심 표현(expressions)을 읽는 내레이터 — 앱의 DRAMA_EXPR_SPEAKER와 같아야 함
EXPR_SPEAKER = '_expr'

# 배역별 음성은 dramas.json의 characters[].voice ({voice, rate, pitch})에서 읽는다.
# 핵심 표현을 읽는 내레이터 음성만 여기서 언어별로 정한다.
EXPR_VOICE = {
    'zh': {'voice': 'zh-CN-XiaoxiaoNeural', 'rate': '-20%', 'pitch': '+0Hz'},
    'es': {'voice': 'es-ES-ElviraNeural', 'rate': '-15%', 'pitch': '+0Hz'},
    'ja': {'voice': 'ja-JP-NanamiNeural', 'rate': '-15%', 'pitch': '+0Hz'},
    'fr': {'voice': 'fr-FR-DeniseNeural', 'rate': '-15%', 'pitch': '+0Hz'},
    'vi': {'voice': 'vi-VN-HoaiMyNeural', 'rate': '-15%', 'pitch': '+0Hz'},
    'ar': {'voice': 'ar-SA-ZariyahNeural', 'rate': '-15%', 'pitch': '+0Hz'},
    'la': {'voice': 'it-IT-IsabellaNeural', 'rate': '-15%', 'pitch': '+0Hz'},  # 이탈리아어 음성 + 철자 변환
}

CONCURRENCY = 4


def manifest_key(speaker, text):
    return f'{speaker}|{text}'


def clip_id(cfg, speaker, text):
    sig = f"drama|{cfg['voice']}|{cfg['rate']}|{cfg['pitch']}|{speaker}|{text}"
    return hashlib.sha1(sig.encode('utf-8')).hexdigest()[:16]


async def render(sem, cfg, text, out):
    if os.path.exists(out):
        return False
    async with sem:
        tmp = out + '.tmp.mp3'
        for attempt in range(5):  # 서비스가 가끔 연결을 끊으므로 재시도
            try:
                await edge_tts.Communicate(spoken(cfg['voice'], text), cfg['voice'], rate=cfg['rate'], pitch=cfg['pitch']).save(tmp)
                break
            except Exception:
                if attempt == 4:
                    raise
                await asyncio.sleep(3 * (attempt + 1))
        os.replace(tmp, out)
    return True


async def main(lang):
    data_dir = os.path.join(ROOT, 'data', lang)
    out_dir = os.path.join(data_dir, 'drama-audio')
    os.makedirs(out_dir, exist_ok=True)

    data = json.load(open(os.path.join(data_dir, 'dramas.json'), encoding='utf-8'))
    manifest = {}
    jobs_spec = []
    voices = {EXPR_SPEAKER: EXPR_VOICE[lang]}
    episodes = []
    for series in data['series']:
        for c in series['characters']:
            if c['id'] in voices:
                raise SystemExit(f"배역 id 중복: {c['id']} (시리즈가 달라도 배역 id는 겹치면 안 됨)")
            voices[c['id']] = {'voice': c['voice']['voice'], 'rate': c['voice'].get('rate', '+0%'),
                               'pitch': c['voice'].get('pitch', '+0Hz')}
        episodes += series['episodes']
    for ep in episodes:
        items = list(ep['lines'])
        items += [{'speaker': EXPR_SPEAKER, 'foreign': ex['foreign']} for ex in ep.get('expressions', [])]
        for line in items:
            if not line.get('speaker') or not line.get('foreign'):
                continue
            key = manifest_key(line['speaker'], line['foreign'])
            if key in manifest:
                continue
            cfg = voices.get(line['speaker'])
            if not cfg:
                print(f"경고: 배역 '{line['speaker']}'의 음성 설정이 없어 건너뜀")
                continue
            cid = clip_id(cfg, line['speaker'], line['foreign'])
            manifest[key] = cid
            jobs_spec.append((cfg, line['foreign'], os.path.join(out_dir, f'{cid}.mp3')))

    sem = asyncio.Semaphore(CONCURRENCY)
    created = sum(await asyncio.gather(*(render(sem, *spec) for spec in jobs_spec)))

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
