export function Hints({ hints, hintLevel }) {
  return (
    <>
      {hints.slice(0, hintLevel).map((hint, index) => (
        <div key={index}>
          Hint {index + 1}: {hint}
        </div>
      ))}
    </>
  );
}
