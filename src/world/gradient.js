export const stepsAllowed = 8;
export const targetLoss = .005;
export const startingPoint = 3;

export function descent(rate, steps = stepsAllowed) {
  const values = [startingPoint];
  for (let step = 0; step < steps; step++) {
    const current = values.at(-1);
    values.push(current - rate * 2 * current);
  }
  return values;
}
