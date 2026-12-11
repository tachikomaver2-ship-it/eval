import { useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Info, ChevronDown, BookOpen, ExternalLink } from "lucide-react";
import { useEvalStore } from "../context/evalStoreContext";
import { datasets, targets } from "../data/mock";
import "./CreateTaskPage.css";

type EvalType = "数据评测" | "AI应用评测" | "模型评测" | "SKILL评测";
type Scale = "single" | "batch";
type Method = "preset" | "simulate";

export function CreateTaskPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { addTask, notify } = useEvalStore();

  const initialType = (searchParams.get("type") as EvalType) || "AI应用评测";
  const initialDataset = searchParams.get("dataset") || datasets[0].name;
  const initialTarget = searchParams.get("target") || targets[0].name;

  const [evalType, setEvalType] = useState<EvalType>(initialType);
  const [scale, setScale] = useState<Scale>("single");
  const [method, setMethod] = useState<Method>("preset");
  const [name, setName] = useState("");
  const [concurrency, setConcurrency] = useState(10);
  const [dataset, setDataset] = useState(initialDataset);
  const [target, setTarget] = useState(initialTarget);
  const [openSteps, setOpenSteps] = useState({ 1: true, 2: true, 3: true, 4: true });

  const toggleStep = (step: 1 | 2 | 3 | 4) =>
    setOpenSteps((s) => ({ ...s, [step]: !s[step] }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addTask({
      name: name.trim(),
      type: evalType,
      mode: scale === "single" ? "单次评测" : "批量评测",
      method: method === "preset" ? "预设输入评测" : "用户模拟评测",
      sourceKind: evalType === "模型评测" ? "Benchmark" : "Dataset",
      targetCategory:
        evalType === "模型评测"
          ? "模型"
          : evalType === "SKILL评测"
            ? "SKILL"
            : evalType === "数据评测"
              ? "评测集"
              : "Agent",
      target,
      dataset,
      groupName: "自定义新建组",
      status: "running",
      creator: "奕辰",
      concurrency,
    });
    navigate("/tasks");
  };

  return (
    <div className="create-task">
      <div className="create-main">
        <div className="create-toolbar">
          <div className="type-tabs" role="tablist">
            {(["数据评测", "AI应用评测", "模型评测", "SKILL评测"] as EvalType[]).map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={evalType === t}
                className={evalType === t ? "active" : ""}
                onClick={() => setEvalType(t)}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="create-actions">
            <Link to="/tasks" className="secondary-btn compact link-btn">
              查看任务列表
            </Link>
            <button
              type="button"
              className="secondary-btn compact"
              onClick={() => notify("已将当前配置另存为任务模板")}
            >
              另存为模板
            </button>
            <button
              type="button"
              className="primary-btn compact"
              onClick={() => {
                setName("客服多轮对话快速回归");
                setDataset("客服多轮对话集 v4");
                setTarget("CustomerCare-Agent");
                notify("已加载标准回归模板");
              }}
            >
              使用模板
            </button>
          </div>
        </div>

        <form className="create-form" onSubmit={onSubmit}>
          <section className="step-card">
            <button type="button" className="step-head" onClick={() => toggleStep(1)}>
              <span className="step-index">1</span>
              <span className="step-title">评测模式</span>
              <ChevronDown size={18} className={openSteps[1] ? "open" : ""} />
            </button>
            {openSteps[1] && (
              <div className="step-body">
                <div className="field-label">
                  执行规模
                  <Info size={14} />
                </div>
                <div className="option-grid">
                  <button
                    type="button"
                    className={`option-card${scale === "single" ? " selected" : ""}`}
                    onClick={() => setScale("single")}
                  >
                    <span className="radio" />
                    <div>
                      <strong>单次评测</strong>
                      <p>提交一套配置，对单个评测对象执行评测。</p>
                    </div>
                  </button>
                  <button
                    type="button"
                    className={`option-card${scale === "batch" ? " selected" : ""}`}
                    onClick={() => setScale("batch")}
                  >
                    <span className="radio" />
                    <div>
                      <strong>批量评测</strong>
                      <p>提交多个对象或版本，在同一任务组内并行执行。</p>
                    </div>
                  </button>
                </div>

                <div className="field-label">
                  执行方式
                  <Info size={14} />
                </div>
                <div className="option-grid">
                  <button
                    type="button"
                    className={`option-card${method === "preset" ? " selected" : ""}`}
                    onClick={() => setMethod("preset")}
                  >
                    <span className="radio" />
                    <div>
                      <strong>预设输入评测</strong>
                      <p>使用评测集中的单轮/多轮输入调用 AI，并基于输出进行评判。</p>
                    </div>
                  </button>
                  <button
                    type="button"
                    className={`option-card${method === "simulate" ? " selected" : ""}`}
                    onClick={() => setMethod("simulate")}
                  >
                    <span className="radio" />
                    <div>
                      <strong>用户模拟评测</strong>
                      <p>由用户模拟器按场景与目标与 Agent 动态对话并打分。</p>
                    </div>
                  </button>
                </div>
                <button
                  type="button"
                  className="http-link"
                  style={{ background: "none", border: "none", padding: 0, color: "var(--color-accent)" }}
                  onClick={() => notify("已复制 OpenAPI 创建任务 cURL 模板")}
                >
                  <ExternalLink size={14} />
                  通过 HTTP 调用创建评测任务
                </button>
              </div>
            )}
          </section>

          <section className="step-card">
            <button type="button" className="step-head" onClick={() => toggleStep(2)}>
              <span className="step-index">2</span>
              <span className="step-title">基础配置</span>
              <ChevronDown size={18} className={openSteps[2] ? "open" : ""} />
            </button>
            {openSteps[2] && (
              <div className="step-body form-grid">
                <label className="field">
                  <span>
                    评测任务名称 <em>*</em>
                  </span>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="例如：客服 Agent 多轮对话回归"
                  />
                </label>
                <label className="field">
                  <span>
                    最大并发执行数 <em>*</em>
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    required
                    value={concurrency}
                    onChange={(e) => setConcurrency(Number(e.target.value))}
                  />
                </label>
              </div>
            )}
          </section>

          <section className="step-card">
            <button type="button" className="step-head" onClick={() => toggleStep(3)}>
              <span className="step-index">3</span>
              <span className="step-title">评测集配置</span>
              <ChevronDown size={18} className={openSteps[3] ? "open" : ""} />
            </button>
            {openSteps[3] && (
              <div className="step-body form-grid">
                <label className="field">
                  <span>
                    评测集 <em>*</em>
                  </span>
                  <select value={dataset} onChange={(e) => setDataset(e.target.value)}>
                    {datasets.map((ds) => (
                      <option key={ds.id} value={ds.name}>
                        {ds.name} ({ds.cases} 条)
                      </option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>抽样比例</span>
                  <input defaultValue="100%" />
                </label>
              </div>
            )}
          </section>

          <section className="step-card">
            <button type="button" className="step-head" onClick={() => toggleStep(4)}>
              <span className="step-index">4</span>
              <span className="step-title">评测对象与指标</span>
              <ChevronDown size={18} className={openSteps[4] ? "open" : ""} />
            </button>
            {openSteps[4] && (
              <div className="step-body">
                <div className="form-grid">
                  <label className="field">
                    <span>
                      评测对象 <em>*</em>
                    </span>
                    <select value={target} onChange={(e) => setTarget(e.target.value)}>
                      {targets.map((tg) => (
                        <option key={tg.id} value={tg.name}>
                          {tg.name} ({tg.category} · {tg.version})
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="field">
                    <span>
                      评测指标 <em>*</em>
                    </span>
                    <select defaultValue="答案正确性 (LLM Judge)">
                      <option>答案正确性 (LLM Judge)</option>
                      <option>前端组件生成质量</option>
                      <option>高德打车任务完成质量 (v1)</option>
                      <option>数字答案精确校验 (Exact Match)</option>
                      <option>JSON Schema 合规校验</option>
                    </select>
                  </label>
                </div>
                <div className="metric-chips">
                  <span className="tag">LLM Judge</span>
                  <span className="tag">延迟 &lt; 3s</span>
                  <span className="tag">安全合规</span>
                </div>
              </div>
            )}
          </section>

          <div className="form-footer">
            <button type="submit" className="primary-btn">
              确定并启动评测
            </button>
            <Link to="/tasks" className="secondary-btn link-btn">
              取消
            </Link>
          </div>
        </form>
      </div>

      <aside className="create-side">
        <div className="info-card accent">
          <div className="info-illustration">
            <BookOpen size={28} />
          </div>
          <h3>什么是 {evalType}？</h3>
          <p>
            通过系统化测试，评估 AI 在真实业务场景中的表现、准确率与可靠性，帮助你持续改进 Agent
            质量。
          </p>
        </div>
        <div className="info-card">
          <h3>操作指南</h3>
          <div className="guide-block">
            <h4>什么是评测集？</h4>
            <p>评测集包含输入与期望答案，用于驱动评测执行并作为评判基准。</p>
          </div>
          <div className="guide-block">
            <h4>LLM 指标 / 代码指标</h4>
            <p>
              LLM 指标使用裁判模型对输出打分；代码指标通过规则或脚本自动校验（如 Exact Match、Schema）。
            </p>
          </div>
          <div className="guide-block">
            <h4>用户模拟评测</h4>
            <p>模拟真实用户目标与话术，与 Agent 多轮交互，适合评估任务完成率与对话策略。</p>
          </div>
        </div>
      </aside>
    </div>
  );
}
