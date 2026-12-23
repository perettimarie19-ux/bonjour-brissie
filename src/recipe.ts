// Server-side helpers that turn plain recipe text into interactive markup.
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Wraps durations ("30 to 35 minutes", "1 hour") in timer buttons. Skips anything over 4 hours. */
export function withTimers(step: string, stepNo: number) {
  return esc(step).replace(/(\d+(?:\.\d+)?)(?:\s*to\s*(\d+(?:\.\d+)?))?\s*(minutes?|hours?)/g, (m, a, _b, unit) => {
    const seconds = Math.round(Number(a) * (unit.startsWith('hour') ? 3600 : 60));
    if (seconds > 4 * 3600) return m;
    return `<button type="button" class="timer-btn" data-timer="${seconds}" data-label="Step ${stepNo}" aria-label="Start a ${m} timer">${m}</button>`;
  });
}

/** Wraps the leading quantity of an ingredient so it can be scaled. */
export function withQty(ingredient: string) {
  const m = ingredient.match(/^((?:about\s+)?)(\d+(?:\.\d+)?)(.*)$/i);
  if (!m) return esc(ingredient);
  return `${esc(m[1])}<span class="qty" data-base="${m[2]}">${m[2]}</span>${esc(m[3])}`;
}

export const baseServings = (s: string) => Number(s.match(/\d+/)?.[0] ?? 4);
