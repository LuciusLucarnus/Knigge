import { downloadText } from './download';
import { Prefs, SCHEMA_VERSION, sanitizePrefs } from './storage';

export const BACKUP_APP = 'knigge';

export type BackupRead = { ok: true; prefs: Prefs } | { ok: false; reason: 'json' | 'format' };

// A backup holds every pref: boxes, answers, rounds, favourites, settings.
export function makeBackup(prefs: Prefs, now: number): string {
  return JSON.stringify(
    { app: BACKUP_APP, schema: SCHEMA_VERSION, exportedAt: new Date(now).toISOString(), prefs },
    null,
    2,
  );
}

// Reads a backup file. Old backups without boxes or other new fields load with defaults.
export function parseBackup(text: string): BackupRead {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return { ok: false, reason: 'json' };
  }
  if (typeof data !== 'object' || data === null || Array.isArray(data)) return { ok: false, reason: 'format' };
  const d = data as Record<string, unknown>;
  if (d.app !== BACKUP_APP || typeof d.prefs !== 'object' || d.prefs === null || Array.isArray(d.prefs)) {
    return { ok: false, reason: 'format' };
  }
  return { ok: true, prefs: sanitizePrefs(d.prefs) };
}

export function exportBackup(prefs: Prefs, now: number, filename: string): boolean {
  return downloadText(filename, makeBackup(prefs, now));
}
