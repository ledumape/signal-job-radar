import type { Job, UserPreferences } from './job-radar';
export const PROFILE_KEY = 'signal-job-profile'; export const JOBS_KEY = 'signal-job-history';
export function readStored<T>(key: string, fallback: T): T { if (typeof window === 'undefined') return fallback; try { const value = window.localStorage.getItem(key); return value ? JSON.parse(value) as T : fallback; } catch { return fallback; } }
export function savePreferences(value: UserPreferences) { window.localStorage.setItem(PROFILE_KEY, JSON.stringify(value)); }
export function saveJobs(value: Job[]) { window.localStorage.setItem(JOBS_KEY, JSON.stringify(value.slice(0, 100))); }
