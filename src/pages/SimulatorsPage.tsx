import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/StatusBadge";
import { simulatorsList as initialSimulators, type SimulatorItem } from "../data/mock";
import { useEvalStore } from "../context/evalStoreContext";
import "./SharedPages.css";

export function SimulatorsPage() {
  const { notify } = useEvalStore();
  const [scope, setScope] = useState<"private" | "public">("private");
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<SimulatorItem[]>(initialSimulators);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((s) => {
      if (s.scope !== scope) return false;
      if (q && !s.name.toLowerCase().includes(q) && !s.description.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [items, scope, query]);

  const handleAdd = () => {
    const next: SimulatorItem = {
      id: `sim_${Date.now()}`,
      name: `自定义用户模拟器 #${items.length + 1}`,
      description: "目标导向多轮对话模拟用户，支持情绪与约束条件配置",
      scope,
      version: "v1",
      status: "unpublished",
      updater: "奕辰(306603)",
      updatedAt: "2026-12-09 16:15",
    };
    setItems((prev) => [next, ...prev]);
    notify(`已新建用户模拟器「${next.name}」`);
  };

  const togglePublish = (id: string) => {
    setItems((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              status: s.status === "published" ? "unpublished" : "published",
              version: s.version === "—" ? "v1" : s.version,
            }
          : s,
      ),
    );
    notify("已更新用户模拟器发布状态");
  };

  return (
    <div>
      <PageHeader
        title="用户模拟器"
        description="基于模型能力创建模拟用户，与 AI 应用实时交互并生成完整会话，主要用于多轮对话评测。"
        actions={
          <button type="button" className="primary-btn" onClick={handleAdd}>
            <Plus size={16} />
            新建用户模拟器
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
              placeholder="搜索名称或描述"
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
                <th>版本</th>
                <th>状态</th>
                <th>更新人</th>
                <th>更新时间</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    <div className="empty-box">暂无用户模拟器</div>
                  </td>
                </tr>
              ) : (
                filtered.map((s) => (
                  <tr key={s.id}>
                    <td>
                      <strong>{s.name}</strong>
                    </td>
                    <td className="desc">{s.description}</td>
                    <td>{s.version}</td>
                    <td>
                      <StatusBadge status={s.status} />
                    </td>
                    <td>{s.updater}</td>
                    <td className="mono">{s.updatedAt}</td>
                    <td>
                      <div className="table-actions">
                        <button
                          type="button"
                          className="text-action"
                          onClick={() => togglePublish(s.id)}
                        >
                          {s.status === "published" ? "下线" : "发布"}
                        </button>
                        <button
                          type="button"
                          className="text-action"
                          disabled={s.status !== "published"}
                          onClick={() => notify(`已启动「${s.name}」实时对话调试会话`)}
                        >
                          调试
                        </button>
                        <button
                          type="button"
                          className="text-action danger"
                          onClick={() => {
                            setItems((prev) => prev.filter((item) => item.id !== s.id));
                            notify(`已删除用户模拟器「${s.name}」`);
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
        <div className="table-footer">
          <span>共 {filtered.length} 个模拟器</span>
          <span>已发布模拟器可在「新建评测任务 &gt; 用户模拟评测」中直接选用</span>
        </div>
      </div>
    </div>
  );
}
