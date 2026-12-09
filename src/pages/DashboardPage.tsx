import { PageHeader } from "../components/PageHeader";
import { dashboardStats, tasks } from "../data/mock";
import "./SharedPages.css";
import "./DashboardPage.css";

export function DashboardPage() {
  const max = Math.max(...dashboardStats.trend);

  return (
    <div>
      <PageHeader
        title="观测看板"
        description="汇总本周评测吞吐、质量趋势与失败率，连接线上可观测信号。"
      />
      <div className="stat-grid">
        <div className="stat-card">
          <span>本周任务</span>
          <strong>{dashboardStats.tasksThisWeek}</strong>
        </div>
        <div className="stat-card">
          <span>平均得分</span>
          <strong>{dashboardStats.avgScore}</strong>
        </div>
        <div className="stat-card">
          <span>运行中</span>
          <strong>{dashboardStats.running}</strong>
        </div>
        <div className="stat-card">
          <span>失败率</span>
          <strong>{(dashboardStats.failRate * 100).toFixed(0)}%</strong>
        </div>
      </div>

      <div className="dash-grid">
        <section className="panel">
          <h3>近 7 日质量趋势</h3>
          <div className="bars" aria-hidden>
            {dashboardStats.trend.map((v, i) => (
              <div key={i} className="bar-col">
                <div className="bar" style={{ height: `${(v / max) * 100}%` }} />
                <span>{v}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="panel">
          <h3>最近任务</h3>
          <ul className="recent-list">
            {tasks.slice(0, 5).map((t) => (
              <li key={t.id}>
                <div>
                  <strong>{t.name}</strong>
                  <p>{t.type} · {t.createdAt}</p>
                </div>
                <span>{t.score != null ? t.score.toFixed(1) : t.status}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
