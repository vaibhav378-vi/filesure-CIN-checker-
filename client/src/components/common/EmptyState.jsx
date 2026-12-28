import { FileSearch } from "lucide-react";

export default function EmptyState() {
  return (
    <div className="empty-state">
      <div className="empty-icon"><FileSearch size={30} /></div>
      <h3>Your results will appear here</h3>
      <p>Enter one or more CINs or LLPINs above and select Validate identifiers.</p>
    </div>
  );
}
