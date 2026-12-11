import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search, Upload, X } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { datasets as initialDatasets, type EvalDataset } from "../data/mock";
import { useEvalStore } from "../context/evalStoreContext";
import "./SharedPages.css";

export function DatasetsPage() {
  const navigate = useNavigate();
  const { notify } = useEvalStore();
  const [scope, setScope] = useState<"private" | "public">("private");
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<EvalDataset[]>(initialDatasets);
  const [codeModal, setCodeModal] = useState<EvalDataset | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((ds) => {
      if (ds.scope !== scope) return false;
      if (q && !ds.name.toLowerCase().includes(q) && !ds.description.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [items, scope, query]);

  const handleQuickCreate = () => {
    const next: EvalDataset = {
      id: `ds_${Date.now()}`,
      name: `新建评测集-${items.length + 1}`,
      description: "通过工作台快速创建的单轮/多轮评测数据集",
      scope,
      cases: 50,
      type: "多轮",
      lastEvalAt: "—",
      createdAt: "2026-12-09 16:00",
      updatedAt: "2026-12-09",
      tags: ["新建", "待标注"],
    };
    setItems((prev) => [next, ...prev]);
    notify(`已创建评测集「${next.name}」`);
  };

  return (
    <div>
      <PageHeader
        title="评测集"
        description="评测集是用于评测评估对象的一组数据，通常包含输入数据、预期输出与上下文轨迹，用于验证评估对象效果。"
        actions={
          <>
            <button
              type="button"
              className="secondary-btn"
              onClick={() => notify("支持 JSONL / CSV / Parquet 格式批量导入")}
            >
              <Upload size={16} />
              导入数据
            </button>
            <button type="button" className="primary-btn" onClick={handleQuickCreate}>
              <Plus size={16} />
              新建评测集
            </button>
          </>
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
                <th>标签</th>
                <th>数据项</th>
                <th>上次评测时间</th>
                <th>创建时间</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    <div className="empty-box">暂无匹配的评测集</div>
                  </td>
                </tr>
              ) : (
                filtered.map((ds) => (
                  <tr key={ds.id}>
                    <td>
                      <strong>{ds.name}</strong>
                      <div className="mono">{ds.type}</div>
                    </td>
                    <td className="desc">{ds.description}</td>
                    <td>
                      <div className="tag-row">
                        {ds.tags.map((t) => (
                          <span key={t} className="soft-tag">
                            {t}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td>{ds.cases.toLocaleString()}</td>
                    <td className="mono">{ds.lastEvalAt}</td>
                    <td className="mono">{ds.createdAt}</td>
                    <td>
                      <div className="table-actions">
                        <button
                          type="button"
                          className="text-action"
                          onClick={() => setCodeModal(ds)}
                        >
                          代码
                        </button>
                        {ds.hasProfile && (
                          <button
                            type="button"
                            className="text-action"
                            onClick={() =>
                              notify(`「${ds.name}」数据分布：平均长度 312 tokens，覆盖 ${ds.cases} 条样例`)
                            }
                          >
                            查看 Profile
                          </button>
                        )}
                        <button
                          type="button"
                          className="text-action"
                          onClick={() =>
                            navigate(`/tasks/new?dataset=${encodeURIComponent(ds.name)}`)
                          }
                        >
                          发起评测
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
          <span>共 {filtered.length} 个评测集</span>
          <span>支持 SDK 拉取与在线版本对比</span>
        </div>
      </div>

      {codeModal && (
        <div className="modal-backdrop" onClick={() => setCodeModal(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>SDK 读取代码 · {codeModal.name}</h3>
              <button
                type="button"
                className="ghost-btn compact"
                onClick={() => setCodeModal(null)}
                aria-label="关闭"
              >
                <X size={16} />
              </button>
            </div>
            <pre className="code-block">
{`from agenteval import Dataset

ds = Dataset.load("${codeModal.name}", scope="${codeModal.scope}")
print(f"Loaded {len(ds)} cases (${codeModal.type})")
for item in ds.take(5):
    print(item.input, item.expected)`}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
