import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/StatusBadge";
import { useEvalStore } from "../context/evalStoreContext";
import "./SharedPages.css";

interface LinkageRule {
  id: string;
  title: string;
  desc: string;
  meta: string;
  active: boolean;
}

const initialRules: LinkageRule[] = [
  {
    id: "lr_01",
    title: "线上流量自动抽样",
    desc: "按 1% 比例抽样线上真实会话，自动脱敏后写入评测集候选池并触发质量打分。",
    meta: "目标评测集：线上观测评测 · 日均入池 240 条",
    active: true,
  },
  {
    id: "lr_02",
    title: "质量漂移自动回归",
    desc: "当日均 LLM Judge 得分跌破基线 5 分或 API 失败率异常时，自动创建回归评测任务。",
    meta: "最近触发：无异常漂移",
    active: true,
  },
  {
    id: "lr_03",
    title: "发布前核心门禁",
    desc: "CI/CD 发布前自动运行核心 200 条用例，综合得分低于 85.0 自动阻断上线。",
    meta: "门禁集：客服多轮对话集 v4",
    active: false,
  },
];

export function OnlinePage() {
  const navigate = useNavigate();
  const { notify } = useEvalStore();
  const [rules, setRules] = useState<LinkageRule[]>(initialRules);

  const toggleRule = (id: string) => {
    setRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, active: !r.active } : r)),
    );
    notify("已更新线上联动规则状态");
  };

  return (
    <div>
      <PageHeader
        title="线上自动评测"
        description="打通可观测链路与离线评测流水线，实现线上流量抽样、漂移告警与发布门禁自动化联动。"
        actions={
          <button
            type="button"
            className="primary-btn"
            onClick={() => navigate("/tasks/new?dataset=" + encodeURIComponent("线上观测评测"))}
          >
            <Plus size={16} />
            发起线上抽样评测
          </button>
        }
      />
      <div className="card-grid three">
        {rules.map((rule) => (
          <article key={rule.id} className="resource-card">
            <div className="resource-top">
              <h3>{rule.title}</h3>
              <StatusBadge status={rule.active ? "active" : "stopped"} />
            </div>
            <p className="desc">{rule.desc}</p>
            <footer>
              <div style={{ marginBottom: 10 }}>{rule.meta}</div>
              <button
                type="button"
                className="secondary-btn compact"
                onClick={() => toggleRule(rule.id)}
              >
                {rule.active ? "暂停规则" : "启用规则"}
              </button>
            </footer>
          </article>
        ))}
      </div>
    </div>
  );
}
