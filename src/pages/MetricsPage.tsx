import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { metrics as initialMetrics, type EvalMetric } from "../data/mock";
import { useEvalStore } from "../context/evalStoreContext";
import "./SharedPages.css";

export function MetricsPage() {
  const { notify } = useEvalStore();
  const [scope, setScope] = useState<"private" | "public">("private");
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<EvalMetric[]>(initialMetrics);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((m) => {
      if (m.scope !== scope) return false;
      if (q && !m.name.toLowerCase().includes(q) && !m.description.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [items, scope, query]);

  const handleAddMetric = () => {
    const next: EvalMetric = {
      id: `m_${Date.now()}`,
      name: `自定义 LLM 指标 #${items.length + 1}`,
      scope,
      kind: "LLM 指标",
      description: "自动评估回答完整性、事实一致性与工具调用规范性。",
      updater: "奕辰(306603)",
      updatedAt: "2026-12-09 16:05",
      creator: "奕辰(306603)",
      createdAt: "2026-12-09 16:05",
      usedBy: 0,
    };
    setItems((prev) => [next, ...prev]);
    notify(`已新建评测指标「${next.name}」`);
  };

  return (
    <div>
      <PageHeader
        title="评测指标"
        description="评测指标充当裁判角色，通过预定义规则或 LLM Judge 对评测对象输出进行多维度分析，生成可量化得分与归因结论。"
        actions={
          <button type="button" className="primary-btn" onClick={handleAddMetric}>
            <Plus size={16} />
            新建评测指标
          </button>
        }
      />

      <div className="filter-bar">
        <div className="filter-group">
          <div className="segmented-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={scope === "private"}
              className={scope === "private" ? "active" : ""}
              onClick={() => setScope("private")}
            >
              项目私有 ({items.filter((i) => i.scope === "private").length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={scope === "public"}
              className={scope === "public" ? "active" : ""}
              onClick={() => setScope("public")}
            >
              平台公共 ({items.filter((i) => i.scope === "public").length})
            </button>
          </div>
          <div className="search-box">
            <Search size={15} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="按指标名称或说明搜索"
            />
          </div>
        </div>
      </div>

      <div className="table-card">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>名称</th>
                <th>描述</th>
                <th>类型</th>
                <th>更新人</th>
                <th>更新时间</th>
                <th>创建人</th>
                <th>被引用</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    <div className="empty-box">暂无匹配的评测指标</div>
                  </td>
                </tr>
              ) : (
                filtered.map((m) => (
                  <tr key={m.id}>
                    <td>
                      <strong>{m.name}</strong>
                    </td>
                    <td className="desc">{m.description}</td>
                    <td>
                      <span className="soft-tag">{m.kind}</span>
                    </td>
                    <td>{m.updater}</td>
                    <td className="mono">{m.updatedAt}</td>
                    <td>{m.creator}</td>
                    <td>{m.usedBy} 个任务</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="table-footer">
          <span>共 {filtered.length} 个指标</span>
          <span>支持 LLM Judge / Python 代码 / 人工双盲标注</span>
        </div>
      </div>
    </div>
  );
}
