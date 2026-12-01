const assert = require("assert");
const { formatPrice } = require("../src/price");
assert.strictEqual(formatPrice(1999), "$19.99");
assert.throws(() => formatPrice(-1));
console.log("price tests passed");
