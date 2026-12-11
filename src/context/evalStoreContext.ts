import { createContext, useContext } from "react";
import type { EvalTask } from "../data/mock";

export interface ToastItem {
  id: number;
  message: string;
}

export interface EvalStoreValue {
  tasks: EvalTask[];
  addTask: (task: Omit<EvalTask, "id" | "shortId" | "createdAt">) => EvalTask;
  duplicateTask: (id: string) => void;
  toggleFavorite: (id: string) => void;
  deleteTask: (id: string) => void;
  notify: (message: string) => void;
  toasts: ToastItem[];
}

export const EvalStoreContext = createContext<EvalStoreValue | null>(null);

export function useEvalStore() {
  const ctx = useContext(EvalStoreContext);
  if (!ctx) throw new Error("useEvalStore must be used within EvalStoreProvider");
  return ctx;
}
