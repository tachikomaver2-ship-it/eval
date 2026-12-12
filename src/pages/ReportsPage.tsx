import { useMemo, useState } from "react";
import { Plus, Search, Wrench, X } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/StatusBadge";
import { reports as initialReports, type EvalReport } from "../data/mock";
import { useEvalStore } from "../context/evalStoreContext";
import "./SharedPages.css";

export function ReportsPage() {
  const { notify } = useEvalStore();
  const [items, setItems] = useState<EvalReport[]>(initialReports);
  const [query, setQuery] = useState("");
  const [mineOnly, setMineOnly] = useState(false);
  const [previewReport, setPreviewReport] = useState<EvalReport | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((r) => {
      if (mineOnly && r.owner !== "奕辰") return false;
      if (
        q &&
        !r.name.toLowerCase().includes(q) &&
        !r.description.toLowerCase().includes(q) &&
        !r.owner.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [items, query, mineOnly]);

  const togglePublish = (id: string) => {
    setItems((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, status: r.status === "published" ? "unpublished" : "published" }
          : r,
      ),
    );
    notify("已更新评测报告发布状态");
  };

  const handleCreateReport = () => {
    const next: EvalReport = {
      id: `rp_${Date.now()}`,
      name: `评测汇总报告 #${items.length + 1}`,
      taskName: "客服 Agent 多轮对话回归",
      taskGroup: "客服核心发布门禁",
      localData: "—",
      description: "自动聚合最新任务得分、维度拆解与失败归因摘要。",
      owner: "奕辰",
      score: 88.6,
      passRate: 0.86,
      cases: 240,
      createdAt: "2026-12-09 16:10",
      status: "unpublished",
      version: "v1.0",
    };
    setItems((prev) => [next, ...prev]);
    notify(`已生成评测报告「${next.name}」`);
  };

  return (
    <div>
      <PageHeader
        title="评测报告"
        description="对评测结果数据进行聚合分析，生成、发布并管理多版本评测结果报告。"
        actions={
          <>
            <button
              type="button"
              className="secondary-btn"
              onClick={() => notify("报告 Skill 管理：已启用 3 个归因与摘要模板")}
            >
              <Wrench size={15} />
              报告 Skill 管理
            </button>
            <button type="button" className="primary-btn" onClick={handleCreateReport}>
              <Plus size={16} />
              新建报告
            </button>
          </>
        }
      />

      <div className="filter-bar">
        <div className="filter-group">
          <div className="search-box">
            <Search size={15} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="按名称、描述、Owner 搜索"
            />
          </div>
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={mineOnly}
              onChange={(e) => setMineOnly(e.target.checked)}
            />
            我的报告
          </label>
        </div>
      </div>

      <div className="table-card">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>名称</th>
                <th>关联任务</th>
                <th>关联任务组</th>
                <th>本地数据</th>
                <th>描述</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    <div className="empty-box">暂无匹配的评测报告</div>
                  </td>
                </tr>
              ) : (
                filtered.map((r) => (
                  <tr key={r.id}>
                    <td>
                      <strong>{r.name}</strong>
                      <div className="mono">
                        {r.version} · {r.owner} · {r.createdAt}
                      </div>
                    </td>
                    <td>{r.taskName}</td>
                    <td>{r.taskGroup}</td>
                    <td className="mono">{r.localData}</td>
                    <td className="desc">{r.description}</td>
                    <td>
                      <StatusBadge status={r.status} />
                    </td>
                    <td>
                      <div className="table-actions">
                        <button
                          type="button"
                          className="text-action"
                          onClick={() => setPreviewReport(r)}
                        >
                          查看
                        </button>
                        <button
                          type="button"
                          className="text-action"
                          disabled={r.status !== "published"}
                          onClick={() => notify(`已复制报告「${r.name}」的分享链接`)}
                        >
                          分享
                        </button>
                        <button
                          type="button"
                          className="text-action"
                          onClick={() => togglePublish(r.id)}
                        >
                          {r.status === "published" ? "撤回" : "发布"}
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
          <span>共 {filtered.length} 份评测报告</span>
          <span>已发布报告支持团队只读分享与版本回溯</span>
        </div>
      </div>

      {previewReport && (
        <div className="modal-backdrop" onClick={() => setPreviewReport(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>{previewReport.name}</h3>
              <button
                type="button"
                className="ghost-btn compact"
                onClick={() => setPreviewReport(null)}
                aria-label="关闭"
              >
                <X size={16} />
              </button>
            </div>
            <p style={{ color: "var(--color-text-secondary)", marginBottom: 16 }}>
              {previewReport.description}
            </p>
            <div className="stat-row" style={{ marginBottom: 16 }}>
              <div>
                <span>综合得分</span>
                <strong>{previewReport.score.toFixed(1)}</strong>
              </div>
              <div>
                <span>样本通过率</span>
                <strong>{(previewReport.passRate * 100).toFixed(1)}%</strong>
              </div>
              <div>
                <span>评测样本数</span>
                <strong>{previewReport.cases}</strong>
              </div>
            </div>
            <div className="mono">
              关联任务：{previewReport.taskName} · 任务组：{previewReport.taskGroup} · 版本：
              {previewReport.version}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
