export default function InputCounter({ value }) {
  const total = value.split(/\r?\n/).filter(item => item.trim()).length;
  return <span className="input-counter">{total} identifiers</span>;
}
