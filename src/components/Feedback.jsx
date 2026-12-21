export function Feedback({ feedback, feedbackType }) {
  if (!feedback) {
    return null;
  }

  return (
    <div className={`alert alert-${feedbackType}`} role="alert">
      {feedback}
    </div>
  );
}
