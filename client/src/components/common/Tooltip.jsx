export default function Tooltip({ text, children }) {
  return <span className="tooltip" data-tooltip={text}>{children}</span>;
}
