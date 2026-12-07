"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiPlus, FiTrash2 } from "react-icons/fi";
import CopyButton from "./CopyButton";
import ResumePreview from "./ResumePreview";
import SectionHelp from "./SectionHelp";
import WizardProgress from "./WizardProgress";
import { trackEvent } from "@/lib/analytics";
import { buildCoverLetterSubject, buildCoverLetterText } from "@/lib/resume/coverLetterTemplate";
import { coverLetterModels, defaultCoverLetterModel } from "@/lib/resume/coverLetterModels";
import { makeId } from "@/lib/resume/resumeFormatting";
import { buildExperiencePrompt, buildProfilePrompt } from "@/lib/resume/resumePromptBuilder";
import ResumePdfDocument from "./ResumePdfDocument";
import CoverLetterPdfDocument from "./CoverLetterPdfDocument";
import { TOTAL_STEPS, sectionHelp, workAuthorisationOptions } from "@/lib/resume/resumeRules";
import { clearResumeDraft, loadResumeDraft, loadResumeStep, saveResumeDraft, saveResumeStep } from "@/lib/resume/resumeStorage";

const emptyExperience = () => ({
  id: makeId("exp"),
  jobTitle: "",
  company: "",
  location: "",
  startDate: "",
  endDate: "",
  current: false,
  companyContext: "",
  bullets: [""],
});

const emptyEducation = () => ({
  id: makeId("edu"),
  course: "",
  institution: "",
  location: "",
  startDate: "",
  endDate: "",
  current: false,
});

const defaultData = {
  applicationType: "entry",
  targetRole: "",
  targetCompany: "",
  jobDescription: "",
  personal: {
    fullName: "",
    address: "",
    phone: "",
    email: "",
    linkedin: "",
    portfolio: "",
    workAuthorisation: "",
  },
  profile: "",
  experiences: [emptyExperience()],
  education: [emptyEducation()],
  certifications: [""],
  additional: [""],
  coverLetterModel: "transferable",
};

const steps = [
  "Vaga desejada",
  "Dados pessoais",
  "Resumo profissional",
  "Experiência",
  "Formação",
  "Certificações",
  "Informações adicionais",
  "CV + Cover Letter",
];

const stepNotes = {
  3: "Pode escrever em português ou inglês. O gerador não traduz automaticamente; use o prompt para pedir uma versão em inglês.",
  7: "Coloque apenas informações que ajudem a candidatura, uma por linha.",
};

function Field({ label, children, help, error }) {
  return (
    <label className="resume-field">
      <span>{label}</span>
      {children}
      {help ? <small>{help}</small> : null}
      {error ? <strong className="resume-error">{error}</strong> : null}
    </label>
  );
}

function PromptPanel({ prompt }) {
  return (
    <div className="resume-prompt-panel">
      <p>Cole este prompt na sua IA de preferência. O Plano Irlanda não envia seus dados para nenhuma IA.</p>
      <textarea readOnly value={prompt} rows={10} aria-label="Prompt para IA" />
      <CopyButton
        text={prompt}
        analyticsEvent="resume_prompt_copy"
        analyticsParams={{ event_category: "resume_generator" }}
      >
        Copiar prompt
      </CopyButton>
    </div>
  );
}

