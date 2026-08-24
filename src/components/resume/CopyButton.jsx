"use client";

import { useState } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";

export default function CopyButton({ text, children = "Copiar" }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    if (!text) {
      return;
    }

    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <button type="button" className="resume-btn resume-btn-secondary" onClick={copy} aria-live="polite">
      {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
      {copied ? "Copiado" : children}
    </button>
  );
}
