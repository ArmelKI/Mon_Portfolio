export const samples = [[-1, -1, 0], [-1, 1, 1], [1, -1, 1], [1, 1, 0]];

const sigmoid = score => 1 / (1 + Math.exp(-score));
const hiddenValues = (network, x, y) => network.units.map(([a, b, bias]) => Math.tanh(a * x + b * y + bias));

export function probability(network, x, y) {
  const inputs = network.units.length ? hiddenValues(network, x, y) : [x, y];
  return sigmoid(inputs.reduce((sum, input, index) => sum + input * network.output[index], network.bias));
}

function train(network) {
  const inputsGradient = network.units.map(() => [0, 0, 0]);
  const outputGradient = network.output.map(() => 0);
  let biasGradient = 0;
  for (const [x, y, target] of samples) {
    const inputs = network.units.length ? hiddenValues(network, x, y) : [x, y];
    const predicted = sigmoid(inputs.reduce((sum, value, index) => sum + value * network.output[index], network.bias));
    const error = predicted - target;
    biasGradient += error;
    inputs.forEach((value, index) => { outputGradient[index] += value * error; });
    network.units.forEach((_, index) => {
      const chain = error * network.output[index] * (1 - inputs[index] ** 2);
      inputsGradient[index][0] += chain * x;
      inputsGradient[index][1] += chain * y;
      inputsGradient[index][2] += chain;
    });
  }
  const step = .27 / samples.length;
  return {
    units: network.units.map((unit, index) => unit.map((weight, input) => weight - step * inputsGradient[index][input])),
    output: network.output.map((weight, index) => weight - step * outputGradient[index]),
    bias: network.bias - step * biasGradient,
  };
}

export function trainingFrames(hidden) {
  let network = hidden
    ? { units: [[.3, .46, .22], [-.33, -.43, .18], [.54, -.4, -.28], [-.4, .45, -.18]], output: [.4, .3, -.4, -.3], bias: .05 }
    : { units: [], output: [.45, -.2], bias: .1 };
  const frames = [];
  for (let iteration = 0; iteration <= 900; iteration++) {
    if (iteration % 9 === 0) {
      const guesses = samples.map(([x, y]) => probability(network, x, y));
      const loss = guesses.reduce((sum, guess, index) => sum - Math.log(samples[index][2] ? guess : 1 - guess), 0) / samples.length;
      frames.push({ iteration, network, guesses, loss });
    }
    if (iteration < 900) network = train(network);
  }
  return frames;
}
