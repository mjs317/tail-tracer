export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center">
      <div
        className="text-[10px] font-bold mb-4 text-blue"
        style={{ letterSpacing: "0.32em" }}
      >
        TAILTRACE · STEP 01
      </div>

      <h1
        className="text-4xl font-bold leading-tight tracking-tight max-w-md"
        style={{ letterSpacing: "-0.025em" }}
      >
        A flight logbook that{" "}
        <em
          className="not-italic bg-clip-text text-transparent"
          style={{
            backgroundImage:
              "linear-gradient(135deg, var(--color-blue) 0%, var(--color-blue-bright) 100%)",
          }}
        >
          plays like a game.
        </em>
      </h1>

      <p className="mt-4 text-sm text-t-3 max-w-sm leading-relaxed">
        Scaffold ready. Plus Jakarta Sans loaded, palette wired,
        gradient background applied. Next: Supabase + auth.
      </p>

      <div className="mt-10 grid grid-cols-4 gap-3 max-w-md">
        {[
          { name: "blue", value: "#6BB6FF" },
          { name: "green", value: "#4ADE80" },
          { name: "gold", value: "#FFD27A" },
          { name: "rose", value: "#FF8FA3" },
        ].map((c) => (
          <div
            key={c.name}
            className="flex flex-col items-center gap-2"
          >
            <div
              className="h-10 w-10 rounded-full border border-white/10"
              style={{ background: c.value }}
            />
            <span className="text-[10px] font-semibold text-t-3 tracking-wider uppercase">
              {c.name}
            </span>
          </div>
        ))}
      </div>

      <div
        className="mt-12 inline-flex items-center gap-2 rounded-pill border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-md"
        style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.3)" }}
      >
        <span className="text-xs font-medium text-t-2 tabular-nums">
          247,891 mi
        </span>
        <span className="text-[8px] text-t-5">●</span>
        <span className="text-xs font-medium text-t-2 tabular-nums">
          142 flights
        </span>
        <span className="text-[8px] text-t-5">●</span>
        <span className="text-xs font-medium text-t-2 tabular-nums">
          23 countries
        </span>
      </div>
    </main>
  );
}
