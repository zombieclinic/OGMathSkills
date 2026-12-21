export function PracticeControls({
  onNewProblem,
  onHint,
  onShowAnswer,
  hintsDisabled,
}) {
  return (
    <div
      className="d-flex flex-wrap gap-2"
      role="group"
      aria-label="Practice controls"
    >
      <button type="submit" className="btn btn-primary">
        Submit
      </button>
      <button
        type="button"
        className="btn btn-primary"
        onClick={onNewProblem}
      >
        New Problem
      </button>
      <button
        type="button"
        className="btn btn-primary"
        onClick={onHint}
        disabled={hintsDisabled}
      >
        Hint
      </button>
      <button
        type="button"
        className="btn btn-primary"
        onClick={onShowAnswer}
      >
        Show Answer
      </button>
    </div>
  );
}
