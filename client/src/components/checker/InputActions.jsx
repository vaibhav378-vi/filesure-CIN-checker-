import { ClipboardPaste, Trash2 } from "lucide-react";

export default function InputActions({ onPaste, onClear, disabled }) {
  return (
    <div className="input-actions">
      <button className="secondary-button" onClick={onPaste} disabled={disabled}>
        <ClipboardPaste size={16} /> Paste
      </button>
      <button className="text-button" onClick={onClear} disabled={disabled}>
        <Trash2 size={16} /> Clear all
      </button>
    </div>
  );
}
