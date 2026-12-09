"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { usePwaInstall } from "@/lib/pwaInstall";

/* ---------- icons (inline SVG, no extra packages) ---------- */
const paths = {
  priorities: (
    <>
      <path d="M8 6h13M8 12h13M8 18h13" />
      <path d="M3 6h.01M3 12h.01M3 18h.01" />
    </>
  ),
  videos: (
    <>
      <rect x="2.5" y="5" width="19" height="14" rx="3" />
      <path d="m10 9.5 5 2.5-5 2.5z" />
    </>
  ),
  links: (
    <>
      <path d="M10 13a5 5 0 0 0 7.07 0l2.83-2.83a5 5 0 0 0-7.07-7.07L11.5 4.5" />
      <path d="M14 11a5 5 0 0 0-7.07 0L4.1 13.83a5 5 0 0 0 7.07 7.07l1.33-1.4" />
    </>
  ),
  notes: (
    <>
      <path d="M14.5 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.5z" />
      <path d="M14 3v6h6M8 13h8M8 17h5" />
    </>
  ),
  tasks: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="m8 12.5 3 3 5-6" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.1-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1.1 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h0a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v0a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1z" />
    </>
  ),
  install: (
    <>
      <path d="M12 3v12m0 0-4-4m4 4 4-4" />
      <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </>
  ),
  close: (
    <>
      <path d="m6 6 12 12M18 6 6 18" />
    </>
  ),
  collapse: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M9 4v16" />
    </>
  ),
};

function Icon({ name, size = 20, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`flex-shrink-0 ${className}`}
    >
      {paths[name]}
    </svg>
  );
}

const navItems = [
  { name: "Domain Priorities", short: "Priorities", path: "/priorities", icon: "priorities" },
  { name: "YouTube Videos", short: "Videos", path: "/videos", icon: "videos" },
  { name: "Other Learning Links", short: "Links", path: "/links", icon: "links" },
  { name: "Notes", short: "Notes", path: "/notes", icon: "notes" },
  { name: "Tasks", short: "Tasks", path: "/tasks", icon: "tasks" },
  { name: "Settings", short: "Settings", path: "/settings", icon: "settings" },
];

