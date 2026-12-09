import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "./layouts/AppLayout";
import { TasksPage } from "./pages/TasksPage";
import { CreateTaskPage } from "./pages/CreateTaskPage";
import { DatasetsPage } from "./pages/DatasetsPage";
import { MetricsPage } from "./pages/MetricsPage";
import { ReportsPage } from "./pages/ReportsPage";
import { TargetsPage } from "./pages/TargetsPage";
import { PromptsPage } from "./pages/PromptsPage";
import { ConfigPage } from "./pages/ConfigPage";
import { DashboardPage } from "./pages/DashboardPage";
import { OnlinePage } from "./pages/OnlinePage";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="/tasks/new" replace />} />
        <Route path="tasks" element={<TasksPage />} />
        <Route path="tasks/new" element={<CreateTaskPage />} />
        <Route path="datasets" element={<DatasetsPage />} />
        <Route path="metrics" element={<MetricsPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="targets" element={<TargetsPage />} />
        <Route path="prompts" element={<PromptsPage />} />
        <Route path="config" element={<ConfigPage />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="online" element={<OnlinePage />} />
        <Route path="*" element={<Navigate to="/tasks/new" replace />} />
      </Route>
    </Routes>
  );
}
