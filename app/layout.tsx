import "./globals.css";
import type { ReactNode } from "react";
import Sidebar from "@/components/Sidebar";
import PwaProvider from "@/components/PwaProvider";
export const metadata = {
title: "Learning Manager",
description: "Learning Videos Manager",
applicationName: "Learning Manager",
icons: {
icon: [
{ url: "/favicon.ico", sizes: "any" },
{ url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
{ url: "/icons/favicon-16.png", sizes: "16x16", type: "image/png" },
{ url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
],
apple: "/icons/apple-touch-icon.png",
},
appleWebApp: { capable: true, title: "Learning Manager", statusBarStyle: "black-translucent" as const },
};
export const viewport = {
themeColor: "#030712",
viewportFit: "cover" as const,
};
export default function RootLayout({ children }: { children: ReactNode }) {
return (
<html lang="en" className="dark">
<body className="bg-gray-950 text-white">
<div className="flex">
<Sidebar />
<main id="main-content" className="app-main flex-1 min-w-0 min-h-screen">
{children}
</main>
</div>
<PwaProvider />
</body>
</html>
);
}
