"""TTS에 보낼 텍스트 변환 (화면·매니페스트의 문장은 그대로 두고 음성 합성 입력만 바꾼다).

라틴어: edge-tts에 라틴어 음성이 없어 이탈리아어 음성(it-IT-*)으로 읽는다.
이탈리아어 음성은 ce/ci를 '체/치', ge/gi를 '제/지'로 읽으므로, 사이트의 한글 발음(고전 발음:
Cicero → 키케로)과 맞도록 이탈리아어 철자로 바꿔 쓴다.
"""
import re


def _case(src, rep):
    return rep.upper() if src.isupper() and len(src) > 1 else (rep[0].upper() + rep[1:] if src[0].isupper() else rep)


def latin_for_italian(text):
    t = text
    # 그리스 차용 철자 → 발음대로 (ch=k, ph=f, th=t, rh=r)
    t = re.sub(r'(?i)ph', lambda m: _case(m.group(), 'f'), t)
    t = re.sub(r'(?i)th', lambda m: _case(m.group(), 't'), t)
    t = re.sub(r'(?i)rh', lambda m: _case(m.group(), 'r'), t)
    t = re.sub(r'(?i)ch', lambda m: _case(m.group(), 'c'), t)
    t = re.sub(r'y', 'i', t)
    t = re.sub(r'Y', 'I', t)
    # c/g는 언제나 k/g: e·i 앞에서는 ch/gh로
    t = re.sub(r'([cC])(?=[eiEI])', lambda m: m.group(1) + 'h', t)
    t = re.sub(r'([gG])(?=[eiEI])', lambda m: m.group(1) + 'h', t)
    return t


def spoken(voice, text):
    """voice: edge-tts 음성 이름."""
    if voice.startswith('it-IT-'):
        return latin_for_italian(text)
    return text
