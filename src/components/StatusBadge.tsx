import type { TaskStatus } from "../data/mock";
import "./StatusBadge.css";

type BadgeStatus =
  | TaskStatus
  | "online"
  | "offline"
  | "ready"
  | "generating"
  | "published"
  | "unpublished"
  | "active"
  | "stopped";

const labels: Record<BadgeStatus, string> = {
  running: "运行中",
  success: "成功",
  failed: "失败",
  aborted: "中止",
  queued: "排队中",
  draft: "草稿",
  online: "在线",
  offline: "离线",
  ready: "已生成",
  generating: "生成中",
  published: "已发布",
  unpublished: "未发布",
  active: "生效中",
  stopped: "已停止",
};

export function StatusBadge({ status }: { status: BadgeStatus }) {
  return (
    <span className={`status-badge status-${status}`}>
      <span className="status-dot" />
      {labels[status] ?? status}
    </span>
  );
}
