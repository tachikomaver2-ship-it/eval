export type TaskStatus = "running" | "success" | "failed" | "aborted" | "queued" | "draft";

export interface EvalTask {
  id: string;
  shortId: string;
  name: string;
  type: "数据评测" | "AI应用评测" | "模型评测" | "SKILL评测";
  mode: "单次评测" | "批量评测";
  method: "预设输入评测" | "用户模拟评测";
  sourceKind: "Benchmark" | "Dataset";
  targetCategory: "模型" | "Agent" | "评测集" | "SKILL";
  target: string;
  dataset: string;
  groupName?: string;
  favorite?: boolean;
  multiTrial?: boolean;
  status: TaskStatus;
  score?: number;
  createdAt: string;
  creator: string;
  concurrency: number;
}

export interface EvalDataset {
  id: string;
  name: string;
  description: string;
  scope: "private" | "public";
  cases: number;
  type: "单轮" | "多轮" | "工具调用";
  lastEvalAt: string;
  createdAt: string;
  updatedAt: string;
  tags: string[];
  hasProfile?: boolean;
}

export interface EvalMetric {
  id: string;
  name: string;
  scope: "private" | "public";
  kind: "LLM 指标" | "代码指标" | "人工标注";
  description: string;
  updater: string;
  updatedAt: string;
  creator: string;
  createdAt: string;
  usedBy: number;
}

export interface EvalTarget {
  id: string;
  name: string;
  category: "SKILL" | "AI应用" | "模型";
  description: string;
  endpoint: string;
  version: string;
  status: "online" | "offline";
}

export interface EvalReport {
  id: string;
  name: string;
  taskName: string;
  taskGroup: string;
  localData: string;
  description: string;
  owner: string;
  score: number;
  passRate: number;
  cases: number;
  createdAt: string;
  status: "published" | "unpublished";
  version: string;
}

export interface PromptItem {
  id: string;
  name: string;
  description: string;
  versions: number;
  updatedAt: string;
  systemPrompt: string;
  userTemplate: string;
}

export interface SimulatorItem {
  id: string;
  name: string;
  description: string;
  scope: "private" | "public";
  version: string;
  status: "published" | "unpublished";
  updater: string;
  updatedAt: string;
}

export interface KpiMetric {
  key: string;
  label: string;
  value: string;
  dod: string;
  dodUp: boolean;
  wow: string;
  wowUp: boolean;
  avg7d: string;
  avg30d: string;
  unit?: string;
  series: number[];
  prevSeries: number[];
}

export interface BehaviorDayRow {
  date: string;
  pv: number;
  uv: number;
  newUsers: number;
  coreUsers: number;
}

export interface TraceLogItem {
  id: string;
  time: string;
  project: string;
  traceId: string;
  sessionId: string;
  userId: string;
  ttftMs: number;
  inputTokens: number;
  outputTokens: number;
  status: "success" | "failed";
  inputPreview: string;
  outputPreview: string;
  model: string;
  type: "trace" | "behavior";
}

export interface MonitorAlertItem {
  id: string;
  name: string;
  target: string;
  mode: "离线" | "实时";
  granularity: "分钟" | "小时" | "天";
  status: "active" | "stopped";
  owner: string;
  createdAt: string;
  lastAlertAt: string;
  ruleSummary: string;
}

