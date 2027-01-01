#!/usr/bin/env python3
"""고급 회화 코스(뉴스 보도 읽기)용 오디오 클립 생성 (edge-tts 필요, OS 무관).

기사 문장은 기사별 앵커(news.json의 anchors / articles[].anchor) 목소리로,
주요 단어와 예문은 '_vocab' 내레이터 목소리로 읽어 data/<lang>/news-audio/ 에 저장한다.
클립이 없는 문장은 앱에서 브라우저 TTS(Web Speech API)로 대체된다.

사용법 (저장소 루트에서):
    pip install edge-tts
    python tools/gen_news_audio.py zh

출력:
    data/<lang>/news-audio/<id>.mp3
    data/<lang>/news-audio/manifest.json   { "<앵커 id>|<문장>": "<id>", "_vocab|<단어·예문>": "<id>" }

이미 있는 파일은 건너뛰므로, news.json을 고친 뒤 다시 실행하면 바뀐 문장만 생성된다.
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

# 주요 단어 내레이터 — 앱의 NEWS_VOCAB_SPEAKER와 같아야 함
VOCAB_SPEAKER = '_vocab'
VOCAB_VOICE = {
    'zh': {'voice': 'zh-CN-XiaoxiaoNeural', 'rate': '-20%', 'pitch': '+0Hz'},
    'es': {'voice': 'es-ES-ElviraNeural', 'rate': '-15%', 'pitch': '+0Hz'},
    'ja': {'voice': 'ja-JP-NanamiNeural', 'rate': '-15%', 'pitch': '+0Hz'},
    'fr': {'voice': 'fr-FR-DeniseNeural', 'rate': '-15%', 'pitch': '+0Hz'},
    'vi': {'voice': 'vi-VN-HoaiMyNeural', 'rate': '-15%', 'pitch': '+0Hz'},
    'ar': {'voice': 'ar-SA-ZariyahNeural', 'rate': '-15%', 'pitch': '+0Hz'},
    'la': {'voice': 'it-IT-IsabellaNeural', 'rate': '-15%', 'pitch': '+0Hz'},  # 이탈리아어 음성 + 철자 변환
}

CONCURRENCY = 4


def clip_id(cfg, speaker, text):
    sig = f"news|{cfg['voice']}|{cfg['rate']}|{cfg['pitch']}|{speaker}|{text}"
    return hashlib.sha1(sig.encode('utf-8')).hexdigest()[:16]


async def render(sem, cfg, text, out):
    if os.path.exists(out):
        return False
    async with sem:
        tmp = out + '.tmp.mp3'
        for attempt in range(6):  # 서비스가 가끔 연결을 끊으므로 간격을 두고 재시도
            try:
                await edge_tts.Communicate(spoken(cfg['voice'], text), cfg['voice'], rate=cfg['rate'], pitch=cfg['pitch']).save(tmp)
                break
            except Exception:
                if attempt == 5:
                    raise
                await asyncio.sleep(3 * (attempt + 1))
        os.replace(tmp, out)
    return True


async def main(lang):
    data_dir = os.path.join(ROOT, 'data', lang)
    out_dir = os.path.join(data_dir, 'news-audio')
    os.makedirs(out_dir, exist_ok=True)

    data = json.load(open(os.path.join(data_dir, 'news.json'), encoding='utf-8'))
    voices = {VOCAB_SPEAKER: VOCAB_VOICE[lang]}
    for aid, v in data['anchors'].items():
        voices[aid] = {'voice': v['voice'], 'rate': v.get('rate', '+0%'), 'pitch': v.get('pitch', '+0Hz')}

    manifest, jobs_spec = {}, []

    def add(speaker, text):
        key = f'{speaker}|{text}'
        if not text or key in manifest:
            return
        cfg = voices[speaker]
        cid = clip_id(cfg, speaker, text)
        manifest[key] = cid
        jobs_spec.append((cfg, text, os.path.join(out_dir, f'{cid}.mp3')))

    for art in data['articles']:
        add(art['anchor'], art['title'])
        for para in art['paragraphs']:
            for s in para:
                add(art['anchor'], s['foreign'])
        for v in art['vocab']:
            add(VOCAB_SPEAKER, v['word'])
            if v.get('example'):
                add(VOCAB_SPEAKER, v['example']['foreign'])

    sem = asyncio.Semaphore(CONCURRENCY)
    created = sum(await asyncio.gather(*(render(sem, *spec) for spec in jobs_spec)))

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
