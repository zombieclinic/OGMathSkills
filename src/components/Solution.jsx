import { MathDisplay } from "./MathDisplay";

export function Solution({ showSolution, correctAnswer }) {
  if (!showSolution) {
    return null;
  }

  return (
    <div>
      <strong>Correct Answer:</strong>
      <MathDisplay formula={correctAnswer} displayMode={true} />
    </div>
  );
}