export const initialTasks: EvalTask[] = [
  {
    id: "tsk_01",
    shortId: "4d64c",
    name: "测试 OmniWork 综合能力回归",
    type: "模型评测",
    mode: "单次评测",
    method: "预设输入评测",
    sourceKind: "Benchmark",
    targetCategory: "模型",
    target: "gpt-6.2-sol",
    dataset: "TestOmniWork",
    groupName: "Q4 模型基线组",
    favorite: true,
    status: "failed",
    score: 64.2,
    createdAt: "2026-12-09 14:12",
    creator: "奕辰",
    concurrency: 10,
  },
  {
    id: "tsk_02",
    shortId: "c8625",
    name: "[E2E验证5-单轮绑定规则]-v3",
    type: "AI应用评测",
    mode: "单次评测",
    method: "预设输入评测",
    sourceKind: "Dataset",
    targetCategory: "Agent",
    target: "通用智能助手",
    dataset: "测试评测1",
    groupName: "E2E 规则回归",
    status: "failed",
    score: 71.5,
    createdAt: "2026-12-09 11:30",
    creator: "奕辰",
    concurrency: 12,
  },
  {
    id: "tsk_03",
    shortId: "74925",
    name: "[E2E验证6-多trial绑定规则]-稳定性压测",
    type: "AI应用评测",
    mode: "批量评测",
    method: "用户模拟评测",
    sourceKind: "Dataset",
    targetCategory: "Agent",
    target: "通用智能助手",
    dataset: "测试评测1",
    groupName: "E2E 规则回归",
    multiTrial: true,
    status: "failed",
    score: 68.0,
    createdAt: "2026-12-09 10:18",
    creator: "小满",
    concurrency: 8,
  },
  {
    id: "tsk_04",
    shortId: "f4317",
    name: "[E2E验证3-中途取消隔离2]",
    type: "AI应用评测",
    mode: "单次评测",
    method: "预设输入评测",
    sourceKind: "Dataset",
    targetCategory: "Agent",
    target: "通用智能助手",
    dataset: "测试评测1",
    groupName: "隔离机制验证",
    status: "aborted",
    createdAt: "2026-12-09 09:45",
    creator: "奕辰",
    concurrency: 5,
  },
  {
    id: "tsk_05",
    shortId: "985c3",
    name: "test1000 · 线上抽样回放验证",
    type: "数据评测",
    mode: "单次评测",
    method: "预设输入评测",
    sourceKind: "Dataset",
    targetCategory: "评测集",
    target: "client_verifier",
    dataset: "线上观测评测",
    groupName: "线上联动验证",
    favorite: true,
    status: "success",
    score: 92.6,
    createdAt: "2026-12-08 19:22",
    creator: "奕辰",
    concurrency: 16,
  },
  {
    id: "tsk_06",
    shortId: "72ca8",
    name: "多模型效果对比任务",
    type: "模型评测",
    mode: "批量评测",
    method: "预设输入评测",
    sourceKind: "Benchmark",
    targetCategory: "模型",
    target: "gpt-4.1 / claude-sonnet",
    dataset: "公开基准集",
    groupName: "Q4 模型基线组",
    multiTrial: true,
    status: "running",
    createdAt: "2026-12-09 13:50",
    creator: "奕辰",
    concurrency: 20,
  },
  {
    id: "tsk_07",
    shortId: "a19e4",
    name: "客服 Agent 多轮对话回归",
    type: "AI应用评测",
    mode: "单次评测",
    method: "用户模拟评测",
    sourceKind: "Dataset",
    targetCategory: "Agent",
    target: "CustomerCare-Agent v2.3",
    dataset: "客服多轮对话集 v4",
    groupName: "客服核心发布门禁",
    favorite: true,
    status: "success",
    score: 87.4,
    createdAt: "2026-12-08 18:22",
    creator: "奕辰",
    concurrency: 10,
  },
  {
    id: "tsk_08",
    shortId: "b53d1",
    name: "代码助手 SKILL 单元评测",
    type: "SKILL评测",
    mode: "单次评测",
    method: "预设输入评测",
    sourceKind: "Dataset",
    targetCategory: "SKILL",
    target: "code-review (1.0.0)",
    dataset: "alawbench-full",
    groupName: "SKILL 准出检查",
    status: "success",
    score: 89.1,
    createdAt: "2026-12-07 16:18",
    creator: "小满",
    concurrency: 4,
  },
  {
    id: "tsk_09",
    shortId: "e80f2",
    name: "退款目标场景压力测试",
    type: "AI应用评测",
    mode: "单次评测",
    method: "用户模拟评测",
    sourceKind: "Dataset",
    targetCategory: "Agent",
    target: "Refund-Agent v1.1",
    dataset: "退款目标场景包",
    groupName: "客服核心发布门禁",
    status: "queued",
    createdAt: "2026-12-09 14:05",
    creator: "小满",
    concurrency: 6,
  },
];

export const datasets: EvalDataset[] = [
  {
    id: "ds_01",
    name: "TestOmniWork",
    description: "OmniWorkBench 单题综合能力评测集，覆盖文档解析、规划与工具执行",
    scope: "private",
    cases: 120,
    type: "工具调用",
    lastEvalAt: "2026-12-09 14:12",
    createdAt: "2026-12-02 10:15",
    updatedAt: "2026-12-09",
    tags: ["Benchmark", "工具调用"],
  },
  {
    id: "ds_02",
    name: "测试评测1",
    description: "E2E 单轮与多 trial 规则绑定回归样本集",
    scope: "private",
    cases: 85,
    type: "多轮",
    lastEvalAt: "2026-12-09 11:30",
    createdAt: "2026-11-28 15:40",
    updatedAt: "2026-12-09",
    tags: ["E2E", "多轮"],
    hasProfile: true,
  },
  {
    id: "ds_03",
    name: "cli-gate-verify-ds",
    description: "pre 环境验证 cli_tools 闸门拦截与沙箱行为",
    scope: "private",
    cases: 42,
    type: "工具调用",
    lastEvalAt: "2026-12-08 21:04",
    createdAt: "2026-12-04 09:20",
    updatedAt: "2026-12-08",
    tags: ["CLI", "安全闸门"],
  },
  {
    id: "ds_04",
    name: "alawbench-full",
    description: "IPO 法律尽调评测集 20 题，包含复杂条款核验与证据链抽取",
    scope: "public",
    cases: 20,
    type: "单轮",
    lastEvalAt: "2026-12-07 16:18",
    createdAt: "2026-11-18 11:00",
    updatedAt: "2026-12-07",
    tags: ["法律", "专业领域", "Profile"],
    hasProfile: true,
  },
  {
    id: "ds_05",
    name: "客服多轮对话集 v4",
    description: "真实脱敏客服工单多轮对话，用于验证意图识别与安抚策略",
    scope: "private",
    cases: 1280,
    type: "多轮",
    lastEvalAt: "2026-12-08 18:22",
    createdAt: "2026-10-12 14:00",
    updatedAt: "2026-12-08",
    tags: ["客服", "多轮", "中文"],
    hasProfile: true,
  },
  {
    id: "ds_06",
    name: "公开基准集 · 通用推理",
    description: "平台公共通用推理与代码生成综合基准评测集",
    scope: "public",
    cases: 500,
    type: "单轮",
    lastEvalAt: "2026-12-09 13:50",
    createdAt: "2026-09-20 08:30",
    updatedAt: "2026-12-05",
    tags: ["推理", "代码", "公共"],
    hasProfile: true,
  },
];

