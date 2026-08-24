import { TOTAL_STEPS } from "@/lib/resume/resumeRules";

export default function WizardProgress({ step }) {
  const progress = Math.round((step / TOTAL_STEPS) * 100);

  return (
    <div className="resume-progress" aria-label={`Etapa ${step} de ${TOTAL_STEPS}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold text-[color:var(--green-900)]">
        <span>Etapa {step} de {TOTAL_STEPS}</span>
        <span>{progress}% concluido</span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-[color:var(--stone)]">
        <div className="h-full rounded-full bg-[color:var(--orange)]" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
