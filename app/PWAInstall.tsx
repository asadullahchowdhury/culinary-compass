"use client";

import { useEffect, useState } from "react";

export function PWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<unknown>(null);
  const [showInstall, setShowInstall] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstall(true);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    const { userChoice } = await (deferredPrompt as { prompt: () => Promise<{ userChoice: unknown }> }).prompt();
    if (userChoice) setShowInstall(false);
    setDeferredPrompt(null);
  };

  if (!showInstall || !deferredPrompt) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-md rounded-lg border border-amber-200 bg-amber-50 p-4 shadow-lg dark:border-amber-800 dark:bg-amber-900/20">
      <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
        Install Culinary Compass for quick access
      </p>
      <div className="mt-2 flex gap-2">
        <button
          type="button"
          onClick={handleInstall}
          className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-medium text-white hover:bg-amber-600"
        >
          Install
        </button>
        <button
          type="button"
          onClick={() => setShowInstall(false)}
          className="rounded-lg px-4 py-2 text-sm text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
        >
          Not now
        </button>
      </div>
    </div>
  );
}