export const metrics: EvalMetric[] = [
  {
    id: "m_01",
    name: "答案正确性 (LLM Judge)",
    scope: "public",
    kind: "LLM 指标",
    description: "使用裁判模型对比输出与参考答案的语义一致性，支持分档打分与归因说明。",
    updater: "书灏(508115)",
    updatedAt: "2026-12-08 17:42",
    creator: "书灏(508115)",
    createdAt: "2026-10-10 09:12",
    usedBy: 18,
  },
  {
    id: "m_02",
    name: "前端组件生成质量",
    scope: "private",
    kind: "LLM 指标",
    description: "从布局还原度、可访问性、状态交互与代码规范四个维度评分。",
    updater: "合木(220789)",
    updatedAt: "2026-12-08 11:20",
    creator: "合木(220789)",
    createdAt: "2026-11-24 14:35",
    usedBy: 11,
  },
  {
    id: "m_03",
    name: "高德打车任务完成质量 (v1)",
    scope: "private",
    kind: "LLM 指标",
    description: "评估多轮打车对话中起终点确认、车型偏好与异常澄清是否完整。",
    updater: "奕辰(306603)",
    updatedAt: "2026-12-07 19:05",
    creator: "奕辰(306603)",
    createdAt: "2026-11-15 16:10",
    usedBy: 9,
  },
  {
    id: "m_04",
    name: "数字答案精确校验 (Exact Match)",
    scope: "public",
    kind: "代码指标",
    description: "通过正则提取并标准化数值格式，与期望答案完全一致则判为通过。",
    updater: "寻寻(565865)",
    updatedAt: "2026-12-06 10:14",
    creator: "寻寻(565865)",
    createdAt: "2026-09-30 13:20",
    usedBy: 15,
  },
  {
    id: "m_05",
    name: "合成回复一致性检查",
    scope: "private",
    kind: "LLM 指标",
    description: "检查多轮模拟对话中 Agent 回复是否与人设约束及上下文事实冲突。",
    updater: "叁念(497055)",
    updatedAt: "2026-12-05 15:48",
    creator: "叁念(497055)",
    createdAt: "2026-11-09 11:02",
    usedBy: 7,
  },
  {
    id: "m_06",
    name: "JSON Schema 合规校验",
    scope: "public",
    kind: "代码指标",
    description: "校验工具调用参数与结构化输出是否严格满足约定 Schema。",
    updater: "合木(220789)",
    updatedAt: "2026-12-04 09:33",
    creator: "书灏(508115)",
    createdAt: "2026-10-02 18:00",
    usedBy: 12,
  },
  {
    id: "m_07",
    name: "人工偏好双盲标注",
    scope: "private",
    kind: "人工标注",
    description: "由领域标注员对两组模型回复进行双盲对比并给出偏好与原因。",
    updater: "小满(412088)",
    updatedAt: "2026-12-03 14:15",
    creator: "小满(412088)",
    createdAt: "2026-11-01 10:25",
    usedBy: 4,
  },
];

