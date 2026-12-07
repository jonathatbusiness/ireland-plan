"use client";

import { useEffect, useRef, useState } from "react";

export default function PdfViewer({ data, scale, onError }) {
  const containerRef = useRef(null);
  const [pageCount, setPageCount] = useState(0);
  const [renderState, setRenderState] = useState("loading");

  useEffect(() => {
    let cancelled = false;
    const loadingTasks = [];
    const renderTasks = [];
    if (containerRef.current) containerRef.current.replaceChildren();
    Promise.resolve().then(() => { if (!cancelled) { setRenderState("loading"); setPageCount(0); } return import("pdfjs-dist/legacy/build/pdf.mjs"); }).then(async (pdfjs) => {
      if (cancelled) return;
      pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/legacy/build/pdf.worker.min.mjs", import.meta.url).toString();
      const loadingTask = pdfjs.getDocument({ data: new Uint8Array(data) });
      loadingTasks.push(loadingTask);
      const pdf = await loadingTask.promise;
      if (cancelled) { await pdf.destroy(); return; }
      setPageCount(pdf.numPages);
      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
        if (cancelled) break;
        const page = await pdf.getPage(pageNumber);
        const viewport = page.getViewport({ scale });
        const wrapper = document.createElement("div");
        wrapper.className = "pdf-viewer-page";
        wrapper.style.width = `${viewport.width}px`;
        wrapper.style.height = `${viewport.height}px`;
        const canvas = document.createElement("canvas");
        const ratio = window.devicePixelRatio || 1;
        canvas.width = Math.ceil(viewport.width * ratio);
        canvas.height = Math.ceil(viewport.height * ratio);
        canvas.style.width = `${viewport.width}px`;
        canvas.style.height = `${viewport.height}px`;
        canvas.setAttribute("aria-label", `Página ${pageNumber} de ${pdf.numPages}`);
        wrapper.appendChild(canvas);
        containerRef.current?.appendChild(wrapper);
        const context = canvas.getContext("2d", { alpha: false });
        const renderTask = page.render({ canvasContext: context, viewport, transform: ratio !== 1 ? [ratio, 0, 0, ratio, 0, 0] : undefined });
        renderTasks.push(renderTask);
        await renderTask.promise;
      }
      if (!cancelled) setRenderState("success");
      await pdf.destroy();
    }).catch((error) => { if (!cancelled) { setRenderState("error"); onError?.(error); } });
    return () => { cancelled = true; renderTasks.forEach((task) => task.cancel()); loadingTasks.forEach((task) => task.destroy()); };
  }, [data, onError, scale]);

  return <div className="pdf-viewer" ref={containerRef} aria-busy={renderState === "loading"}>{renderState === "loading" ? <p className="pdf-viewer-status">Carregando pré-visualização...</p> : null}{renderState === "error" ? <p className="pdf-viewer-status">A pré-visualização não pôde ser carregada.</p> : null}{renderState === "success" ? <span className="sr-only">{pageCount} páginas</span> : null}</div>;
}
