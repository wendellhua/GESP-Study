import type { ITtsProvider, TtsSegment, TtsSpeakOptions, TtsVoiceInfo } from './types';

const PREFERRED_ZH_VOICES = [
  'Microsoft Xiaoxiao',
  'Microsoft Yunxi',
  'Microsoft Xiaoyi',
  'Tingting',
  'Google 普通话',
  'Microsoft Huihui',
];

export class WebSpeechTtsProvider implements ITtsProvider {
  readonly id = 'web-speech';
  private activeRunId = 0;
  private isPausedState = false;

  isSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  }

  getVoices(): TtsVoiceInfo[] {
    if (!this.isSupported()) return [];
    const raw = window.speechSynthesis.getVoices();
    const zhVoices = raw.filter((v) => v.lang.toLowerCase().startsWith('zh'));
    const list = zhVoices.length > 0 ? zhVoices : raw;

    return list
      .map((v) => ({
        voiceURI: v.voiceURI,
        name: v.name,
        lang: v.lang,
        localService: v.localService,
      }))
      .sort((a, b) => {
        const scoreA = PREFERRED_ZH_VOICES.findIndex((p) => a.name.includes(p));
        const scoreB = PREFERRED_ZH_VOICES.findIndex((p) => b.name.includes(p));
        const rankA = scoreA === -1 ? 999 : scoreA;
        const rankB = scoreB === -1 ? 999 : scoreB;
        return rankA - rankB;
      });
  }

  speakSegments(segments: TtsSegment[], startIndex: number, options: TtsSpeakOptions): void {
    if (!this.isSupported()) {
      options.onError?.('当前浏览器暂不支持语音合成（Web Speech API），建议使用最新版 Edge 或 Chrome 浏览器。');
      return;
    }

    this.stop();
    if (segments.length === 0 || startIndex < 0 || startIndex >= segments.length) {
      options.onComplete?.();
      return;
    }

    const runId = ++this.activeRunId;
    this.isPausedState = false;

    const allNativeVoices = window.speechSynthesis.getVoices();
    const selectedNativeVoice =
      allNativeVoices.find((v) => v.voiceURI === options.voiceURI) ||
      allNativeVoices.find((v) => PREFERRED_ZH_VOICES.some((p) => v.name.includes(p))) ||
      allNativeVoices.find((v) => v.lang.toLowerCase().startsWith('zh'));

    const speakNext = (idx: number) => {
      if (runId !== this.activeRunId) return;
      if (idx >= segments.length) {
        options.onComplete?.();
        return;
      }

      const seg = segments[idx];
      const utterance = new SpeechSynthesisUtterance(seg.text);
      utterance.lang = selectedNativeVoice?.lang || 'zh-CN';
      utterance.rate = Math.min(2, Math.max(0.5, options.rate));
      utterance.pitch = 1.0;
      if (selectedNativeVoice) {
        utterance.voice = selectedNativeVoice;
      }

      utterance.onstart = () => {
        if (runId !== this.activeRunId) return;
        options.onSegmentStart?.(idx, seg.blockId);
      };

      utterance.onend = () => {
        if (runId !== this.activeRunId) return;
        speakNext(idx + 1);
      };

      utterance.onerror = (ev) => {
        if (runId !== this.activeRunId) return;
        if (ev.error === 'interrupted' || ev.error === 'canceled') return;
        options.onError?.(`语音播报中断（${ev.error}），请尝试切换系统中文语音包或稍后重试。`);
      };

      window.speechSynthesis.speak(utterance);
    };

    speakNext(startIndex);
  }

  pause(): void {
    if (!this.isSupported()) return;
    if (window.speechSynthesis.speaking && !this.isPausedState) {
      window.speechSynthesis.pause();
      this.isPausedState = true;
    }
  }

  resume(): void {
    if (!this.isSupported()) return;
    if (this.isPausedState || window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      this.isPausedState = false;
    }
  }

  stop(): void {
    this.activeRunId++;
    this.isPausedState = false;
    if (this.isSupported()) {
      window.speechSynthesis.cancel();
    }
  }
}

export const defaultTtsProvider: ITtsProvider = new WebSpeechTtsProvider();
