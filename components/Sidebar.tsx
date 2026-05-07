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

  return (
    <aside
      className="fixed inset-y-0 left-0 z-40 flex flex-col overflow-hidden"
      style={{
        width: 256,
        background: "#0c0c0e",
        borderRight: "1px solid #1c1c1f",
      }}
    >
      {/* Brand */}
      <Link
        href="/"
        className="flex items-center gap-3 px-5 flex-shrink-0 hover:bg-white/[0.03] transition-colors"
        style={{ height: 56, borderBottom: "1px solid #1c1c1f" }}
      >
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center text-sm flex-shrink-0"
          style={{ background: "#1a1a2e", border: "1px solid #2a2a4a" }}
        >
          🛠️
        </div>
        <div>
          <div className="text-xs font-semibold text-white leading-tight">DE Platform</div>
          <div className="text-[10px] leading-tight" style={{ color: "#52525b" }}>
            MBA · 2026 Edition
          </div>
        </div>
      </Link>

      {/* Top links */}
      <div className="flex-shrink-0 px-3 pt-3 pb-1 space-y-0.5">
        <Link
          href="/"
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

      {/* Divider + label */}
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
              {/* Section row */}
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

              {/* Expanded: modules + lessons */}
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
                            className="flex items-start gap-2 px-1.5 py-1.5 rounded-md text-[11px] leading-snug transition-colors mb-px group"
                            style={{
                              color: isActive ? "#fafafa" : "#52525b",
                              background: isActive ? `${section.accent}12` : "transparent",
                            }}
                          >
                            <span
                              className="mt-[4px] w-1 h-1 rounded-full flex-shrink-0"
                              style={{
                                background: isActive ? section.accent : "#3f3f46",
                              }}
                            />
                            <span className="group-hover:text-zinc-300 transition-colors"
                              style={isActive ? { color: section.accent } : {}}>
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
  );
}
