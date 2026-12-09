import { Plus } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/StatusBadge";
import { targets } from "../data/mock";
import "./SharedPages.css";

export function TargetsPage() {
  return (
    <div>
      <PageHeader
        title="评测对象"
        description="注册 Agent、模型、应用与 SKILL 端点，统一管理版本与连通性。"
        actions={
          <button type="button" className="primary-btn">
            <Plus size={16} />
            添加对象
          </button>
        }
      />
      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>名称</th>
              <th>类型</th>
              <th>版本</th>
              <th>Endpoint</th>
              <th>状态</th>
            </tr>
          </thead>
          <tbody>
            {targets.map((t) => (
              <tr key={t.id}>
                <td>
                  <strong>{t.name}</strong>
                </td>
                <td>{t.type}</td>
                <td>{t.version}</td>
                <td className="mono">{t.endpoint}</td>
                <td>
                  <StatusBadge status={t.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