export default function ResumeGenerator() {
  const [step, setStep] = useState(() => Math.min(loadResumeStep(1), TOTAL_STEPS));
  const [data, setData] = useState(() => {
    const loaded = loadResumeDraft(defaultData);
    const storedModel = loaded.coverLetterModel === "direct" ? "standard" : loaded.coverLetterModel;
    const { skills: _legacySkills, ...cleaned } = loaded;
    return { ...cleaned, coverLetterModel: storedModel || defaultCoverLetterModel(loaded.applicationType) };
  });
  const [promptKey, setPromptKey] = useState("");
  const completedTracked = useRef(false);

  useEffect(() => {
    saveResumeDraft(data);
  }, [data]);

  useEffect(() => {
    trackEvent("resume_generator_view", {
      event_category: "resume_generator",
    });
  }, []);

  useEffect(() => {
    saveResumeStep(step);
    trackEvent("resume_step_view", {
      event_category: "resume_generator",
      step,
      step_name: steps[step - 1],
    });

    if (step === TOTAL_STEPS && !completedTracked.current) {
      completedTracked.current = true;
      trackEvent("resume_generator_complete", {
        event_category: "resume_generator",
      });
    }
  }, [step]);

  const helpText = sectionHelp[["application", "personal", "profile", "experience", "education", "certifications", "additional", "review"][step - 1]][data.applicationType];
  const coverLetterText = useMemo(() => buildCoverLetterText(data, data.coverLetterModel), [data]);
  const coverLetterSubject = useMemo(() => buildCoverLetterSubject(data), [data]);
  const progress = Math.round((step / TOTAL_STEPS) * 100);
  const stepNote = stepNotes[step];

  function patch(next) {
    setData((current) => ({ ...current, ...next }));
  }

  function patchPersonal(next) {
    setData((current) => ({ ...current, personal: { ...current.personal, ...next } }));
  }

  function updateArray(key, index, value) {
    setData((current) => ({ ...current, [key]: current[key].map((item, i) => (i === index ? value : item)) }));
  }

  function removeArray(key, index) {
    setData((current) => ({ ...current, [key]: current[key].filter((_, i) => i !== index) }));
  }

  function canAdvance() {
    if (step === 1 && !data.targetRole.trim()) {
      return false;
    }

    if (step === 2 && (!data.personal.fullName.trim() || (!data.personal.email.trim() && !data.personal.phone.trim()))) {
      return false;
    }

    return true;
  }

  function next() {
    if (canAdvance()) {
      setStep((value) => {
        const nextStep = Math.min(value + 1, TOTAL_STEPS);
        trackEvent(value === 1 ? "resume_generator_start" : "resume_step_next", {
          event_category: "resume_generator",
          from_step: value,
          to_step: nextStep,
        });
        return nextStep;
      });
      setPromptKey("");
    }
  }

  function reset() {
    if (window.confirm("Limpar o currículo salvo neste navegador?")) {
      clearResumeDraft();
      setData(defaultData);
      setStep(1);
      setPromptKey("");
      completedTracked.current = false;
      trackEvent("resume_generator_reset", {
        event_category: "resume_generator",
      });
    }
  }

  function goToStep(nextStep) {
    setStep((currentStep) => {
      trackEvent("resume_step_select", {
        event_category: "resume_generator",
        from_step: currentStep,
        to_step: nextStep,
      });
      return nextStep;
    });
    setPromptKey("");
  }

  function openPrompt(nextKey, promptType) {
    setPromptKey((currentKey) => {
      const isOpening = currentKey !== nextKey;
      if (isOpening) {
        trackEvent("resume_prompt_open", {
          event_category: "resume_generator",
          prompt_type: promptType,
        });
      }
      return isOpening ? nextKey : "";
    });
  }

  return (
    <section className="resume-builder-shell" id="gerador">
      <div className="resume-builder-grid">
        <aside className="resume-sidebar">
          <WizardProgress step={step} />
          <ol className="resume-step-list">
            {steps.map((item, index) => (
              <li key={item} className={index + 1 === step ? "is-active" : ""}>
                <button type="button" onClick={() => goToStep(index + 1)}>
                  {index + 1}. {item}
                </button>
              </li>
            ))}
          </ol>
          <button type="button" className="resume-btn resume-btn-danger" onClick={reset}>
            <FiTrash2 aria-hidden="true" />
            Limpar currículo
          </button>
        </aside>

        <div className="resume-card">
          <div className="resume-mobile-progress" aria-label={`Etapa ${step} de ${TOTAL_STEPS}`}>
            <div className="resume-mobile-progress-meta">
              <span>Medidor de conclusão</span>
              <span>{progress}% concluído</span>
            </div>
            <div className="resume-mobile-progress-track">
              <div style={{ width: `${progress}%` }} />
            </div>
            <p>{step}. {steps[step - 1]}</p>
            {stepNote ? <small>{stepNote}</small> : null}
          </div>

          <header className="resume-step-header">
            <h2>
              {steps[step - 1]}
              <SectionHelp title={steps[step - 1]}>{helpText}</SectionHelp>
            </h2>
            {stepNote ? <p className="resume-step-note">{stepNote}</p> : null}
          </header>

          <div key={step} className="resume-step-content">
          {step === 1 ? (
            <div className="resume-stack">
              <fieldset className="resume-choice-grid">
                <legend>Qual tipo de vaga você está buscando?</legend>
                {[
                  ["entry", "Funções operacionais e de entrada", "Barista, Cleaner, Kitchen Porter, Retail Assistant e outras funções de atendimento, operação ou entrada."],
                  ["professional", "Funções profissionais ou especializadas", "Vagas que valorizam formação, experiência técnica, certificações, portfolio ou histórico especializado."],
                ].map(([value, label, description]) => (
                  <label key={value} className="resume-choice">
                    <input
                      type="radio"
                      name="applicationType"
                      checked={data.applicationType === value}
                      onChange={() => {
                        trackEvent("resume_application_type_select", {
                          event_category: "resume_generator",
                          application_type: value,
                        });
                        setData((current) => ({
                          ...current,
                          applicationType: value,
                          coverLetterModel: defaultCoverLetterModel(value),
                          personal:
                            value === "entry"
                              ? { ...current.personal, linkedin: "", portfolio: "" }
                              : current.personal,
                        }));
                      }}
                    />
                    <span>{label}</span>
                    <small>{description}</small>
                  </label>
                ))}
              </fieldset>
              <p className="resume-inline-note">
                Essa escolha muda os exemplos, avisos, prompts e campos recomendados. Em vagas profissionais, LinkedIn, portfolio e contexto da empresa ganham mais destaque.
              </p>
              <Field label="Cargo ou vaga desejada" error={!data.targetRole.trim() ? "Informe o cargo para continuar." : ""}>
                <input value={data.targetRole} onChange={(event) => patch({ targetRole: event.target.value })} placeholder="Ex.: Barista, Cleaner, Instructional Designer" />
              </Field>
              <Field label="Empresa" help="Opcional. Usada automaticamente na Cover Letter e nos prompts quando preenchida.">
                <input value={data.targetCompany} onChange={(event) => patch({ targetCompany: event.target.value })} placeholder="Ex.: Accenture, Costa Coffee, Aramark" />
              </Field>
              <Field label="Descrição da vaga" help="Não aparece no CV. Fica apenas no seu navegador e nos prompts que você copiar.">
                <textarea value={data.jobDescription} onChange={(event) => patch({ jobDescription: event.target.value })} rows={6} />
              </Field>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="resume-stack">
              <Field label="Nome completo" error={!data.personal.fullName.trim() ? "Informe seu nome completo." : ""}>
                <input value={data.personal.fullName} onChange={(event) => patchPersonal({ fullName: event.target.value })} />
              </Field>
              <Field label="Cidade e país" help="Não coloque rua, número ou endereço completo. Use apenas cidade/país reais. Se ainda estiver fora da Irlanda, informe sua localização real e previsão de mudança quando necessário.">
                <input value={data.personal.address} onChange={(event) => patchPersonal({ address: event.target.value })} placeholder="Ex.: Dublin, Ireland" />
              </Field>
              <div className="resume-two-cols">
                <Field label="Telefone" error={!data.personal.email.trim() && !data.personal.phone.trim() ? "Informe e-mail ou telefone." : ""}>
                  <input value={data.personal.phone} onChange={(event) => patchPersonal({ phone: event.target.value })} />
                </Field>
                <Field label="E-mail" error={!data.personal.email.trim() && !data.personal.phone.trim() ? "Informe e-mail ou telefone." : ""}>
                  <input type="email" value={data.personal.email} onChange={(event) => patchPersonal({ email: event.target.value })} />
                </Field>
              </div>
              {data.applicationType === "professional" ? (
                <div className="resume-two-cols">
                  <Field label="LinkedIn" help="Recomendado se estiver atualizado.">
                    <input value={data.personal.linkedin} onChange={(event) => patchPersonal({ linkedin: event.target.value })} />
                  </Field>
                  <Field label="Portfolio / website" help="Use quando fortalecer a candidatura.">
                    <input value={data.personal.portfolio} onChange={(event) => patchPersonal({ portfolio: event.target.value })} />
                  </Field>
                </div>
              ) : null}
              <Field label="Direito de trabalhar na Irlanda">
                <select value={data.personal.workAuthorisation} onChange={(event) => patchPersonal({ workAuthorisation: event.target.value })}>
                  {workAuthorisationOptions.map((item) => (
                    <option key={item.value} value={item.value}>{item.label}</option>
                  ))}
                </select>
              </Field>
            </div>
          ) : null}

          {step === 3 ? (
            <div className="resume-stack">
              <div className="resume-field">
                <textarea aria-label="Resumo profissional" value={data.profile} onChange={(event) => patch({ profile: event.target.value })} rows={7} />
              </div>
              <button type="button" className="resume-btn resume-btn-secondary" onClick={() => openPrompt("profile", "profile")}>
                Criar prompt para IA
              </button>
              {promptKey === "profile" ? <PromptPanel prompt={buildProfilePrompt(data)} /> : null}
            </div>
          ) : null}

          {step === 4 ? (
            <div className="resume-stack">
              {data.experiences.map((item, index) => (
                <ExperienceEditor
                  key={item.id}
                  item={item}
                  applicationType={data.applicationType}
                  onChange={(nextItem) => updateArray("experiences", index, nextItem)}
                  onRemove={() => {
                    trackEvent("resume_experience_remove", {
                      event_category: "resume_generator",
                    });
                    removeArray("experiences", index);
                  }}
                  promptOpen={promptKey === item.id}
                  onPrompt={() => openPrompt(item.id, "experience")}
                  prompt={buildExperiencePrompt(data, item)}
                />
              ))}
              <button
                type="button"
                className="resume-btn resume-btn-secondary"
                onClick={() => {
                  trackEvent("resume_experience_add", {
                    event_category: "resume_generator",
                  });
                  patch({ experiences: [...data.experiences, emptyExperience()] });
                }}
              >
                <FiPlus aria-hidden="true" />
                Adicionar experiência
              </button>
            </div>
          ) : null}

          {step === 5 ? (
            <div className="resume-stack">
              {data.education.map((item, index) => (
                <EducationEditor
                  key={item.id}
                  item={item}
                  onChange={(nextItem) => updateArray("education", index, nextItem)}
                  onRemove={() => {
                    trackEvent("resume_education_remove", {
                      event_category: "resume_generator",
                    });
                    removeArray("education", index);
                  }}
                />
              ))}
              <button
                type="button"
                className="resume-btn resume-btn-secondary"
                onClick={() => {
                  trackEvent("resume_education_add", {
                    event_category: "resume_generator",
                  });
                  patch({ education: [...data.education, emptyEducation()] });
                }}
              >
                <FiPlus aria-hidden="true" />
                Adicionar formação
              </button>
            </div>
          ) : null}

          {step === 6 ? <ListEditor label="Certificação ou treinamento" items={data.certifications} onChange={(items) => patch({ certifications: items })} placeholder="Ex.: Manual Handling" /> : null}
          {step === 7 ? (
            <div className="resume-stack">
              <div className="resume-field">
                <textarea
                  aria-label="Informações adicionais"
                  value={(data.additional || []).join("\n")}
                  onChange={(event) => patch({ additional: event.target.value.split(/\r?\n/) })}
                  placeholder="Ex.: Full-time availability, including weekends and early shifts&#10;English intermediate&#10;References available on request"
                  rows={7}
                />
              </div>
            </div>
          ) : null}

          {step === 8 ? (
            <div className="resume-stack">
              {data.experiences.length > 4 || data.certifications.length > 6 ? (
                <p className="resume-warning">Seu CV pode ficar longo para uma candidatura comum na Irlanda. Revise informações antigas ou pouco relacionadas antes de salvar.</p>
              ) : null}
              <ResumePreview title="CV" document={ResumePdfDocument} documentProps={{ data }} candidateName={data.personal.fullName} buttonLabel="Salvar CV em PDF" analyticsDocument="cv" />
              <ResumePreview
                title="Cover Letter"
                description={coverLetterModels.find((model) => model.id === data.coverLetterModel)?.description}
                document={CoverLetterPdfDocument}
                documentProps={{ text: coverLetterText }}
                candidateName={data.personal.fullName}
                buttonLabel="Salvar Cover Letter em PDF"
                analyticsDocument="cover_letter"
                headerAction={
                  <CopyButton
                    text={coverLetterText}
                    iconOnly
                    title="Copiar texto da cover letter"
                    analyticsEvent="resume_cover_letter_copy"
                    analyticsParams={{ event_category: "resume_generator" }}
                  >
                    Copiar texto da cover letter
                  </CopyButton>
                }
              >
                <div className="resume-cover-actions">
                  <fieldset className="resume-cover-models">
                    <legend>Escolha um modelo.</legend>
                    <div className="resume-cover-model-buttons">
                      {coverLetterModels.map((model, index) => (
                        <label key={model.id} className={`resume-cover-model-btn ${data.coverLetterModel === model.id ? "is-selected" : ""}`}>
                          <input
                            type="radio"
                            name="coverLetterModel"
                            checked={data.coverLetterModel === model.id}
                            onChange={() => {
                              trackEvent("resume_cover_letter_model_select", {
                                event_category: "resume_generator",
                                model: model.id,
                              });
                              patch({ coverLetterModel: model.id });
                            }}
                          />
                          <span>{index + 1}. {model.label}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <div className="resume-cover-subject">
                    <strong>Assunto sugerido</strong>
                    <div>
                      <span>{coverLetterSubject}</span>
                      <CopyButton
                        text={coverLetterSubject}
                        iconOnly
                        title="Copiar assunto"
                        analyticsEvent="resume_cover_letter_subject_copy"
                        analyticsParams={{ event_category: "resume_generator" }}
                      >
                        Copiar assunto
                      </CopyButton>
                    </div>
                  </div>
                </div>
              </ResumePreview>
            </div>
          ) : null}
          </div>

          <footer className="resume-nav">
            <button
              type="button"
              className="resume-btn resume-btn-secondary"
              onClick={() => {
                setStep((value) => {
                  const previousStep = Math.max(value - 1, 1);
                  trackEvent("resume_step_previous", {
                    event_category: "resume_generator",
                    from_step: value,
                    to_step: previousStep,
                  });
                  return previousStep;
                });
                setPromptKey("");
              }}
              disabled={step === 1}
            >
              <FiArrowLeft aria-hidden="true" />
              Voltar
            </button>
            {step < TOTAL_STEPS ? (
              <button type="button" className="resume-btn resume-btn-primary" onClick={next} disabled={!canAdvance()}>
                Avançar
                <FiArrowRight aria-hidden="true" />
              </button>
            ) : null}
          </footer>
        </div>
      </div>
    </section>
  );
}

function ListEditor({ label, items, onChange, placeholder }) {
  return (
    <div className="resume-stack">
      {items.map((item, index) => (
        <div className="resume-row" key={index}>
          <Field label={`${label} ${index + 1}`}>
            <input value={item} onChange={(event) => onChange(items.map((value, i) => (i === index ? event.target.value : value)))} placeholder={placeholder} />
          </Field>
          <button type="button" className="resume-icon-btn" onClick={() => onChange(items.filter((_, i) => i !== index))} aria-label={`Remover ${label}`}>
            <FiTrash2 aria-hidden="true" />
          </button>
        </div>
      ))}
      <button type="button" className="resume-btn resume-btn-secondary" onClick={() => onChange([...items, ""])}>
        <FiPlus aria-hidden="true" />
        Adicionar
      </button>
    </div>
  );
}

function ExperienceEditor({ item, applicationType, onChange, onRemove, promptOpen, onPrompt, prompt }) {
  const patch = (next) => onChange({ ...item, ...next });

  return (
    <article className="resume-nested-card">
      <div className="resume-two-cols">
        <Field label="Cargo">
          <input value={item.jobTitle} onChange={(event) => patch({ jobTitle: event.target.value })} />
        </Field>
        <Field label="Empresa">
          <input value={item.company} onChange={(event) => patch({ company: event.target.value })} />
        </Field>
      </div>
      <Field label="Cidade / país">
        <input value={item.location} onChange={(event) => patch({ location: event.target.value })} />
      </Field>
      <div className="resume-three-cols">
        <Field label="Data inicial">
          <input value={item.startDate} onChange={(event) => patch({ startDate: event.target.value })} placeholder="Ex.: Jan 2025" />
        </Field>
        <Field label="Data final">
          <input value={item.endDate} onChange={(event) => patch({ endDate: event.target.value })} placeholder="Ex.: Dec 2025" disabled={item.current} />
        </Field>
        <label className="resume-check">
          <input type="checkbox" checked={item.current} onChange={(event) => patch({ current: event.target.checked, endDate: event.target.checked ? "" : item.endDate })} />
          Emprego atual
        </label>
      </div>
      {applicationType === "professional" ? (
        <Field label="Breve contexto da empresa">
          <input value={item.companyContext} onChange={(event) => patch({ companyContext: event.target.value })} placeholder="Ex.: Global IT services and consulting company." />
        </Field>
      ) : null}
      <Field label="Responsabilidades e conquistas">
        <textarea
          value={(item.bullets || []).join("\n")}
          onChange={(event) => patch({ bullets: [event.target.value] })}
          placeholder="Cole ou escreva aqui todas as responsabilidades, conquistas e observações desta experiência. Pode escrever em português ou inglês e usar o prompt depois."
          rows={7}
        />
      </Field>
      <div className="flex flex-wrap gap-3">
        <button type="button" className="resume-btn resume-btn-secondary" onClick={onPrompt}>Criar prompt para IA</button>
        <button type="button" className="resume-btn resume-btn-danger" onClick={onRemove}><FiTrash2 aria-hidden="true" /> Remover experiência</button>
      </div>
      {promptOpen ? <PromptPanel prompt={prompt} /> : null}
    </article>
  );
}

function EducationEditor({ item, onChange, onRemove }) {
  const patch = (next) => onChange({ ...item, ...next });

  return (
    <article className="resume-nested-card">
      <div className="resume-two-cols">
        <Field label="Curso / qualificação">
          <input value={item.course} onChange={(event) => patch({ course: event.target.value })} />
        </Field>
        <Field label="Instituição">
          <input value={item.institution} onChange={(event) => patch({ institution: event.target.value })} />
        </Field>
      </div>
      <Field label="Localização">
        <input value={item.location} onChange={(event) => patch({ location: event.target.value })} />
      </Field>
      <div className="resume-three-cols">
        <Field label="Data inicial">
          <input value={item.startDate} onChange={(event) => patch({ startDate: event.target.value })} placeholder="Ex.: Sep 2022" />
        </Field>
        <Field label="Data final">
          <input value={item.endDate} onChange={(event) => patch({ endDate: event.target.value })} placeholder="Ex.: Jun 2024" disabled={item.current} />
        </Field>
        <label className="resume-check">
          <input type="checkbox" checked={item.current} onChange={(event) => patch({ current: event.target.checked, endDate: event.target.checked ? "" : item.endDate })} />
          Em andamento
        </label>
      </div>
      <button type="button" className="resume-btn resume-btn-danger" onClick={onRemove}>
        <FiTrash2 aria-hidden="true" />
        Remover formação
      </button>
    </article>
  );
}
