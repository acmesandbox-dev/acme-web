const http = require("http");
const { formatPrice } = require("./price");

const catalogue = [
  { sku: "WID-001", name: "Standard Widget", cents: 1999 },
  { sku: "WID-002", name: "Deluxe Widget", cents: 4999 },
];

http
  .createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");
    if (req.url === "/healthz") return res.end(JSON.stringify({ status: "ok" }));
    res.end(JSON.stringify(catalogue.map((i) => ({ ...i, price: formatPrice(i.cents) }))));
  })
  .listen(process.env.PORT || 3000);
