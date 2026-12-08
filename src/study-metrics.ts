export const localDay = (date = new Date()) =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Damascus',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);

const dayNumber = (day: string) => Math.round(Date.parse(`${day}T12:00:00Z`) / 86400000);
/** Current streak counts today, or ends yesterday when today has no activity yet; longest is the best run. */
export function streaks(days: string[], today = localDay()) {
  const nums = [...new Set(days.map(dayNumber))].sort((a, b) => a - b);
  let longest = 0,
    run = 0,
    prev = NaN;
  for (const n of nums) {
    run = n === prev + 1 ? run + 1 : 1;
    longest = Math.max(longest, run);
    prev = n;
  }
  const set = new Set(nums),
    t = dayNumber(today);
  let cursor = set.has(t) ? t : t - 1,
    current = 0;
  while (set.has(cursor)) {
    current++;
    cursor--;
  }
  return { current, longest, todayDone: set.has(t) };
}

export function scoreSummary(answers: Array<{ score: number | null }>, total: number) {
  const pending = answers.filter((x) => x.score === null).length;
  const score = answers.reduce((sum, a) => sum + (a.score ?? 0), 0);
  return { score, pending, graded: answers.length - pending, percent: total ? Math.round((score / total) * 100) : 0 };
}
