import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import {
  Beaker,
  ClipboardList,
  Database,
  Gauge,
  FileBarChart2,
  Target,
  Sparkles,
  Settings2,
  LayoutDashboard,
  Link2,
  ChevronDown,
  MessageCircle,
  ChevronsUpDown,
  Menu,
  X,
  Activity,
  Bell,
  BookOpen,
} from "lucide-react";
import { useEvalStore } from "../context/evalStoreContext";
import "./AppLayout.css";

interface NavLeaf {
  to: string;
  label: string;
  exact?: boolean;
}

const evalLinks = [
  { to: "/tasks", label: "评测任务", icon: ClipboardList, matchPrefix: "/tasks" },
  { to: "/datasets", label: "评测集", icon: Database },
  { to: "/metrics", label: "评测指标", icon: Gauge },
  { to: "/reports", label: "评测报告", icon: FileBarChart2 },
  { to: "/targets", label: "评测对象", icon: Target },
];

const promptChildren: NavLeaf[] = [
  { to: "/prompts", label: "Prompt 管理", exact: true },
  { to: "/prompts/playground", label: "Playground" },
];

const configChildren: NavLeaf[] = [
  { to: "/config/simulators", label: "用户模拟器" },
  { to: "/config", label: "全局配置", exact: true },
];

const dashboardChildren: NavLeaf[] = [
  { to: "/dashboard", label: "应用概览", exact: true },
  { to: "/dashboard/behavior", label: "用户行为" },
  { to: "/dashboard/models", label: "模型监测" },
  { to: "/dashboard/api", label: "API 监测" },
];

function breadcrumbFromPath(pathname: string) {
  const map: Record<string, string[]> = {
    "/tasks": ["评测", "评测任务"],
    "/tasks/new": ["评测", "评测任务", "新建评测任务"],
    "/datasets": ["评测", "评测集"],
    "/metrics": ["评测", "评测指标"],
    "/reports": ["评测", "评测报告"],
    "/targets": ["评测", "评测对象管理"],
    "/prompts": ["评测", "Prompt 工程", "Prompt 管理"],
    "/prompts/playground": ["评测", "Prompt 工程", "Playground"],
    "/config/simulators": ["评测", "评测配置", "用户模拟器"],
    "/config": ["评测", "评测配置", "全局配置"],
    "/dashboard": ["可观测", "观测看板", "应用概览"],
    "/dashboard/behavior": ["可观测", "观测看板", "用户行为"],
    "/dashboard/models": ["可观测", "观测看板", "模型监测"],
    "/dashboard/api": ["可观测", "观测看板", "API 监测"],
    "/observability/traces": ["可观测", "观测明细"],
    "/observability/alerts": ["可观测", "监控预警"],
    "/online": ["观测评测联动", "线上自动评测"],
  };
  return map[pathname] ?? ["AgentEval"];
}

function navActive(pathname: string, to: string, matchPrefix?: string) {
  if (matchPrefix) return pathname === matchPrefix || pathname.startsWith(`${matchPrefix}/`);
  return pathname === to || pathname.startsWith(`${to}/`);
}

