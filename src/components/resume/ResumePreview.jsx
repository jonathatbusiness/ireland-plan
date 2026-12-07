"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { FiDownload, FiMaximize2, FiMinus, FiPlus } from "react-icons/fi";
import { trackEvent } from "@/lib/analytics";
import PdfViewer from "./PdfViewer";

const A4_WIDTH = 595.28;
function filename(name, type) { const clean = String(name || "Your_Name").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9]+/g, "_").replace(/^_+|_+$/g, "") || "Your_Name"; return `${clean}_${type === "cover_letter" ? "Cover_Letter" : "CV"}.pdf`; }

export default function ResumePreview({ title, description, document: PdfDocument, documentProps, candidateName, buttonLabel, headerAction, children, analyticsDocument }) {
  const stageRef = useRef(null); const propsRef = useRef(documentProps); const documentKey = JSON.stringify(documentProps);
  const blobRef = useRef(null); const urlRef = useRef(null); const [pdfData, setPdfData] = useState(null); const [scale, setScale] = useState(.8); const [autoFit, setAutoFit] = useState(true); const [status, setStatus] = useState("loading"); const [error, setError] = useState("");
  const handlePreviewError = useCallback(() => { setError("A pré-visualização não pôde ser carregada, mas o download continua disponível."); }, []);
  useEffect(() => { propsRef.current = documentProps; }, [documentProps]);
  const fitZoom = useCallback(() => { if (!autoFit) return; const width = stageRef.current?.clientWidth || A4_WIDTH; setScale(Math.max(.45, Math.min(1.5, (width - 32) / A4_WIDTH))); }, [autoFit]);
  useEffect(() => { let cancelled = false; Promise.resolve().then(() => { if (cancelled) return; setStatus("loading"); setError(""); setPdfData(null); return import("@react-pdf/renderer"); }).then((module) => module && module.pdf(<PdfDocument {...propsRef.current} />).toBlob()).then(async (blob) => { if (!blob) return; const buffer = await blob.arrayBuffer(); if (cancelled) return; if (urlRef.current) URL.revokeObjectURL(urlRef.current); urlRef.current = URL.createObjectURL(blob); blobRef.current = blob; setPdfData(new Uint8Array(buffer)); setStatus("success"); }).catch(() => { if (!cancelled) { setStatus("error"); setError("Não foi possível gerar este PDF. Tente novamente."); } }); return () => { cancelled = true; }; }, [PdfDocument, documentKey]);
  useEffect(() => () => { if (urlRef.current) URL.revokeObjectURL(urlRef.current); }, []);
  useLayoutEffect(() => { const frame = requestAnimationFrame(fitZoom); const observer = new ResizeObserver(fitZoom); if (stageRef.current) observer.observe(stageRef.current); return () => { cancelAnimationFrame(frame); observer.disconnect(); }; }, [fitZoom]);
  function changeZoom(next) { setAutoFit(false); setScale(next); }
  function download() { if (!blobRef.current || status !== "success") return; const link = document.createElement("a"); link.href = urlRef.current; link.download = filename(candidateName, analyticsDocument); document.body.appendChild(link); link.click(); link.remove(); trackEvent("resume_document_save", { event_category: "resume_generator", document_type: analyticsDocument }); }
  return <section className="resume-preview"><div className="mb-3 flex flex-wrap items-start justify-between gap-3"><div className="resume-preview-heading"><h3 className="font-serif text-xl font-black text-[color:var(--green-900)]">{title}</h3>{description ? <p>{description}</p> : null}</div><div className="resume-preview-actions"><button type="button" className="resume-zoom-btn" onClick={() => changeZoom(Math.max(scale - .1, .45))} aria-label={`Diminuir zoom de ${title}`}><FiMinus /></button><span className="resume-zoom-value">{Math.round(scale * 100)}%</span><button type="button" className="resume-zoom-btn" onClick={() => changeZoom(Math.min(scale + .1, 1.6))} aria-label={`Aumentar zoom de ${title}`}><FiPlus /></button><button type="button" className="resume-zoom-fit" onClick={() => { setAutoFit(true); requestAnimationFrame(fitZoom); }}><FiMaximize2 /> Ajustar</button><button type="button" className="resume-btn resume-btn-primary" onClick={download} disabled={status !== "success"}><FiDownload />{status === "loading" ? "Gerando PDF..." : buttonLabel}</button>{headerAction}</div></div>{children ? <div className="resume-preview-tools">{children}</div> : null}{error ? <p className="resume-error">{error}</p> : null}<div className="resume-preview-stage" ref={stageRef}>{pdfData ? <PdfViewer data={pdfData} scale={scale} onError={handlePreviewError} /> : null}</div></section>;
}