export const reports: EvalReport[] = [
  {
    id: "rp_01",
    name: "测试评测报告 · 客服 v2.3 上线准出",
    taskName: "客服 Agent 多轮对话回归",
    taskGroup: "客服核心发布门禁",
    localData: "care_v23_eval.csv",
    description: "对比 v2.2 与 v2.3 在 1280 条客服多轮对话中的正确性与安抚表现。",
    owner: "奕辰",
    score: 87.4,
    passRate: 0.842,
    cases: 1280,
    createdAt: "2026-12-08 19:01",
    status: "published",
    version: "v2.0",
  },
  {
    id: "rp_02",
    name: "评测集解析 · OmniWork 失败归因",
    taskName: "测试 OmniWork 综合能力回归",
    taskGroup: "Q4 模型基线组",
    localData: "—",
    description: "针对 OmniWorkBench 失败样例进行工具调用错误分类与归因汇总。",
    owner: "奕辰",
    score: 64.2,
    passRate: 0.615,
    cases: 120,
    createdAt: "2026-12-09 14:20",
    status: "unpublished",
    version: "v1.0",
  },
  {
    id: "rp_03",
    name: "多模型效果对比周报 (GPT vs Claude)",
    taskName: "多模型效果对比任务",
    taskGroup: "Q4 模型基线组",
    localData: "arena_week49.json",
    description: "覆盖通用推理、代码生成与长上下文摘要三个维度的横向对比。",
    owner: "奕辰",
    score: 91.2,
    passRate: 0.903,
    cases: 500,
    createdAt: "2026-12-07 16:12",
    status: "published",
    version: "v1.3",
  },
  {
    id: "rp_04",
    name: "EvaPlus 深度实测 · AI 应用单轮报告",
    taskName: "[E2E验证5-单轮绑定规则]-v3",
    taskGroup: "E2E 规则回归",
    localData: "—",
    description: "验证单轮绑定规则在边界输入上的稳定性与报错收敛情况。",
    owner: "小满",
    score: 71.5,
    passRate: 0.706,
    cases: 85,
    createdAt: "2026-12-09 11:45",
    status: "unpublished",
    version: "v1.0",
  },
  {
    id: "rp_05",
    name: "多轮试跑稳定性分析",
    taskName: "[E2E验证6-多trial绑定规则]-稳定性压测",
    taskGroup: "E2E 规则回归",
    localData: "trial_variance.csv",
    description: "统计 5 次重复 Trial 的方差分布与波动 Top 10 用例。",
    owner: "小满",
    score: 68.0,
    passRate: 0.662,
    cases: 85,
    createdAt: "2026-12-09 10:40",
    status: "unpublished",
    version: "v0.9",
  },
];

export const targets: EvalTarget[] = [
  {
    id: "sk_01",
    name: "cli-gate-verify",
    category: "SKILL",
    description: "校验 CLI 工具调用前后的权限闸门与命令白名单拦截策略。",
    endpoint: "skills://cli-gate-verify",
    version: "1.0.0",
    status: "online",
  },
  {
    id: "sk_02",
    name: "code-review",
    category: "SKILL",
    description: "自动审查 Pull Request 变更，识别安全风险、性能隐患与规范问题。",
    endpoint: "skills://code-review",
    version: "1.0.0",
    status: "online",
  },
  {
    id: "sk_03",
    name: "assistant-manager",
    category: "SKILL",
    description: "多 Agent 路由与任务编排技能，负责意图分发与上下文摘要。",
    endpoint: "skills://assistant-manager",
    version: "0.21.0",
    status: "online",
  },
  {
    id: "sk_04",
    name: "travel-expense-assistant",
    category: "SKILL",
    description: "差旅报销单据核验、发票识别与制度合规检查助手。",
    endpoint: "skills://travel-expense-assistant",
    version: "1.2.0",
    status: "online",
  },
  {
    id: "sk_05",
    name: "BUC账号状态诊断",
    category: "SKILL",
    description: "自动排查账号权限异常、登录态失效与角色继承链路。",
    endpoint: "skills://buc-account-diag",
    version: "0.4.1",
    status: "online",
  },
  {
    id: "sk_06",
    name: "pai-card-dlc-job-detail",
    category: "SKILL",
    description: "查询分布式训练任务状态、GPU 利用率与异常退出日志。",
    endpoint: "skills://pai-card-dlc-job-detail",
    version: "1.0.3",
    status: "online",
  },
  {
    id: "sk_07",
    name: "alizc-workflow",
    category: "SKILL",
    description: "工作流审批节点自动流转与条件分支规则检查。",
    endpoint: "skills://alizc-workflow",
    version: "0.3.15",
    status: "online",
  },
  {
    id: "sk_08",
    name: "eval-repro-evaplus",
    category: "SKILL",
    description: "快速复现评测任务异常轨迹并导出最小化回归样本。",
    endpoint: "skills://eval-repro-evaplus",
    version: "0.20.0",
    status: "online",
  },
  {
    id: "sk_09",
    name: "pai-aliyun-cli-mcp",
    category: "SKILL",
    description: "通过 MCP 封装云资源只读诊断命令，支持安全沙箱回放。",
    endpoint: "skills://pai-aliyun-cli-mcp",
    version: "0.9.0",
    status: "offline",
  },
  {
    id: "app_01",
    name: "CustomerCare-Agent",
    category: "AI应用",
    description: "多轮客服与退款处理 Agent，接入工单系统与知识库检索。",
    endpoint: "https://api.example.com/agents/care",
    version: "v2.3",
    status: "online",
  },
  {
    id: "app_02",
    name: "Knowledge-Bot",
    category: "AI应用",
    description: "企业内部知识库 RAG 问答机器人，支持引用溯源。",
    endpoint: "https://api.example.com/apps/kb",
    version: "v1.8",
    status: "online",
  },
  {
    id: "app_03",
    name: "通用智能助手",
    category: "AI应用",
    description: "办公场景通用对话与工具调用助手，支持多模态附件解析。",
    endpoint: "https://api.example.com/apps/general",
    version: "v3.1",
    status: "online",
  },
  {
    id: "mod_01",
    name: "gpt-4.1",
    category: "模型",
    description: "通用推理与指令遵循主力模型，适合复杂代码与裁判任务。",
    endpoint: "openai/gpt-4.1",
    version: "2025-11",
    status: "online",
  },
  {
    id: "mod_02",
    name: "deepseek-v4.1-flash",
    category: "模型",
    description: "高吞吐低延迟推理模型，适合线上实时问答与批量评测。",
    endpoint: "dashscope/deepseek-v4.1-flash-1017",
    version: "1017",
    status: "online",
  },
  {
    id: "mod_03",
    name: "claude-sonnet",
    category: "模型",
    description: "长上下文分析与细腻写作模型，常用于多轮对话与代码审查。",
    endpoint: "anthropic/claude-sonnet",
    version: "4.5",
    status: "online",
  },
];

