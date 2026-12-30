import { GCF } from "./Chapter7/GCF"

export function PracticeBox({selectedTopic}){
    return(
        <div className="border border bg-body-tertiary">
            <h2>{selectedTopic}</h2>
        {selectedTopic === "Greatest Common Factor (GCF)" && <GCF />}
        </div>
    )
}