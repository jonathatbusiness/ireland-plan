"use client";

import { useEffect, useState } from "react";
import PdfViewerPage from "./PdfViewerPage";

function isCancellation(error) {
  return error?.name === "RenderingCancelledException" || error?.name === "AbortException";
}

export default function PdfViewer({ data, scale, onError }) {
  const [pages, setPages] = useState([]);
  const [renderState, setRenderState] = useState("loading");

  useEffect(() => {
    let cancelled = false;
    let loadingTask;
    let pdfDocument;
    Promise.resolve()
      .then(() => { if (!cancelled) { setPages([]); setRenderState("loading"); } })
      .then(() => import("pdfjs-dist/legacy/build/pdf.mjs"))
      .then(async (pdfjs) => {
        if (cancelled) return;
        pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/legacy/build/pdf.worker.min.mjs", import.meta.url).toString();
        loadingTask = pdfjs.getDocument({ data: new Uint8Array(data) });
        pdfDocument = await loadingTask.promise;
        if (cancelled) return;
        const nextPages = [];
        for (let pageNumber = 1; pageNumber <= pdfDocument.numPages; pageNumber += 1) {
          nextPages.push(await pdfDocument.getPage(pageNumber));
        }
        if (cancelled) return;
        setPages(nextPages);
        setRenderState("success");
      })
      .catch((error) => {
        if (!cancelled && !isCancellation(error)) {
          setRenderState("error");
          onError?.(error);
        }
      });

    return () => {
      cancelled = true;
      const cleanup = async () => {
        try {
          if (loadingTask) await loadingTask.destroy();
          else if (pdfDocument) await pdfDocument.destroy();
        } catch {
          // Cleanup is best effort during document replacement or Strict Mode.
        }
      };
      void cleanup();
    };
  }, [data, onError]);

  return <div className="pdf-viewer" aria-busy={renderState === "loading"}>{renderState === "loading" ? <p className="pdf-viewer-status">Carregando pré-visualização...</p> : null}{renderState === "error" ? <p className="pdf-viewer-status">A pré-visualização não pôde ser carregada.</p> : null}{renderState === "success" ? <><span className="sr-only">{pages.length} páginas</span>{pages.map((page, index) => <PdfViewerPage key={index + 1} page={page} pageNumber={index + 1} pageCount={pages.length} scale={scale} onError={onError} />)}</> : null}</div>;
}
