
"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { GradientText } from "@/components/ui/GradientText";
import { Pill } from "@/components/ui/Pill";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { teamContent } from "@/content/team";

// ==========================================
// TYPESCRIPT TYPES
// ==========================================

type DivisionKey = keyof typeof teamContent.divisions;
type PanelKey = "founder" | DivisionKey;

// ==========================================
// HELPER
// ==========================================

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

// ==========================================
// TEAM SECTION
// ==========================================

export function TeamSection() {
  const [hoveredPanel, setHoveredPanel] =
    useState<PanelKey | null>(null);

  const [pinnedPanel, setPinnedPanel] =
    useState<PanelKey | null>(null);

  // Klik yang dikunci memiliki prioritas daripada hover.
  const activePanel = pinnedPanel ?? hoveredPanel;

  return (
    <div className="flex flex-1 flex-col justify-between gap-8">

      {/* SECTION HEADING */}
      <SectionHeading
        eyebrow={teamContent.eyebrow}
        title={
          <>
            {teamContent.headingPrefix}

            <GradientText gradient="linear-gradient(90deg, #EC3A8C 0%, #8A2BE2 50%, #1BC0E8 100%)">
              {teamContent.headingHighlight}
            </GradientText>

            {teamContent.headingSuffix}
          </>
        }
      />

      <p className="max-w-2xl text-sm leading-7 text-muted">
        Kenali orang-orang di balik DEKA CREATIVELY.
        Arahkan kursor atau klik kartu untuk mengenal
        lebih dekat founder dan setiap anggota tim.
      </p>

      {/* TEAM CARDS */}
      <div className="grid grid-cols-1 items-start gap-5 overflow-visible sm:grid-cols-2 lg:grid-cols-4">

        {teamContent.members.map((member, idx) => {

          // Menentukan identitas card.
          const panelKey: PanelKey =
            member.kind === "founder"
              ? "founder"
              : (member.divisionId as DivisionKey);

          const isActive = activePanel === panelKey;

          // Mengambil data divisi dengan tipe yang benar.
          const division =
            member.kind === "founder"
              ? null
              : teamContent.divisions[
                  member.divisionId as DivisionKey
                ];

          return (
            <ScrollReveal
              key={member.role}
              delay={idx === 0 || idx === 3 ? 100 : 0}
              direction={idx < 2 ? "left" : "right"}
              distance={idx === 0 || idx === 3 ? 68 : 42}
              duration={820}
              className="min-w-0 self-start"
            >
              <div
                className="h-fit min-w-0"
                onMouseEnter={() => setHoveredPanel(panelKey)}
                onMouseLeave={() => setHoveredPanel(null)}
              >
                <GlassCard
                  interactive={false}
                  className={`h-fit overflow-hidden transition-[border-color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? "border-white/30 shadow-[0_12px_40px_rgba(27,192,232,0.12)]"
                      : "hover:-translate-y-1"
                  }`}
                >

                  {/* CARD HEADER */}
                  <button
                    type="button"
                    onClick={() =>
                      setPinnedPanel((current) =>
                        current === panelKey ? null : panelKey
                      )
                    }
                    aria-expanded={isActive}
                    aria-label={
                      isActive
                        ? `Tutup profil ${member.name}`
                        : `Lihat profil ${member.name}`
                    }
                    className="group/card flex w-full flex-col gap-3.5 p-6 text-left focus-visible:outline-offset-[-4px]"
                  >
                    <div
                      className="flex h-[150px] items-center justify-center rounded-2xl font-display text-[54px] italic text-foreground transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-[1.025]"
                      style={{ background: member.gradient }}
                    >
                      {member.initial}
                    </div>

                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="text-[17px] font-semibold text-foreground">
                        {member.name}
                      </span>

                      <span
                        aria-hidden="true"
                        className={`shrink-0 text-lg text-muted transition-transform duration-500 ${
                          isActive
                            ? "rotate-45 text-foreground"
                            : "group-hover/card:translate-x-1 group-hover/card:-translate-y-1"
                        }`}
                      >
                        ↗
                      </span>
                    </div>

                    <span
                      className="text-xs font-semibold uppercase tracking-[0.16em]"
                      style={{ color: member.roleColor }}
                    >
                      {member.role}
                    </span>

                    <p className="text-[13px] leading-[1.55] text-muted">
                      {member.description}
                    </p>

                    <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground/50 transition-colors duration-300 group-hover/card:text-foreground">
                      {isActive ? "− Tutup profil" : "+ Lihat profil"}
                    </span>
                  </button>

                  {/* EXPANDABLE PROFILE */}
                  <div
                    aria-hidden={!isActive}
                    className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "grid-rows-[1fr] opacity-100"
                        : "pointer-events-none grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">

                      <div
                        className={`border-t border-white/10 px-6 pb-6 pt-5 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive
                            ? "translate-y-0"
                            : "-translate-y-3"
                        }`}
                      >

                        {/* FOUNDER PROFILE */}
                        {member.kind === "founder" ? (

                          <div className="space-y-4">

                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF9A73]">
                              FOUNDER PROFILE
                            </p>

                            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#EC3A8C]/40 to-[#8A2BE2]/30 text-2xl font-bold text-white shadow-lg">
                              {initials(teamContent.founder.name)}
                            </div>

                            <div>
                              <h3 className="text-lg font-bold leading-tight text-foreground">
                                Ahmad Munajat Qodrat
                              </h3>

                              <p className="mt-1 text-xs font-medium text-[#FF9A73]">
                                Founder & Creative Director
                              </p>
                            </div>

                            <p className="text-[12px] leading-6 text-muted">
                              {teamContent.founder.description}
                            </p>

                            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                                Position
                              </p>

                              <p className="mt-1 text-sm font-medium text-foreground">
                                Founder DEKA CREATIVELY
                              </p>
                            </div>

                          </div>

                        ) : division ? (

                          /* DIVISION PROFILE */

                          <div className="space-y-5">

                            <div>
                              <p
                                className="text-[10px] font-bold uppercase tracking-[0.2em]"
                                style={{ color: division.accent }}
                              >
                                TEAM DIRECTORY
                              </p>

                              <h3 className="mt-2 text-lg font-bold text-foreground">
                                {division.title}
                              </h3>

                              <p className="mt-1 text-xs leading-5 text-muted">
                                {division.subtitle}
                              </p>
                            </div>

                            {/* LEADERS */}
                            <div>

                              <div className="mb-3 flex items-center justify-between">
                                <h4 className="text-[10px] font-bold uppercase tracking-[0.16em] text-foreground">
                                  Leader
                                </h4>

                                <span
                                  className="text-[9px] font-semibold"
                                  style={{ color: division.accent }}
                                >
                                  {division.leaders.length} LEADER
                                </span>
                              </div>

                              <div className="space-y-2">

                                {division.leaders.map((person) => (

                                  <div
                                    key={person.name}
                                    className="group/person flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.055] p-3 transition-all duration-300 ease-out hover:translate-x-1 hover:border-white/25 hover:bg-white/[0.09]"
                                  >

                                    <div
                                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold"
                                      style={{
                                        color: division.accent,
                                        background: `${division.accent}18`,
                                      }}
                                    >
                                      {initials(person.name)}
                                    </div>

                                    <div className="min-w-0">
                                      <p className="truncate text-sm font-semibold text-foreground">
                                        {person.name}
                                      </p>

                                      <p className="mt-1 text-[10px] text-muted">
                                        {person.role}
                                      </p>
                                    </div>

                                  </div>

                                ))}

                              </div>
                            </div>

                            {/* TEAM MEMBERS */}
                            <div>

                              <div className="mb-3 flex items-center justify-between">
                                <h4 className="text-[10px] font-bold uppercase tracking-[0.16em] text-foreground">
                                  Anggota Tim
                                </h4>

                                <span className="text-[9px] font-semibold text-muted">
                                  {division.members.length} MEMBERS
                                </span>
                              </div>

                              <div className="space-y-2">

                                {division.members.map((person, index) => (

                                  <div
                                    key={person.name}
                                    className="group/person flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] p-3 transition-all duration-300 ease-out hover:translate-x-1 hover:border-white/25 hover:bg-white/[0.08]"
                                  >

                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.07] font-display text-sm italic text-foreground transition-transform duration-300 group-hover/person:scale-105">
                                      {initials(person.name)}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                      <p className="truncate text-sm font-medium text-foreground">
                                        {person.name}
                                      </p>

                                      <p className="mt-0.5 text-[10px] text-muted">
                                        {person.role}
                                      </p>
                                    </div>

                                    <span className="text-[10px] tabular-nums text-muted/60">
                                      {String(index + 1).padStart(2, "0")}
                                    </span>

                                  </div>

                                ))}

                              </div>
                            </div>

                          </div>

                        ) : null}

                      </div>
                    </div>
                  </div>

                </GlassCard>
              </div>
            </ScrollReveal>
          );
        })}

      </div>

      {/* TOOLS */}
      <ScrollReveal delay={220}>
        <div className="flex flex-col justify-between gap-6 border-t border-white/10 pt-5 lg:flex-row lg:items-center">

          <div className="flex max-w-[360px] flex-col gap-1">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-muted">
              {teamContent.toolsTitle}
            </span>

            <span className="text-[13px] leading-[1.5] text-muted">
              {teamContent.toolsSubtitle}
            </span>
          </div>

          <div className="flex flex-wrap gap-2.5 lg:justify-end">
            {teamContent.tools.map((tool) => (
              <Pill
                key={tool}
                className="px-4 py-2 text-[13px] font-medium tracking-normal text-foreground transition-colors duration-300 hover:border-white/35 hover:bg-white/[0.13]"
              >
                {tool}
              </Pill>
            ))}
          </div>

        </div>
      </ScrollReveal>

    </div>
  );
}