const isActive = (pathname, path) => pathname === path || pathname.startsWith(path + "/");

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const { isInstalled, install } = usePwaInstall();

  const handleInstall = async () => {
    const ok = await install();
    if (!ok) setShowHelp(true);
  };

  // close drawer on navigation
  useEffect(() => { setOpen(false); }, [pathname]);

  // lock page scroll + close with Escape while drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => { if (e.key === "Escape") { setOpen(false); setShowHelp(false); } };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // remember desktop collapsed state
  useEffect(() => {
    try { setCollapsed(localStorage.getItem("lm.sidebar.collapsed") === "1"); } catch {}
  }, []);
  const toggleCollapsed = () => {
    setCollapsed((c) => {
      try { localStorage.setItem("lm.sidebar.collapsed", c ? "0" : "1"); } catch {}
      return !c;
    });
  };

  // hide the bottom tab bar while typing so the on-screen keyboard has room
  useEffect(() => {
    const isField = (el) => el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName);
    const onIn = (e) => { if (isField(e.target)) setKeyboardOpen(true); };
    const onOut = () => setKeyboardOpen(false);
    window.addEventListener("focusin", onIn);
    window.addEventListener("focusout", onOut);
    return () => {
      window.removeEventListener("focusin", onIn);
      window.removeEventListener("focusout", onOut);
    };
  }, []);

  const current = navItems.find((i) => isActive(pathname, i.path));

  const linkClass = (active, compact) =>
    `group relative flex items-center gap-3 rounded-xl text-sm font-medium transition-colors ${
      compact ? "justify-center p-3" : "px-3 py-2.5"
    } ${
      active
        ? "brand-gradient text-white shadow-lg shadow-indigo-900/30"
        : "text-gray-300 hover:bg-gray-800/80 hover:text-white"
    }`;

  const installBtn = (compact) =>
    !isInstalled && (
      <button
        onClick={handleInstall}
        title="Install app"
        className={`flex items-center gap-3 rounded-xl text-sm font-medium text-gray-300 border border-indigo-500/40 hover:bg-gray-800/80 hover:text-white transition-colors ${
          compact ? "justify-center p-3" : "px-3 py-2.5"
        }`}
      >
        <Icon name="install" />
        {!compact && <span>Install app</span>}
      </button>
    );

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[80] focus:bg-white focus:text-black focus:px-3 focus:py-2 focus:rounded-lg"
      >
        Skip to content
      </a>

      {/* ---------- Desktop sidebar (sticky, collapsible) ---------- */}
      <aside
        className={`hidden md:flex sticky top-0 h-screen flex-shrink-0 flex-col bg-black text-white border-r border-gray-800 transition-[width] duration-200 ${
          collapsed ? "w-[76px] p-3" : "w-64 p-5"
        }`}
      >
        <div className={`flex items-center mb-8 ${collapsed ? "justify-center" : "gap-3"}`}>
          <img src="/logo.png" alt="Learning Manager logo" width="40" height="40" className="w-10 h-10 rounded-full flex-shrink-0" />
          {!collapsed && <h1 className="text-xl font-bold leading-snug brand-gradient-text">Learning Manager</h1>}
        </div>

        <nav aria-label="Main" className="flex flex-col gap-1.5 flex-1 overflow-y-auto">
          {navItems.map((item) => {
            const active = isActive(pathname, item.path);
            return (
              <Link
                key={item.path}
                href={item.path}
                title={item.name}
                aria-current={active ? "page" : undefined}
                className={linkClass(active, collapsed)}
              >
                <Icon name={item.icon} />
                {!collapsed && <span className="truncate">{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="flex flex-col gap-1.5 pt-4 mt-4 border-t border-gray-800">
          {installBtn(collapsed)}
          <button
            onClick={toggleCollapsed}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className={`flex items-center gap-3 rounded-xl text-sm font-medium text-gray-400 hover:bg-gray-800/80 hover:text-white transition-colors ${
              collapsed ? "justify-center p-3" : "px-3 py-2.5"
            }`}
          >
            <Icon name="collapse" />
            {!collapsed && <span>Collapse</span>}
          </button>
        </div>
      </aside>

      {/* ---------- Mobile top bar ---------- */}
      <header
        className="md:hidden fixed top-0 left-0 right-0 z-40 bg-black/90 backdrop-blur border-b border-gray-800"
        style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
      >
        <div className="h-14 flex items-center justify-between px-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <img src="/logo.png" alt="Learning Manager logo" width="30" height="30" className="w-[30px] h-[30px] rounded-full flex-shrink-0" />
            <span className="text-base font-semibold truncate">{current ? current.name : "Learning Manager"}</span>
          </div>
          <button
            onClick={() => setOpen(true)}
            className="text-gray-200 w-11 h-11 -mr-2 flex items-center justify-center rounded-xl hover:bg-gray-800 transition-colors"
            aria-label="Open menu"
            aria-expanded={open}
          >
            <Icon name="menu" size={24} />
          </button>
        </div>
      </header>

      {/* ---------- Mobile bottom tab bar ---------- */}
      <nav
        aria-label="Primary"
        className={`md:hidden fixed bottom-0 left-0 right-0 z-40 bg-black/95 backdrop-blur border-t border-gray-800 transition-transform duration-200 ${
          keyboardOpen ? "translate-y-full" : "translate-y-0"
        }`}
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      >
        <ul className="grid grid-cols-5">
          {navItems.slice(0, 5).map((item) => {
            const active = isActive(pathname, item.path);
            return (
              <li key={item.path}>
                <Link
                  href={item.path}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex flex-col items-center justify-center gap-1 h-16 text-[11px] font-medium transition-colors ${
                    active ? "text-white" : "text-gray-400 active:text-white"
                  }`}
                >
                  {active && <span className="absolute top-0 h-0.5 w-10 rounded-full brand-gradient" />}
                  <Icon name={item.icon} size={22} className={active ? "text-indigo-300" : ""} />
                  <span>{item.short}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* ---------- Mobile drawer (full menu: settings + install) ---------- */}
      <div
        className={`md:hidden fixed inset-0 z-50 transition-opacity duration-200 ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        inert={!open}
      >
        <div className="absolute inset-0 bg-black/70" onClick={() => setOpen(false)} />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute left-0 top-0 bottom-0 w-72 max-w-[85vw] bg-black text-white p-5 flex flex-col border-r border-gray-800 transition-transform duration-200 ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
          style={{
            paddingTop: "calc(1.25rem + env(safe-area-inset-top, 0px))",
            paddingBottom: "calc(1.25rem + env(safe-area-inset-bottom, 0px))",
          }}
        >
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2.5">
              <img src="/logo.png" alt="" width="34" height="34" className="w-[34px] h-[34px] rounded-full" />
              <h2 className="text-lg font-bold brand-gradient-text">Learning Manager</h2>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-gray-400 hover:text-white w-11 h-11 -mr-2 flex items-center justify-center rounded-xl hover:bg-gray-800 transition-colors"
              aria-label="Close menu"
            >
              <Icon name="close" size={22} />
            </button>
          </div>
          <nav aria-label="All pages" className="flex flex-col gap-1.5 flex-1 overflow-y-auto">
            {navItems.map((item) => {
              const active = isActive(pathname, item.path);
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  aria-current={active ? "page" : undefined}
                  className={`${linkClass(active, false)} !py-3.5`}
                >
                  <Icon name={item.icon} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
          <div className="pt-4 mt-4 border-t border-gray-800 flex flex-col gap-1.5">{installBtn(false)}</div>
        </div>
      </div>

      {/* ---------- Install help ---------- */}
      {showHelp && (
        <div className="fixed inset-0 z-[70] bg-black/70 flex items-center justify-center p-4" onClick={() => setShowHelp(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Install Learning Manager"
            className="bg-gray-900 border border-gray-700 rounded-2xl p-6 max-w-md w-full text-sm text-gray-200"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg font-bold text-white mb-3">Install Learning Manager</h2>
            <p className="mb-3">Your browser has not offered the one-click install yet. Install it from the Chrome menu:</p>
            <ol className="list-decimal pl-5 space-y-1 mb-3">
              <li>Click the <b>⋮</b> menu (top-right in Chrome)</li>
              <li>Choose <b>Cast, save and share → Install page as app</b> (or <b>Install Learning Manager</b>)</li>
              <li>On mobile: <b>⋮ → Add to Home screen / Install app</b></li>
            </ol>
            <p className="text-gray-400 mb-4">If that option is missing, make sure you are running <code>npm run build</code> + <code>npm start</code>, and on a phone use an HTTPS address.</p>
            <button onClick={() => setShowHelp(false)} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg">Close</button>
          </div>
        </div>
      )}
    </>
  );
}
