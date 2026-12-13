/**
 * Appends form submissions to the church's Google Sheet.
 *
 * The sheet runs a small Google Apps Script web app (see
 * `docs/google-sheets-script.gs` at the repo root for the script and setup steps). This
 * module POSTs one row to it; the script writes the row to the named tab,
 * creating the tab and its header row the first time.
 *
 * Configuration (server-only env vars, e.g. in `.env.local` and on the host):
 *   GOOGLE_SHEETS_WEBHOOK_URL    the web app URL ending in /exec
 *   GOOGLE_SHEETS_WEBHOOK_SECRET must match SECRET in the Apps Script
 */

export type SheetRow = Record<string, string>;

const MAX_CELL_LENGTH = 5000;

/** Turn any submitted value into a safe spreadsheet cell. */
export function cell(value: unknown): string {
  let text: string;
  if (value == null) text = "";
  else if (Array.isArray(value)) text = value.map(String).join(", ");
  else text = String(value);
  text = text.trim().slice(0, MAX_CELL_LENGTH);
  // Stop a visitor's input being run as a spreadsheet formula.
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return text;
}

export function isSheetsConfigured(): boolean {
  return Boolean(
    process.env.GOOGLE_SHEETS_WEBHOOK_URL &&
      process.env.GOOGLE_SHEETS_WEBHOOK_SECRET
  );
}

/** Append a row to `tab`. Resolves true only when the sheet confirms it. */
export async function appendToSheet(tab: string, row: SheetRow): Promise<boolean> {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  const secret = process.env.GOOGLE_SHEETS_WEBHOOK_SECRET;
  if (!url || !secret) {
    console.error(`[sheets] Not configured; "${tab}" submission was not saved.`);
    return false;
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      // text/plain avoids Apps Script's CORS/preflight quirks; the body is JSON.
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        secret,
        tab,
        row: { Submitted: new Date().toISOString(), ...row },
      }),
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) {
      console.error(`[sheets] HTTP ${res.status} saving "${tab}" submission.`);
      return false;
    }
    const body = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!body?.ok) {
      console.error(`[sheets] Script rejected "${tab}" submission:`, body?.error ?? "no response");
      return false;
    }
    return true;
  } catch (err) {
    console.error(`[sheets] Failed to save "${tab}" submission:`, err);
    return false;
  }
}
