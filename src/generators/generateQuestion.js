import { generateGrouping } from "./groupingGenerator.js";


const generators = {
  grouping: generateGrouping,
};


export function generateQuestion(section, options = {}) {
    if (!Object.hasOwn(generators, section)) {
        throw new Error (`Unknown math section: ${section}`);
    }

    return generators[section](options);
}