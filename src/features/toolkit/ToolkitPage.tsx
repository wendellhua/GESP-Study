import { useState } from 'react';
import { AlertTriangle, BookOpen, ExternalLink, Search, Terminal, Trophy } from 'lucide-react';
import { toolkitData } from '@/services/contentLoader';

export function ToolkitPage() {
  const [query, setQuery] = useState('');

  const filteredErrors = toolkitData.errors.filter((err) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      err.rawMessage.toLowerCase().includes(q) ||
      err.title.toLowerCase().includes(q) ||
      err.cause.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Dev-C++ 与竞赛速查百宝箱</h1>
        <p className="mt-1 text-sm text-slate-600">
          遇到红字报错不用慌！双版本 IDE 对照、常见报错急救字典、C++11 速查表与 CSP-J/S 衔接规则一站查阅。
        </p>
      </div>

      {/* 1. Red Panda vs Classic Dev-C++ 5.11 */}
      <section className="rounded-3xl border border-teal-200 bg-white p-6 shadow-xs">
        <div className="mb-4 flex items-center gap-2">
          <Terminal className="h-5 w-5 text-teal-600" />
          <h2 className="text-lg font-extrabold text-slate-900">{toolkitData.ideComparison.title}</h2>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <thead className="bg-teal-50 text-teal-950">
              <tr>
                <th className="border-b border-slate-200 px-4 py-3 font-bold">高频操作</th>
                <th className="border-b border-slate-200 px-4 py-3 font-bold">小熊猫 C++（日常推荐）</th>
                <th className="border-b border-slate-200 px-4 py-3 font-bold">经典 Dev-C++ 5.11（考场原版）</th>
              </tr>
            </thead>
            <tbody>
              {toolkitData.ideComparison.items.map((row, idx) => (
                <tr key={idx} className="border-b border-slate-100 last:border-b-0 hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-bold text-slate-800">{row.feature}</td>
                  <td className="px-4 py-3 text-slate-700">{row.redPanda}</td>
                  <td className="px-4 py-3 text-slate-600">{row.classic}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 2. Searchable Red-Light Error Dictionary */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-rose-500" />
            <h2 className="text-lg font-extrabold text-slate-900">常见报错红绿灯急救字典</h2>
          </div>
          <div className="relative w-full max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜报错英文或症状（如 stray / ; / 死循环）"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs focus:border-teal-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {filteredErrors.map((err) => (
            <div
              key={err.id}
              className={`rounded-2xl border p-4 ${
                err.level === 'red'
                  ? 'border-rose-200 bg-rose-50/50'
                  : 'border-amber-200 bg-amber-50/50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900">{err.title}</h3>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    err.level === 'red'
                      ? 'bg-rose-200 text-rose-900'
                      : 'bg-amber-200 text-amber-900'
                  }`}
                >
                  {err.level === 'red' ? '红灯编译错' : '黄灯逻辑坑'}
                </span>
              </div>
              <div className="mt-2 rounded-lg bg-slate-900 px-2.5 py-1.5 font-mono text-[11px] text-rose-300">
                {err.rawMessage}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-700">
                <strong>原因：</strong>
                {err.cause}
              </p>
              <p className="mt-1 text-xs font-semibold text-teal-800">
                <strong>秒修办法：</strong>
                {err.fix}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. C++11 Quick Reference + ASCII + CSP Rules */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="mb-3 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-indigo-600" />
            <h2 className="text-base font-extrabold text-slate-900">C++11 常用类型与占位符速查</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-3 py-2">类型</th>
                  <th className="px-3 py-2">范围与用途</th>
                  <th className="px-3 py-2">scanf / printf</th>
                </tr>
              </thead>
              <tbody>
                {toolkitData.cppQuickRef.types.map((t) => (
                  <tr key={t.type} className="border-t border-slate-100">
                    <td className="px-3 py-2 font-mono font-bold text-teal-800">{t.type}</td>
                    <td className="px-3 py-2 text-slate-700">
                      <div className="font-medium">{t.desc}</div>
                      <div className="text-[11px] text-slate-400">{t.range}</div>
                    </td>
                    <td className="px-3 py-2 font-mono text-indigo-700">
                      {t.scanf} / {t.printf}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 rounded-xl bg-slate-50 p-3.5 text-xs">
            <div className="mb-2 font-bold text-slate-800">GESP 二级起必背 4 个关键 ASCII 码</div>
            <div className="grid grid-cols-2 gap-2">
              {toolkitData.cppQuickRef.ascii.map((a) => (
                <div key={a.char} className="flex justify-between rounded-lg bg-white px-3 py-1.5">
                  <span>{a.char}</span>
                  <span className="font-mono font-bold text-teal-700">{a.code}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-indigo-200 bg-gradient-to-br from-indigo-50/60 to-white p-6 shadow-xs">
          <div className="mb-3 flex items-center gap-2">
            <Trophy className="h-5 w-5 text-amber-500" />
            <h2 className="text-base font-extrabold text-slate-900">CCF GESP 考期与 CSP-J/S 衔接规则</h2>
          </div>
          <ul className="list-disc space-y-2 pl-5 text-xs leading-relaxed text-slate-700">
            <li>
              <strong>一年四考</strong>：每年 3 月、6 月、9 月、12 月全国线下机考；1–4 级考 <strong>120 分钟</strong>，5–8 级考 <strong>180 分钟</strong>。
            </li>
            <li>
              <strong>分数线与跳级</strong>：满分 100 分，<strong>60 分合格</strong>；单级别达到 <strong>90 分（含）</strong>可跨一级报考。
            </li>
            <li>
              <strong>免 CSP-J/S 初赛通道</strong>：当年 9 月 1 日前满 12 周岁，<strong>GESP C++ 7 级 ≥ 80 分</strong> 或 <strong>8 级 ≥ 60 分</strong> 可申请免 CSP-J 第一轮；<strong>8 级 ≥ 80 分</strong> 可任选免 CSP-J 或 CSP-S 第一轮。
            </li>
            <li>
              <strong>机考提交流程</strong>：编程题每题最多提交 32 次，以最后一次提交为最终成绩，可即时查看参考得分。
            </li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href="https://gesp.ccf.org.cn/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-teal-800 ring-1 ring-slate-200 hover:bg-teal-50"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              CCF GESP 官网
            </a>
            <a
              href="https://www.luogu.com.cn/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-sky-800 ring-1 ring-slate-200 hover:bg-sky-50"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              洛谷在线评测
            </a>
            <a
              href="https://oi-wiki.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-indigo-800 ring-1 ring-slate-200 hover:bg-indigo-50"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              OI Wiki
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
