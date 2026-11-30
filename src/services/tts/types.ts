import type { TtsCodeStrategy } from '@/types/progress';

export interface TtsSegment {
  blockId: string;
  text: string;
}

export interface TtsVoiceInfo {
  voiceURI: string;
  name: string;
  lang: string;
  localService: boolean;
}

export interface TtsSpeakOptions {
  rate: number;
  voiceURI?: string;
  codeStrategy: TtsCodeStrategy;
  onSegmentStart?: (index: number, blockId: string) => void;
  onComplete?: () => void;
  onError?: (message: string) => void;
}

/**
 * 抽象 TTS 语音服务接口
 * 一期由 WebSpeechTtsProvider 实现（零后端/离线可用），
 * 后续可无侵入替换为 StaticAudioTtsProvider（Edge-TTS 静态音频）或第三方云端语音 API。
 */
export interface ITtsProvider {
  readonly id: string;
  isSupported(): boolean;
  getVoices(): TtsVoiceInfo[];
  speakSegments(segments: TtsSegment[], startIndex: number, options: TtsSpeakOptions): void;
  pause(): void;
  resume(): void;
  stop(): void;
}
