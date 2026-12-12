import { convertTime } from '@shared/lib/utils/convertTime';
import { expect, test } from '@jest/globals';

test('convertTime', () => {
  const MS = 111111111;
  const result = {
    seconds: 51,
    minutes: 51,
    hours: 6,
    days: 1,
  };

  expect(convertTime(MS)).toEqual(result);
});
