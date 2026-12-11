import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Play, Plus, RotateCcw, Trash2 } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { datasets, promptsList } from "../data/mock";
import { useEvalStore } from "../context/evalStoreContext";
import "./SharedPages.css";

interface MessageTurn {
  id: string;
  role: "系统" | "用户" | "助手";
  content: string;
}

interface PromptPane {
  id: string;
  label: string;
  provider: string;
  model: string;
  dataset: string;
  messages: MessageTurn[];
  output: string;
  metrics?: string;
}

function createInitialPane(index: number, presetId?: string | null): PromptPane {
  const preset = promptsList.find((p) => p.id === presetId) ?? promptsList[index % promptsList.length];
  const letters = ["A", "B", "C"];
  return {
    id: `pane_${Date.now()}_${index}`,
    label: `Prompt ${letters[index] ?? index + 1}`,
    provider: "AgentEval 托管",
    model: index === 0 ? "deepseek-v4.1-flash" : index === 1 ? "gpt-4.1" : "claude-sonnet",
    dataset: datasets[0].name,
    messages: [
      { id: `m_sys_${index}`, role: "系统", content: preset.systemPrompt },
      { id: `m_usr_${index}`, role: "用户", content: preset.userTemplate },
    ],
    output: "",
  };
}

export function PlaygroundPage() {
  const [searchParams] = useSearchParams();
  const { notify } = useEvalStore();
  const initialPromptId = searchParams.get("promptId");

  const [panes, setPanes] = useState<PromptPane[]>([createInitialPane(0, initialPromptId)]);

  const handleAddPane = () => {
    if (panes.length >= 3) {
      notify("最多同时对比 3 组 Prompt");
      return;
    }
    setPanes((prev) => [...prev, createInitialPane(prev.length)]);
  };

  const handleReset = () => {
    setPanes([createInitialPane(0, initialPromptId)]);
    notify("已重置 Playground");
  };

  const updatePane = (id: string, patch: Partial<PromptPane>) => {
    setPanes((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  const runPane = (pane: PromptPane) => {
    const latency = 780 + Math.floor(Math.random() * 640);
    const tokens = 180 + Math.floor(Math.random() * 240);
    const score = (84 + Math.random() * 11).toFixed(1);
    updatePane(pane.id, {
      output: `[${pane.model}] 基于评测集「${pane.dataset}」抽样运行完成：\n\n• 回复质量评分：${score} / 100\n• 意图识别准确，工具参数符合 JSON Schema 约束。\n• 建议：可在系统提示词中进一步明确异常订单的兜底话术。`,
      metrics: `TTFT ${latency}ms · 输出 ${tokens} tokens · LLM Judge ${score}`,
    });
  };

  return (
    <div>
      <PageHeader
        title="Playground"
        description="支持多版本 Prompt 与多模型并行对比调试，实时查看输出效果、延迟与评测集抽样表现。"
        actions={
          <>
            <button type="button" className="secondary-btn" onClick={handleReset}>
              <RotateCcw size={15} />
              重置
            </button>
            <button type="button" className="primary-btn" onClick={handleAddPane}>
              <Plus size={16} />
              添加 Prompt 对比
            </button>
          </>
        }
      />

      <div className="playground-grid">
        {panes.map((pane) => (
          <section key={pane.id} className="playground-card">
            <div className="playground-head">
              <strong>{pane.label}</strong>
              <div className="filter-group" style={{ gap: 6 }}>
                <select
                  className="filter-select"
                  style={{ height: 32 }}
                  value={pane.provider}
                  onChange={(e) => updatePane(pane.id, { provider: e.target.value })}
                  aria-label="模型提供商"
                >
                  <option>AgentEval 托管</option>
                  <option>DashScope</option>
                  <option>OpenAI</option>
                </select>
                <select
                  className="filter-select"
                  style={{ height: 32 }}
                  value={pane.model}
                  onChange={(e) => updatePane(pane.id, { model: e.target.value })}
                  aria-label="选择模型"
                >
                  <option>deepseek-v4.1-flash</option>
                  <option>gpt-4.1</option>
                  <option>claude-sonnet</option>
                  <option>qwen-max</option>
                </select>
                {panes.length > 1 && (
                  <button
                    type="button"
                    className="ghost-btn compact"
                    onClick={() => setPanes((prev) => prev.filter((p) => p.id !== pane.id))}
                    aria-label="删除对比面板"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            </div>

            <div className="playground-body">
              <div className="filter-group" style={{ justifyContent: "space-between" }}>
                <select
                  className="filter-select"
                  style={{ height: 32 }}
                  defaultValue=""
                  onChange={(e) => {
                    const found = promptsList.find((item) => item.id === e.target.value);
                    if (!found) return;
                    updatePane(pane.id, {
                      messages: [
                        { id: `sys_${Date.now()}`, role: "系统", content: found.systemPrompt },
                        { id: `usr_${Date.now()}`, role: "用户", content: found.userTemplate },
                      ],
                    });
                    notify(`已载入 Prompt「${found.name}」`);
                  }}
                >
                  <option value="">从 Prompt 管理选择模板...</option>
                  {promptsList.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className="secondary-btn compact"
                  onClick={() =>
                    updatePane(pane.id, {
                      messages: [
                        ...pane.messages,
                        { id: `m_${Date.now()}`, role: "用户", content: "" },
                      ],
                    })
                  }
                >
                  <Plus size={14} />
                  Message
                </button>
              </div>

              {pane.messages.map((msg) => (
                <div key={msg.id} className="msg-block">
                  <div className="filter-group" style={{ justifyContent: "space-between" }}>
                    <select
                      className="filter-select"
                      style={{ height: 28, fontSize: 12 }}
                      value={msg.role}
                      onChange={(e) =>
                        updatePane(pane.id, {
                          messages: pane.messages.map((m) =>
                            m.id === msg.id
                              ? { ...m, role: e.target.value as MessageTurn["role"] }
                              : m,
                          ),
                        })
                      }
                    >
                      <option>系统</option>
                      <option>用户</option>
                      <option>助手</option>
                    </select>
                    {pane.messages.length > 1 && (
                      <button
                        type="button"
                        className="text-action danger"
                        style={{ fontSize: 12 }}
                        onClick={() =>
                          updatePane(pane.id, {
                            messages: pane.messages.filter((m) => m.id !== msg.id),
                          })
                        }
                      >
                        移除
                      </button>
                    )}
                  </div>
                  <textarea
                    value={msg.content}
                    placeholder="输入 Prompt 内容，支持 {{variable}} 变量..."
                    onChange={(e) =>
                      updatePane(pane.id, {
                        messages: pane.messages.map((m) =>
                          m.id === msg.id ? { ...m, content: e.target.value } : m,
                        ),
                      })
                    }
                  />
                </div>
              ))}
            </div>

            <div className="output-panel">
              <div className="filter-group" style={{ justifyContent: "space-between" }}>
                <select
                  className="filter-select"
                  style={{ height: 34 }}
                  value={pane.dataset}
                  onChange={(e) => updatePane(pane.id, { dataset: e.target.value })}
                  aria-label="选择评测集"
                >
                  {datasets.map((ds) => (
                    <option key={ds.id} value={ds.name}>
                      评测集：{ds.name}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className="primary-btn compact"
                  onClick={() => runPane(pane)}
                >
                  <Play size={13} />
                  运行
                </button>
              </div>
              <div className="output-box">
                {pane.output || "点击「运行」即可使用所选模型与评测集样例生成输出预览。"}
              </div>
              {pane.metrics && <div className="mono">{pane.metrics}</div>}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
