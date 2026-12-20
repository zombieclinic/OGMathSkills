import { ComputeEngine } from "@cortex-js/compute-engine";
import { letters } from "./randomGenerators.js";

const ce = new ComputeEngine();

for (const letter of letters) {
  ce.declare(letter, "real");
}

export function validateAnswer(answer, correctAnswer, question) {
  if (answer.trim() === "") {
    return {
      message: "Please enter an answer before submitting.",
      type: "info",
    };
  }

  const student = ce.parse(answer); //converts a mathematical string into a object

  if (!student.isValid) {
    return {
      message: "Please check your mathematical expression.",
      type: "info",
    };
  }

  const letter = question.match(/[a-zA-Z]/)[0];
  const wrongCase =
    letter === letter.toLowerCase()
      ? letter.toUpperCase()
      : letter.toLowerCase();
  if (student.symbols.includes(wrongCase)) {
    return {
      message: `Check your variable. Use ${letter}, not ${wrongCase}.`,
      type: "info",
    };
  }
  const expected = ce.parse(correctAnswer);

  if (student.isSame(expected)) {
    return {
      message: "Correct!",
      type: "success",
    };
  }
  const expandedStudent = ce.box(["Expand", student.json]).evaluate();
  const expandedExpected = ce.box(["Expand", expected.json]).evaluate();

  if (expandedStudent.isSame(expandedExpected)) {
    return {
      message: "Almost there! Try factoring further.",
      type: "warning",
    };
  }

  return {
    message: "Incorrect! Try again.",
    type: "danger",
  };
}
