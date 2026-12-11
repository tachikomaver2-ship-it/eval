import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { promptsList as initialPrompts, type PromptItem } from "../data/mock";
import { useEvalStore } from "../context/evalStoreContext";
import "./SharedPages.css";

export function PromptsPage() {
  const navigate = useNavigate();
  const { notify } = useEvalStore();
  const [items, setItems] = useState<PromptItem[]>(initialPrompts);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (p) =>
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q),
    );
  }, [items, query]);

  const handleAdd = () => {
    const next: PromptItem = {
      id: `pr_${Date.now()}`,
      name: `新建 Prompt 模板 #${items.length + 1}`,
      description: "支持变量插值与多版本 A/B 对比调试",
      versions: 1,
      updatedAt: "2026-12-09 16:12",
      systemPrompt: "你是严谨、高效的 AI 助手，请结合上下文准确回答用户问题。",
      userTemplate: "用户输入：{{input}}",
    };
    setItems((prev) => [next, ...prev]);
    notify(`已新建 Prompt「${next.name}」`);
  };

  return (
    <div>
      <PageHeader
        title="Prompt 管理"
        description="支持管理不同版本的 System Prompt 与裁判模板，并一键跳转 Playground 进行多版本对比调试。"
        actions={
          <button type="button" className="primary-btn" onClick={handleAdd}>
            <Plus size={16} />
            新建 Prompt
          </button>
        }
      />

      <div className="filter-bar">
        <div className="search-box">
          <Search size={15} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索 Prompt 名称或描述"
          />
        </div>
      </div>

      <div className="table-card">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>名称</th>
                <th>描述</th>
                <th>版本数</th>
                <th>更新时间</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5}>
                    <div className="empty-box">暂无匹配的 Prompt</div>
                  </td>
                </tr>
              ) : (
                filtered.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <strong>{p.name}</strong>
                    </td>
                    <td className="desc">{p.description}</td>
                    <td>
                      <span className="soft-tag">v{p.versions}</span>
                    </td>
                    <td className="mono">{p.updatedAt}</td>
                    <td>
                      <div className="table-actions">
                        <button
                          type="button"
                          className="text-action"
                          onClick={() =>
                            navigate(`/prompts/playground?promptId=${encodeURIComponent(p.id)}`)
                          }
                        >
                          Playground 调试
                        </button>
                        <button
                          type="button"
                          className="text-action danger"
                          onClick={() => {
                            setItems((prev) => prev.filter((item) => item.id !== p.id));
                            notify(`已删除 Prompt「${p.name}」`);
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
          <span>共 {filtered.length} 个 Prompt</span>
          <span>点击「Playground 调试」可进行多模型并行对比</span>
        </div>
      </div>
    </div>
  );
}
