// Price helpers for the fake ACME catalogue.
function formatPrice(cents, currency = "USD") {
  if (!Number.isInteger(cents) || cents < 0) throw new Error("invalid price");
  const symbol = { USD: "$", EUR: "€" }[currency] || currency + " ";
  return symbol + (cents / 100).toFixed(2);
}
module.exports = { formatPrice };
