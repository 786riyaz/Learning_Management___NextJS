"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { usePwaInstall } from "@/lib/pwaInstall";
export default function Sidebar() {
const pathname = usePathname();
const [open, setOpen] = useState(false);
const [showHelp, setShowHelp] = useState(false);
const { canPrompt, isInstalled, install } = usePwaInstall();
const handleInstall = async () => {
const ok = await install();
if (!ok) setShowHelp(true);
};
useEffect(() => { setOpen(false); }, [pathname]);
useEffect(() => {
if (open) {
document.body.style.overflow = "hidden";
} else {
document.body.style.overflow = "";
}
return () => { document.body.style.overflow = ""; };
}, [open]);
const navItems = [
{ name: "Domain Priorities", path: "/priorities" },
{ name: "YouTube Videos", path: "/videos" },
{ name: "Other Learning Links", path: "/links" },
{ name: "Notes", path: "/notes" },
{ name: "Tasks", path: "/tasks" },
{ name: "⚙️ Settings", path: "/settings" },
];
const NavLinks = () => (
<nav className="flex flex-col gap-3 flex-1">
{navItems.map((item) => (
<Link
key={item.path}
href={item.path}
className={`p-3 rounded-lg transition-all text-sm font-medium ${pathname === item.path ? "brand-gradient shadow-lg shadow-indigo-900/30" : "hover:bg-gray-800"}`}
>
{item.name}
</Link>
))}
{!isInstalled && (
<button
onClick={handleInstall}
className="p-3 rounded-lg transition-all text-sm font-medium text-left border border-indigo-500/40 hover:bg-gray-800"
>
⬇️ Install App
</button>
)}
</nav>
);
return (
<>
{/* Desktop Sidebar */}
<aside className="hidden md:flex w-64 min-h-screen bg-black text-white p-5 border-r border-gray-800 flex-col flex-shrink-0">
<div className="flex items-center gap-3 mb-10">
<img src="/logo.png" alt="Learning Manager logo" width="40" height="40" className="w-10 h-10 rounded-full flex-shrink-0" />
<h1 className="text-xl font-bold leading-snug brand-gradient-text">Learning Manager</h1>
</div>
<NavLinks />
</aside>
{/* Mobile Top Bar */}
<div className="md:hidden fixed top-0 left-0 right-0 z-40 bg-black border-b border-gray-800 flex items-center justify-between px-4 py-3">
<div className="flex items-center gap-2">
<img src="/logo.png" alt="Learning Manager logo" width="28" height="28" className="w-7 h-7 rounded-full" />
<h1 className="text-lg font-bold brand-gradient-text">Learning Manager</h1>
</div>
<button
onClick={() => setOpen(true)}
className="text-white p-2 rounded-lg hover:bg-gray-800 transition-colors"
aria-label="Open menu"
>
<svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
<line x1="3" y1="6" x2="19" y2="6"/>
<line x1="3" y1="12" x2="19" y2="12"/>
<line x1="3" y1="18" x2="19" y2="18"/>
</svg>
</button>
</div>
{/* Mobile Drawer Overlay */}
{open && (
<div
className="md:hidden fixed inset-0 z-50 bg-black/60"
onClick={() => setOpen(false)}
>
<div
className="w-72 min-h-full bg-black text-white p-5 flex flex-col"
onClick={(e) => e.stopPropagation()}
>
<div className="flex items-center justify-between mb-10">
<div className="flex items-center gap-2">
<img src="/logo.png" alt="Learning Manager logo" width="32" height="32" className="w-8 h-8 rounded-full" />
<h1 className="text-xl font-bold leading-snug brand-gradient-text">Learning Manager</h1>
</div>
<button
onClick={() => setOpen(false)}
className="text-gray-400 hover:text-white p-1 rounded transition-colors"
aria-label="Close menu"
>
<svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
<line x1="4" y1="4" x2="16" y2="16"/>
<line x1="16" y1="4" x2="4" y2="16"/>
</svg>
</button>
</div>
<NavLinks />
</div>
</div>
)}
{showHelp && (
<div className="fixed inset-0 z-[70] bg-black/70 flex items-center justify-center p-4" onClick={() => setShowHelp(false)}>
<div className="bg-gray-900 border border-gray-700 rounded-xl p-6 max-w-md w-full text-sm text-gray-200" onClick={(e) => e.stopPropagation()}>
<h2 className="text-lg font-bold text-white mb-3">Install Learning Manager</h2>
<p className="mb-3">Your browser has not offered the one-click install yet. Install it from the Chrome menu:</p>
<ol className="list-decimal pl-5 space-y-1 mb-3">
<li>Click the <b>⋮</b> menu (top-right in Chrome)</li>
<li>Choose <b>Cast, save and share → Install page as app</b> (or <b>Install Learning Manager</b>)</li>
<li>On mobile: <b>⋮ → Add to Home screen / Install app</b></li>
</ol>
<p className="text-gray-400 mb-4">If that option is missing, make sure you are running <code>npm run build</code> + <code>npm start</code>, and on a phone use an HTTPS address.</p>
<button onClick={() => setShowHelp(false)} className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg">Close</button>
</div>
</div>
)}
</>
);
}
