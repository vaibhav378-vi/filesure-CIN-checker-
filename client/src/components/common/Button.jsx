export default function Button({ children, onClick, variant = "primary", disabled = false }) {
  return (
    <button className={`${variant}-button`} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
