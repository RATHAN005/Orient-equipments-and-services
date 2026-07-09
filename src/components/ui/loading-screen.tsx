"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const MIN_DURATION = 2200; // ms — minimum time branding is shown
    const startTime = Date.now();

    // Animate the progress bar smoothly up to ~85% while loading
    let frame: number;
    const tick = () => {
      const elapsed = Date.now() - startTime;
      // Ease-out curve — fast start, slows near 85%
      const natural = 1 - Math.exp(-elapsed / 800);
      setProgress(Math.min(natural * 85, 85));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const finish = () => {
      cancelAnimationFrame(frame);
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, MIN_DURATION - elapsed);

      // Rush to 100% then fade out after minimum duration
      setTimeout(() => {
        setProgress(100);
        setTimeout(() => {
          setFadeOut(true);
          setTimeout(() => setVisible(false), 700);
        }, 400);
      }, remaining);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("load", finish);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black"
      style={{
        transition: "opacity 0.7s ease",
        opacity: fadeOut ? 0 : 1,
        pointerEvents: fadeOut ? "none" : "all",
      }}
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(59,130,246,0.07) 0%, transparent 70%)",
        }}
      />

      {/* Logo */}
      <div className="relative z-10 flex flex-col items-center gap-8 select-none">
        <div className="flex items-baseline gap-1">
          <span
            className="text-5xl md:text-6xl font-extrabold tracking-tight text-white"
            style={{ letterSpacing: "-0.03em" }}
          >
            Orient
          </span>
          <span className="text-5xl md:text-6xl font-extrabold text-blue-400">.</span>
        </div>

        <p className="text-sm md:text-base text-gray-500 uppercase tracking-[0.25em] font-medium text-center px-4">
          Equipment &amp; Services
        </p>

        {/* Progress bar */}
        <div className="w-48 md:w-64 h-[2px] bg-white/10 rounded-full overflow-hidden mt-4">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-blue-300 rounded-full"
            style={{
              width: `${progress}%`,
              transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          />
        </div>

        {/* Percentage */}
        <span className="text-xs text-gray-600 font-mono tabular-nums">
          {Math.round(progress)}%
        </span>
      </div>

      {/* Bottom tagline */}
      <div
        className="absolute bottom-10 text-xs text-gray-700 tracking-widest uppercase"
        style={{ letterSpacing: "0.2em" }}
      >
        Since 1992 — India&apos;s Industrial Partner
      </div>
    </div>
  );
}
