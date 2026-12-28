import { Files, CheckCircle2, XCircle, Percent } from "lucide-react";

export default function SummaryCards({ summary }) {
  const cards = [
    { label: "Total identifiers", value: summary.total, icon: Files, type: "blue" },
    { label: "Valid formats", value: summary.valid, icon: CheckCircle2, type: "green" },
    { label: "Invalid formats", value: summary.invalid, icon: XCircle, type: "red" },
    { label: "Success rate", value: `${summary.total ? Math.round(summary.valid / summary.total * 100) : 0}%`, icon: Percent, type: "purple" }
  ];

  return (
    <div className="summary-grid">
      {cards.map(card => (
        <div className="summary-card" key={card.label}>
          <div className={`summary-icon ${card.type}`}><card.icon size={20} /></div>
          <div>
            <p>{card.label}</p>
            <h3>{card.value}</h3>
          </div>
        </div>
      ))}
    </div>
  );
}
