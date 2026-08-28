"use client";

import { useState } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";
import { trackEvent } from "@/lib/analytics";

export default function CopyButton({ text, children = "Copiar", className = "", iconOnly = false, title, analyticsEvent, analyticsParams }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    if (!text) {
      return;
    }

    await navigator.clipboard.writeText(text);
    setCopied(true);
    if (analyticsEvent) {
      trackEvent(analyticsEvent, analyticsParams);
    }
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <button
      type="button"
      className={`${iconOnly ? "resume-icon-btn resume-copy-icon-btn" : "resume-btn resume-btn-secondary"} ${className}`.trim()}
      onClick={copy}
      aria-label={title || (typeof children === "string" ? children : "Copiar")}
      title={title}
      aria-live="polite"
    >
      {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
      {iconOnly ? <span className="sr-only">{copied ? "Copiado" : children}</span> : copied ? "Copiado" : children}
    </button>
  );
}
