import { expect, test } from '@jest/globals';
import { convertPageToOffset } from '@shared/lib/utils/convertPageToOffset';

test('convertPageToOffset', () => {
  expect(convertPageToOffset(5, 10)).toBe(40);
});
