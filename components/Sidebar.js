"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
export default function Sidebar() {
const pathname = usePathname();
const [open, setOpen] = useState(false);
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
className={`p-3 rounded-lg transition-all text-sm font-medium ${pathname === item.path ? "bg-blue-600" : "hover:bg-gray-800"}`}
>
{item.name}
</Link>
))}
</nav>
);
return (
<>
{/* Desktop Sidebar */}
<aside className="hidden md:flex w-64 min-h-screen bg-black text-white p-5 border-r border-gray-800 flex-col flex-shrink-0">
<h1 className="text-2xl font-bold mb-10 leading-snug">Learning Manager</h1>
<NavLinks />
</aside>
{/* Mobile Top Bar */}
<div className="md:hidden fixed top-0 left-0 right-0 z-40 bg-black border-b border-gray-800 flex items-center justify-between px-4 py-3">
<h1 className="text-lg font-bold text-white">Learning Manager</h1>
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
<h1 className="text-xl font-bold leading-snug">Learning Manager</h1>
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
</>
);
}