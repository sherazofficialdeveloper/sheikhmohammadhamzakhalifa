"use client";

import React from "react";
import Image from "next/image";
import { PROFILE_DATA } from "@/data/profile";

export function AboutSection() {
  return (
    <section id="about" className="py-10 sm:py-14 border-b border-[var(--card-border)]">
      <div className="max-w-4xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] block mb-2">
          Biography
        </span>
        <h2 className="text-2xl sm:text-3xl font-normal text-[var(--text-primary)] mb-6 tracking-tight">
          Professional Overview
        </h2>

        <div className="flex flex-col sm:flex-row sm:items-start gap-6">
          <div className="min-w-0 flex-1 space-y-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            <p>{PROFILE_DATA.overview.paragraph1}</p>
            <p>{PROFILE_DATA.overview.paragraph2}</p>
          </div>
          <figure className="sm:shrink-0 flex justify-center">
            <Image
              src={PROFILE_DATA.publicServiceImage.src}
              alt={PROFILE_DATA.publicServiceImage.alt}
              width={PROFILE_DATA.publicServiceImage.width}
              height={PROFILE_DATA.publicServiceImage.height}
              sizes="(max-width: 640px) 140px, 160px"
              className="w-28 sm:w-36 h-auto rounded-xl"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}

