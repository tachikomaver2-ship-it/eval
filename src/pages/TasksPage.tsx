import { Link } from "react-router-dom";
import { Plus, Search, Filter } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/StatusBadge";
import { tasks } from "../data/mock";
import "./TasksPage.css";

export function TasksPage() {
  return (
    <div className="tasks-page">
      <PageHeader
        title="评测任务"
        description="管理 AI 应用、模型与 SKILL 的评测任务，支持单次与批量执行。"
        actions={
          <>
            <button type="button" className="secondary-btn">
              <Filter size={16} />
              筛选
            </button>
            <Link to="/tasks/new" className="primary-btn link-btn">
              <Plus size={16} />
              新建评测任务
            </Link>
          </>
        }
      />

      <div className="toolbar">
        <div className="search-field">
          <Search size={16} />
          <input placeholder="搜索任务名称、对象或评测集" />
        </div>
        <div className="chip-row">
          {["全部", "AI应用评测", "模型评测", "SKILL评测", "数据评测"].map((chip, i) => (
            <button key={chip} type="button" className={`chip${i === 0 ? " active" : ""}`}>
              {chip}
            </button>
          ))}
        </div>
      </div>

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>任务名称</th>
              <th>类型</th>
              <th>执行方式</th>
              <th>评测对象</th>
              <th>状态</th>
              <th>得分</th>
              <th>创建时间</th>
              <th>创建人</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id}>
                <td>
                  <Link to="/tasks/new" className="task-name">
                    {task.name}
                  </Link>
                  <div className="muted">{task.dataset}</div>
                </td>
                <td>{task.type}</td>
                <td>
                  <div>{task.mode}</div>
                  <div className="muted">{task.method}</div>
                </td>
                <td>{task.target}</td>
                <td>
                  <StatusBadge status={task.status} />
                </td>
                <td>{task.score != null ? task.score.toFixed(1) : "—"}</td>
                <td>{task.createdAt}</td>
                <td>{task.creator}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
