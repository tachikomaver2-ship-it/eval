import { useState } from "react";
import { Download } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { TrendChart } from "../components/TrendChart";
import { chartDates14, modelMonitorKpis } from "../data/mock";
import { useEvalStore } from "../context/evalStoreContext";
import "./SharedPages.css";
import "./DashboardPage.css";

export function ModelMonitorPage() {
  const { notify } = useEvalStore();
  const [activeKey, setActiveKey] = useState(modelMonitorKpis[0].key);
  const [range, setRange] = useState<"7d" | "30d">("30d");
  const [showPrev, setShowPrev] = useState(true);

  const activeMetric =
    modelMonitorKpis.find((m) => m.key === activeKey) ?? modelMonitorKpis[0];

  const dates = range === "7d" ? chartDates14.slice(-7) : chartDates14;
  const series = range === "7d" ? activeMetric.series.slice(-7) : activeMetric.series;
  const prevSeries =
    range === "7d" ? activeMetric.prevSeries.slice(-7) : activeMetric.prevSeries;

  return (
    <div>
      <PageHeader
        title="模型监测"
        description="追踪模型 Token 消耗、调用成功率、平均响应耗时与首次 Token 响应时间 (TTFT)。"
        actions={
          <button
            type="button"
            className="secondary-btn"
            onClick={() => notify("已导出模型监测趋势数据")}
          >
            <Download size={15} />
            导出数据
          </button>
        }
      />

      <section className="obs-section">
        <div className="obs-section-head">
          <h2>指标趋势 · 模型响应</h2>
          <div className="segmented-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={range === "7d"}
              className={range === "7d" ? "active" : ""}
              onClick={() => setRange("7d")}
            >
              近 7 天
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={range === "30d"}
              className={range === "30d" ? "active" : ""}
              onClick={() => setRange("30d")}
            >
              近 30 天
            </button>
          </div>
        </div>

        <div className="kpi-grid">
          {modelMonitorKpis.map((m) => (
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
          <span className="obs-sub">当前选中指标：{activeMetric.label}</span>
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={showPrev}
              onChange={(e) => setShowPrev(e.target.checked)}
            />
            显示上月同期虚线对比
          </label>
        </div>

        <TrendChart
          title={activeMetric.label}
          dates={dates}
          series={series}
          prevSeries={prevSeries}
          showPrev={showPrev}
          height={250}
        />
      </section>
    </div>
  );
}
