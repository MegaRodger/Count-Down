import React, { useEffect, useMemo, useState } from "react";

export default function ForestCountdownPage() {
  const targetDate = useMemo(() => new Date("2026-05-10T11:00:00-04:00"), []);
  const [timeLeft, setTimeLeft] = useState(getTimeLeft(targetDate));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(targetDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const isComplete = timeLeft.total <= 0;

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#07150d] text-white">
      <ForestBackground />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 py-12">
        <div className="w-full max-w-3xl rounded-[2rem] border border-white/10 bg-black/25 p-8 text-center shadow-2xl backdrop-blur-md md:p-12">
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-emerald-200/80">
            Forest Countdown
          </p>

          <h1 className="mx-auto max-w-2xl text-4xl font-semibold leading-tight md:text-6xl">
            Countdown to May 10, 2026 at 11:00 AM EDT
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm text-emerald-100/80 md:text-base">
            A peaceful woodland timer set to Eastern Daylight Time.
          </p>

          {isComplete ? (
            <div className="mt-10 rounded-3xl border border-emerald-300/20 bg-emerald-300/10 px-8 py-10">
              <p className="text-2xl font-medium md:text-4xl">The countdown has ended.</p>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
              <TimeCard label="Days" value={timeLeft.days} />
              <TimeCard label="Hours" value={timeLeft.hours} />
              <TimeCard label="Minutes" value={timeLeft.minutes} />
              <TimeCard label="Seconds" value={timeLeft.seconds} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function TimeCard({ label, value }) {
  return (
    <div className="rounded-[1.75rem] border border-white/10 bg-white/8 px-4 py-6 shadow-lg backdrop-blur-sm md:px-6 md:py-8">
      <div className="text-4xl font-bold tabular-nums md:text-6xl">
        {String(value).padStart(2, "0")}
      </div>
      <div className="mt-2 text-xs uppercase tracking-[0.3em] text-emerald-100/75 md:text-sm">
        {label}
      </div>
    </div>
  );
}

function ForestBackground() {
  return (
    <>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(74,222,128,0.14),_transparent_34%),linear-gradient(to_bottom,_#0c2114_0%,_#0a1b12_35%,_#08140e_100%)]" />

      <div className="absolute inset-0 opacity-40">
        <div className="absolute left-[8%] top-[12%] h-24 w-24 rounded-full bg-emerald-300/10 blur-3xl" />
        <div className="absolute right-[10%] top-[16%] h-28 w-28 rounded-full bg-lime-300/10 blur-3xl" />
        <div className="absolute left-[18%] bottom-[28%] h-24 w-24 rounded-full bg-yellow-200/10 blur-2xl" />
        <div className="absolute right-[18%] bottom-[32%] h-20 w-20 rounded-full bg-emerald-200/10 blur-2xl" />
      </div>

      <div className="absolute inset-0">
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            className="absolute block h-1.5 w-1.5 rounded-full bg-lime-200/80 shadow-[0_0_12px_rgba(190,242,100,0.8)] animate-pulse"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 23) % 100}%`,
              animationDelay: `${(i % 8) * 0.45}s`,
              animationDuration: `${2.6 + (i % 5)}s`,
            }}
          />
        ))}
      </div>

      <LeafCluster className="left-0 top-0 -translate-x-6 -translate-y-6 scale-125 opacity-70" />
      <LeafCluster className="right-0 top-0 translate-x-6 -translate-y-6 rotate-90 scale-125 opacity-70" />
      <LeafCluster className="bottom-0 left-0 -translate-x-5 translate-y-8 -rotate-12 opacity-60" />
      <LeafCluster className="bottom-0 right-0 translate-x-5 translate-y-8 rotate-12 opacity-60" />

      <div className="absolute inset-x-0 bottom-0 h-[38vh] bg-[linear-gradient(to_top,_rgba(4,12,8,0.95),_rgba(4,12,8,0))]" />

      <div className="absolute inset-x-0 bottom-0 h-[28vh]">
        <ForestLayer scale={1.15} opacity="0.22" y={10} />
        <ForestLayer scale={1} opacity="0.42" y={22} />
        <ForestLayer scale={0.9} opacity="0.8" y={34} />
      </div>
    </>
  );
}

function ForestLayer({ scale = 1, opacity = "0.5", y = 0 }) {
  const trees = [
    { left: "2%", h: 170, w: 80 },
    { left: "10%", h: 230, w: 105 },
    { left: "19%", h: 150, w: 70 },
    { left: "28%", h: 210, w: 98 },
    { left: "38%", h: 175, w: 84 },
    { left: "49%", h: 250, w: 110 },
    { left: "60%", h: 165, w: 78 },
    { left: "69%", h: 220, w: 102 },
    { left: "80%", h: 155, w: 74 },
    { left: "88%", h: 205, w: 94 },
  ];

  return (
    <div
      className="absolute inset-x-0 bottom-0"
      style={{
        transform: `translateY(${y}px) scale(${scale})`,
        transformOrigin: "bottom center",
        opacity,
      }}
    >
      {trees.map((tree, index) => (
        <Tree key={index} left={tree.left} height={tree.h} width={tree.w} />
      ))}
    </div>
  );
}

function Tree({ left, height, width }) {
  return (
    <div className="absolute bottom-0" style={{ left, height, width }}>
      <div
        className="absolute bottom-0 left-1/2 w-[10%] -translate-x-1/2 rounded-t-full bg-[#24160f]"
        style={{ height: `${Math.round(height * 0.22)}px` }}
      />
      <div
        className="absolute left-1/2 -translate-x-1/2 rounded-full bg-[#08140d]"
        style={{
          bottom: `${Math.round(height * 0.16)}px`,
          width: `${width}px`,
          height: `${Math.round(height * 0.32)}px`,
          clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
        }}
      />
      <div
        className="absolute left-1/2 -translate-x-1/2 rounded-full bg-[#0a170f]"
        style={{
          bottom: `${Math.round(height * 0.34)}px`,
          width: `${Math.round(width * 0.78)}px`,
          height: `${Math.round(height * 0.28)}px`,
          clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
        }}
      />
      <div
        className="absolute left-1/2 -translate-x-1/2 rounded-full bg-[#0d1f14]"
        style={{
          bottom: `${Math.round(height * 0.5)}px`,
          width: `${Math.round(width * 0.55)}px`,
          height: `${Math.round(height * 0.22)}px`,
          clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
        }}
      />
    </div>
  );
}

function LeafCluster({ className = "" }) {
  const leaves = [
    "left-[8%] top-[22%] rotate-[-18deg]",
    "left-[24%] top-[8%] rotate-[8deg]",
    "left-[42%] top-[18%] rotate-[28deg]",
    "left-[60%] top-[4%] rotate-[14deg]",
    "left-[76%] top-[16%] rotate-[-22deg]",
  ];

  return (
    <div className={`absolute h-44 w-72 ${className}`}>
      {leaves.map((pos, i) => (
        <div
          key={i}
          className={`absolute h-24 w-12 rounded-[999px_999px_999px_999px/70%_70%_30%_30%] border border-emerald-200/10 bg-[linear-gradient(180deg,rgba(74,222,128,0.3),rgba(21,128,61,0.12))] shadow-[inset_0_0_20px_rgba(187,247,208,0.07)] ${pos}`}
        >
          <div className="absolute left-1/2 top-[10%] h-[80%] w-px -translate-x-1/2 bg-emerald-100/20" />
        </div>
      ))}
    </div>
  );
}

function getTimeLeft(targetDate) {
  const now = new Date();
  const total = targetDate.getTime() - now.getTime();

  if (total <= 0) {
    return {
      total: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const days = Math.floor(total / (1000 * 60 * 60 * 24));
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((total / (1000 * 60)) % 60);
  const seconds = Math.floor((total / 1000) % 60);

  return { total, days, hours, minutes, seconds };
}
