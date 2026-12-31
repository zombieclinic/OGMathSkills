import { findGCF } from "./mathhelpers.jsx";


export function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function randomChoices(choices) {
  return choices[randomNumber(0, choices.length - 1)];
}

export function randomChance(percent) {
  return Math.random() * 100 < percent;
}

export const letters = "abcdfghjklmnopqrstuvwxyzABCDFGHJKLMNOPQRSTUVWXYZ"; //no e or i to advoid conflics with compute-engine


export function generateCoefficients(count, min, max, gcfOneChance) {
  const isGcfOne = randomChance(gcfOneChance);

  for (let attempt = 0; attempt < 1000; attempt++) {
    const numbers = [];


    for (let i = 0; i < count; i++) {
      numbers.push(randomNumber(min, max));
    }

    const gcf = numbers.reduce((a, b) => findGCF(a, b));

    if ((gcf === 1) === isGcfOne) {
      return numbers;
    }
  }

  throw new Error("Unable to generate valid coefficients.");
}