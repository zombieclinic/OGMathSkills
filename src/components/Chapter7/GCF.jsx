import { MathDisplay } from "../MathDisplay.jsx";
import { MathInput } from "../MathInput.jsx";
import { findGCF, formatTerm } from "../../utility/mathhelpers.jsx";
import {
  randomNumber,
  randomChoices,
  randomChance,
  letters,
} from "../../utility/randomGenerators.js";
import { validateAnswer } from "../../utility/answerValidation.js";
import { PracticeControls } from "../PracticeControls.jsx";
import { Feedback } from "../Feedback.jsx";
import { Hints } from "../Hints.jsx";
import { Solution } from "../Solution.jsx";
import { usePractice } from "../../hooks/usePractice.js";

export function GCF() {
  const {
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
  } = usePractice({
    initialQuestion: "24x^4+36x^2",
    initialAnswer: "12x^2(2x^2+3)",
    initialCorrectAnswer: "12x^2(2x^2+3)",
    initialHintLevel: 3,
    initialHints: [
      "Find the greatest common factor of 24 and 36.",
      "Find the smallest exponent between 4 and 2.",
      <div>
        Divide both terms by the GCF, which is <MathDisplay formula="12x^2" />.
        <MathDisplay
          formula={String.raw`12x^2\left(\frac{24x^4}{12x^2}+\frac{36x^2}{12x^2}\right)`}
          displayMode={true}
        />
      </div>,
    ],
  });
  // This is the meat and potatos generates a math ?
  function generateQuestion() {
    const gcfOneChance = 20; // Generates the chance of the gcf being 1
    const isGcfOne = randomChance(gcfOneChance); // takes the percent * by a random num between 0 and 1

    const letter = randomChoices(letters); //first takes a random num between 0 and 1 * by letters .length and rounds down

    let numb1;
    let numb2;

    do {
      numb1 = randomNumber(1, 100); //random num between 0 1 * 100 rounds down +1
      numb2 = randomNumber(1, 100); //random num between 0 1 * 100 rounds down +1
    } while ((findGCF(numb1, numb2) === 1) !== isGcfOne);

    const exp1 = randomNumber(1, 5);
    let exp2;

    do {
      exp2 = randomNumber(1, 5);
    } while (exp1 === exp2);

    const operator = randomChoices("+-");

    const gcfNumber = findGCF(numb1, numb2);
    const gcfExponent = Math.min(exp1, exp2);

    const newNumb1 = numb1 / gcfNumber;
    const newNumb2 = numb2 / gcfNumber;
    const newExp1 = exp1 - gcfExponent;
    const newExp2 = exp2 - gcfExponent;

    const gcf = formatTerm(gcfNumber, letter, gcfExponent);
    const term1 = formatTerm(newNumb1, letter, newExp1);
    const term2 = formatTerm(newNumb2, letter, newExp2);

    setCorrectAnswer(`${gcf}(${term1}${operator}${term2})`);
    const hintFormula = String.raw`
  ${gcf}\left(
    \frac{${formatTerm(numb1, letter, exp1)}}{${gcf}}
    ${operator}
    \frac{${formatTerm(numb2, letter, exp2)}}{${gcf}}
  \right)`;
    setHints([
      `Find the greatest common factor of ${numb1} and ${numb2}.`,
      `Find the smallest exponent between ${exp1} and ${exp2}.`,
      <div>
        Divide both terms by the GCF, which is <MathDisplay formula={gcf} />.
        <MathDisplay formula={hintFormula} displayMode={true} />
      </div>,
    ]);

    setHintLevel(0);

    const problem = `${formatTerm(numb1, letter, exp1)} ${operator} ${formatTerm(numb2, letter, exp2)}`;

    setQuestion(problem);
    setAnswer("");
    setFeedback("");
    setShowSolution(false);
  }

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

  return (
    <div>
      <h3>Factor the expression by taking out the greatest common factor (GCF).:</h3>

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
