"use client";

import { useState } from "react";
import { site, socials } from "@/content/site";
import { Icon } from "@/components/ui/Icon";

export function CaseStudyContactBar() {
  const [copied, setCopied] = useState(false);
  const linkedin = socials.find((s) => s.label === "LinkedIn");

  return (
    <div className="shell mt-16">
      <div className="flex flex-col gap-4 border border-line bg-card p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="flex flex-col gap-1.5">
          <p className="label text-[11px] text-ink-3">Let&apos;s talk</p>
          <p className="text-lg text-ink">
            {site.location} · {site.availability}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={`mailto:${site.email}`}
            className="label flex h-11 items-center gap-2 border border-line px-3 text-[12px] text-ink transition-colors hover:bg-paper"
          >
            <Icon name="mail" size={14} />
            {site.email}
          </a>
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(site.email);
                setCopied(true);
                setTimeout(() => setCopied(false), 1600);
              } catch {
                window.location.href = `mailto:${site.email}`;
              }
            }}
            className="label flex h-11 items-center gap-2 bg-ink px-3 text-[12px] text-paper transition-colors hover:bg-cobalt hover:text-on-cobalt"
            aria-label="Copy email address"
          >
            <Icon name="pencil" size={13} />
            {copied ? "Copied!" : "Copy"}
          </button>
          {linkedin ? (
            <a
              href={linkedin.href}
              target="_blank"
              rel="noreferrer"
              className="label flex h-11 items-center gap-2 border border-line px-3 text-[12px] text-ink transition-colors hover:bg-paper"
            >
              <Icon name="linkedin" size={14} />
              LinkedIn
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
