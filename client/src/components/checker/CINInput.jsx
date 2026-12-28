import { FileText } from "lucide-react";

export default function CINInput({ value, onChange, disabled }) {
  const count = value.split(/\r?\n/).filter(line => line.trim()).length;

  return (
    <div className="input-card">
      <div className="input-heading">
        <div>
          <h3>Enter company identifiers</h3>
          <p>Paste CINs or LLPINs, one identifier per line.</p>
        </div>
        <span className="input-file-icon"><FileText size={19} /></span>
      </div>

      <textarea
        className="identifier-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder={"L17110MH1973PLC019786\nAAA-1234\nU72900DL2020PTC123456"}
        spellCheck="false"
        aria-label="Enter CIN and LLPIN identifiers"
      />

      <div className="input-footer">
        <span>Supports multiple entries</span>
        <span>{count} {count === 1 ? "entry" : "entries"}</span>
      </div>
    </div>
  );
}
