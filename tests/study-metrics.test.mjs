import test from 'node:test';
import assert from 'node:assert/strict';
import { scoreSummary, streaks } from '../src/study-metrics.ts';

test('streak: counts today or up to yesterday, resets on a gap, and tracks the longest run', () => {
  const t = '2026-12-10';
  assert.deepEqual(streaks(['2026-12-08', '2026-12-09', '2026-12-10'], t), {
    current: 3,
    longest: 3,
    todayDone: true,
  });
  assert.deepEqual(streaks(['2026-12-08', '2026-12-09'], t), { current: 2, longest: 2, todayDone: false });
  assert.deepEqual(streaks(['2026-12-07'], t), { current: 0, longest: 1, todayDone: false });
  assert.deepEqual(
    streaks(['2026-11-01', '2026-11-02', '2026-11-03', '2026-11-04', '2026-12-10', '2026-12-10'], t),
    { current: 1, longest: 4, todayDone: true },
  );
  assert.deepEqual(streaks(['2026-02-28', '2026-03-01'], '2026-03-01').current, 2, 'month boundary');
  assert.deepEqual(streaks([], t), { current: 0, longest: 0, todayDone: false });
});

test('score summary excludes ungraded marks from known score', () => {
  assert.deepEqual(scoreSummary([{ score: 1 }, { score: null }, { score: 0.5 }], 3), {
    score: 1.5,
    pending: 1,
    graded: 2,
    percent: 50,
  });
});
