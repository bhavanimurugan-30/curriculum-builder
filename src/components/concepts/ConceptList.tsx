
import type { Concept } from "../../types/course";

interface ConceptListProps {
  concepts: Concept[];
  onAddConcept: (conceptId: string) => void;
}

function ConceptList({ concepts, onAddConcept }: ConceptListProps) {
  return (
    <div className="concept-list">
      <h2>Available Concepts</h2>

      {concepts.map((concept) => (
        <div key={concept.id}>
          <h3>{concept.title}</h3>
          <p>{concept.description}</p>

          <button onClick={() => onAddConcept(concept.id)}>
            Add Concept
          </button>
        </div>
      ))}
    </div>
  );
}

export default ConceptList;
