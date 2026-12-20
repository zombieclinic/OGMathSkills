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
