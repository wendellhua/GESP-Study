import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  Calendar,
  ClipboardCheck,
  Compass,
  Download,
  Rocket,
  ShieldAlert,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { getLevelsWithQuestionBank, levelsCatalog } from '@/services/contentLoader';
import { BADGE_CATALOG, useStudyStore } from '@/store/useStudyStore';

function getNextExamInfo() {
  const now = new Date();
  for (const exam of levelsCatalog.upcomingExams) {
    const target = new Date(`${exam.date}T09:30:00`);
    const diffDays = Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays >= 0) {
      return { ...exam, diffDays };
    }
  }
  return { date: '2027-03-20', label: '下一期 CCF GESP 认证', diffDays: 90 };
}

export function DashboardPage() {
  const {
    profile,
    completedLessons,
    mistakes,
    examAttempts,
    earnedBadges,
    lessonsSinceBackup,
  } = useStudyStore();

  const nextExam = getNextExamInfo();
  const completedCount = Object.keys(completedLessons).length;
  const activeMistakeCount = Object.values(mistakes).filter((m) => !m.mastered).length;

  // Find next ready lesson not completed yet
  const readyLessons = levelsCatalog.levels.flatMap((lvl) =>
    lvl.lessons
      .filter((l) => l.status === 'ready' && l.contentPath)
      .map((l) => ({ levelName: lvl.shortName, ...l }))
  );
  const nextLesson =
    readyLessons.find((l) => !completedLessons[l.id]) || readyLessons[0];
  const nextStartIdx = Math.max(
    0,
    readyLessons.findIndex((l) => l.id === nextLesson?.id)
  );
  const featuredLessons = readyLessons.slice(nextStartIdx, nextStartIdx + 4);

  return (
    <div className="space-y-6">
      {/* Backup reminder banner (PRD §8.2 F5) */}
      {lessonsSinceBackup >= 5 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-300 bg-amber-50 px-5 py-3 text-sm text-amber-950">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 shrink-0 text-amber-600" />
            <span>
              你最近新增了不少学习与考试记录！纯前端记录存在浏览器本地，建议现在花 3 秒导出 JSON 档案防丢～
            </span>
          </div>
          <Link
            to="/settings"
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-amber-600"
          >
            <Download className="h-3.5 w-3.5" />
            <span>去导出备份</span>
          </Link>
        </div>
      )}

      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-teal-200/80 bg-gradient-to-br from-teal-700 via-teal-600 to-emerald-600 p-6 text-white shadow-md sm:p-8">
        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              <span>欢迎回到代码星图学院 · {profile.grade}</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              你好，{profile.nickname}！准备好今天的 60+30 分钟冒险了吗？
            </h1>
            <p className="text-sm leading-relaxed text-teal-50/95">
              星仔、比特狗和阿尔法导师已经就位！平时每周 1 课 + 寒暑假加练，3 年内稳扎稳打通关 CCF GESP C++ 1–8 级，为 CSP-J/S 竞赛打下硬核基本功。
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              {nextLesson && (
                <Link
                  to={`/lesson/${nextLesson.id}`}
                  className="inline-flex max-w-full items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-teal-800 shadow-sm transition hover:bg-teal-50 sm:px-5"
                >
                  <Rocket className="h-4 w-4 shrink-0" />
                  <span className="min-w-0">开始学习：{nextLesson.levelName} · {nextLesson.title.split('：')[0]}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              )}
              <Link
                to="/map"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <Compass className="h-4 w-4" />
                <span>查看 8 级闯关地图</span>
              </Link>
            </div>
          </div>

          {/* Exam Countdown Card */}
          <div className="shrink-0 rounded-2xl border border-white/25 bg-white/15 p-5 backdrop-blur lg:w-64">
            <div className="flex items-center gap-1.5 text-xs font-medium text-teal-100">
              <Calendar className="h-4 w-4" />
              <span>距离下次 CCF GESP 认证</span>
            </div>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-4xl font-black text-amber-300">{nextExam.diffDays}</span>
              <span className="text-sm font-medium text-teal-50">天</span>
            </div>
            <div className="mt-1 text-xs text-teal-100">{nextExam.label}</div>
            <div className="mt-0.5 font-mono text-[11px] text-teal-200">日期：{nextExam.date}</div>
          </div>
        </div>
      </section>

      {/* Key Stats Row */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>已完成课时</span>
            <BookOpenCheck className="h-4 w-4 text-teal-600" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900">{completedCount}</div>
          <div className="mt-1 text-xs text-slate-400">/ 136 规划总课时</div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>待攻克错题</span>
            <ClipboardCheck className="h-4 w-4 text-rose-500" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900">{activeMistakeCount}</div>
          <div className="mt-1 text-xs text-slate-400">道，连对 2 次即攻克</div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>全真模考记录</span>
            <Sparkles className="h-4 w-4 text-indigo-600" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900">{examAttempts.length}</div>
          <div className="mt-1 text-xs text-slate-400">
            {examAttempts[0] ? `最近 ${examAttempts[0].totalScore} 分` : '次，L1 卷已就绪'}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>点亮勋章</span>
            <Award className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900">{earnedBadges.length}</div>
          <div className="mt-1 text-xs text-slate-400">/ {Object.keys(BADGE_CATALOG).length} 枚</div>
        </div>
      </section>

      {/* MVP Ready Demo Lessons & Quick Actions */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs lg:col-span-2">
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                推荐继续学习（已上线 {readyLessons.length} 节课程 · {getLevelsWithQuestionBank().length} 个级别智能组卷题库）
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                按当前学习进度为你推荐接下来 4 课，也可以从地图浏览 Pre 与 L1–L8 的完整路径
              </p>
            </div>
            <Link to="/map" className="shrink-0 text-xs font-semibold whitespace-nowrap text-teal-700 hover:underline">
              查看全部课时 →
            </Link>
          </div>

          <div className="space-y-3">
            {featuredLessons.map((lesson) => {
              const done = Boolean(completedLessons[lesson.id]);
              return (
                <div
                  key={lesson.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 transition hover:border-teal-300 hover:bg-teal-50/30"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-teal-100 px-2 py-0.5 text-xs font-bold text-teal-800">
                        {lesson.levelName}
                      </span>
                      {lesson.thinkingKidName && (
                        <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">
                          思维工具：{lesson.thinkingKidName}
                        </span>
                      )}
                      {done && (
                        <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                          已完成
                        </span>
                      )}
                    </div>
                    <div className="font-bold text-slate-900">{lesson.title}</div>
                    <div className="text-xs text-slate-500">{lesson.subtitle}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/lesson/${lesson.id}`}
                      className="rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700"
                    >
                      进入课堂
                    </Link>
                    <Link
                      to={`/practice/${lesson.id}`}
                      className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      去刷题
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Quick Tools Column */}
        <div className="space-y-4">
          <Link
            to="/exam/l1-mock-01"
            className="block rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 to-white p-5 shadow-xs transition hover:border-indigo-400"
          >
            <div className="flex items-center gap-2 text-indigo-700">
              <ClipboardCheck className="h-5 w-5" />
              <span className="text-sm font-bold">GESP 一级全真模拟卷（第一套）</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              15 单选 + 10 判断 + 2 原创仿真编程题（120 分钟），交卷即出 7 大知识块能力雷达图与薄弱点复练处方！
            </p>
            <div className="mt-3 text-xs font-bold text-indigo-700">立即进入考场 →</div>
          </Link>

          <Link
            to="/toolkit"
            className="block rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50 to-white p-5 shadow-xs transition hover:border-teal-400"
          >
            <div className="flex items-center gap-2 text-teal-800">
              <Wrench className="h-5 w-5" />
              <span className="text-sm font-bold">Dev-C++ 报错红绿灯与速查百宝箱</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              小熊猫 C++ vs 经典 Dev-C++ 5.11 考场对照卡、8 大常见红字报错急救指南与 C++11 类型/ASCII 速查表。
            </p>
            <div className="mt-3 text-xs font-bold text-teal-700">打开百宝箱 →</div>
          </Link>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <h3 className="text-sm font-bold text-slate-800">最近点亮的勋章</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {earnedBadges.slice(0, 6).map((bId) => {
                const info = BADGE_CATALOG[bId];
                if (!info) return null;
                return (
                  <span
                    key={bId}
                    title={info.desc}
                    className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900"
                  >
                    <span>{info.emoji}</span>
                    <span>{info.title}</span>
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
