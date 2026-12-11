import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Download } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { TrendChart } from "../components/TrendChart";
import {
  apiMonitorKpis,
  chartDates14,
  modelMonitorKpis,
  userBehaviorKpis,
  type KpiMetric,
} from "../data/mock";
import { useEvalStore } from "../context/evalStoreContext";
import "./SharedPages.css";
import "./DashboardPage.css";

function KpiSection({
  title,
  subtitle,
  detailTo,
  metrics,
}: {
  title: string;
  subtitle: string;
  detailTo: string;
  metrics: KpiMetric[];
}) {
  const { notify } = useEvalStore();
  const [activeKey, setActiveKey] = useState(metrics[0].key);
  const [showPrev, setShowPrev] = useState(true);
  const activeMetric = metrics.find((m) => m.key === activeKey) ?? metrics[0];

  return (
    <section className="obs-section">
      <div className="obs-section-head">
        <h2>
          {title}
          <span className="obs-sub">{subtitle}</span>
        </h2>
        <div className="filter-group">
          <button
            type="button"
            className="ghost-btn compact"
            onClick={() => notify(`已导出「${title}」指标报表 CSV`)}
          >
            <Download size={14} />
            导出
          </button>
          <Link to={detailTo} className="detail-link">
            查看详情
            <ChevronRight size={15} />
          </Link>
        </div>
      </div>

      <div className="kpi-grid">
        {metrics.map((m) => (
          <button
            key={m.key}
            type="button"
            className={`kpi-card${m.key === activeKey ? " active" : ""}`}
            onClick={() => setActiveKey(m.key)}
          >
            <div className="kpi-label">{m.label}</div>
            <div className="kpi-value">{m.value}</div>
            <div className="kpi-deltas">
              <span>
                日环比 <em className={m.dodUp ? "delta-up" : "delta-down"}>{m.dod}</em>
              </span>
              <span>
                周同比 <em className={m.wowUp ? "delta-up" : "delta-down"}>{m.wow}</em>
              </span>
            </div>
            <div className="kpi-avgs">
              <span>7日均值 {m.avg7d}</span>
              <span>30日均值 {m.avg30d}</span>
            </div>
          </button>
        ))}
      </div>

      <div className="chart-controls">
        <span className="obs-sub">时间范围：近 14 天 (2026-11-26 ~ 2026-12-09)</span>
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={showPrev}
            onChange={(e) => setShowPrev(e.target.checked)}
          />
          对比上月同期
        </label>
      </div>

      <TrendChart
        title={activeMetric.label}
        dates={chartDates14}
        series={activeMetric.series}
        prevSeries={activeMetric.prevSeries}
        showPrev={showPrev}
      />
    </section>
  );
}

export function DashboardPage() {
  const [date, setDate] = useState("2026-12-09");

  return (
    <div>
      <PageHeader
        title="应用概览"
        description="一站式汇聚用户访问行为、模型推理性能与 API 健康度，点击任意指标卡片即可切换趋势曲线。"
        actions={
          <label className="filter-group" style={{ gap: 8 }}>
            <span className="obs-sub">统计日期</span>
            <input
              type="date"
              className="filter-select"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>
        }
      />

      <KpiSection
        title="用户浏览访问行为"
        subtitle="计算开始日期：2025-06-10"
        detailTo="/dashboard/behavior"
        metrics={userBehaviorKpis}
      />

      <KpiSection
        title="模型监测"
        subtitle="覆盖全部托管与外部接入模型"
        detailTo="/dashboard/models"
        metrics={modelMonitorKpis}
      />

      <KpiSection
        title="API 监测"
        subtitle="实时采集网关请求量与时延分位"
        detailTo="/dashboard/api"
        metrics={apiMonitorKpis.slice(0, 6)}
      />
    </div>
  );
}
