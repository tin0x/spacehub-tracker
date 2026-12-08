import { convertPageToOffset } from '@shared/lib/utils/convertPageToOffset';
import { expect, test } from 'vitest';

test('convertPageToOffset', () => {
  expect(convertPageToOffset(5, 10)).toBe(40);
});
