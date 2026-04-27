import { defaultInputs, computeDecision } from './src/model/DecisionEngine';

const inputs = { ...defaultInputs };
inputs.sv1 = 7;
inputs.ic1 = 7;
const result = computeDecision(inputs);
console.log("Confidence:", result.confidence);
console.log("Scores:", result.utilities);
