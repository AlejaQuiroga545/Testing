import { average } from '@/app/lib/average';

describe('average', () => {
  it('calcula el promedio correctamente', () => {
    expect(average([2, 4, 6])).toBe(4);
  });

  it('funciona con negativos', () => {
    expect(average([-2, 2])).toBe(0);
  });

  it('lanza error si el array está vacío', () => {
    expect(() => average([])).toThrow('Array vacío');
  });
});