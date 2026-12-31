import { GCF } from "./Chapter7/GCF";
import { Grouping } from "./Chapter7/Grouping";

export function PracticeBox({ selectedTopic }) {
  return (
    <div className="border border bg-body-tertiary">
      <h2>{selectedTopic}</h2>
      {selectedTopic === "Greatest Common Factor (GCF)" && <GCF />}
      {selectedTopic === "Factoring — Four Terms (Grouping)" && <Grouping />}
    </div>
  );
}
