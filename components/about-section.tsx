"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { PROFILE_DATA } from "@/data/profile";

export function AboutSection() {
  return (
    <section id="about" className="py-10 sm:py-14 border-b border-[var(--card-border)]">
      <div className="max-w-4xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] block mb-2">
          Biography
        </span>
        <h2 className="text-2xl sm:text-3xl font-normal text-[var(--text-primary)] mb-6 tracking-tight">
          Who is Sheikh Mohammad Hamza Khalifa?
        </h2>

        <div className="flex flex-col sm:flex-row sm:items-start gap-6">
          <div className="min-w-0 flex-1 space-y-5 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            <section>
              <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-1">
                Professional background
              </h3>
              <p>{PROFILE_DATA.overview.paragraph1}</p>
            </section>
            <section>
              <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-1">
                Hamza Motors - HQ
              </h3>
              <p>
                He serves as Owner and CEO of Hamza Motors - HQ. His listed
                professional experience includes leadership of the business
                since 2017.
              </p>
              <Link
                href="/#experience"
                className="mt-1 inline-block text-sm font-medium text-[var(--text-primary)] underline underline-offset-4"
              >
                View business and professional experience
              </Link>
            </section>
            <section>
              <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-1">
                Political background
              </h3>
              <p>{PROFILE_DATA.overview.paragraph2}</p>
            </section>
            <section id="public-activities">
              <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-1">
                Public activities
              </h3>
              <p>
                The information published here about public service is limited
                to the former National Assembly role and NA-316 representation
                described above.
              </p>
            </section>
            <p className="text-sm">
              Academic institutions listed in this profile:{" "}
              {PROFILE_DATA.education.map((item, index) => (
                <React.Fragment key={item.institution}>
                  {index > 0 ? "; " : ""}
                  {item.institution}
                </React.Fragment>
              ))}
              .{" "}
              <Link
                href="/#education"
                className="font-medium text-[var(--text-primary)] underline underline-offset-4"
              >
                See education details
              </Link>
            </p>
            <p className="text-sm">
              View the{" "}
              <Link
                href="/photos/"
                className="font-medium text-[var(--text-primary)] underline underline-offset-4"
              >
                Sheikh Mohammad Hamza Khalifa photo gallery
              </Link>{" "}
              or{" "}
              <Link
                href="/contact/"
                className="font-medium text-[var(--text-primary)] underline underline-offset-4"
              >
                contact for business and public inquiries
              </Link>
              .
            </p>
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

