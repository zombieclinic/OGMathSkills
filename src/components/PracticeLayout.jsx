import { MathDisplay } from "./MathDisplay.jsx";
import { MathInput } from "./MathInput.jsx";
import { PracticeControls } from "./PracticeControls.jsx";
import { Feedback } from "./Feedback.jsx";
import { Hints } from "./Hints.jsx";
import { Solution } from "./Solution.jsx";

export function PracticeLayout({
  title,
  question,
  answer,
  setAnswer,
  correctAnswer,
  feedback,
  feedbackType,
  hints,
  hintLevel,
  showSolution,
  setShowSolution,
  checkAnswer,
  showHint,
  generateQuestion,
}) {
  return (
    <div>
      <h3>
        {title}
      </h3>

      <div>
        <MathDisplay formula={question} displayMode={true} />
        <form
          onSubmit={(event) => {
            event.preventDefault();
            checkAnswer();
          }}
        >
          <div className="mb-3">
            <label htmlFor="answerInput" className="form-label">
              Your Answer
            </label>

            <MathInput value={answer} onChange={setAnswer} />
          </div>
          <Feedback feedback={feedback} feedbackType={feedbackType} />
          <Hints hints={hints} hintLevel={hintLevel} />
          <Solution showSolution={showSolution} correctAnswer={correctAnswer} />
          <PracticeControls
            onNewProblem={generateQuestion}
            onHint={showHint}
            onShowAnswer={() => setShowSolution(true)}
            hintsDisabled={hintLevel >= hints.length}
          />
        </form>
      </div>
    </div>
  );
}
