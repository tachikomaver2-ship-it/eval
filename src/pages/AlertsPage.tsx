import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/StatusBadge";
import { initialAlerts, type MonitorAlertItem } from "../data/mock";
import { useEvalStore } from "../context/evalStoreContext";
import "./SharedPages.css";

export function AlertsPage() {
  const { notify } = useEvalStore();
  const [items, setItems] = useState<MonitorAlertItem[]>(initialAlerts);
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "stopped">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.target.toLowerCase().includes(q) &&
        !item.owner.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [items, statusFilter, query]);

  const toggleAlert = (id: string) => {
    setItems((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status: a.status === "active" ? "stopped" : "active" } : a,
      ),
    );
    notify("已切换监控告警状态");
  };

  const handleAdd = () => {
    const next: MonitorAlertItem = {
      id: `al_${Date.now()}`,
      name: `模型时延与得分漂移监控 #${items.length + 1}`,
      target: "AgentEval Cloud",
      mode: "实时",
      granularity: "小时",
      status: "active",
      owner: "奕辰",
      createdAt: "2026-12-09 16:20:00",
      lastAlertAt: "—",
      ruleSummary: "小时级 TTFT > 3000ms 或 LLM Judge 得分跌破 80.0 时触发告警",
    };
    setItems((prev) => [next, ...prev]);
    notify(`已新建监控任务「${next.name}」`);
  };

  return (
    <div>
      <PageHeader
        title="监控预警"
        description="配置离线与实时监控规则，及时发现模型质量漂移、接口错误率突刺与时延退化。"
        actions={
          <button type="button" className="primary-btn" onClick={handleAdd}>
            <Plus size={16} />
            新建监控任务
          </button>
        }
      />

      <div className="filter-bar">
        <div className="filter-group">
          <select
            className="filter-select"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as "all" | "active" | "stopped")
            }
            aria-label="任务状态"
          >
            <option value="all">全部状态</option>
            <option value="active">生效中</option>
            <option value="stopped">已停止</option>
          </select>
          <div className="search-box">
            <Search size={15} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="监控任务名称、对象、负责人"
            />
          </div>
        </div>
      </div>

      <div className="table-card">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>监控任务名称</th>
                <th>监控对象</th>
                <th>监控方式</th>
                <th>监控粒度</th>
                <th>任务状态</th>
                <th>创建时间</th>
                <th>最新告警时间</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8}>
                    <div className="empty-box">暂无匹配的监控任务</div>
                  </td>
                </tr>
              ) : (
                filtered.map((a) => (
                  <tr key={a.id}>
                    <td>
                      <strong>{a.name}</strong>
                      <div className="desc" style={{ fontSize: 12, marginTop: 2 }}>
                        {a.ruleSummary}
                      </div>
                    </td>
                    <td>{a.target}</td>
                    <td>{a.mode}</td>
                    <td>{a.granularity}</td>
                    <td>
                      <StatusBadge status={a.status} />
                    </td>
                    <td className="mono">{a.createdAt}</td>
                    <td className="mono">{a.lastAlertAt}</td>
                    <td>
                      <div className="table-actions">
                        <button
                          type="button"
                          className="text-action"
                          onClick={() => toggleAlert(a.id)}
                        >
                          {a.status === "active" ? "暂停告警" : "开启告警"}
                        </button>
                        <button
                          type="button"
                          className="text-action danger"
                          onClick={() => {
                            setItems((prev) => prev.filter((item) => item.id !== a.id));
                            notify(`已删除监控任务「${a.name}」`);
                          }}
                        >
                          删除
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
