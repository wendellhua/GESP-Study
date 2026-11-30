import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { DashboardPage } from '@/features/dashboard/DashboardPage';
import { CurriculumMapPage } from '@/features/map/CurriculumMapPage';
import { LessonPage } from '@/features/lesson/LessonPage';
import { PracticePage } from '@/features/practice/PracticePage';
import { MockExamPage } from '@/features/exam/MockExamPage';
import { DiagnosticsPage } from '@/features/diagnostics/DiagnosticsPage';
import { ToolkitPage } from '@/features/toolkit/ToolkitPage';
import { SettingsPage } from '@/features/settings/SettingsPage';

export function App() {
  return (
    <HashRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/map" element={<CurriculumMapPage />} />
          <Route path="/lesson/:lessonId" element={<LessonPage />} />
          <Route path="/practice/:lessonId" element={<PracticePage />} />
          <Route path="/exam" element={<MockExamPage />} />
          <Route path="/exam/:examId" element={<MockExamPage />} />
          <Route path="/diagnostics" element={<DiagnosticsPage />} />
          <Route path="/toolkit" element={<ToolkitPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppShell>
    </HashRouter>
  );
}

export default App;
