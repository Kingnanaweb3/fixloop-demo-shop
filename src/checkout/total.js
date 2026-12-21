export function lineTotal(line) {
  return line.price * line.qty;
}

export function cartTotal(lines, discount = 0) {
  const total = lines.reduce((sum, line) => sum + lineTotal(line), 0);
  return Math.round((total - discount) * 100) / 100;
}
