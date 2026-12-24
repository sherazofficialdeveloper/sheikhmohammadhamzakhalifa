"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { DEVELOPER_DATA } from "@/data/developer";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-[var(--card-border)] bg-[var(--card-subtle)] py-8 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          <h3 className="text-sm sm:text-base font-semibold text-[var(--text-primary)]">
            Sheikh Mohammad Hamza Khalifa
          </h3>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">
            Official Personal Profile
          </p>
          <p className="text-xs text-[var(--text-muted)] mt-2">
            Developed by{" "}
            <a
              href={DEVELOPER_DATA.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] underline-offset-2 hover:underline"
            >
              {DEVELOPER_DATA.name}
            </a>
            <span className="mx-1.5" aria-hidden="true">
              ·
            </span>
            <Link
              href="/developer/"
              className="hover:text-[var(--text-primary)] underline-offset-2 hover:underline"
            >
              Developer profile
            </Link>
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs text-[var(--text-muted)]">
          <span>© 2026 Sheikh Mohammad Hamza Khalifa. All rights reserved.</span>

          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="p-2 rounded-full border border-[var(--card-border)] bg-[var(--card-bg)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--text-muted)] transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}

