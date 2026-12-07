"use client";
import { useEffect, useState } from "react";

// Shared install state (module level so Sidebar + PwaProvider see the same event)
let deferredPrompt = null;
let installed = false;
const listeners = new Set();
const notify = () => listeners.forEach((fn) => fn());

if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    notify();
  });
  window.addEventListener("appinstalled", () => {
    installed = true;
    deferredPrompt = null;
    notify();
  });
}

export function usePwaInstall() {
  const [, force] = useState(0);
  const [standalone, setStandalone] = useState(false);

  useEffect(() => {
    const fn = () => force((n) => n + 1);
    listeners.add(fn);
    setStandalone(
      window.matchMedia("(display-mode: standalone)").matches ||
        window.navigator.standalone === true
    );
    return () => listeners.delete(fn);
  }, []);

  const install = async () => {
    if (!deferredPrompt) return false;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    notify();
    return true;
  };

  return {
    canPrompt: !!deferredPrompt,
    isInstalled: installed || standalone,
    install,
  };
}
