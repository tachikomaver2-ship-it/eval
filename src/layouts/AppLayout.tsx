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
} from "lucide-react";
import "./AppLayout.css";

const evalNav = [
  { to: "/tasks/new", label: "评测任务", icon: ClipboardList, matchPrefix: "/tasks" },
  { to: "/datasets", label: "评测集", icon: Database },
  { to: "/metrics", label: "评测指标", icon: Gauge },
  { to: "/reports", label: "评测报告", icon: FileBarChart2 },
  { to: "/targets", label: "评测对象", icon: Target },
  { to: "/prompts", label: "Prompt 工程", icon: Sparkles, expandable: true },
  { to: "/config", label: "评测配置", icon: Settings2, expandable: true },
];

const observabilityNav = [
  { to: "/dashboard", label: "观测看板", icon: LayoutDashboard },
];

const linkageNav = [
  { to: "/online", label: "线上自动评测", icon: Link2 },
];

function breadcrumbFromPath(pathname: string) {
  const map: Record<string, string[]> = {
    "/tasks": ["评测任务", "任务列表"],
    "/tasks/new": ["评测任务", "新建评测任务"],
    "/datasets": ["评测集"],
    "/metrics": ["评测指标"],
    "/reports": ["评测报告"],
    "/targets": ["评测对象"],
    "/prompts": ["Prompt 工程"],
    "/config": ["评测配置"],
    "/dashboard": ["观测看板"],
    "/online": ["线上自动评测"],
  };
  return map[pathname] ?? ["AgentEval"];
}

function navActive(pathname: string, to: string, matchPrefix?: string) {
  if (matchPrefix) return pathname === matchPrefix || pathname.startsWith(`${matchPrefix}/`);
  return pathname === to || pathname.startsWith(`${to}/`);
}

export function AppLayout() {
  const { pathname } = useLocation();
  const crumbs = breadcrumbFromPath(pathname);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSidebarOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeSidebar = () => setSidebarOpen(false);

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
          <button type="button" className="workspace-switcher">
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
            {evalNav.map((item) => (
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
                {item.expandable && <ChevronDown size={14} className="nav-chevron" />}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="nav-group">
          <div className="nav-group-title">可观测</div>
          <nav>
            {observabilityNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `nav-item${isActive ? " active" : ""}`
                }
              >
                <item.icon size={16} />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="nav-group">
          <div className="nav-group-title">观测评测联动</div>
          <nav>
            {linkageNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `nav-item${isActive ? " active" : ""}`
                }
              >
                <item.icon size={16} />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="sidebar-footer">
          <div className="brand-pill">
            <span className="brand-dot" />
            AgentEval
          </div>
          <p>基于 Framer SaaS UI Kit 风格</p>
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
                <span key={c} className="crumb">
                  {i > 0 && <span className="crumb-sep">/</span>}
                  <span className={i === crumbs.length - 1 ? "current" : ""}>
                    {c}
                  </span>
                </span>
              ))}
            </nav>
          </div>
          <div className="topbar-actions">
            <Link to="/tasks" className="ghost-btn compact link-btn">
              任务列表
            </Link>
            <Link to="/tasks/new" className="primary-btn compact link-btn">
              新建任务
            </Link>
          </div>
        </header>
        <main className="page-body">
          <Outlet />
        </main>
      </div>

      <button type="button" className="support-fab" aria-label="帮助">
        <MessageCircle size={20} />
      </button>
    </div>
  );
}