export const promptsList: PromptItem[] = [
  {
    id: "pr_01",
    name: "EvalWorks调研-Prompt变量-20261109",
    description: "支持动态变量注入的多轮客服系统提示词，含拒答与工具调用边界",
    versions: 2,
    updatedAt: "2026-12-08 16:40",
    systemPrompt:
      "你是专业且克制的品牌客服助手。请优先依据检索到的政策文档回答，若涉及退款金额或账号修改，必须先确认订单号并调用工单查询工具。",
    userTemplate: "用户问题：{{query}}\n历史对话：{{history}}",
  },
  {
    id: "pr_02",
    name: "前端组件生成",
    description: "面向 React + TypeScript 的高保真组件生成提示词模板",
    versions: 3,
    updatedAt: "2026-12-08 11:15",
    systemPrompt:
      "请输出结构清晰、无外部重依赖的 React + TypeScript 组件代码，遵循现有 CSS Design Tokens，并保证移动端可用性。",
    userTemplate: "需求描述：{{spec}}\n设计约束：{{tokens}}",
  },
  {
    id: "pr_03",
    name: "agentic 12子维度评分",
    description: "LLM Judge 裁判模板：从正确性、工具选择、规划完整性等 12 个维度打分",
    versions: 1,
    updatedAt: "2026-12-07 19:22",
    systemPrompt:
      "你是严格的 AI Agent 评测裁判。请根据参考轨迹与实际输出，从任务完成度、工具参数正确性、事实一致性三个核心维度给出 0-100 分及简短归因。",
    userTemplate: "任务目标：{{goal}}\n实际输出：{{output}}\n参考答案：{{reference}}",
  },
  {
    id: "pr_04",
    name: "高德打车任务完成质量 (v1)",
    description: "出行垂类多轮槽位抽取与服务质量评判 Prompt",
    versions: 2,
    updatedAt: "2026-12-06 14:05",
    systemPrompt:
      "请评估助手在打车场景中是否正确识别出发地、目的地、出发时间与特殊要求，并在信息缺失时主动追问。",
    userTemplate: "对话记录：{{dialogue}}",
  },
  {
    id: "pr_05",
    name: "memory 长期记忆压缩",
    description: "将多轮对话压缩为结构化用户画像与偏好摘要",
    versions: 1,
    updatedAt: "2026-12-05 09:50",
    systemPrompt:
      "从以下会话中提取长期有效的用户偏好、禁忌与已完成事项，输出简洁 JSON。",
    userTemplate: "会话片段：{{session}}",
  },
];

export const simulatorsList: SimulatorItem[] = [
  {
    id: "sim_01",
    name: "sec 事件应用 owner",
    description: "模拟安全事件中失陷资产 owner，考察应急响应助手的排查引导能力",
    scope: "private",
    version: "—",
    status: "unpublished",
    updater: "元澈(434445)",
    updatedAt: "2026-12-09 10:12",
  },
  {
    id: "sim_02",
    name: "L01_试跑 · 急躁退款用户",
    description: "模拟情绪焦虑、信息分多次给出的退款用户，最多交互 8 轮",
    scope: "private",
    version: "v3",
    status: "published",
    updater: "寻寻(565865)",
    updatedAt: "2026-12-08 15:30",
  },
  {
    id: "sim_03",
    name: "EvalWorks调研-合成用户-20261109",
    description: "通用目标导向合成用户，支持自定义人设、隐藏条件与终止判定",
    scope: "public",
    version: "v1",
    status: "published",
    updater: "叁念(497055)",
    updatedAt: "2026-12-06 18:04",
  },
];

export const chartDates14 = [
  "11-26",
  "11-27",
  "11-28",
  "11-29",
  "11-30",
  "12-01",
  "12-02",
  "12-03",
  "12-04",
  "12-05",
  "12-06",
  "12-07",
  "12-08",
  "12-09",
];

