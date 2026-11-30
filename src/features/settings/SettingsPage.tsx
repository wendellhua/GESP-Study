import { useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Lock,
  RotateCcw,
  Upload,
  User,
  Volume2,
} from 'lucide-react';
import { useStudyStore } from '@/store/useStudyStore';

export function SettingsPage() {
  const {
    profile,
    updateProfile,
    parentPin,
    setParentPin,
    ttsPrefs,
    setTtsPrefs,
    lastBackupAt,
    exportArchiveJson,
    importArchiveJson,
    resetAllProgress,
  } = useStudyStore();

  const [nickname, setNickname] = useState(profile.nickname);
  const [grade, setGrade] = useState(profile.grade);
  const [targetLevel, setTargetLevel] = useState(profile.targetLevel);
  const [pinDraft, setPinDraft] = useState(parentPin);
  const [statusMsg, setStatusMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      nickname: nickname.trim() || '见习舰长星仔',
      grade: grade.trim() || '小学四年级',
      targetLevel,
    });
    if (pinDraft.trim().length >= 4) {
      setParentPin(pinDraft.trim());
    }
    setStatusMsg({ ok: true, text: '学生信息与家长口令已保存！' });
  };

  const handleDownloadBackup = () => {
    const json = exportArchiveJson();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStr = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `gesp-study-backup-${dateStr}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg({ ok: true, text: '学习档案 JSON 已导出下载，请妥善保存！' });
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const raw = await file.text();
    const res = importArchiveJson(raw);
    setStatusMsg({ ok: res.ok, text: res.message });
    e.target.value = '';
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">学习档案管理与系统设置</h1>
        <p className="mt-1 text-sm text-slate-600">
          纯前端架构将所有 3 年学习进度、错题本与模拟考成绩保存在本地浏览器，随时支持 JSON 一键导入导出防丢。
        </p>
      </div>

      {statusMsg && (
        <div
          className={`flex items-center gap-2 rounded-2xl border px-4 py-3 text-xs font-bold ${
            statusMsg.ok
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
              : 'border-rose-200 bg-rose-50 text-rose-800'
          }`}
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* Profile & Parent PIN */}
      <form onSubmit={handleSaveProfile} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2 text-base font-bold text-slate-900">
          <User className="h-5 w-5 text-teal-600" />
          <span>学生档案与家长口令</span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">学生昵称</label>
            <input
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-teal-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">当前年级</label>
            <input
              type="text"
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-teal-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">当前备考目标级别</label>
            <select
              value={targetLevel}
              onChange={(e) => setTargetLevel(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-teal-500 focus:outline-none"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((lvl) => (
                <option key={lvl} value={lvl}>
                  CCF GESP C++ {lvl} 级
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 flex items-center gap-1 text-xs font-semibold text-slate-600">
              <Lock className="h-3.5 w-3.5 text-amber-600" />
              <span>家长伴学解锁口令（至少 4 位）</span>
            </label>
            <input
              type="text"
              value={pinDraft}
              onChange={(e) => setPinDraft(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 font-mono text-sm focus:border-amber-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="rounded-xl bg-teal-600 px-5 py-2 text-xs font-bold text-white hover:bg-teal-700"
          >
            保存基本设置
          </button>
        </div>
      </form>

      {/* TTS Preferences */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2 text-base font-bold text-slate-900">
          <Volume2 className="h-5 w-5 text-teal-600" />
          <span>TTS 语音听读默认偏好</span>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-xs">
          <div>
            <label className="mb-1 block font-semibold text-slate-600">
              默认朗读语速（当前 {ttsPrefs.rate}x，推荐小学生 0.95x）
            </label>
            <input
              type="range"
              min={0.75}
              max={1.5}
              step={0.05}
              value={ttsPrefs.rate}
              onChange={(e) => setTtsPrefs({ rate: Number(e.target.value) })}
              className="w-full accent-teal-600"
            />
          </div>
          <div>
            <label className="mb-1 block font-semibold text-slate-600">遇到 C++ 代码块时的朗读策略</label>
            <select
              value={ttsPrefs.codeStrategy}
              onChange={(e) =>
                setTtsPrefs({ codeStrategy: e.target.value as 'skip-summary' | 'verbalize' })
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            >
              <option value="skip-summary">智能跳过代码并播报口语摘要（推荐）</option>
              <option value="verbalize">精简口语化转写运算符朗读</option>
            </select>
          </div>
        </div>
      </section>

      {/* JSON Archive Backup & Restore */}
      <section className="rounded-3xl border border-teal-200 bg-teal-50/40 p-6 space-y-4">
        <div>
          <h2 className="text-base font-bold text-teal-950">JSON 学习档案一键备份与跨设备迁移</h2>
          <p className="mt-1 text-xs text-teal-800">
            上次备份时间：{lastBackupAt ? new Date(lastBackupAt).toLocaleString('zh-CN') : '尚未备份'}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleDownloadBackup}
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-teal-700"
          >
            <Download className="h-4 w-4" />
            <span>导出 JSON 学习档案</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-teal-300 bg-white px-4 py-2.5 text-xs font-bold text-teal-900 hover:bg-teal-50"
          >
            <Upload className="h-4 w-4" />
            <span>导入 JSON 恢复档案</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
          />
        </div>
      </section>

      {/* Danger Zone: Reset */}
      <section className="rounded-3xl border border-rose-200 bg-white p-6">
        <h2 className="text-sm font-bold text-rose-800">危险操作：清空本地全部学习数据</h2>
        <p className="mt-1 text-xs text-slate-500">
          清空前请务必先导出 JSON 备份文件，清空后本地进度、错题本与模拟考记录将无法撤销。
        </p>
        <div className="mt-3">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>清空本地学习进度</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  resetAllProgress();
                  setConfirmReset(false);
                  setStatusMsg({ ok: true, text: '本地学习档案已重置为初始状态。' });
                }}
                className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700"
              >
                确认永久清空
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600"
              >
                取消
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
