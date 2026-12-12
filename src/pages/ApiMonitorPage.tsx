import { useState } from "react";
import { Download } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { TrendChart } from "../components/TrendChart";
import { apiMonitorKpis, chartDates14 } from "../data/mock";
import { useEvalStore } from "../context/evalStoreContext";
import "./SharedPages.css";
import "./DashboardPage.css";

type ApiSubTab = "latency" | "requests";

export function ApiMonitorPage() {
  const { notify } = useEvalStore();
  const [subTab, setSubTab] = useState<ApiSubTab>("latency");
  const [showPrev, setShowPrev] = useState(true);

  const visibleKpis =
    subTab === "latency"
      ? apiMonitorKpis.filter((k) => ["avgMs", "p95Ms", "p99Ms"].includes(k.key))
      : apiMonitorKpis.filter((k) => ["requests", "success", "failed", "failRate"].includes(k.key));

  const [selectedKey, setSelectedKey] = useState<string>("avgMs");
  const activeMetric =
    visibleKpis.find((m) => m.key === selectedKey) ?? visibleKpis[0];

  return (
    <div>
      <PageHeader
        title="API 监测"
        description="实时监控服务网关的平均耗时、P95/P99 时延分位、请求吞吐与失败率波动。"
        actions={
          <button
            type="button"
            className="secondary-btn"
            onClick={() => notify("已导出 API 监测报告")}
          >
            <Download size={15} />
            导出报表
          </button>
        }
      />

      <section className="obs-section">
        <div className="obs-section-head">
          <div className="segmented-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={subTab === "latency"}
              className={subTab === "latency" ? "active" : ""}
              onClick={() => {
                setSubTab("latency");
                setSelectedKey("avgMs");
              }}
            >
              响应时间
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={subTab === "requests"}
              className={subTab === "requests" ? "active" : ""}
              onClick={() => {
                setSubTab("requests");
                setSelectedKey("requests");
              }}
            >
              请求监控
            </button>
          </div>

          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={showPrev}
              onChange={(e) => setShowPrev(e.target.checked)}
            />
            对比上月同期
          </label>
        </div>

        <div className="kpi-grid">
          {visibleKpis.map((m) => (
            <button
              key={m.key}
              type="button"
              className={`kpi-card${m.key === activeMetric.key ? " active" : ""}`}
              onClick={() => setSelectedKey(m.key)}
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

        <TrendChart
          title={activeMetric.label}
          dates={chartDates14}
          series={activeMetric.series}
          prevSeries={activeMetric.prevSeries}
          showPrev={showPrev}
          height={250}
        />
      </section>
    </div>
  );
}
