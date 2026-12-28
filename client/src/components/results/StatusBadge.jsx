import { CheckCircle2, XCircle } from "lucide-react";

export default function StatusBadge({ valid }) {
  return valid
    ? <span className="status-badge valid"><CheckCircle2 size={14} /> Valid format</span>
    : <span className="status-badge invalid"><XCircle size={14} /> Invalid</span>;
}
