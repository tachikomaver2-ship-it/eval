import { Download } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/StatusBadge";
import { reports } from "../data/mock";
import "./SharedPages.css";

export function ReportsPage() {
  return (
    <div>
      <PageHeader
        title="评测报告"
        description="查看任务得分、通过率与失败样例，支持导出对比。"
        actions={
          <button type="button" className="secondary-btn">
            <Download size={16} />
            导出
          </button>
        }
      />
      <div className="card-grid">
        {reports.map((r) => (
          <article key={r.id} className="resource-card report-card">
            <div className="resource-top">
              <h3>{r.taskName}</h3>
              <StatusBadge status={r.status} />
            </div>
            <div className="stat-row">
              <div>
                <span>综合得分</span>
                <strong>{r.status === "ready" ? r.score.toFixed(1) : "—"}</strong>
              </div>
              <div>
                <span>通过率</span>
                <strong>
                  {r.status === "ready" ? `${(r.passRate * 100).toFixed(1)}%` : "—"}
                </strong>
              </div>
              <div>
                <span>样本数</span>
                <strong>{r.cases}</strong>
              </div>
            </div>
            <footer>{r.createdAt}</footer>
          </article>
        ))}
      </div>
    </div>
  );
}
