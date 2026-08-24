"use client";

import { useEffect, useId, useRef, useState } from "react";
import { FiInfo } from "react-icons/fi";

export default function SectionHelp({ title, children }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const ref = useRef(null);

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    function onKeyDown(event) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    function onPointerDown(event) {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <span className="resume-help" ref={ref}>
      <button
        type="button"
        className="resume-help-trigger"
        aria-label={`Ajuda: ${title}`}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
      >
        <FiInfo aria-hidden="true" />
      </button>
      {open ? (
        <span id={id} role="dialog" className="resume-help-popover">
          <strong>{title}</strong>
          <span>{children}</span>
        </span>
      ) : null}
    </span>
  );
}
