import Link from "next/link";
import { curriculum, getTotalLessons, getTotalModules, getTotalHours } from "@/lib/curriculum";

export default function HomePage() {
  const totalLessons = curriculum.reduce((acc, s) => acc + getTotalLessons(s), 0);
  const totalHours  = getTotalHours();

  return (
    <div className="min-h-screen" style={{ background: "#09090b", color: "#fafafa" }}>

      {/* ═══ NAV ════════════════════════════════════════════════════ */}
      <header
        className="sticky top-0 z-50 backdrop-blur-xl"
        style={{ borderBottom: "1px solid #1c1c1f", background: "rgba(9,9,11,0.9)" }}
      >
        <div className="max-w-screen-xl mx-auto px-4 sm:px-8 flex items-center justify-between h-14">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-base flex-shrink-0">🛠️</span>
            <span className="text-sm font-semibold text-white flex-shrink-0">Data Engineering</span>
            <span className="hidden sm:inline text-sm flex-shrink-0" style={{ color: "#27272a" }}>·</span>
            <span className="hidden sm:inline text-sm truncate" style={{ color: "#52525b" }}>MBA Platform</span>
          </div>
          <nav className="flex items-center gap-3 sm:gap-6 flex-shrink-0">
            <Link href="/section/foundations" className="hidden sm:inline text-xs transition-colors hover:text-white" style={{ color: "#71717a" }}>
              Curriculum
            </Link>
            <Link href="/analytics" className="hidden sm:inline text-xs transition-colors hover:text-white" style={{ color: "#71717a" }}>
              Analytics
            </Link>
            <Link
              href="/section/foundations"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white rounded-lg px-3 sm:px-4 py-2 transition-all hover:opacity-90 active:scale-95"
              style={{ background: "#2563eb" }}
            >
              <span className="hidden sm:inline">Begin Learning</span>
              <span className="sm:hidden">Start</span>
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </nav>
        </div>
      </header>

      {/* ═══ HERO ═══════════════════════════════════════════════════ */}
      <section className="max-w-screen-xl mx-auto px-4 sm:px-8 py-12 sm:py-20">
        <div className="grid lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_440px] gap-16 items-start">

          {/* Left — headline */}
          <div>
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-medium mb-8"
              style={{
                background: "rgba(37,99,235,0.08)",
                border: "1px solid rgba(37,99,235,0.2)",
                color: "#93c5fd",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              May 2026 · Modern Data Stack
            </div>

            <h1
              className="font-bold leading-none tracking-tight text-white mb-6"
              style={{ fontSize: "clamp(48px, 6vw, 80px)", letterSpacing: "-2.5px" }}
            >
              Modern<br />
              Data<br />
              <span style={{ color: "#2563eb" }}>Engineering</span>
            </h1>

            <p className="text-base leading-relaxed mb-10 max-w-lg" style={{ color: "#71717a" }}>
              A complete MBA-level curriculum for data engineers in 2026.
              SQL to streaming, lakehouses to data quality, governance to ethics —
              structured for depth, not just breadth.
            </p>

            {/* Stats */}
            <div
              className="inline-grid grid-cols-3 gap-px rounded-xl overflow-hidden mb-10"
              style={{ background: "#1c1c1f", border: "1px solid #1c1c1f" }}
            >
              {[
                { v: curriculum.length, l: "Sections" },
                { v: totalLessons, l: "Lessons" },
                { v: totalHours, l: "Content" },
              ].map(({ v, l }) => (
                <div key={l} className="px-4 sm:px-6 py-4" style={{ background: "#0c0c0e" }}>
                  <div className="text-2xl font-bold text-white mb-0.5">{v}</div>
                  <div className="text-xs font-medium" style={{ color: "#52525b" }}>{l}</div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <Link
                href="/section/foundations"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white rounded-xl px-6 py-3 transition-all hover:opacity-90 active:scale-95"
                style={{ background: "#2563eb" }}
              >
                Start with Foundations
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <span className="text-xs" style={{ color: "#3f3f46" }}>or jump to any section →</span>
            </div>
          </div>

          {/* Right — section preview panel */}
          <div
            className="hidden lg:flex flex-col rounded-2xl overflow-hidden"
            style={{ background: "#0c0c0e", border: "1px solid #1c1c1f" }}
          >
            {/* Panel header */}
            <div
              className="flex items-center justify-between px-5 py-3.5 flex-shrink-0"
              style={{ borderBottom: "1px solid #1c1c1f" }}
            >
              <span className="text-xs font-semibold" style={{ color: "#52525b" }}>
                Curriculum Overview
              </span>
              <span
                className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                style={{ background: "#1c1c1f", color: "#52525b" }}
              >
                {curriculum.length} sections
              </span>
            </div>

            {/* Section rows */}
            {curriculum.map((section, i) => (
              <Link
                key={section.slug}
                href={`/section/${section.slug}`}
                className="group flex items-center gap-3 px-5 py-3 transition-all hover:bg-white/[0.025]"
                style={{ borderBottom: i < curriculum.length - 1 ? "1px solid #131315" : "none" }}
              >
                <span
                  className="text-[10px] font-mono font-bold flex-shrink-0"
                  style={{ color: section.accent, width: 22 }}
                >
                  {section.number}
                </span>
                <span className="text-sm flex-shrink-0">{section.emoji}</span>
                <span className="text-xs flex-1 truncate" style={{ color: "#a1a1aa" }}>
                  {section.title}
                </span>
                <span className="text-[10px] flex-shrink-0" style={{ color: "#3f3f46" }}>
                  {getTotalLessons(section)}L
                </span>
                <svg
                  className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  width="11" height="11" viewBox="0 0 14 14" fill="none"
                >
                  <path d="M3 7h8M7 3l4 4-4 4" stroke="#52525b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* ═══ CURRICULUM TABLE ════════════════════════════════════════ */}
      <section className="max-w-screen-xl mx-auto px-4 sm:px-8 pb-24">

        {/* Section header */}
        <div className="flex items-center gap-4 mb-8">
          <h2 className="text-sm font-semibold text-white">Full Curriculum</h2>
          <div className="h-px flex-1" style={{ background: "#1c1c1f" }} />
          <span className="text-xs" style={{ color: "#3f3f46" }}>
            {totalLessons} lessons · {totalHours} of content
          </span>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-2xl" style={{ border: "1px solid #1c1c1f" }}>
        <div
          className="overflow-hidden"
          style={{ minWidth: 560 }}
        >
          {/* Table head */}
          <div
            className="grid items-center gap-4 px-6 py-3 text-[10px] font-semibold uppercase tracking-widest"
            style={{
              gridTemplateColumns: "28px 44px 1fr 140px 80px 60px",
              background: "#0c0c0e",
              borderBottom: "1px solid #1c1c1f",
              color: "#3f3f46",
            }}
          >
            <span>#</span>
            <span />
            <span>Section</span>
            <span className="hidden md:block">Tags</span>
            <span className="hidden sm:block text-right">Modules</span>
            <span className="text-right">Lessons</span>
          </div>

          {/* Table rows */}
          {curriculum.map((section, i) => {
            const lessonCount  = getTotalLessons(section);
            const moduleCount  = getTotalModules(section);
            const isLast       = i === curriculum.length - 1;

            return (
              <Link
                key={section.slug}
                href={`/section/${section.slug}`}
                className="group grid items-center gap-4 px-6 py-4 transition-all hover:bg-white/[0.025]"
                style={{
                  gridTemplateColumns: "28px 44px 1fr 140px 80px 60px",
                  borderBottom: !isLast ? "1px solid #131315" : "none",
                }}
              >
                {/* Number */}
                <span
                  className="text-xs font-mono font-bold"
                  style={{ color: section.accent }}
                >
                  {section.number}
                </span>

                {/* Icon */}
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
                  style={{ background: `${section.accent}10` }}
                >
                  {section.emoji}
                </div>

                {/* Title + description */}
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-white mb-0.5 group-hover:text-blue-400 transition-colors">
                    {section.title}
                  </div>
                  <div className="text-xs truncate" style={{ color: "#52525b" }}>
                    {section.description.split("—")[0].replace(/,\s*$/, "").trim()}
                  </div>
                </div>

                {/* Tags */}
                <div className="hidden md:flex items-center gap-1.5 flex-wrap">
                  {section.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-[10px] font-medium"
                      style={{ background: "#131315", color: "#52525b" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Modules */}
                <div className="hidden sm:flex items-center justify-end gap-1">
                  <span className="text-xs" style={{ color: "#52525b" }}>{moduleCount}</span>
                  <span className="text-xs" style={{ color: "#27272a" }}>modules</span>
                </div>

                {/* Lessons */}
                <div className="flex items-center justify-end gap-1.5">
                  <span
                    className="text-xs font-semibold"
                    style={{ color: section.accent }}
                  >
                    {lessonCount}
                  </span>
                  <svg
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    width="12" height="12" viewBox="0 0 14 14" fill="none"
                  >
                    <path d="M3 7h8M7 3l4 4-4 4" stroke={section.accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </Link>
            );
          })}
        </div>
        </div>
      </section>

      {/* ═══ FOOTER ══════════════════════════════════════════════════ */}
      <footer
        className="max-w-screen-xl mx-auto px-4 sm:px-8 py-6 flex flex-wrap items-center justify-between gap-4"
        style={{ borderTop: "1px solid #1c1c1f" }}
      >
        <span className="text-xs" style={{ color: "#27272a" }}>
          Data Engineering MBA Platform · 2026 Edition
        </span>
        <span className="text-xs" style={{ color: "#27272a" }}>
          Lakehouse · Streaming · Quality · Ethics
        </span>
      </footer>
    </div>
  );
}
