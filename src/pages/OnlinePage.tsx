import { PageHeader } from "../components/PageHeader";
import "./SharedPages.css";

export function OnlinePage() {
  return (
    <div>
      <PageHeader
        title="线上自动评测"
        description="将线上流量抽样接入评测流水线，实现观测与评测联动。"
        actions={<button type="button" className="primary-btn">创建联动规则</button>}
      />
      <div className="card-grid three">
        <article className="resource-card">
          <h3>流量抽样</h3>
          <p>按 1% 抽样线上会话，脱敏后写入评测集候选池。</p>
          <footer>状态：已开启</footer>
        </article>
        <article className="resource-card">
          <h3>漂移告警</h3>
          <p>当日均得分跌破基线 5 分时触发告警并自动建任务。</p>
          <footer>最近触发：无</footer>
        </article>
        <article className="resource-card">
          <h3>回归门禁</h3>
          <p>发布前自动跑核心评测集，未达标则阻断发布。</p>
          <footer>门禁集：客服核心 200 条</footer>
        </article>
      </div>
    </div>
  );
}
