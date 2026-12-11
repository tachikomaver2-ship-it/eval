import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search, ShieldCheck } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/StatusBadge";
import { targets as initialTargets, type EvalTarget } from "../data/mock";
import { useEvalStore } from "../context/evalStoreContext";
import "./SharedPages.css";

type TargetTab = "SKILL" | "AI应用" | "模型";

export function TargetsPage() {
  const navigate = useNavigate();
  const { notify } = useEvalStore();
  const [tab, setTab] = useState<TargetTab>("SKILL");
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<EvalTarget[]>(initialTargets);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (item.category !== tab) return false;
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [items, tab, query]);

  const handleAdd = () => {
    const next: EvalTarget = {
      id: `tg_${Date.now()}`,
      name: tab === "SKILL" ? `custom-skill-${items.length + 1}` : `新接入${tab}-${items.length + 1}`,
      category: tab,
      description: `已注册到 AgentEval 的 ${tab} 评测对象，支持动态评测与回归门禁。`,
      endpoint: tab === "SKILL" ? "skills://custom-skill" : "https://api.example.com/v1/eval",
      version: "1.0.0",
      status: "online",
    };
    setItems((prev) => [next, ...prev]);
    notify(`已新增评测对象「${next.name}」`);
  };

  return (
    <div>
      <PageHeader
        title="评测对象管理"
        description="统一管理自建 AI 应用、模型与 SKILL，支持静态规范检查与动态任务评测。"
        actions={
          <>
            <button
              type="button"
              className="secondary-btn"
              onClick={() => notify("静态评测规则：已启用 12 条 SKILL 清单与权限安全规则")}
            >
              <ShieldCheck size={16} />
              静态评测规则
            </button>
            <button type="button" className="primary-btn" onClick={handleAdd}>
              <Plus size={16} />
              新增评测对象
            </button>
          </>
        }
      />

      <div className="filter-bar">
        <div className="filter-group">
          <div className="segmented-tabs" role="tablist">
            {(["SKILL", "AI应用", "模型"] as TargetTab[]).map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={tab === t}
                className={tab === t ? "active" : ""}
                onClick={() => setTab(t)}
              >
                {t} ({items.filter((i) => i.category === t).length})
              </button>
            ))}
          </div>
          <div className="search-box">
            <Search size={15} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`搜索 ${tab} 名称或描述`}
            />
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="table-card">
          <div className="empty-box">暂无匹配的 {tab} 评测对象</div>
        </div>
      ) : tab === "SKILL" ? (
        <div className="card-grid three">
          {filtered.map((item) => (
            <article key={item.id} className="resource-card">
              <div className="resource-top">
                <h3>{item.name}</h3>
                <span className="soft-tag">SKILL</span>
              </div>
              <p className="desc">{item.description}</p>
              <div className="skill-meta">
                <span>最新版本：{item.version}</span>
                <StatusBadge status={item.status} />
              </div>
              <div className="card-split-actions">
                <button
                  type="button"
                  className="secondary-btn compact"
                  onClick={() => notify(`已对「${item.name}」执行静态规则检查：12/12 项通过`)}
                >
                  静态评测
                </button>
                <button
                  type="button"
                  className="primary-btn compact"
                  onClick={() =>
                    navigate(
                      `/tasks/new?type=${encodeURIComponent("SKILL评测")}&target=${encodeURIComponent(item.name)}`,
                    )
                  }
                >
                  动态评测
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="table-card">
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>名称</th>
                  <th>说明</th>
                  <th>版本</th>
                  <th>Endpoint</th>
                  <th>状态</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <strong>{item.name}</strong>
                    </td>
                    <td className="desc">{item.description}</td>
                    <td>{item.version}</td>
                    <td className="mono">{item.endpoint}</td>
                    <td>
                      <StatusBadge status={item.status} />
                    </td>
                    <td>
                      <button
                        type="button"
                        className="text-action"
                        onClick={() =>
                          navigate(
                            `/tasks/new?type=${encodeURIComponent(tab === "模型" ? "模型评测" : "AI应用评测")}&target=${encodeURIComponent(item.name)}`,
                          )
                        }
                      >
                        发起评测
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
