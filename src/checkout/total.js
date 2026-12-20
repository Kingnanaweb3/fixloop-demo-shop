export function lineTotal(line) {
  return line.price * line.qty;
}

export function cartTotal(lines) {
  const total = lines.reduce((sum, line) => sum + lineTotal(line), 0);
  return Math.round(total * 100) / 100;
}
