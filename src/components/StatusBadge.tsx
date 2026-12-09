import type { TaskStatus } from "../data/mock";
import "./StatusBadge.css";

const labels: Record<TaskStatus, string> = {
  running: "运行中",
  success: "成功",
  failed: "失败",
  queued: "排队中",
  draft: "草稿",
};

export function StatusBadge({ status }: { status: TaskStatus | "online" | "offline" | "ready" | "generating" }) {
  const text =
    status in labels
      ? labels[status as TaskStatus]
      : status === "online"
        ? "在线"
        : status === "offline"
          ? "离线"
          : status === "ready"
            ? "已生成"
            : status === "generating"
              ? "生成中"
              : status;

  return <span className={`status-badge status-${status}`}>{text}</span>;
}
