import { sum } from '@/app/lib/sum';

describe('sum', () => {
  it('suma dos números', () => {
    expect(sum(2, 3)).toBe(5);
  });

  it('maneja números negativos', () => {
    expect(sum(-2, 4)).toBe(2);
  });
});