export const userBehaviorKpis: KpiMetric[] = [
  {
    key: "pv",
    label: "PV",
    value: "23,997",
    dod: "-7.83%",
    dodUp: false,
    wow: "-3.04%",
    wowUp: false,
    avg7d: "20,949",
    avg30d: "21,522",
    series: [19800, 21200, 22400, 18900, 19400, 23100, 24500, 22800, 21600, 20900, 23800, 25100, 26030, 23997],
    prevSeries: [18200, 19400, 20100, 17600, 18500, 20800, 21900, 21100, 20400, 19800, 21400, 22600, 23100, 24750],
  },
  {
    key: "uv",
    label: "UV",
    value: "13,870",
    dod: "-4.12%",
    dodUp: false,
    wow: "+1.85%",
    wowUp: true,
    avg7d: "12,940",
    avg30d: "12,680",
    series: [11800, 12100, 12600, 10900, 11200, 12900, 13400, 13100, 12700, 12500, 13600, 14100, 14460, 13870],
    prevSeries: [11200, 11500, 11800, 10400, 10900, 12100, 12500, 12300, 12000, 11900, 12700, 13100, 13400, 13618],
  },
  {
    key: "newUsers",
    label: "新增用户数",
    value: "386",
    dod: "+5.18%",
    dodUp: true,
    wow: "+2.93%",
    wowUp: true,
    avg7d: "354",
    avg30d: "341",
    series: [310, 325, 340, 295, 302, 348, 360, 342, 338, 355, 362, 374, 367, 386],
    prevSeries: [290, 305, 315, 280, 295, 320, 332, 325, 318, 330, 341, 350, 360, 375],
  },
  {
    key: "coreUsers",
    label: "核心用户数",
    value: "13,274",
    dod: "-2.31%",
    dodUp: false,
    wow: "+1.42%",
    wowUp: true,
    avg7d: "12,410",
    avg30d: "12,180",
    series: [11300, 11600, 12050, 10500, 10800, 12300, 12800, 12500, 12200, 12000, 13000, 13450, 13588, 13274],
    prevSeries: [10800, 11050, 11400, 10100, 10400, 11600, 12000, 11800, 11500, 11400, 12100, 12600, 12900, 13088],
  },
];

export const modelMonitorKpis: KpiMetric[] = [
  {
    key: "tokens",
    label: "Token 消耗数",
    value: "22.95 亿",
    dod: "+6.42%",
    dodUp: true,
    wow: "+11.20%",
    wowUp: true,
    avg7d: "20.84 亿",
    avg30d: "19.62 亿",
    series: [17.4, 18.2, 19.1, 16.8, 17.5, 19.8, 20.6, 20.1, 19.7, 20.9, 21.4, 22.1, 21.56, 22.95],
    prevSeries: [15.9, 16.4, 17.0, 15.2, 16.0, 17.6, 18.4, 18.0, 17.8, 18.5, 19.1, 19.6, 20.1, 20.64],
  },
  {
    key: "calls",
    label: "模型调用次数",
    value: "120,179",
    dod: "+3.15%",
    dodUp: true,
    wow: "+8.04%",
    wowUp: true,
    avg7d: "112,480",
    avg30d: "108,920",
    series: [98400, 102100, 106800, 94200, 96500, 109400, 113200, 110800, 108900, 112600, 115400, 118200, 116510, 120179],
    prevSeries: [91200, 94500, 97800, 89100, 92000, 100400, 103800, 102100, 99800, 103200, 106500, 109000, 110200, 111235],
  },
  {
    key: "successCalls",
    label: "模型调用成功次数",
    value: "120,179",
    dod: "+3.15%",
    dodUp: true,
    wow: "+8.04%",
    wowUp: true,
    avg7d: "112,462",
    avg30d: "108,895",
    series: [98380, 102090, 106780, 94190, 96490, 109380, 113185, 110790, 108890, 112585, 115385, 118190, 116500, 120179],
    prevSeries: [91180, 94480, 97780, 89090, 91990, 100380, 103780, 102080, 99780, 103180, 106480, 108980, 110180, 111220],
  },
  {
    key: "successRate",
    label: "调用成功率",
    value: "100%",
    dod: "0.00%",
    dodUp: true,
    wow: "+0.02%",
    wowUp: true,
    avg7d: "99.98%",
    avg30d: "99.97%",
    series: [99.96, 99.98, 99.97, 99.99, 99.98, 99.97, 99.99, 99.98, 99.99, 99.98, 99.99, 99.99, 99.99, 100],
    prevSeries: [99.94, 99.95, 99.96, 99.95, 99.96, 99.95, 99.97, 99.96, 99.95, 99.96, 99.97, 99.96, 99.97, 99.98],
  },
  {
    key: "avgLatency",
    label: "模型请求平均时间 (ms)",
    value: "13,976.57",
    dod: "-4.20%",
    dodUp: true,
    wow: "-6.15%",
    wowUp: true,
    avg7d: "14,320.4",
    avg30d: "14,890.1",
    series: [15400, 15100, 14950, 15200, 14800, 14600, 14450, 14700, 14380, 14210, 14500, 14320, 14589, 13976],
    prevSeries: [15800, 15600, 15500, 15700, 15450, 15300, 15180, 15240, 15090, 14980, 15120, 14950, 15010, 14892],
  },
  {
    key: "ttft",
    label: "首次 Token 平均响应 (ms)",
    value: "2,185.95",
    dod: "-2.84%",
    dodUp: true,
    wow: "-5.12%",
    wowUp: true,
    avg7d: "2,240.8",
    avg30d: "2,315.4",
    series: [2420, 2390, 2350, 2380, 2310, 2290, 2260, 2280, 2245, 2220, 2255, 2230, 2250, 2186],
    prevSeries: [2510, 2480, 2460, 2490, 2440, 2410, 2390, 2405, 2380, 2360, 2375, 2340, 2325, 2304],
  },
];

