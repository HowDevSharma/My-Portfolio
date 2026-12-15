"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { Icon } from "@/components/ui/Icon";

export function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy email:", err);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="label mt-3 flex items-center gap-1.5 rounded-full bg-paper px-3 py-1 text-[11px] font-medium shadow-sm ring-1 ring-line hover:bg-lime/20 focus:outline-none focus:ring-2 focus:ring-lime"
      aria-label="Copy email address"
    >
      <Icon name="pencil" size={11} />
      {copied ? "Copied!" : "Copy Email"}
    </button>
  );
}
