import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Compass,
  Lock,
  Sparkles,
} from 'lucide-react';
import { getBlocksByLevel, levelsCatalog } from '@/services/contentLoader';
import { useStudyStore } from '@/store/useStudyStore';

const LESSON_TYPE_BADGE: Record<string, { label: string; cls: string }> = {
  prep: { label: '启航准备课', cls: 'bg-emerald-100 text-emerald-800' },
  lesson: { label: '核心新授课', cls: 'bg-teal-100 text-teal-800' },
  math_bridge: { label: '数学前置加油站', cls: 'bg-purple-100 text-purple-800' },
  review: { label: '复习 / 模考', cls: 'bg-amber-100 text-amber-800' },
};

export function CurriculumMapPage() {
  const [selectedLevel, setSelectedLevel] = useState<number>(1);
  const { completedLessons } = useStudyStore();

  const currentLevelInfo =
    levelsCatalog.levels.find((l) => l.level === selectedLevel) || levelsCatalog.levels[0];
  const officialBlocks = getBlocksByLevel(selectedLevel);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">8 级星域冒险闯关地图</h1>
        <p className="mt-1 text-sm text-slate-600">
          严格对齐 CCF GESP C++ 1–8 级认证标准（总计 136 规划课时），支持自由预览各星域知识蓝图。
        </p>
      </div>

      {/* Horizontal Star Domain Selector */}
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-9">
        {levelsCatalog.levels.map((lvl) => {
          const active = lvl.level === selectedLevel;
          const doneInLvl = lvl.lessons.filter((ls) => completedLessons[ls.id]).length;
          return (
            <button
              key={lvl.code}
              type="button"
              onClick={() => setSelectedLevel(lvl.level)}
              className={`rounded-2xl border p-3 text-left transition ${
                active
                  ? 'border-teal-600 bg-teal-600 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-teal-300 hover:bg-teal-50/40'
              }`}
            >
              <div className="text-xs font-extrabold">{lvl.shortName}</div>
              <div
                className={`mt-1 truncate text-[11px] ${active ? 'text-teal-100' : 'text-slate-500'}`}
              >
                {lvl.totalLessons} 课时
              </div>
              {doneInLvl > 0 && (
                <div
                  className={`mt-1 text-[10px] font-semibold ${
                    active ? 'text-amber-200' : 'text-emerald-600'
                  }`}
                >
                  已学 {doneInLvl} 课
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Domain Hero Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="rounded-full px-3 py-0.5 text-xs font-bold text-white"
                style={{ backgroundColor: currentLevelInfo.accentColor }}
              >
                {currentLevelInfo.shortName}
              </span>
              <span className="text-xs font-medium text-slate-500">
                建议学龄：{currentLevelInfo.gradeRange}
              </span>
              {currentLevelInfo.examDurationMinutes > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600">
                  <Clock className="h-3 w-3" />
                  官方考试 {currentLevelInfo.examDurationMinutes} 分钟
                </span>
              )}
            </div>
            <h2 className="text-xl font-extrabold text-slate-900">{currentLevelInfo.name}</h2>
            <p className="text-sm text-slate-600">{currentLevelInfo.description}</p>
          </div>

          {currentLevelInfo.mockExams && currentLevelInfo.mockExams.length > 0 && (
            <Link
              to={`/exam/${currentLevelInfo.mockExams[0].examId}`}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-indigo-700"
            >
              <ClipboardCheck className="h-4 w-4" />
              <span>进入本级全真模拟考</span>
            </Link>
          )}
        </div>

        {/* Official CCF Knowledge Blocks */}
        {officialBlocks.length > 0 && (
          <div className="mt-5 border-t border-slate-100 pt-4">
            <div className="mb-2 text-xs font-bold text-slate-500">
              本级 CCF 官方认证知识块（共 {officialBlocks.length} 块）
            </div>
            <div className="flex flex-wrap gap-2">
              {officialBlocks.map((b) => (
                <span
                  key={b.blockId}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                >
                  <span className="mr-1 font-mono text-[11px] text-teal-700">{b.blockId}</span>
                  {b.name}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lesson Path List */}
      {currentLevelInfo.lessons.length > 0 ? (
        <div className="space-y-3">
          {currentLevelInfo.lessons.map((lesson) => {
            const done = Boolean(completedLessons[lesson.id]);
            const typeMeta = LESSON_TYPE_BADGE[lesson.type] || LESSON_TYPE_BADGE.lesson;
            const isReady = lesson.status === 'ready';

            return (
              <div
                key={lesson.id}
                className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-4 transition ${
                  isReady
                    ? 'border-slate-200 bg-white shadow-xs hover:border-teal-300'
                    : 'border-dashed border-slate-200 bg-slate-50/70'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-extrabold ${
                      done
                        ? 'bg-emerald-100 text-emerald-700'
                        : isReady
                        ? 'bg-teal-100 text-teal-800'
                        : 'bg-slate-200/80 text-slate-500'
                    }`}
                  >
                    {done ? <CheckCircle2 className="h-5 w-5" /> : String(lesson.order).padStart(2, '0')}
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${typeMeta.cls}`}>
                        {typeMeta.label}
                      </span>
                      {lesson.thinkingKidName && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">
                          <Compass className="h-3 w-3" />
                          {lesson.thinkingKidName}
                        </span>
                      )}
                      {!isReady && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-slate-200/70 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                          <Lock className="h-3 w-3" />
                          教案大纲已就绪 · 正文待编写
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-slate-900">{lesson.title}</h3>
                    <p className="text-xs text-slate-500">{lesson.subtitle}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {isReady && lesson.contentPath && (
                    <>
                      <Link
                        to={`/lesson/${lesson.id}`}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700"
                      >
                        <BookOpen className="h-4 w-4" />
                        <span>{done ? '复习课堂' : '进入课堂 (60m)'}</span>
                      </Link>
                      <Link
                        to={`/practice/${lesson.id}`}
                        className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        课后练习 (30m)
                      </Link>
                    </>
                  )}
                  {isReady && lesson.mockExamId && (
                    <Link
                      to={`/exam/${lesson.mockExamId}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
                    >
                      <ClipboardCheck className="h-4 w-4" />
                      <span>开始全真模考</span>
                    </Link>
                  )}
                  {isReady && !lesson.contentPath && !lesson.mockExamId && (
                    <span className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-400">
                      课时已登记，入口尚未配置
                    </span>
                  )}
                  {!isReady && (
                    <span className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-400">
                      按 PRE_L1_SYLLABUS 排期编写中
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <Sparkles className="mx-auto h-8 w-8 text-teal-500" />
          <h3 className="mt-3 text-base font-bold text-slate-800">
            {currentLevelInfo.name}（共规划 {currentLevelInfo.totalLessons} 课时）
          </h3>
          <p className="mx-auto mt-1.5 max-w-xl text-xs leading-relaxed text-slate-500">
            本星域的全部官方知识块已在上方注册进全站诊断字典，详细模块规划见 <code className="inline-code">docs/PRD.md</code> 第 4.3 节。按 Phase 2–4 路线图滚动编写上线，欢迎通过 GitHub PR 共建课程！
          </p>
        </div>
      )}
    </div>
  );
}
