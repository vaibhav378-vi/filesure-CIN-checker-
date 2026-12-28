export function formatInput(value) {
  return value
    .split(/\r?\n/)
    .map(item => item.trim().toUpperCase())
    .filter(Boolean);
}
