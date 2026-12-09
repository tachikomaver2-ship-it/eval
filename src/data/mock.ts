export type TaskStatus = "running" | "success" | "failed" | "queued" | "draft";

export interface EvalTask {
  id: string;
  name: string;
  type: "数据评测" | "AI应用评测" | "模型评测" | "SKILL评测";
  mode: "单次评测" | "批量评测";
  method: "预设输入评测" | "用户模拟评测";
  target: string;
  dataset: string;
  status: TaskStatus;
  score?: number;
  createdAt: string;
  creator: string;
  concurrency: number;
}

export interface EvalDataset {
  id: string;
  name: string;
  cases: number;
  type: "单轮" | "多轮" | "工具调用";
  updatedAt: string;
  tags: string[];
}

export interface EvalMetric {
  id: string;
  name: string;
  kind: "LLM 指标" | "代码指标" | "人工标注";
  description: string;
  usedBy: number;
}

export interface EvalTarget {
  id: string;
  name: string;
  type: "Agent" | "模型" | "应用" | "SKILL";
  endpoint: string;
  version: string;
  status: "online" | "offline";
}

export interface EvalReport {
  id: string;
  taskName: string;
  score: number;
  passRate: number;
  cases: number;
  createdAt: string;
  status: "ready" | "generating";
}

export const tasks: EvalTask[] = [
  {
    id: "tsk_01",
    name: "客服 Agent 多轮对话回归",
    type: "AI应用评测",
    mode: "单次评测",
    method: "预设输入评测",
    target: "CustomerCare-Agent v2.3",
    dataset: "客服多轮对话集 v4",
    status: "success",
    score: 87.4,
    createdAt: "2026-12-08 18:22",
    creator: "奕辰",
    concurrency: 10,
  },
  {
    id: "tsk_02",
    name: "RAG 检索准确率周报",
    type: "AI应用评测",
    mode: "批量评测",
    method: "预设输入评测",
    target: "Knowledge-Bot / Search-Bot",
    dataset: "企业知识库问答集",
    status: "running",
    score: undefined,
    createdAt: "2026-12-09 09:10",
    creator: "奕辰",
    concurrency: 20,
  },
  {
    id: "tsk_03",
    name: "用户模拟 · 退款场景压力测",
    type: "AI应用评测",
    mode: "单次评测",
    method: "用户模拟评测",
    target: "Refund-Agent v1.1",
    dataset: "退款目标场景包",
    status: "queued",
    createdAt: "2026-12-09 11:05",
    creator: "小满",
    concurrency: 5,
  },
  {
    id: "tsk_04",
    name: "GPT-4.1 vs Claude 对比",
    type: "模型评测",
    mode: "批量评测",
    method: "预设输入评测",
    target: "gpt-4.1 / claude-sonnet",
    dataset: "通用推理评测集",
    status: "success",
    score: 91.2,
    createdAt: "2026-12-07 14:40",
    creator: "奕辰",
    concurrency: 8,
  },
  {
    id: "tsk_05",
    name: "代码助手 SKILL 单元评测",
    type: "SKILL评测",
    mode: "单次评测",
    method: "预设输入评测",
    target: "code-review-skill",
    dataset: "PR 审查样本",
    status: "failed",
    score: 62.1,
    createdAt: "2026-12-06 16:18",
    creator: "小满",
    concurrency: 4,
  },
  {
    id: "tsk_06",
    name: "数据清洗质量抽检",
    type: "数据评测",
    mode: "单次评测",
    method: "预设输入评测",
    target: "dataset-cleaner",
    dataset: "标注一致性样本",
    status: "draft",
    createdAt: "2026-12-05 10:02",
    creator: "奕辰",
    concurrency: 10,
  },
];

export const datasets: EvalDataset[] = [
  {
    id: "ds_01",
    name: "客服多轮对话集 v4",
    cases: 1280,
    type: "多轮",
    updatedAt: "2026-12-08",
    tags: ["客服", "多轮", "中文"],
  },
  {
    id: "ds_02",
    name: "企业知识库问答集",
    cases: 860,
    type: "单轮",
    updatedAt: "2026-12-07",
    tags: ["RAG", "检索"],
  },
  {
    id: "ds_03",
    name: "退款目标场景包",
    cases: 240,
    type: "多轮",
    updatedAt: "2026-12-06",
    tags: ["模拟用户", "退款"],
  },
  {
    id: "ds_04",
    name: "工具调用轨迹集",
    cases: 512,
    type: "工具调用",
    updatedAt: "2026-12-04",
    tags: ["Tool Use", "Function Calling"],
  },
];

export const metrics: EvalMetric[] = [
  {
    id: "m_01",
    name: "答案正确性 (LLM Judge)",
    kind: "LLM 指标",
    description: "使用裁判模型对比输出与参考答案的语义一致性。",
    usedBy: 18,
  },
  {
    id: "m_02",
    name: "有用性 / 礼貌度",
    kind: "LLM 指标",
    description: "评估回复是否有帮助、语气是否符合品牌规范。",
    usedBy: 12,
  },
  {
    id: "m_03",
    name: "Exact Match",
    kind: "代码指标",
    description: "输出与期望答案完全匹配则得分。",
    usedBy: 9,
  },
  {
    id: "m_04",
    name: "JSON Schema 合规",
    kind: "代码指标",
    description: "校验结构化输出是否符合约定 schema。",
    usedBy: 7,
  },
  {
    id: "m_05",
    name: "人工偏好标注",
    kind: "人工标注",
    description: "由标注员对比两组输出并给出偏好。",
    usedBy: 4,
  },
];

export const targets: EvalTarget[] = [
  {
    id: "tg_01",
    name: "CustomerCare-Agent",
    type: "Agent",
    endpoint: "https://api.example.com/agents/care",
    version: "v2.3",
    status: "online",
  },
  {
    id: "tg_02",
    name: "Knowledge-Bot",
    type: "应用",
    endpoint: "https://api.example.com/apps/kb",
    version: "v1.8",
    status: "online",
  },
  {
    id: "tg_03",
    name: "gpt-4.1",
    type: "模型",
    endpoint: "openai/gpt-4.1",
    version: "2025-11",
    status: "online",
  },
  {
    id: "tg_04",
    name: "code-review-skill",
    type: "SKILL",
    endpoint: "skills://code-review",
    version: "0.4.2",
    status: "offline",
  },
];

export const reports: EvalReport[] = [
  {
    id: "rp_01",
    taskName: "客服 Agent 多轮对话回归",
    score: 87.4,
    passRate: 0.842,
    cases: 1280,
    createdAt: "2026-12-08 19:01",
    status: "ready",
  },
  {
    id: "rp_02",
    taskName: "GPT-4.1 vs Claude 对比",
    score: 91.2,
    passRate: 0.903,
    cases: 500,
    createdAt: "2026-12-07 16:12",
    status: "ready",
  },
  {
    id: "rp_03",
    taskName: "RAG 检索准确率周报",
    score: 0,
    passRate: 0,
    cases: 860,
    createdAt: "2026-12-09 09:10",
    status: "generating",
  },
];

export const dashboardStats = {
  tasksThisWeek: 14,
  avgScore: 86.3,
  running: 2,
  failRate: 0.08,
  trend: [72, 78, 81, 79, 84, 86, 87],
};
