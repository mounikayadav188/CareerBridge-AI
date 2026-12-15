import type { AttemptRecord } from '../types/interview';

const STORAGE_KEY = 'careerbridge_ai_attempts_v1';
const ROLE_KEY = 'careerbridge_ai_target_role_v1';

export function loadAttempts(): AttemptRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveAttempts(attempts: AttemptRecord[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(attempts));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function appendAttempt(attempt: AttemptRecord): AttemptRecord[] {
  const current = loadAttempts();
  const updated = [attempt, ...current];
  saveAttempts(updated);
  return updated;
}

export function clearAllAttempts(): AttemptRecord[] {
  saveAttempts([]);
  return [];
}

export function loadTargetRole(): string {
  try {
    return localStorage.getItem(ROLE_KEY) || 'Software Engineering Intern';
  } catch {
    return 'Software Engineering Intern';
  }
}

export function saveTargetRole(role: string): void {
  try {
    localStorage.setItem(ROLE_KEY, role);
  } catch {
    // Ignore storage quota errors
  }
}