export const apiMonitorKpis: KpiMetric[] = [
  {
    key: "requests",
    label: "请求次数",
    value: "170,405",
    dod: "+2.45%",
    dodUp: true,
    wow: "+6.80%",
    wowUp: true,
    avg7d: "162,840",
    avg30d: "158,120",
    series: [148000, 152000, 156500, 144000, 149200, 158400, 163200, 160500, 158900, 161800, 164900, 168100, 166330, 170405],
    prevSeries: [140000, 143500, 147000, 138000, 141200, 149000, 152400, 150100, 148600, 151000, 154200, 157400, 158800, 159555],
  },
  {
    key: "success",
    label: "成功次数",
    value: "131,923",
    dod: "+1.92%",
    dodUp: true,
    wow: "+5.40%",
    wowUp: true,
    avg7d: "126,900",
    avg30d: "124,100",
    series: [116000, 119200, 122100, 113800, 117500, 123800, 127200, 125400, 124100, 126500, 128800, 130400, 129438, 131923],
    prevSeries: [111000, 113500, 116200, 109800, 112100, 118000, 120500, 118900, 117800, 119600, 121800, 123500, 124400, 125164],
  },
  {
    key: "failed",
    label: "失败次数",
    value: "38,482",
    dod: "+4.28%",
    dodUp: false,
    wow: "+11.90%",
    wowUp: false,
    avg7d: "35,940",
    avg30d: "34,020",
    series: [32000, 32800, 34400, 30200, 31700, 34600, 36000, 35100, 34800, 35300, 36100, 37700, 36892, 38482],
    prevSeries: [29000, 30000, 30800, 28200, 29100, 31000, 31900, 31200, 30800, 31400, 32400, 33900, 34400, 34391],
  },
  {
    key: "failRate",
    label: "失败率",
    value: "22.58%",
    dod: "+0.40%",
    dodUp: false,
    wow: "+1.02%",
    wowUp: false,
    avg7d: "22.07%",
    avg30d: "21.51%",
    series: [21.6, 21.5, 22.0, 21.0, 21.2, 21.8, 22.1, 21.9, 21.9, 21.8, 21.9, 22.4, 22.18, 22.58],
    prevSeries: [20.7, 20.9, 21.0, 20.4, 20.6, 20.8, 20.9, 20.8, 20.7, 20.8, 21.0, 21.5, 21.66, 21.56],
  },
  {
    key: "avgMs",
    label: "平均耗时 (ms)",
    value: "2,521.27",
    dod: "-8.42%",
    dodUp: true,
    wow: "-12.10%",
    wowUp: true,
    avg7d: "2,690.5",
    avg30d: "2,810.3",
    series: [2810, 2740, 2690, 4820, 2910, 2760, 2680, 2720, 2640, 2590, 2670, 2610, 2753, 2521],
    prevSeries: [2920, 2890, 2850, 2940, 2870, 2840, 2810, 2860, 2790, 2760, 2800, 2770, 2815, 2868],
  },
  {
    key: "p95Ms",
    label: "p95 耗时 (ms)",
    value: "465",
    dod: "-3.12%",
    dodUp: true,
    wow: "-4.50%",
    wowUp: true,
    avg7d: "478",
    avg30d: "492",
    series: [510, 498, 490, 620, 505, 488, 482, 495, 476, 472, 484, 475, 480, 465],
    prevSeries: [525, 518, 512, 520, 510, 505, 498, 504, 496, 490, 494, 488, 492, 487],
  },
  {
    key: "p99Ms",
    label: "p99 耗时 (ms)",
    value: "10,282",
    dod: "-1.95%",
    dodUp: true,
    wow: "-5.40%",
    wowUp: true,
    avg7d: "10,640",
    avg30d: "11,020",
    series: [11200, 10980, 10840, 14200, 11100, 10760, 10620, 10800, 10540, 10490, 10680, 10510, 10486, 10282],
    prevSeries: [11500, 11380, 11260, 11420, 11200, 11100, 10980, 11060, 10940, 10890, 10980, 10860, 10910, 10869],
  },
];

