export function HeroVisual() {
  return (
    <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/70 shadow-[0_30px_100px_rgba(59,130,246,0.22)]">
      <div className="absolute inset-0 grid-bg opacity-45" />
      <div className="absolute -left-16 top-10 h-44 w-44 rounded-full bg-cyan-400/25 blur-3xl" />
      <div className="absolute -right-16 bottom-10 h-56 w-56 rounded-full bg-fuchsia-500/25 blur-3xl" />
      <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/30 bg-cyan-300/5 shadow-[0_0_80px_rgba(34,211,238,0.16)]" />
      <div className="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border border-fuchsia-300/30 bg-fuchsia-300/5" />
      <div className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-cyan-300 via-blue-500 to-fuchsia-500 shadow-[0_0_70px_rgba(103,232,249,0.55)]" />
      {[
        ["left-[13%] top-[22%]", "AI Strategy"],
        ["right-[9%] top-[28%]", "Automation"],
        ["left-[10%] bottom-[25%]", "Content"],
        ["right-[14%] bottom-[18%]", "Funnels"],
      ].map(([position, label]) => (
        <div key={label} className={`glass absolute ${position} rounded-2xl px-4 py-3`}>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">{label}</p>
        </div>
      ))}
      <div className="absolute bottom-6 left-6 right-6 rounded-3xl border border-white/10 bg-black/45 p-5 backdrop-blur-xl">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm font-semibold text-white">Growth Signal</p>
          <p className="text-xs text-cyan-200">Live model</p>
        </div>
        <div className="grid grid-cols-12 items-end gap-2">
          {[34, 48, 42, 62, 58, 76, 68, 84, 74, 91, 86, 96].map((height, index) => (
            <span
              key={index}
              className="rounded-t-full bg-gradient-to-t from-blue-500 to-cyan-300"
              style={{ height: `${height}px` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
