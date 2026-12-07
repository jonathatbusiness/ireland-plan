"use client";

import { useEffect, useMemo, useRef } from "react";

function isCancellation(error) {
  return error?.name === "RenderingCancelledException" || error?.name === "AbortException";
}

export default function PdfViewerPage({ page, pageNumber, pageCount, scale, onError }) {
  const canvasRef = useRef(null);
  const viewport = useMemo(() => page.getViewport({ scale }), [page, scale]);

  useEffect(() => {
    let cancelled = false;
    let renderTask;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const pixelRatio = window.devicePixelRatio || 1;
    canvas.width = Math.ceil(viewport.width * pixelRatio);
    canvas.height = Math.ceil(viewport.height * pixelRatio);
    canvas.style.width = `${viewport.width}px`;
    canvas.style.height = `${viewport.height}px`;
    const context = canvas.getContext("2d", { alpha: false });
    if (!context) return undefined;
    renderTask = page.render({ canvasContext: context, viewport, transform: pixelRatio !== 1 ? [pixelRatio, 0, 0, pixelRatio, 0, 0] : undefined });
    renderTask.promise.catch((error) => { if (!cancelled && !isCancellation(error)) onError?.(error); });
    return () => { cancelled = true; renderTask?.cancel(); };
  }, [page, scale, onError, viewport]);

  return <div className="pdf-viewer-page" style={{ width: viewport.width, height: viewport.height }}><canvas ref={canvasRef} aria-label={`Página ${pageNumber} de ${pageCount}`} /></div>;
}
