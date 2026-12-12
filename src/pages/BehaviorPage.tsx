import { useState } from "react";
import { Download } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { behaviorDailyRows } from "../data/mock";
import { useEvalStore } from "../context/evalStoreContext";
import "./SharedPages.css";
import "./DashboardPage.css";

type BehaviorTab = "scale" | "retention" | "heatmap";

const retentionRows = [
  { date: "2026-12-03", users: 342, d1: "48.2%", d3: "34.5%", d7: "26.1%" },
  { date: "2026-12-04", users: 338, d1: "51.0%", d3: "36.4%", d7: "27.8%" },
  { date: "2026-12-05", users: 355, d1: "49.6%", d3: "35.2%", d7: "—" },
  { date: "2026-12-06", users: 362, d1: "52.4%", d3: "38.1%", d7: "—" },
  { date: "2026-12-07", users: 374, d1: "53.1%", d3: "—", d7: "—" },
];

const heatDays = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"];

export function BehaviorPage() {
  const { notify } = useEvalStore();
  const [tab, setTab] = useState<BehaviorTab>("scale");
  const maxPv = Math.max(...behaviorDailyRows.map((r) => r.pv));

  return (
    <div>
      <PageHeader
        title="用户行为"
        description="分析 2026-12-03 ~ 2026-12-09 周期内的用户规模、留存变化与时段活跃度分布。"
        actions={
          <button
            type="button"
            className="secondary-btn"
            onClick={() => notify("已导出用户行为明细数据 CSV")}
          >
            <Download size={15} />
            导出明细
          </button>
        }
      />

      <div className="filter-bar">
        <div className="segmented-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "scale"}
            className={tab === "scale" ? "active" : ""}
            onClick={() => setTab("scale")}
          >
            用户规模
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "retention"}
            className={tab === "retention" ? "active" : ""}
            onClick={() => setTab("retention")}
          >
            用户留存
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "heatmap"}
            className={tab === "heatmap" ? "active" : ""}
            onClick={() => setTab("heatmap")}
          >
            活跃度热图
          </button>
        </div>
      </div>

      {tab === "scale" && (
        <>
          <section className="obs-section">
            <div className="obs-section-head">
              <h2>指标趋势</h2>
              <div className="legend-items">
                <span>
                  <i className="swatch solid" /> PV
                </span>
                <span>
                  <i className="swatch" style={{ borderTop: "2.5px solid #000" }} /> UV
                </span>
                <span>
                  <i className="swatch" style={{ borderTop: "2.5px solid #84caff" }} /> 核心用户
                </span>
              </div>
            </div>
            <div className="grouped-bars">
              {behaviorDailyRows.map((row) => (
                <div key={row.date} className="grouped-day">
                  <div className="grouped-sticks">
                    <div
                      className="stick pv"
                      style={{ height: `${(row.pv / maxPv) * 100}%` }}
                      title={`PV ${row.pv}`}
                    />
                    <div
                      className="stick uv"
                      style={{ height: `${(row.uv / maxPv) * 100}%` }}
                      title={`UV ${row.uv}`}
                    />
                    <div
                      className="stick core"
                      style={{ height: `${(row.coreUsers / maxPv) * 100}%` }}
                      title={`核心用户 ${row.coreUsers}`}
                    />
                  </div>
                  <span>{row.date.slice(5)}</span>
                </div>
              ))}
            </div>
          </section>

          <div className="table-card">
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>日期</th>
                    <th>PV</th>
                    <th>UV</th>
                    <th>新增用户数</th>
                    <th>核心用户数</th>
                  </tr>
                </thead>
                <tbody>
                  {behaviorDailyRows.map((row) => (
                    <tr key={row.date}>
                      <td className="mono">{row.date}</td>
                      <td>{row.pv.toLocaleString()}</td>
                      <td>{row.uv.toLocaleString()}</td>
                      <td>{row.newUsers.toLocaleString()}</td>
                      <td>{row.coreUsers.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {tab === "retention" && (
        <div className="table-card">
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>新增日期</th>
                  <th>新增用户数</th>
                  <th>次日留存 (D1)</th>
                  <th>3 日留存 (D3)</th>
                  <th>7 日留存 (D7)</th>
                </tr>
              </thead>
              <tbody>
                {retentionRows.map((r) => (
                  <tr key={r.date}>
                    <td className="mono">{r.date}</td>
                    <td>{r.users}</td>
                    <td>
                      <span className="soft-tag">{r.d1}</span>
                    </td>
                    <td>{r.d3}</td>
                    <td>{r.d7}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "heatmap" && (
        <section className="obs-section">
          <div className="obs-section-head">
            <h2>周内时段活跃度分布（每两小时）</h2>
            <span className="obs-sub">颜色越深代表会话请求密度越高</span>
          </div>
          <div className="heatmap-grid">
            <span />
            {Array.from({ length: 12 }, (_, h) => (
              <span key={h} className="heatmap-label" style={{ textAlign: "center" }}>
                {String(h * 2).padStart(2, "0")}:00
              </span>
            ))}
            {heatDays.map((day, dIdx) => (
              <div key={day} style={{ display: "contents" }}>
                <span className="heatmap-label">{day}</span>
                {Array.from({ length: 12 }, (_, h) => {
                  const peak = h >= 4 && h <= 9 ? 0.65 : h >= 10 ? 0.35 : 0.14;
                  const weekendFactor = dIdx >= 5 ? 0.65 : 1;
                  const alpha = Math.min(0.92, (peak + ((dIdx + h) % 3) * 0.08) * weekendFactor);
                  return (
                    <div
                      key={`${day}-${h}`}
                      className="heatmap-cell"
                      style={{ background: `rgba(0, 153, 255, ${alpha.toFixed(2)})` }}
                      title={`${day} ${String(h * 2).padStart(2, "0")}:00`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
