import "mathlive";
import "mathlive/fonts.css";
import { useRef } from "react";

export function MathInput({ value, onChange }) {
  const  mathField = useRef(null);

  function insertExponent(){
    mathField.current.focus();
    mathField.current.executeCommand("moveToSuperscript");
   
  }

  return (
    <div>
      <math-field
        ref={mathField}
        className="form-control fs-3"
        aria-label="Your Answer"
        value={value}
        onInput={(event) => onChange(event.target.getValue("latex"))}
      />
      <button
        type="button"
        className="btn btn-outline-secondary mt-2"
        aria-label="Insert exponent"
         onClick={insertExponent}
      >^</button>
    </div>
  );
}
