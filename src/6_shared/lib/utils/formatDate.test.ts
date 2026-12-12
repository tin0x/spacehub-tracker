import { formatDate } from '@shared/lib/utils/formatDate';
import { describe, expect, test } from '@jest/globals';

describe('formatDate', () => {
  const date = '2026-12-12';

  test.each([
    [undefined, 'N/A'],
    ['', 'N/A'],
  ])('returns N/A when date is %s', (dateStr, expected) => {
    expect(formatDate(dateStr)).toBe(expected);
  });

  test.each([
    [date, true, 'Dec 12, 2026, 2:00 AM'],
    [date, undefined, 'Dec 12, 2026'],
  ])('formats date with isTime = %s', (date, isTime, expected) => {
    expect(formatDate(date, isTime)).toBe(expected);
  });
});
