const inrFormatter = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });

export function money(value) {
  return inrFormatter.format(value || 0);
}