export const behaviorDailyRows: BehaviorDayRow[] = [
  { date: "2026-12-03", pv: 22800, uv: 13100, newUsers: 342, coreUsers: 12500 },
  { date: "2026-12-04", pv: 21600, uv: 12700, newUsers: 338, coreUsers: 12200 },
  { date: "2026-12-05", pv: 20900, uv: 12500, newUsers: 355, coreUsers: 12000 },
  { date: "2026-12-06", pv: 23800, uv: 13600, newUsers: 362, coreUsers: 13000 },
  { date: "2026-12-07", pv: 25100, uv: 14100, newUsers: 374, coreUsers: 13450 },
  { date: "2026-12-08", pv: 26030, uv: 14460, newUsers: 367, coreUsers: 13588 },
  { date: "2026-12-09", pv: 23997, uv: 13870, newUsers: 386, coreUsers: 13274 },
];

export const traceLogs: TraceLogItem[] = [
  {
    id: "tr_01",
    time: "2026-12-09 14:28:11",
    project: "AgentEval Cloud",
    traceId: "trc_9a82f41c0d",
    sessionId: "sess_88412",
    userId: "u_508115",
    ttftMs: 1240,
    inputTokens: 1842,
    outputTokens: 416,
    status: "success",
    model: "deepseek-v4.1-flash",
    inputPreview: "帮我查询订单 #202612080912 的退款进度并说明到账时间",
    outputPreview: "已为您查到订单 #202612080912，退款申请已于昨日 18:10 审核通过，预计 1-3 个工作日原路退回。",
    type: "trace",
  },
  {
    id: "tr_02",
    time: "2026-12-09 14:25:43",
    project: "AgentEval Cloud",
    traceId: "trc_7b31e90a4f",
    sessionId: "sess_88390",
    userId: "u_220789",
    ttftMs: 2890,
    inputTokens: 3210,
    outputTokens: 690,
    status: "failed",
    model: "gpt-4.1",
    inputPreview: "调用 cli-gate-verify 检查当前发布分支的权限策略差异",
    outputPreview: "ToolError: sandbox egress policy blocked upstream endpoint timeout (504).",
    type: "trace",
  },
  {
    id: "tr_03",
    time: "2026-12-09 14:19:05",
    project: "CustomerCare-Agent",
    traceId: "trc_4f10c82e1b",
    sessionId: "sess_88344",
    userId: "u_306603",
    ttftMs: 980,
    inputTokens: 1290,
    outputTokens: 284,
    status: "success",
    model: "claude-sonnet",
    inputPreview: "企业版发票抬头填错了，怎么重新开具？",
    outputPreview: "您可以进入「账单中心 > 发票管理」选择对应记录点击申请重开，系统将在 24 小时内重新推送电子发票。",
    type: "trace",
  },
  {
    id: "tr_04",
    time: "2026-12-09 14:12:30",
    project: "Knowledge-Bot",
    traceId: "trc_2d65a11f9c",
    sessionId: "sess_88301",
    userId: "u_565865",
    ttftMs: 1510,
    inputTokens: 2480,
    outputTokens: 512,
    status: "success",
    model: "deepseek-v4.1-flash",
    inputPreview: "汇总 2026 Q4 评测门禁的核心通过率标准",
    outputPreview: "Q4 客服与知识库应用准出基线为：综合得分 >= 85.0，核心场景通过率 >= 82%，严重幻觉率 < 1.5%。",
    type: "behavior",
  },
];

export const initialAlerts: MonitorAlertItem[] = [
  {
    id: "al_01",
    name: "核心客服应用质量告警",
    target: "CustomerCare-Agent",
    mode: "离线",
    granularity: "天",
    status: "active",
    owner: "奕辰",
    createdAt: "2026-08-05 10:26:21",
    lastAlertAt: "2026-12-09 00:00:00",
    ruleSummary: "日均 LLM Judge 得分跌破 82.0 或失败率 > 5% 时通知值班群",
  },
  {
    id: "al_02",
    name: "API 失败率异常突刺监控",
    target: "AgentEval Cloud",
    mode: "实时",
    granularity: "分钟",
    status: "active",
    owner: "小满",
    createdAt: "2026-10-14 16:40:00",
    lastAlertAt: "2026-12-09 13:45:00",
    ruleSummary: "5 分钟窗口 API 失败率 > 20% 或 p99 耗时 > 12000ms",
  },
  {
    id: "al_03",
    name: "Demo 压测基线观察",
    target: "demo",
    mode: "离线",
    granularity: "天",
    status: "stopped",
    owner: "书灏",
    createdAt: "2025-09-08 14:22:49",
    lastAlertAt: "2025-10-23 00:00:00",
    ruleSummary: "每日离线回放 100 条基线样本并校验漂移",
  },
];
