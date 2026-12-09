import { Plus } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { metrics } from "../data/mock";
import "./SharedPages.css";

export function MetricsPage() {
  return (
    <div>
      <PageHeader
        title="评测指标"
        description="组合 LLM Judge、代码规则与人工标注指标，形成可复用的评分体系。"
        actions={
          <button type="button" className="primary-btn">
            <Plus size={16} />
            新建指标
          </button>
        }
      />
      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>指标名称</th>
              <th>类型</th>
              <th>说明</th>
              <th>被引用</th>
            </tr>
          </thead>
          <tbody>
            {metrics.map((m) => (
              <tr key={m.id}>
                <td>
                  <strong>{m.name}</strong>
                </td>
                <td>
                  <span className="soft-tag">{m.kind}</span>
                </td>
                <td className="desc">{m.description}</td>
                <td>{m.usedBy} 个任务</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
