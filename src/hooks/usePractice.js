import { useState } from "react";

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
  };
}