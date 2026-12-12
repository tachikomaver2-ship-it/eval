import { Navigate, Route, Routes } from "react-router-dom";
import { EvalStoreProvider } from "./context/EvalStore";
import { AppLayout } from "./layouts/AppLayout";
import { TasksPage } from "./pages/TasksPage";
import { CreateTaskPage } from "./pages/CreateTaskPage";
import { DatasetsPage } from "./pages/DatasetsPage";
import { MetricsPage } from "./pages/MetricsPage";
import { ReportsPage } from "./pages/ReportsPage";
import { TargetsPage } from "./pages/TargetsPage";
import { PromptsPage } from "./pages/PromptsPage";
import { PlaygroundPage } from "./pages/PlaygroundPage";
import { SimulatorsPage } from "./pages/SimulatorsPage";
import { ConfigPage } from "./pages/ConfigPage";
import { DashboardPage } from "./pages/DashboardPage";
import { BehaviorPage } from "./pages/BehaviorPage";
import { ModelMonitorPage } from "./pages/ModelMonitorPage";
import { ApiMonitorPage } from "./pages/ApiMonitorPage";
import { TracesPage } from "./pages/TracesPage";
import { AlertsPage } from "./pages/AlertsPage";
import { OnlinePage } from "./pages/OnlinePage";

export default function App() {
  return (
    <EvalStoreProvider>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate to="/tasks" replace />} />
          <Route path="tasks" element={<TasksPage />} />
          <Route path="tasks/new" element={<CreateTaskPage />} />
          <Route path="datasets" element={<DatasetsPage />} />
          <Route path="metrics" element={<MetricsPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="targets" element={<TargetsPage />} />
          <Route path="prompts" element={<PromptsPage />} />
          <Route path="prompts/playground" element={<PlaygroundPage />} />
          <Route path="config/simulators" element={<SimulatorsPage />} />
          <Route path="config" element={<ConfigPage />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="dashboard/behavior" element={<BehaviorPage />} />
          <Route path="dashboard/models" element={<ModelMonitorPage />} />
          <Route path="dashboard/api" element={<ApiMonitorPage />} />
          <Route path="observability/traces" element={<TracesPage />} />
          <Route path="observability/alerts" element={<AlertsPage />} />
          <Route path="online" element={<OnlinePage />} />
          <Route path="*" element={<Navigate to="/tasks" replace />} />
        </Route>
      </Routes>
    </EvalStoreProvider>
  );
}
