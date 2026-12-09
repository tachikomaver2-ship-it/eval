import { PageHeader } from "../components/PageHeader";
import "./SharedPages.css";

const prompts = [
  {
    name: "客服系统提示词 v3",
    desc: "品牌语气 + 工具调用约束 + 拒答策略",
    updated: "2026-12-08",
  },
  {
    name: "LLM Judge 裁判模板",
    desc: "正确性 / 完整性 / 安全性三维评分",
    updated: "2026-12-07",
  },
  {
    name: "用户模拟器人设",
    desc: "急躁用户 + 退款目标 + 最多 8 轮",
    updated: "2026-12-05",
  },
];

export function PromptsPage() {
  return (
    <div>
      <PageHeader
        title="Prompt 工程"
        description="管理 System Prompt、Judge Prompt 与用户模拟器人设，支持版本对比。"
        actions={<button type="button" className="primary-btn">新建 Prompt</button>}
      />
      <div className="card-grid">
        {prompts.map((p) => (
          <article key={p.name} className="resource-card">
            <h3>{p.name}</h3>
            <p>{p.desc}</p>
            <footer>更新于 {p.updated}</footer>
          </article>
        ))}
      </div>
    </div>
  );
}
