export const average = (numbers: number[]): number => {
  if (numbers.length === 0) throw new Error('Array vacío');

  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
  }

  return total / numbers.length;
};