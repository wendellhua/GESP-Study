import { useEffect, useState } from 'react';
import { Volume2, Play, Pause, Square, SkipBack, SkipForward, AlertTriangle } from 'lucide-react';
import { defaultTtsProvider } from '@/services/tts/webSpeechProvider';
import type { TtsSegment, TtsVoiceInfo } from '@/services/tts/types';
import { useStudyStore } from '@/store/useStudyStore';

interface TtsPlayerBarProps {
  segments: TtsSegment[];
  activeSegmentIndex: number;
  isPlaying: boolean;
  isPaused: boolean;
  onPlayFrom: (index: number) => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  errorMsg?: string | null;
}

const RATES = [0.75, 0.95, 1.1, 1.25, 1.5];

export function TtsPlayerBar({
  segments,
  activeSegmentIndex,
  isPlaying,
  isPaused,
  onPlayFrom,
  onPause,
  onResume,
  onStop,
  errorMsg,
}: TtsPlayerBarProps) {
  const { ttsPrefs, setTtsPrefs } = useStudyStore();
  const [voices, setVoices] = useState<TtsVoiceInfo[]>([]);
  const supported = defaultTtsProvider.isSupported();

  useEffect(() => {
    if (!supported) return;
    const loadVoices = () => {
      const list = defaultTtsProvider.getVoices();
      setVoices(list);
      if (!ttsPrefs.voiceURI && list.length > 0) {
        setTtsPrefs({ voiceURI: list[0].voiceURI });
      }
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, [supported, ttsPrefs.voiceURI, setTtsPrefs]);

  if (!supported) {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-800">
        <AlertTriangle className="h-4 w-4 shrink-0" />
        <span>当前浏览器不支持内置语音朗读（Web Speech API），不影响文字阅读；建议使用最新版 Edge 或 Chrome 开启语音听读。</span>
      </div>
    );
  }

  return (
    <div className="sticky top-14 z-20 rounded-2xl border border-teal-200/90 bg-white/95 px-4 py-2.5 shadow-sm backdrop-blur sm:top-16">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Left playback controls */}
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
            <Volume2 className="h-4 w-4" />
          </div>
          <div className="mr-1 hidden sm:block">
            <div className="text-xs font-bold text-slate-800">TTS 语音听读</div>
            <div className="text-[11px] text-slate-500">
              {isPlaying
                ? `正在朗读第 ${activeSegmentIndex + 1} / ${segments.length} 段`
                : '点任意段落小喇叭也可从该段起读'}
            </div>
          </div>

          <button
            type="button"
            title="上一段"
            disabled={!isPlaying || activeSegmentIndex <= 0}
            onClick={() => onPlayFrom(Math.max(0, activeSegmentIndex - 1))}
            className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-35"
          >
            <SkipBack className="h-4 w-4" />
          </button>

          {!isPlaying ? (
            <button
              type="button"
              onClick={() => onPlayFrom(activeSegmentIndex >= 0 ? activeSegmentIndex : 0)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-teal-700"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>全文听读</span>
            </button>
          ) : isPaused ? (
            <button
              type="button"
              onClick={onResume}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-teal-700"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>继续</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onPause}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-amber-600"
            >
              <Pause className="h-3.5 w-3.5 fill-current" />
              <span>暂停</span>
            </button>
          )}

          <button
            type="button"
            title="下一段"
            disabled={!isPlaying || activeSegmentIndex >= segments.length - 1}
            onClick={() => onPlayFrom(Math.min(segments.length - 1, activeSegmentIndex + 1))}
            className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-35"
          >
            <SkipForward className="h-4 w-4" />
          </button>

          {isPlaying && (
            <button
              type="button"
              title="停止朗读"
              onClick={onStop}
              className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
            >
              <Square className="h-4 w-4 fill-current" />
            </button>
          )}
        </div>

        {/* Right TTS prefs */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <label className="flex items-center gap-1 text-slate-600">
            <span>语速</span>
            <select
              value={ttsPrefs.rate}
              onChange={(e) => setTtsPrefs({ rate: Number(e.target.value) })}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700"
            >
              {RATES.map((r) => (
                <option key={r} value={r}>
                  {r}x{r === 0.95 ? ' (适龄)' : ''}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-1 text-slate-600">
            <span>代码</span>
            <select
              value={ttsPrefs.codeStrategy}
              onChange={(e) =>
                setTtsPrefs({ codeStrategy: e.target.value as 'skip-summary' | 'verbalize' })
              }
              className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700"
            >
              <option value="skip-summary">智能简述（推荐）</option>
              <option value="verbalize">口语读运算符</option>
            </select>
          </label>

          {voices.length > 0 && (
            <select
              value={ttsPrefs.voiceURI}
              onChange={(e) => setTtsPrefs({ voiceURI: e.target.value })}
              className="max-w-[160px] truncate rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs text-slate-700"
              title="选择中文音色"
            >
              {voices.map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  {v.name}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {errorMsg && (
        <div className="mt-2 rounded-lg bg-rose-50 px-3 py-1.5 text-xs text-rose-700">{errorMsg}</div>
      )}
    </div>
  );
}
