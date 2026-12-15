"use client";

import React from "react";
import Image from "next/image";
import { PROFILE_DATA } from "@/data/profile";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-10 sm:py-14 border-b border-[var(--card-border)]">
      <div className="max-w-4xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] block mb-2">
          Career Timeline
        </span>
        <h2 className="text-2xl sm:text-3xl font-normal text-[var(--text-primary)] mb-6 tracking-tight">
          Work & Professional Experience
        </h2>

        <div className="space-y-4 sm:space-y-6">
          {PROFILE_DATA.work.map((item) => (
            <div
              key={item.organization}
              className="p-5 sm:p-6 rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] shadow-xs hover:border-[var(--text-muted)] transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="w-16 h-16 rounded-lg bg-[var(--card-subtle)] shrink-0 overflow-hidden flex items-center justify-center">
                  <Image
                    src={item.logoSrc}
                    alt={item.logoAlt}
                    width={item.logoWidth}
                    height={item.logoHeight}
                    sizes="64px"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
                        {item.organization}
                      </h3>
                      <p className="text-sm font-medium text-[var(--text-secondary)]">
                        {item.role}
                      </p>
                    </div>
                    {item.period && (
                      <span className="text-xs sm:text-sm font-medium text-[var(--text-muted)] sm:text-right">
                        {item.period}
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

