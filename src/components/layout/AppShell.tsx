import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Award,
  BookOpen,
  ClipboardCheck,
  Compass,
  Eye,
  Home,
  Lock,
  Settings,
  ShieldCheck,
  Wrench,
  X,
} from 'lucide-react';
import { useStudyStore } from '@/store/useStudyStore';

interface AppShellProps {
  children: React.ReactNode;
}

const NAV_ITEMS = [
  { to: '/', label: '成长仪表盘', short: '首页', icon: Home },
  { to: '/map', label: '8 级闯关地图', short: '地图', icon: Compass },
  { to: '/exam', label: '全真模拟考', short: '模考', icon: ClipboardCheck },
  { to: '/diagnostics', label: '诊断与错题本', short: '诊断', icon: Award },
  { to: '/toolkit', label: 'Dev-C++ 百宝箱', short: '工具', icon: Wrench },
  { to: '/settings', label: '档案与设置', short: '设置', icon: Settings },
];

function isNavActive(pathname: string, to: string) {
  return to === '/' ? pathname === '/' : pathname.startsWith(to);
}

export function AppShell({ children }: AppShellProps) {
  const location = useLocation();
  const {
    profile,
    parentModeUnlocked,
    parentPin,
    unlockParentMode,
    lockParentMode,
  } = useStudyStore();

  const [showParentModal, setShowParentModal] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [mathA] = useState(() => 13 + Math.floor(Math.random() * 7));
  const [mathB] = useState(() => 6 + Math.floor(Math.random() * 4));
  const [mathInput, setMathInput] = useState('');
  const [modalError, setModalError] = useState('');
  const [showEyeCareBanner, setShowEyeCareBanner] = useState(false);

  // PRD §3.3: Gentle eye-care reminder after 40 minutes of continuous study
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowEyeCareBanner(true);
    }, 40 * 60 * 1000);
    return () => window.clearTimeout(timer);
  }, []);

  const handleParentUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === parentPin || Number(mathInput.trim()) === mathA * mathB) {
      unlockParentMode();
      setShowParentModal(false);
      setPinInput('');
      setMathInput('');
      setModalError('');
    } else {
      setModalError('验证未通过：请输入正确的家长口令（默认 2026）或答对右侧算术题。');
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F9F7] text-slate-800">
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-teal-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-2 px-3 sm:h-16 sm:gap-3 sm:px-6">
          <Link to="/" className="flex shrink-0 items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-600 to-emerald-500 text-white shadow-xs">
              <BookOpen className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 whitespace-nowrap text-sm font-extrabold tracking-tight text-slate-900 sm:text-base">
                <span>GESP-Study</span>
                <span className="hidden rounded-full bg-teal-50 px-2 py-0.5 text-[11px] font-semibold text-teal-700 xl:inline">
                  代码星图学院
                </span>
              </div>
              <div className="hidden whitespace-nowrap text-[11px] text-slate-500 2xl:block">
                CCF GESP C++ 1–8 级 · 小学生开源考级学习平台
              </div>
            </div>
          </Link>

          <nav className="ml-auto hidden min-w-0 items-center justify-end gap-0.5 lg:flex">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = isNavActive(location.pathname, item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-2 py-2 text-[13px] font-medium transition xl:px-2.5 xl:text-sm ${
                    active
                      ? 'bg-teal-50 text-teal-800'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-2 lg:ml-1">
            <span className="hidden whitespace-nowrap text-xs text-slate-500 xl:inline">
              {profile.nickname}
            </span>
            {parentModeUnlocked ? (
              <button
                type="button"
                onClick={lockParentMode}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-xs font-bold text-amber-900 transition hover:bg-amber-100 sm:px-3"
                title="点击切回孩子自主学习模式"
              >
                <ShieldCheck className="h-4 w-4 shrink-0 text-amber-700" />
                <span>家长伴学中</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setModalError('');
                  setShowParentModal(true);
                }}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-amber-300 hover:bg-amber-50 hover:text-amber-900 sm:px-3"
              >
                <Lock className="h-3.5 w-3.5 shrink-0" />
                <span>家长伴学</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Gentle 40-min eye care banner */}
      {showEyeCareBanner && (
        <div className="mx-auto mt-3 max-w-7xl px-4 sm:px-6">
          <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-900">
            <div className="flex items-center gap-2">
              <Eye className="h-4 w-4 text-emerald-600" />
              <span>
                <strong>护眼小提醒：</strong>已经专注学习满 40 分钟啦！起来喝口水、远眺窗外 3 分钟再继续吧～
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowEyeCareBanner(false)}
              className="rounded p-1 hover:bg-emerald-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 pt-5 pb-24 sm:px-6 sm:pt-6 lg:pb-6">{children}</main>

      {/* Footer */}
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur lg:hidden">
        <div className="grid grid-cols-6 pb-[env(safe-area-inset-bottom)]">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isNavActive(location.pathname, item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex flex-col items-center justify-center gap-0.5 px-1 py-2 text-[11px] font-medium ${
                  active ? 'text-teal-700' : 'text-slate-500'
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span className="whitespace-nowrap">{item.short}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      <footer className="mt-12 border-t border-slate-200/80 bg-white/70 pt-6 pb-24 text-center text-xs text-slate-500 lg:pb-6">
        <div className="mx-auto max-w-7xl px-4">
          <p>
            GESP-Study · 代码星图学院（纯前端开源学习平台）｜ 严格遵循 CCF GESP C++11 认证标准
          </p>
          <p className="mt-1">
            代码采用 MIT 协议 · 原创课程采用 CC BY-NC-SA 4.0 协议 · 本地数据保存在浏览器 localStorage，建议定期导出 JSON 备份
          </p>
        </div>
      </footer>

      {/* Parent Mode Anti-Peek Verification Modal */}
      {showParentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]">
          <div className="w-full max-w-md rounded-2xl border border-amber-200 bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-amber-600" />
                <h3 className="text-base font-bold text-slate-900">开启「家长伴学模式」</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowParentModal(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mb-4 text-xs leading-relaxed text-slate-600">
              开启后将解锁《3 分钟家长导学卡》、苏格拉底启发话术、PREP 抽查题与编程参考答案。以下两种方式<strong>任选其一</strong>即可验证（防止孩子误点偷看答案）：
            </p>
            <form onSubmit={handleParentUnlock} className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  方式 1：输入家长口令（默认 <code className="inline-code">2026</code>，可在设置修改）
                </label>
                <input
                  type="password"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="输入 4 位口令"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-amber-400 focus:outline-none"
                />
              </div>
              <div className="text-center text-xs text-slate-400">或者</div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  方式 2：口算验证 — {mathA} × {mathB} = ?
                </label>
                <input
                  type="number"
                  value={mathInput}
                  onChange={(e) => setMathInput(e.target.value)}
                  placeholder="输入算术结果"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-amber-400 focus:outline-none"
                />
              </div>

              {modalError && (
                <div className="rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700">{modalError}</div>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowParentModal(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-white hover:bg-amber-600"
                >
                  解锁伴学模式
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
