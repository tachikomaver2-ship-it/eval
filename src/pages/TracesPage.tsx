import { useMemo, useState } from "react";
import { RotateCcw, Search, X } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/StatusBadge";
import { traceLogs, type TraceLogItem } from "../data/mock";
import "./SharedPages.css";

export function TracesPage() {
  const [tab, setTab] = useState<"trace" | "behavior">("trace");
  const [timeWindow, setTimeWindow] = useState("实时 · 今日");
  const [idQuery, setIdQuery] = useState("");
  const [userQuery, setUserQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "success" | "failed">("all");
  const [selectedTrace, setSelectedTrace] = useState<TraceLogItem | null>(null);

  const filtered = useMemo(() => {
    const iq = idQuery.trim().toLowerCase();
    const uq = userQuery.trim().toLowerCase();
    return traceLogs.filter((item) => {
      if (item.type !== tab) return false;
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (
        iq &&
        !item.traceId.toLowerCase().includes(iq) &&
        !item.sessionId.toLowerCase().includes(iq) &&
        !item.inputPreview.toLowerCase().includes(iq)
      ) {
        return false;
      }
      if (uq && !item.userId.toLowerCase().includes(uq)) return false;
      return true;
    });
  }, [tab, idQuery, userQuery, statusFilter]);

  const reset = () => {
    setIdQuery("");
    setUserQuery("");
    setStatusFilter("all");
  };

  return (
    <div>
      <PageHeader
        title="调用明细"
        description="通过结构化、语义化的 Trace 与行为日志指标，快速定位链路异常、分析耗时并评估系统健康度。"
      />

      <div className="filter-bar">
        <div className="filter-group">
          <select
            className="filter-select"
            value={timeWindow}
            onChange={(e) => setTimeWindow(e.target.value)}
            aria-label="时间范围"
          >
            <option>实时 · 今日</option>
            <option>近 1 小时</option>
            <option>近 24 小时</option>
          </select>
          <div className="search-box">
            <Search size={15} />
            <input
              value={idQuery}
              onChange={(e) => setIdQuery(e.target.value)}
              placeholder="TraceId / 会话 ID / 输入关键词"
            />
          </div>
          <div className="search-box" style={{ minWidth: 160 }}>
            <input
              value={userQuery}
              onChange={(e) => setUserQuery(e.target.value)}
              placeholder="用户 ID"
            />
          </div>
          <select
            className="filter-select"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as "all" | "success" | "failed")
            }
            aria-label="调用状态"
          >
            <option value="all">全部状态</option>
            <option value="success">成功</option>
            <option value="failed">失败</option>
          </select>
          <button type="button" className="secondary-btn compact" onClick={reset}>
            <RotateCcw size={14} />
            重置
          </button>
        </div>

        <div className="segmented-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "trace"}
            className={tab === "trace" ? "active" : ""}
            onClick={() => setTab("trace")}
          >
            Trace
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "behavior"}
            className={tab === "behavior" ? "active" : ""}
            onClick={() => setTab("behavior")}
          >
            行为日志
          </button>
        </div>
      </div>

      <div className="table-card">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>调用时间</th>
                <th>来源项目</th>
                <th>TraceId</th>
                <th>会话 ID</th>
                <th>用户 ID</th>
                <th>首次 Token (ms)</th>
                <th>输入 Token</th>
                <th>状态</th>
                <th>输入摘要</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={10}>
                    <div className="empty-box">暂无匹配的调用明细</div>
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item.id}>
                    <td className="mono">{item.time}</td>
                    <td>{item.project}</td>
                    <td>
                      <span className="id-chip">{item.traceId}</span>
                    </td>
                    <td className="mono">{item.sessionId}</td>
                    <td className="mono">{item.userId}</td>
                    <td>{item.ttftMs}</td>
                    <td>{item.inputTokens.toLocaleString()}</td>
                    <td>
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="desc">{item.inputPreview}</td>
                    <td>
                      <button
                        type="button"
                        className="text-action"
                        onClick={() => setSelectedTrace(item)}
                      >
                        详情
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedTrace && (
        <div className="modal-backdrop" onClick={() => setSelectedTrace(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>Trace 详情 · {selectedTrace.traceId}</h3>
              <button
                type="button"
                className="ghost-btn compact"
                onClick={() => setSelectedTrace(null)}
                aria-label="关闭"
              >
                <X size={16} />
              </button>
            </div>
            <div className="mono" style={{ marginBottom: 12 }}>
              项目：{selectedTrace.project} · 模型：{selectedTrace.model} · TTFT：
              {selectedTrace.ttftMs}ms · Tokens：{selectedTrace.inputTokens} /{" "}
              {selectedTrace.outputTokens}
            </div>
            <pre className="code-block">
{`[Input]
${selectedTrace.inputPreview}

[Output]
${selectedTrace.outputPreview}`}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
