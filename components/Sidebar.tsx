"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { curriculum } from "@/lib/curriculum";

function ChevronRight({ size = 10 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 10 10" fill="none" aria-hidden>
      <path d="M3 2l4 3-4 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeSectionSlug = curriculum.find(
    (s) => pathname.startsWith(`/section/${s.slug}`)
  )?.slug;

  const [open, setOpen] = useState<Set<string>>(
    () => new Set(activeSectionSlug ? [activeSectionSlug] : [])
  );

  const toggle = (slug: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      next.has(slug) ? next.delete(slug) : next.add(slug);
      return next;
    });

  const close = () => setMobileOpen(false);

  return (
    <>
      {/* ── MOBILE HEADER BAR ─────────────────────────────────── */}
      <div
        className="lg:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4"
        style={{
          height: 56,
          background: "rgba(9,9,11,0.95)",
          borderBottom: "1px solid #1c1c1f",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
      >
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <span className="text-base">🛠️</span>
          <span className="text-sm font-semibold text-white">DE Platform</span>
        </Link>
        <button
          onClick={() => setMobileOpen(true)}
          className="flex items-center justify-center w-9 h-9 rounded-lg transition-colors hover:bg-white/[0.06]"
          style={{ border: "1px solid #1c1c1f", color: "#71717a" }}
          aria-label="Open navigation"
        >
          <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
            <path d="M0 1h16M0 6h16M0 11h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      {/* ── MOBILE BACKDROP ───────────────────────────────────── */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40"
          style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
          onClick={close}
        />
      )}

      {/* ── SIDEBAR PANEL ─────────────────────────────────────── */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col overflow-hidden transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{
          width: 256,
          background: "#0c0c0e",
          borderRight: "1px solid #1c1c1f",
        }}
      >
        {/* Brand row */}
        <div
          className="flex items-center flex-shrink-0"
          style={{ height: 56, borderBottom: "1px solid #1c1c1f" }}
        >
          <Link
            href="/"
            onClick={close}
            className="flex-1 flex items-center gap-3 px-5 hover:bg-white/[0.03] transition-colors h-full min-w-0"
          >
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center text-sm flex-shrink-0"
              style={{ background: "#1a1a2e", border: "1px solid #2a2a4a" }}
            >
              🛠️
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-white leading-tight">DE Platform</div>
              <div className="text-[10px] leading-tight" style={{ color: "#52525b" }}>
                MBA · 2026 Edition
              </div>
            </div>
          </Link>
          {/* Close button — mobile only */}
          <button
            className="lg:hidden flex items-center justify-center w-10 h-full flex-shrink-0 transition-colors hover:bg-white/[0.05]"
            style={{ borderLeft: "1px solid #1c1c1f", color: "#52525b" }}
            onClick={close}
            aria-label="Close navigation"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Overview link */}
        <div className="flex-shrink-0 px-3 pt-3 pb-1 space-y-0.5">
          <Link
            href="/"
            onClick={close}
            className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors"
            style={{
              color: pathname === "/" ? "#fafafa" : "#71717a",
              background: pathname === "/" ? "#1c1c1f" : "transparent",
            }}
          >
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M1.5 5L6.5 1l5 4v6.5a.5.5 0 01-.5.5H9V9.5H4V12H2a.5.5 0 01-.5-.5V5z"
                stroke="currentColor" strokeWidth="1" strokeLinejoin="round" fill="none"/>
            </svg>
            Overview
          </Link>
        </div>

        {/* Curriculum label */}
        <div className="flex-shrink-0 px-5 pt-4 pb-2">
          <p className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: "#3f3f46" }}>
            Curriculum
          </p>
        </div>

        {/* Section tree */}
        <nav className="flex-1 overflow-y-auto px-3 pb-6 space-y-px">
          {curriculum.map((section) => {
            const isSectionActive = pathname.startsWith(`/section/${section.slug}`);
            const isOpen = open.has(section.slug);

            return (
              <div key={section.slug}>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => toggle(section.slug)}
                    className="flex-shrink-0 flex items-center justify-center w-5 h-7 rounded transition-colors hover:bg-white/[0.05]"
                    style={{ color: isOpen ? "#a1a1aa" : "#3f3f46" }}
                    aria-label={isOpen ? "Collapse" : "Expand"}
                  >
                    <span
                      className="transition-transform duration-150"
                      style={{ display: "inline-block", transform: isOpen ? "rotate(90deg)" : "none" }}
                    >
                      <ChevronRight size={9} />
                    </span>
                  </button>

                  <Link
                    href={`/section/${section.slug}`}
                    onClick={close}
                    className="flex-1 flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs font-medium transition-colors min-w-0"
                    style={{
                      color: isSectionActive ? "#fafafa" : "#71717a",
                      background: isSectionActive ? `${section.accent}15` : "transparent",
                    }}
                  >
                    <span className="text-sm flex-shrink-0">{section.emoji}</span>
                    <span
                      className="truncate"
                      style={isSectionActive ? { color: section.accent } : {}}
                    >
                      {section.title}
                    </span>
                  </Link>
                </div>

                {isOpen && (
                  <div className="mt-0.5 mb-1 pl-6 tree-indent">
                    {section.modules.map((module) => (
                      <div key={module.slug} className="mb-2">
                        <p
                          className="px-1.5 py-1 text-[10px] font-semibold uppercase tracking-wider truncate"
                          style={{ color: "#3f3f46" }}
                        >
                          {module.title}
                        </p>
                        {module.lessons.map((lesson) => {
                          const href = `/section/${section.slug}/${module.slug}/${lesson.slug}`;
                          const isActive = pathname === href;
                          return (
                            <Link
                              key={lesson.slug}
                              href={href}
                              onClick={close}
                              className="flex items-start gap-2 px-1.5 py-1.5 rounded-md text-[11px] leading-snug transition-colors mb-px group"
                              style={{
                                color: isActive ? "#fafafa" : "#52525b",
                                background: isActive ? `${section.accent}12` : "transparent",
                              }}
                            >
                              <span
                                className="mt-[4px] w-1 h-1 rounded-full flex-shrink-0"
                                style={{ background: isActive ? section.accent : "#3f3f46" }}
                              />
                              <span
                                className="group-hover:text-zinc-300 transition-colors"
                                style={isActive ? { color: section.accent } : {}}
                              >
                                {lesson.title}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
