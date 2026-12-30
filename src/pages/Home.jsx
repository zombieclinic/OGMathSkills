import { MathDisplay } from "../components/MathDisplay"

export function Home({ onStartPractice }) {
  return (
    <main className="container py-4">
      <section className="text-center py-5">
        <h1 className="display-4 fw-bold">Welcome to OGMathSkills</h1>

        <p className="lead">
          Build your confidence in mathematics through unlimited
          practice, guided hints, and immediate feedback.
        </p>

        <button
          type="button"
          className="btn btn-success btn-lg"
          onClick={onStartPractice}
        >
          Start Practicing
        </button>
      </section>

      <section className="mb-5">
        <h2>How to Practice</h2>

        <ol>
          <li>Select a math topic.</li>
          <li>Enter your answer in the mathematical input field.</li>
          <li>Submit your answer to receive feedback.</li>
          <li>Use hints if you need additional help.</li>
          <li>Generate a new problem when you are ready.</li>
        </ol>
      </section>

      <section className="mb-5">
        <h2>Entering Mathematical Answers</h2>

        <p>
          Use your physical keyboard or the on-screen mathematical
          keyboard to enter your answers.
        </p>

        <div className="table-responsive">
          <table className="table table-bordered">
            <thead>
              <tr>
                <th scope="col">Operation</th>
                <th scope="col">Type</th>
                <th scope="col">Result</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Exponent</td>
                <td>x^2</td>
                <td><MathDisplay formula="x^2" /></td>
              </tr>

              <tr>
                <td>Fraction</td>
                <td>3/4</td>
                <td><MathDisplay formula="\frac{3}{4}" /></td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          To enter an exponent, press Shift + 6 to type the ^ symbol.
        </p>
      </section>

      <section>
        <h2>Our Mission</h2>

        <p>
          OGMathSkills is a free educational project designed to help
          students strengthen their mathematical skills at their own pace.
        </p>
      </section>
    </main>
  );
}