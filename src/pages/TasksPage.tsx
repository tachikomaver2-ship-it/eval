import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  Star,
  Repeat,
  RefreshCw,
  X,
  FolderKanban,
  ListChecks,
} from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/StatusBadge";
import { useEvalStore } from "../context/evalStoreContext";
import type { EvalTask, TaskStatus } from "../data/mock";
import "./SharedPages.css";
import "./TasksPage.css";

export function TasksPage() {
  const { tasks, duplicateTask, toggleFavorite, deleteTask, notify } = useEvalStore();
  const [viewMode, setViewMode] = useState<"task" | "group">("task");
  const [query, setQuery] = useState("");
  const [datasetFilter, setDatasetFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<"all" | TaskStatus>("all");
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [logTask, setLogTask] = useState<EvalTask | null>(null);

  const datasetOptions = useMemo(
    () => Array.from(new Set(tasks.map((t) => t.dataset))),
    [tasks],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tasks.filter((t) => {
      if (datasetFilter !== "all" && t.dataset !== datasetFilter) return false;
      if (statusFilter !== "all" && t.status !== statusFilter) return false;
      if (onlyFavorites && !t.favorite) return false;
      if (
        q &&
        !t.name.toLowerCase().includes(q) &&
        !t.shortId.toLowerCase().includes(q) &&
        !t.target.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [tasks, query, datasetFilter, statusFilter, onlyFavorites]);

  const grouped = useMemo(() => {
    const map = new Map<string, EvalTask[]>();
    for (const t of filtered) {
      const key = t.groupName ?? "未分组任务";
      const list = map.get(key) ?? [];
      list.push(t);
      map.set(key, list);
    }
    return Array.from(map.entries());
  }, [filtered]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleBatchDelete = () => {
    if (selectedIds.length === 0) {
      notify("请先勾选需要操作的评测任务");
      return;
    }
    for (const id of selectedIds) deleteTask(id);
    setSelectedIds([]);
  };

  return (
    <div className="tasks-page">
      <PageHeader
        title="评测任务"
        description="评测任务帮助您测试 Prompt、模型、Agent 与 SKILL，对比不同版本效果并跟踪问题改进。"
        actions={
          <>
            <div className="segmented-tabs" role="tablist" aria-label="视图切换">
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "task"}
                className={viewMode === "task" ? "active" : ""}
                onClick={() => setViewMode("task")}
              >
                <ListChecks size={14} style={{ marginRight: 6, verticalAlign: -2 }} />
                任务视图
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "group"}
                className={viewMode === "group" ? "active" : ""}
                onClick={() => setViewMode("group")}
              >
                <FolderKanban size={14} style={{ marginRight: 6, verticalAlign: -2 }} />
                组视图
              </button>
            </div>
            <Link to="/tasks/new" className="primary-btn link-btn">
              <Plus size={16} />
              新建评测任务
            </Link>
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
              placeholder="按名称 / 任务 ID / 评测对象搜索"
            />
          </div>
          <select
            className="filter-select"
            value={datasetFilter}
            onChange={(e) => setDatasetFilter(e.target.value)}
            aria-label="按评测集筛选"
          >
            <option value="all">全部评测集</option>
            {datasetOptions.map((ds) => (
              <option key={ds} value={ds}>
                {ds}
              </option>
            ))}
          </select>
          <select
            className="filter-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as "all" | TaskStatus)}
            aria-label="按状态筛选"
          >
            <option value="all">全部状态</option>
            <option value="running">运行中</option>
            <option value="success">成功</option>
            <option value="failed">失败</option>
            <option value="aborted">中止</option>
            <option value="queued">排队中</option>
            <option value="draft">草稿</option>
          </select>
          <button
            type="button"
            className={`secondary-btn compact${onlyFavorites ? " active-filter" : ""}`}
            onClick={() => setOnlyFavorites((v) => !v)}
          >
            <Star size={14} />
            仅看收藏 ({tasks.filter((t) => t.favorite).length})
          </button>
        </div>

        <div className="filter-group">
          <button
            type="button"
            className="secondary-btn compact"
            onClick={handleBatchDelete}
          >
            批量删除{selectedIds.length > 0 ? ` (${selectedIds.length})` : ""}
          </button>
          <button
            type="button"
            className="ghost-btn compact"
            onClick={() => notify("已刷新最新任务状态")}
            aria-label="刷新列表"
          >
            <RefreshCw size={14} />
          </button>
        </div>
      </div>

      {viewMode === "task" ? (
        <div className="table-card">
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th style={{ width: 38 }}>
                    <input
                      type="checkbox"
                      aria-label="全选"
                      checked={
                        filtered.length > 0 && selectedIds.length === filtered.length
                      }
                      onChange={(e) =>
                        setSelectedIds(e.target.checked ? filtered.map((t) => t.id) : [])
                      }
                    />
                  </th>
                  <th>任务名称</th>
                  <th>任务 ID</th>
                  <th>状态</th>
                  <th>评测集</th>
                  <th>评测对象</th>
                  <th>任务组</th>
                  <th>得分</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={9}>
                      <div className="empty-box">未找到匹配的评测任务</div>
                    </td>
                  </tr>
                ) : (
                  filtered.map((task) => (
                    <tr key={task.id}>
                      <td>
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(task.id)}
                          onChange={() => toggleSelect(task.id)}
                          aria-label={`选择 ${task.name}`}
                        />
                      </td>
                      <td>
                        <div className="task-title-cell">
                          <button
                            type="button"
                            className={`star-btn${task.favorite ? " active" : ""}`}
                            onClick={() => toggleFavorite(task.id)}
                            aria-label="收藏任务"
                          >
                            <Star size={14} fill={task.favorite ? "currentColor" : "none"} />
                          </button>
                          <div>
                            <div className="task-name-row">
                              {task.multiTrial && (
                                <span className="trial-badge" title="多 Trial 评测">
                                  <Repeat size={11} />
                                  多轮 Trial
                                </span>
                              )}
                              <span className="task-name">{task.name}</span>
                            </div>
                            <div className="muted">
                              {task.type} · {task.mode} · {task.creator} · {task.createdAt}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="id-chip">{task.shortId}</span>
                      </td>
                      <td>
                        <StatusBadge status={task.status} />
                      </td>
                      <td>
                        <Link to="/datasets" className="dataset-link">
                          {task.dataset}
                        </Link>
                      </td>
                      <td>
                        <div className="target-cell">
                          <span className="source-pill">{task.sourceKind}</span>
                          <span className="target-name">{task.target}</span>
                          <span className="type-pill">{task.targetCategory}</span>
                        </div>
                      </td>
                      <td>
                        <span className="muted-inline">{task.groupName ?? "—"}</span>
                      </td>
                      <td>
                        <strong>{task.score != null ? task.score.toFixed(1) : "—"}</strong>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button
                            type="button"
                            className="text-action"
                            onClick={() => duplicateTask(task.id)}
                          >
                            复制
                          </button>
                          <button
                            type="button"
                            className="text-action"
                            onClick={() => setLogTask(task)}
                          >
                            日志
                          </button>
                          <button
                            type="button"
                            className="text-action danger"
                            onClick={() => deleteTask(task.id)}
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
            <span>共 {filtered.length} 条评测任务（示例数据集）</span>
            <span>第 1 / 1 页 · 20 条/页</span>
          </div>
        </div>
      ) : (
        <div className="card-grid">
          {grouped.map(([groupName, items]) => {
            const scored = items.filter((i) => i.score != null);
            const avg =
              scored.length > 0
                ? (scored.reduce((s, i) => s + (i.score ?? 0), 0) / scored.length).toFixed(1)
                : "—";
            return (
              <article key={groupName} className="resource-card">
                <div className="resource-top">
                  <h3>{groupName}</h3>
                  <span className="soft-tag">{items.length} 个任务</span>
                </div>
                <p>平均得分：{avg} · 最近更新：{items[0]?.createdAt ?? "—"}</p>
                <ul className="group-task-list">
                  {items.map((t) => (
                    <li key={t.id}>
                      <span className="group-task-name">{t.name}</span>
                      <StatusBadge status={t.status} />
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      )}

      {logTask && (
        <div className="modal-backdrop" onClick={() => setLogTask(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>任务运行日志 · {logTask.name}</h3>
              <button
                type="button"
                className="ghost-btn compact"
                onClick={() => setLogTask(null)}
                aria-label="关闭"
              >
                <X size={16} />
              </button>
            </div>
            <pre className="code-block">
{`[14:12:01] task_id=${logTask.shortId} target="${logTask.target}" dataset="${logTask.dataset}"
[14:12:02] mode=${logTask.mode} method=${logTask.method} concurrency=${logTask.concurrency}
[14:12:04] loaded evaluator metrics: LLM Judge, Exact Match, Schema Validator
[14:12:18] executed batch 1/4 · avg_ttft=1420ms · status=${logTask.status}
${logTask.score != null ? `[14:12:35] final aggregated score=${logTask.score.toFixed(1)}` : "[14:12:35] waiting for remaining trials to finalize..."}`}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
