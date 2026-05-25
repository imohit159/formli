const STORAGE_KEY = "formli_respondent_session_id";

export function getOrCreateRespondentSessionId(): string {
  if (typeof window === "undefined") {
    return "";
  }

  const existing = localStorage.getItem(STORAGE_KEY);
  if (existing) {
    return existing;
  }

  const sessionId = crypto.randomUUID();
  localStorage.setItem(STORAGE_KEY, sessionId);
  return sessionId;
}
