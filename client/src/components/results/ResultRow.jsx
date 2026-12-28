import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import StatusBadge from "./StatusBadge";
import ErrorDetails from "./ErrorDetails";

export default function ResultRow({ item, index }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <tr>
        <td className="row-number">{index + 1}</td>
        <td><span className="identifier-text">{item.input}</span></td>
        <td><span className="type-pill">{item.type}</span></td>
        <td><StatusBadge valid={item.valid} /></td>
        <td>{item.state || item.note ? (item.state || "Not encoded") : "—"}</td>
        <td>{item.incorporationYear || "—"}</td>
        <td>
          <button className="details-button" onClick={() => setExpanded(!expanded)}>
            Details {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </td>
      </tr>
      {expanded && (
        <tr className="expanded-row">
          <td colSpan="7"><ErrorDetails item={item} /></td>
        </tr>
      )}
    </>
  );
}
