// validate.ts — the house gate, re-checked before anything is written.
//
// The gate accepts UTF-8 text of 1 to 140 characters that is not only
// whitespace. Anything outside that range is refused loudly instead of
// being silently trimmed, because a trimmed joke is a different joke.

export const GATE_MIN = 1;
export const GATE_MAX = 140;

export function gateCheck(text: string): { ok: boolean; reason: string } {
  const chars = [...text].length;
  if (chars < GATE_MIN) return { ok: false, reason: "empty entry" };
  if (chars > GATE_MAX) {
    return { ok: false, reason: `entry is ${chars} chars, gate allows ${GATE_MAX}` };
  }
  if (text.trim().length === 0) return { ok: false, reason: "only whitespace" };
  if (text.includes("\n")) return { ok: false, reason: "must be a single line" };
  return { ok: true, reason: `valid, ${chars} chars` };
}
