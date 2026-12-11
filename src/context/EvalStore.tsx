import { useState, type ReactNode } from "react";
import { initialTasks, type EvalTask } from "../data/mock";
import {
  EvalStoreContext,
  type EvalStoreValue,
  type ToastItem,
} from "./evalStoreContext";

function randomShortId() {
  return Math.floor(Math.random() * 0xfffff)
    .toString(16)
    .padStart(5, "0");
}

function nowFormatted() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function EvalStoreProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<EvalTask[]>(initialTasks);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const notify = (message: string) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 2800);
  };

  const addTask: EvalStoreValue["addTask"] = (input) => {
    const created: EvalTask = {
      ...input,
      id: `tsk_${Date.now()}`,
      shortId: randomShortId(),
      createdAt: nowFormatted(),
    };
    setTasks((prev) => [created, ...prev]);
    notify(`已创建新的评测任务「${created.name}」`);
    return created;
  };

  const duplicateTask = (id: string) => {
    const src = tasks.find((t) => t.id === id);
    if (!src) return;
    const copy: EvalTask = {
      ...src,
      id: `tsk_${Date.now()}`,
      shortId: randomShortId(),
      name: `${src.name} (副本)`,
      status: "running",
      score: undefined,
      createdAt: nowFormatted(),
    };
    setTasks((prev) => [copy, ...prev]);
    notify(`已复制并启动任务「${copy.name}」`);
  };

  const toggleFavorite = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, favorite: !t.favorite } : t)),
    );
  };

  const deleteTask = (id: string) => {
    const src = tasks.find((t) => t.id === id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (src) notify(`已删除任务「${src.name}」`);
  };

  return (
    <EvalStoreContext.Provider
      value={{ tasks, addTask, duplicateTask, toggleFavorite, deleteTask, notify, toasts }}
    >
      {children}
      {toasts.length > 0 && (
        <div className="toast-stack" role="status" aria-live="polite">
          {toasts.map((t) => (
            <div key={t.id} className="toast-item">
              {t.message}
            </div>
          ))}
        </div>
      )}
    </EvalStoreContext.Provider>
  );
}
