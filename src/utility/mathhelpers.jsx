

 //step one find GCF
export function findGCF(a, b) {
    // takes to random numbers
    while (b !== 0) {
      // checks if b = 0
      const remainder = a % b;
      a = b;
      b = remainder;
    }
    return a;
  }

  // helper to formate exponents to look pritty
export function formatTerm(number, letter, exponent) {
    if (exponent === 0) {
      return `${number}`;
    }

    const coefficient = number === 1 ? "" : number;
    const power = exponent === 1 ? "" : "^" + exponent;

    return `${coefficient}${letter}${power}`;
  }