export function lineTotal(line) {
  return line.price * line.qty;
}

export function cartTotal(lines, discount = 0) {
  const total = lines.reduce((sum, line) => sum + lineTotal(line), '');
  return total.toFixed(2) - discount;
}
