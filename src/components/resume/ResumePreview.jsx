"use client";

import { useCallback, useLayoutEffect, useEffect, useRef, useState } from "react";
import { FiMaximize2, FiMinus, FiPlus, FiPrinter } from "react-icons/fi";
import { trackEvent } from "@/lib/analytics";

const A4_WIDTH = 794;
const A4_HEIGHT = 1123;

export default function ResumePreview({ title, description, html, buttonLabel, headerAction, children, analyticsDocument }) {
  const frameRef = useRef(null);
  const stageRef = useRef(null);
  const [scale, setScale] = useState(0.5);

  useEffect(() => {
    const blob = new Blob([html], { type: "text/html" });
    const nextUrl = URL.createObjectURL(blob);

    if (frameRef.current) {
      frameRef.current.src = nextUrl;
    }

    return () => URL.revokeObjectURL(nextUrl);
  }, [html]);

  function zoomIn() {
    setScale((value) => Math.min(value + 0.1, 1.6));
  }

  function zoomOut() {
    setScale((value) => Math.max(value - 0.1, 0.35));
  }

  function getFitScale() {
    const availableWidth = stageRef.current?.clientWidth || A4_WIDTH;
    return Math.max(0.28, Math.min(1, (availableWidth - 24) / A4_WIDTH));
  }

  const fitZoom = useCallback(function fitZoom() {
    setScale(getFitScale());
  }, []);

  useLayoutEffect(() => {
    const frame = window.requestAnimationFrame(fitZoom);
    window.addEventListener("resize", fitZoom);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", fitZoom);
    };
  }, [fitZoom]);

  function printFrame() {
    if (analyticsDocument) {
      trackEvent("resume_document_save", {
        event_category: "resume_generator",
        document_type: analyticsDocument,
      });
    }
    frameRef.current?.contentWindow?.focus();
    frameRef.current?.contentWindow?.print();
  }

  return (
    <section className="resume-preview">
      <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
        <div className="resume-preview-heading">
          <h3 className="font-serif text-xl font-black text-[color:var(--green-900)]">{title}</h3>
          {description ? <p>{description}</p> : null}
        </div>
        <div className="resume-preview-actions">
          <button type="button" className="resume-zoom-btn" onClick={zoomOut} aria-label={`Diminuir zoom de ${title}`}>
            <FiMinus aria-hidden="true" />
          </button>
          <span className="resume-zoom-value">{Math.round(scale * 100)}%</span>
          <button type="button" className="resume-zoom-btn" onClick={zoomIn} aria-label={`Aumentar zoom de ${title}`}>
            <FiPlus aria-hidden="true" />
          </button>
          <button type="button" className="resume-zoom-fit" onClick={fitZoom}>
            <FiMaximize2 aria-hidden="true" />
            Ajustar
          </button>
          <button type="button" className="resume-btn resume-btn-primary" onClick={printFrame}>
            <FiPrinter aria-hidden="true" />
            {buttonLabel}
          </button>
          {headerAction}
        </div>
      </div>
      {children ? <div className="resume-preview-tools">{children}</div> : null}
      <div className="resume-preview-stage" ref={stageRef} style={{ height: A4_HEIGHT * scale + 24 }}>
        <div
          className="resume-preview-page"
          style={{
            width: A4_WIDTH,
            height: A4_HEIGHT,
            transform: `scale(${scale})`,
          }}
        >
          <iframe
            ref={frameRef}
            title={title}
            width={A4_WIDTH}
            height={A4_HEIGHT}
            className="resume-preview-frame"
            sandbox="allow-same-origin allow-scripts allow-modals"
          />
        </div>
      </div>
    </section>
  );
}
