import { MathDisplay } from "../MathDisplay";
import { PracticeLayout } from "../PracticeLayout";
import { usePractice } from "../../hooks/usePractice";
import { generateQuestion } from "../../generators/generateQuestion.js";

export function Grouping() {
  const {
    question,
    setQuestion,
    answer,
    setAnswer,
    correctAnswer,
    setCorrectAnswer,
    feedback,
    feedbackType,
    hints,
    setHints,
    hintLevel,
    showSolution,
    setShowSolution,
    checkAnswer,
    showHint,
    resetPractice,
  } = usePractice({
    initialQuestion: "6x^3+9x^2+4x+6",
    initialAnswer: "(3x^2+2)(2x+3)",
    initialCorrectAnswer: "(3x^2+2)(2x+3)",
    initialHintLevel: 4,
    initialHints: [
      "Group the terms into pairs.",
      "Find the GCF of each group.",
      <div>
        Factor out the GCF from each group{" "}
        <MathDisplay formula="3x^2(2x+3)+2(2x+3)" displayMode={true} />
      </div>,
      <div>
        Factor out the common binomial <MathDisplay formula="2x+3" />
      </div>,
    ],
  });

  function handleNewProblem() {
    const problem = generateQuestion("grouping", { min: 1, max: 10 });

    setQuestion(problem.question);
    setCorrectAnswer(problem.correctAnswer);
    setHints(problem.hints);
    resetPractice();
  }

  return (
    <PracticeLayout
      title="Factor the expression by grouping:"
      question={question}
      answer={answer}
      setAnswer={setAnswer}
      correctAnswer={correctAnswer}
      feedback={feedback}
      feedbackType={feedbackType}
      hints={hints}
      hintLevel={hintLevel}
      showSolution={showSolution}
      setShowSolution={setShowSolution}
      checkAnswer={checkAnswer}
      showHint={showHint}
      generateQuestion={handleNewProblem}
    />
  );
}
