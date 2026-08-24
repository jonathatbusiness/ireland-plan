export const RESUME_STORAGE_KEY = "plano_irlanda_resume_draft";
export const RESUME_STEP_KEY = "plano_irlanda_resume_step";

export function loadResumeDraft(defaultData) {
  if (typeof window === "undefined") {
    return defaultData;
  }

  try {
    const stored = window.localStorage.getItem(RESUME_STORAGE_KEY);
    return stored ? { ...defaultData, ...JSON.parse(stored) } : defaultData;
  } catch {
    return defaultData;
  }
}

export function saveResumeDraft(data) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(RESUME_STORAGE_KEY, JSON.stringify(data));
}

export function loadResumeStep(defaultStep = 1) {
  if (typeof window === "undefined") {
    return defaultStep;
  }

  const stored = Number(window.localStorage.getItem(RESUME_STEP_KEY));
  return Number.isInteger(stored) && stored > 0 ? stored : defaultStep;
}

export function saveResumeStep(step) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(RESUME_STEP_KEY, String(step));
}

export function clearResumeDraft() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(RESUME_STORAGE_KEY);
  window.localStorage.removeItem(RESUME_STEP_KEY);
}
