// Price helpers for the fake ACME catalogue.
function formatPrice(cents) {
  if (!Number.isInteger(cents) || cents < 0) throw new Error("invalid price");
  return "$" + (cents / 100).toFixed(2);
}
module.exports = { formatPrice };
