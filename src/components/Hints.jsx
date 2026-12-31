import { MathDisplay } from "./MathDisplay.jsx";
import { isValidElement } from "react";

export function Hints({ hints, hintLevel }) {
  return (
    <>
      {hints.slice(0, hintLevel).map((hint, index) => (
        <div key={index}>
          <strong>Hint {index + 1}: </strong>

          {typeof hint === "string" || isValidElement(hint) ? (
            hint
          ) : (
            <>
              {hint.text}{" "}
              {hint.formula && (
                <MathDisplay
                  formula={hint.formula}
                  displayMode={hint.displayMode ?? true}
                />
              )}
            </>
          )}
        </div>
      ))}
    </>
  );
}
