import { PageHeader } from "../components/PageHeader";
import { useEvalStore } from "../context/evalStoreContext";
import "./SharedPages.css";

export function ConfigPage() {
  const { notify } = useEvalStore();

  return (
    <div>
      <PageHeader
        title="全局评测配置"
        description="配置默认并发、超时、重试策略与裁判模型，自动应用于新建评测任务。"
      />
      <div className="settings-panel">
        <label className="settings-row">
          <div>
            <strong>默认并发</strong>
            <p>新建任务时的最大并发执行数</p>
          </div>
          <input type="number" defaultValue={10} />
        </label>
        <label className="settings-row">
          <div>
            <strong>单用例超时 (秒)</strong>
            <p>超时后标记失败并继续下一条</p>
          </div>
          <input type="number" defaultValue={60} />
        </label>
        <label className="settings-row">
          <div>
            <strong>失败重试次数</strong>
            <p>网络错误或 5xx 时自动重试</p>
          </div>
          <input type="number" defaultValue={2} />
        </label>
        <label className="settings-row">
          <div>
            <strong>默认裁判模型</strong>
            <p>用于 LLM 指标打分与归因</p>
          </div>
          <select defaultValue="gpt-4.1">
            <option>gpt-4.1</option>
            <option>deepseek-v4.1-flash</option>
            <option>claude-sonnet</option>
            <option>qwen-max</option>
          </select>
        </label>
        <div className="settings-actions">
          <button
            type="button"
            className="primary-btn"
            onClick={() => notify("已保存全局评测配置")}
          >
            保存配置
          </button>
        </div>
      </div>
    </div>
  );
}
