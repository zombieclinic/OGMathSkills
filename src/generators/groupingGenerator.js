import {
  generateCoefficients,
  randomChoices,
  letters,
} from "../utility/randomGenerators.js";


import { formatTerm } from "../utility/mathhelpers.jsx";

export function generateGrouping({ min = 1, max = 10 } = {}) {
  const [a, b] = generateCoefficients(2, min, max, 100);
  const [c, d] = generateCoefficients(2, min, max, 100);

  const letter = randomChoices(letters);

  const numb1 = a * c;
  const numb2 = b * c;
  const numb3 = a * d;
  const numb4 = b * d;

  const term1 = formatTerm(numb1, letter, 3);
  const term2 = formatTerm(numb2, letter, 2);
  const term3 = formatTerm(numb3, letter, 1);
  const term4 = formatTerm(numb4, letter, 0);

  const question = `${term1}+${term2}+${term3}+${term4}`;

  const factor1 = `${formatTerm(a, letter, 1)}+${b}`;
  const factor2 = `${formatTerm(c, letter, 2)}+${d}`;

  const correctAnswer = `(${factor1})(${factor2})`;

  const hints = [
    {
      text: "Group the terms into pairs.",
      formula: `(${term1}+${term2})+(${term3}+${term4})`,
    },
    {
      text: "Find the GCF of each group.",
    },
    {
      text: "Factor out the GCF from each group.",
      formula: `${formatTerm(c, letter, 2)}(${factor1})+${d}(${factor1})`,
    },
    {
      text: "Factor out the common binomial.",
      formula: factor1,
      displayMode: false,
    },
  ];
  return {
    question,
    correctAnswer,
    hints,
  };
}
