import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
  ShieldCheck,
  Terminal,
  Type,
} from 'lucide-react';
import { findLessonMeta, loadLessonById } from '@/services/contentLoader';
import { buildSpeechSegmentsFromBlocks } from '@/services/tts/textCleaner';
import { defaultTtsProvider } from '@/services/tts/webSpeechProvider';
import { TtsPlayerBar } from '@/components/tts/TtsPlayerBar';
import { LessonRenderer } from '@/components/markdown/LessonRenderer';
import { ParentGuideDrawer } from '@/components/parent/ParentGuideDrawer';
import { useStudyStore } from '@/store/useStudyStore';
import type { ParsedLesson } from '@/types/content';
import type { FontScale } from '@/types/progress';

export function LessonPage() {
  const { lessonId = '' } = useParams();
  const [lesson, setLesson] = useState<ParsedLesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // TTS state
  const [activeSegIdx, setActiveSegIdx] = useState<number>(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [ttsError, setTtsError] = useState<string | null>(null);

  const {
    parentModeUnlocked,
    fontScale,
    setFontScale,
    ttsPrefs,
    completedLessons,
    markLessonCompleted,
  } = useStudyStore();

  const meta = findLessonMeta(lessonId);

  useEffect(() => {
    let active = true;
    setLoading(true);
    defaultTtsProvider.stop();
    setIsPlaying(false);
    setIsPaused(false);
    setActiveSegIdx(-1);

    loadLessonById(lessonId)
      .then((res) => {
        if (active) {
          setLesson(res);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setLesson(null);
          setLoading(false);
        }
      });

    return () => {
      active = false;
      defaultTtsProvider.stop();
    };
  }, [lessonId]);

  const segments = useMemo(() => {
    if (!lesson) return [];
    return buildSpeechSegmentsFromBlocks(lesson.blocks, parentModeUnlocked, ttsPrefs.codeStrategy);
  }, [lesson, parentModeUnlocked, ttsPrefs.codeStrategy]);

  const handlePlayFrom = useCallback(
    (startIndex: number) => {
      setTtsError(null);
      setIsPlaying(true);
      setIsPaused(false);
      defaultTtsProvider.speakSegments(segments, startIndex, {
        rate: ttsPrefs.rate,
        voiceURI: ttsPrefs.voiceURI,
        codeStrategy: ttsPrefs.codeStrategy,
        onSegmentStart: (idx) => {
          setActiveSegIdx(idx);
        },
        onComplete: () => {
          setIsPlaying(false);
          setIsPaused(false);
          setActiveSegIdx(-1);
        },
        onError: (msg) => {
          setTtsError(msg);
          setIsPlaying(false);
          setIsPaused(false);
        },
      });
    },
    [segments, ttsPrefs]
  );

  const handleSpeakBlock = useCallback(
    (blockId: string) => {
      const idx = segments.findIndex((s) => s.blockId === blockId);
      if (idx !== -1) {
        handlePlayFrom(idx);
      }
    },
    [segments, handlePlayFrom]
  );

  const handlePause = () => {
    defaultTtsProvider.pause();
    setIsPaused(true);
  };

  const handleResume = () => {
    defaultTtsProvider.resume();
    setIsPaused(false);
  };

  const handleStop = () => {
    defaultTtsProvider.stop();
    setIsPlaying(false);
    setIsPaused(false);
    setActiveSegIdx(-1);
  };

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
        正在载入星域课堂讲义...
      </div>
    );
  }

  if (!lesson || !meta) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <h2 className="text-lg font-bold text-slate-800">该课时正文暂未编写上线</h2>
        <p className="mt-2 text-sm text-slate-500">
          请返回闯关地图选择已标注「进入课堂」的样板课程，或按 <code className="inline-code">docs/PRE_L1_SYLLABUS.md</code> 继续编写本课内容。
        </p>
        <Link
          to="/map"
          className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>返回 8 级闯关地图</span>
        </Link>
      </div>
    );
  }

  const { frontmatter, blocks } = lesson;
  const isCompleted = Boolean(completedLessons[frontmatter.id]);
  const activeBlockId = activeSegIdx >= 0 && segments[activeSegIdx] ? segments[activeSegIdx].blockId : null;

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      {/* Breadcrumb & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/map"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-teal-700"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>返回 {meta.levelInfo.shortName} 地图</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          {/* Font Scale Switcher */}
          <div className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2 py-1 text-xs">
            <Type className="h-3.5 w-3.5 text-slate-400" />
            {(['sm', 'md', 'lg'] as FontScale[]).map((sc) => (
              <button
                key={sc}
                type="button"
                onClick={() => setFontScale(sc)}
                className={`rounded-md px-2 py-0.5 font-semibold ${
                  fontScale === sc ? 'bg-teal-600 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {sc === 'sm' ? '小' : sc === 'md' ? '中' : '大'}
              </button>
            ))}
          </div>

          {parentModeUnlocked && frontmatter.parentGuide && (
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-100"
            >
              <ShieldCheck className="h-4 w-4 text-amber-700" />
              <span>打开 3 分钟家长导学卡</span>
            </button>
          )}
        </div>
      </div>

      {/* Lesson Title Header Card */}
      <header className="rounded-3xl border border-teal-200/80 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-teal-600 px-3 py-0.5 text-xs font-bold text-white">
            {meta.levelInfo.shortName} · 第 {frontmatter.order} 课
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600">
            <Clock className="h-3.5 w-3.5" />
            教学 {frontmatter.estimatedMinutes} 分钟 + 练习 {frontmatter.practiceMinutes} 分钟
          </span>
          {frontmatter.thinkingTool && (
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
              <Compass className="h-3.5 w-3.5" />
              本课思维工具：{frontmatter.thinkingTool.kidName}
            </span>
          )}
          {isCompleted && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              已完成课堂学习
            </span>
          )}
        </div>
        <h1 className="mt-3 text-2xl font-extrabold text-slate-900">{frontmatter.title}</h1>
        <p className="mt-1.5 text-sm text-slate-600">{frontmatter.subtitle}</p>

        {/* Dev-C++ skills & kpIds */}
        {frontmatter.devcppSkills && frontmatter.devcppSkills.length > 0 && (
          <div className="mt-4 rounded-xl bg-slate-50 p-3.5 text-xs text-slate-700">
            <div className="mb-1.5 flex items-center gap-1.5 font-bold text-slate-800">
              <Terminal className="h-3.5 w-3.5 text-teal-600" />
              <span>本课 Dev-C++ / 小熊猫 C++ 实操技能</span>
            </div>
            <ul className="list-disc space-y-1 pl-5">
              {frontmatter.devcppSkills.map((sk, idx) => (
                <li key={idx}>{sk}</li>
              ))}
            </ul>
          </div>
        )}
      </header>

      {/* Sticky TTS Control Bar */}
      <TtsPlayerBar
        segments={segments}
        activeSegmentIndex={activeSegIdx}
        isPlaying={isPlaying}
        isPaused={isPaused}
        onPlayFrom={handlePlayFrom}
        onPause={handlePause}
        onResume={handleResume}
        onStop={handleStop}
        errorMsg={ttsError}
      />

      {/* Main Markdown Lesson Body */}
      <article className="rounded-3xl border border-slate-200/80 bg-white px-6 py-7 shadow-xs sm:px-10">
        <LessonRenderer
          blocks={blocks}
          parentModeUnlocked={parentModeUnlocked}
          fontScale={fontScale}
          activeTtsBlockId={activeBlockId}
          onSpeakBlock={handleSpeakBlock}
        />

        {/* External Reference Links */}
        {frontmatter.externalRefs && frontmatter.externalRefs.length > 0 && (
          <div className="mt-8 border-t border-slate-100 pt-5">
            <div className="mb-2 text-xs font-bold text-slate-500">权威延伸阅读与外链传送门</div>
            <div className="flex flex-wrap gap-2">
              {frontmatter.externalRefs.map((ref, idx) => (
                <a
                  key={idx}
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-teal-800 hover:border-teal-300 hover:bg-teal-50"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>{ref.title}</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </article>

      {/* Bottom Action Bar: Mark Complete & Enter 30-min Practice */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-teal-200 bg-teal-50/70 p-5">
        <div>
          <h3 className="text-base font-bold text-teal-950">60 分钟课堂学完啦！</h3>
          <p className="text-xs text-teal-800">
            先标记完成领取星辰记录，再趁热打铁进入「30 分钟课后闯关练习」巩固今天的知识！
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => markLessonCompleted(frontmatter.id)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
              isCompleted
                ? 'border border-emerald-300 bg-emerald-100 text-emerald-800'
                : 'border border-teal-300 bg-white text-teal-800 hover:bg-teal-100'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>{isCompleted ? '已打卡完成' : '标记本课已学完'}</span>
          </button>
          <Link
            to={`/practice/${frontmatter.id}`}
            onClick={() => markLessonCompleted(frontmatter.id)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-teal-700"
          >
            <span>进入 30 分钟闯关练习</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <ParentGuideDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        frontmatter={frontmatter}
      />
    </div>
  );
}
