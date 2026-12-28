export default function ConfirmDialog({ open, onConfirm, onCancel }) {
  if (!open) return null;

  return (
    <div className="dialog-backdrop">
      <div className="dialog-card">
        <h3>Clear all entries?</h3>
        <p>This will remove the current input and validation results.</p>
        <div className="dialog-actions">
          <button className="secondary-button" onClick={onCancel}>Cancel</button>
          <button className="danger-button" onClick={onConfirm}>Clear all</button>
        </div>
      </div>
    </div>
  );
}
