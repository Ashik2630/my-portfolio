"use client";

export default function Marquee({ items, speed = 30 }) {
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden py-6">
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

      <div
        className="flex gap-8 w-max animate-marquee hover:[animation-play-state:paused]"
        style={{ animationDuration: `${speed}s` }}
      >
        {doubled.map((item, i) => (
          <div
            key={`${item}-${i}`}
            className="flex items-center gap-3 px-6 py-3 rounded-full glass border border-white/5 text-sm font-bold text-foreground/50 whitespace-nowrap hover:border-primary/30 hover:text-foreground transition-all"
          >
            <span className="w-2 h-2 rounded-full bg-primary/60" />
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
