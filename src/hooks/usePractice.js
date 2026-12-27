import { useState } from "react";
import { validateAnswer } from "../utility/answerValidation.js";

export function usePractice({
  initialQuestion = "",
  initialAnswer = "",
  initialCorrectAnswer = "",
  initialHints = [],
  initialHintLevel = 0,
} = {}) {
  // Problem states
  const [question, setQuestion] = useState(initialQuestion);
  const [answer, setAnswer] = useState(initialAnswer);
  const [correctAnswer, setCorrectAnswer] = useState(initialCorrectAnswer);

  // Feedback states
  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState("");

  // Hint states
  const [hints, setHints] = useState(initialHints);
  const [hintLevel, setHintLevel] = useState(initialHintLevel);

  // Solution state
  const [showSolution, setShowSolution] = useState(false);

  function checkAnswer() {
    const result = validateAnswer(answer, correctAnswer, question);

    setFeedback(result.message);
    setFeedbackType(result.type);
  }

  function showHint() {
    if (hintLevel < hints.length) {
      setHintLevel(hintLevel + 1);
    }
  }

  function resetPractice() {
    setAnswer("");
    setFeedback("");
    setFeedbackType("");
    setHintLevel(0);
    setShowSolution(false);
  }

  return {
    question,
    setQuestion,
    answer,
    setAnswer,
    correctAnswer,
    setCorrectAnswer,
    feedback,
    setFeedback,
    feedbackType,
    setFeedbackType,
    hints,
    setHints,
    hintLevel,
    setHintLevel,
    showSolution,
    setShowSolution,
    checkAnswer,
    showHint,
    resetPractice,
  };
}