export function AppLayout() {
  const { pathname } = useLocation();
  const { notify } = useEvalStore();
  const crumbs = breadcrumbFromPath(pathname);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [openMenus, setOpenMenus] = useState({
    prompts: true,
    config: true,
    dashboard: true,
  });

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSidebarOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeSidebar = () => setSidebarOpen(false);

  const toggleMenu = (key: keyof typeof openMenus) => {
    setOpenMenus((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className={`shell${sidebarOpen ? " sidebar-open" : ""}`}>
      <button
        type="button"
        className="sidebar-backdrop"
        aria-label="关闭导航"
        onClick={closeSidebar}
      />

      <aside className="sidebar" id="app-sidebar">
        <div className="sidebar-top">
          <button
            type="button"
            className="workspace-switcher"
            onClick={() => notify("当前工作空间：奕辰's Workspace (AgentEval Cloud)")}
          >
            <span className="workspace-avatar">奕</span>
            <span className="workspace-meta">
              <strong>奕辰's Workspace</strong>
              <span>AgentEval Cloud</span>
            </span>
            <ChevronsUpDown size={16} />
          </button>
          <button
            type="button"
            className="sidebar-close"
            aria-label="关闭侧边栏"
            onClick={closeSidebar}
          >
            <X size={18} />
          </button>
        </div>

        <div className="nav-group">
          <div className="nav-group-title">
            <Beaker size={14} />
            评测
          </div>
          <nav>
            {evalLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={closeSidebar}
                className={() =>
                  `nav-item${navActive(pathname, item.to, item.matchPrefix) ? " active" : ""}`
                }
              >
                <item.icon size={16} />
                <span>{item.label}</span>
              </NavLink>
            ))}

            <button
              type="button"
              className={`nav-item nav-toggle${pathname.startsWith("/prompts") ? " group-active" : ""}`}
              onClick={() => toggleMenu("prompts")}
              aria-expanded={openMenus.prompts}
            >
              <Sparkles size={16} />
              <span>Prompt 工程</span>
              <ChevronDown
                size={14}
                className={`nav-chevron${openMenus.prompts ? " rotated" : ""}`}
              />
            </button>
            {openMenus.prompts && (
              <div className="nav-sublist">
                {promptChildren.map((child) => (
                  <NavLink
                    key={child.to}
                    to={child.to}
                    end={child.exact}
                    onClick={closeSidebar}
                    className={({ isActive }) =>
                      `nav-subitem${isActive ? " active" : ""}`
                    }
                  >
                    {child.label}
                  </NavLink>
                ))}
              </div>
            )}

            <button
              type="button"
              className={`nav-item nav-toggle${pathname.startsWith("/config") ? " group-active" : ""}`}
              onClick={() => toggleMenu("config")}
              aria-expanded={openMenus.config}
            >
              <Settings2 size={16} />
              <span>评测配置</span>
              <ChevronDown
                size={14}
                className={`nav-chevron${openMenus.config ? " rotated" : ""}`}
              />
            </button>
            {openMenus.config && (
              <div className="nav-sublist">
                {configChildren.map((child) => (
                  <NavLink
                    key={child.to}
                    to={child.to}
                    end={child.exact}
                    onClick={closeSidebar}
                    className={({ isActive }) =>
                      `nav-subitem${isActive ? " active" : ""}`
                    }
                  >
                    {child.label}
                  </NavLink>
                ))}
              </div>
            )}
          </nav>
        </div>

        <div className="nav-group">
          <div className="nav-group-title">可观测</div>
          <nav>
            <button
              type="button"
              className={`nav-item nav-toggle${pathname.startsWith("/dashboard") ? " group-active" : ""}`}
              onClick={() => toggleMenu("dashboard")}
              aria-expanded={openMenus.dashboard}
            >
              <LayoutDashboard size={16} />
              <span>观测看板</span>
              <ChevronDown
                size={14}
                className={`nav-chevron${openMenus.dashboard ? " rotated" : ""}`}
              />
            </button>
            {openMenus.dashboard && (
              <div className="nav-sublist">
                {dashboardChildren.map((child) => (
                  <NavLink
                    key={child.to}
                    to={child.to}
                    end={child.exact}
                    onClick={closeSidebar}
                    className={({ isActive }) =>
                      `nav-subitem${isActive ? " active" : ""}`
                    }
                  >
                    {child.label}
                  </NavLink>
                ))}
              </div>
            )}

            <NavLink
              to="/observability/traces"
              onClick={closeSidebar}
              className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}
            >
              <Activity size={16} />
              <span>观测明细</span>
            </NavLink>

            <NavLink
              to="/observability/alerts"
              onClick={closeSidebar}
              className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}
            >
              <Bell size={16} />
              <span>监控预警</span>
            </NavLink>
          </nav>
        </div>

        <div className="nav-group">
          <div className="nav-group-title">观测评测联动</div>
          <nav>
            <NavLink
              to="/online"
              onClick={closeSidebar}
              className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}
            >
              <Link2 size={16} />
              <span>线上自动评测</span>
            </NavLink>
          </nav>
        </div>

        <div className="sidebar-footer">
          <div className="brand-pill">
            <span className="brand-dot" />
            AgentEval
          </div>
          <p>AI Agent 评测与可观测工作台</p>
        </div>
      </aside>

      <div className="main-column">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="menu-toggle"
              aria-label="打开导航"
              aria-expanded={sidebarOpen}
              aria-controls="app-sidebar"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={18} />
            </button>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              {crumbs.map((c, i) => (
                <span key={`${c}-${i}`} className="crumb">
                  {i > 0 && <span className="crumb-sep">/</span>}
                  <span className={i === crumbs.length - 1 ? "current" : ""}>
                    {c}
                  </span>
                </span>
              ))}
            </nav>
          </div>
          <div className="topbar-actions">
            <span className="credit-pill" title="当前工作空间可用评测体验点">
              <Sparkles size={13} />
              剩余体验点: <strong>99.99</strong>
            </span>
            <button
              type="button"
              className="ghost-btn compact"
              onClick={() => notify("已打开 AgentEval 评测与可观测使用指南")}
            >
              <BookOpen size={14} />
              帮助文档
            </button>
            <Link to="/tasks/new" className="primary-btn compact link-btn">
              新建任务
            </Link>
          </div>
        </header>
        <main className="page-body">
          <Outlet />
        </main>
      </div>

      <button
        type="button"
        className="support-fab"
        aria-label="帮助"
        onClick={() => notify("如需协助，可查看文档或提交反馈工单")}
      >
        <MessageCircle size={20} />
      </button>
    </div>
  );
}
