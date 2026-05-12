const http = require("http");

const conversionRates = {
  usd: 1500,
  eur: 1700,
  cny: 2000,
};

const server = http.createServer((req, res) => {
  // Modern URL parser
  const parsedUrl = new URL(req.url, `http://${req.headers.host}`);

  // Route: GET /convert
  if (req.method === "GET" && parsedUrl.pathname === "/convert") {
    // Get query parameters
    const amount = parsedUrl.searchParams.get("amount");
    const currency = parsedUrl.searchParams.get("currency");

    // Validate amount
    if (!amount) {
      res.writeHead(400, { "Content-Type": "application/json" });

      return res.end(
        JSON.stringify({
          error: "Amount is required",
        })
      );
    }

    // Validate currency
    if (!currency) {
      res.writeHead(400, { "Content-Type": "application/json" });

      return res.end(
        JSON.stringify({
          error: "Currency is required",
        })
      );
    }

    // Convert amount to number
    const numericAmount = Number(amount);

    // Check if amount is a valid number
    if (isNaN(numericAmount)) {
      res.writeHead(400, { "Content-Type": "application/json" });

      return res.end(
        JSON.stringify({
          error: "Invalid amount",
        })
      );
    }

    // Check supported currency
    if (!conversionRates[currency]) {
      res.writeHead(400, { "Content-Type": "application/json" });

      return res.end(
        JSON.stringify({
          error: "Unsupported currency",
        })
      );
    }

    // Convert currency to RWF
    const convertedAmount =
      numericAmount * conversionRates[currency];

    // Success response
    res.writeHead(200, { "Content-Type": "application/json" });

    return res.end(
      JSON.stringify({
        input: {
          amount: numericAmount,
          currency,
        },
        convertedAmount,
        unit: "RWF",
      })
    );
  }

  // Route not found
  res.writeHead(404, { "Content-Type": "application/json" });

  res.end(
    JSON.stringify({
      error: "Route not found",
    })
  );
});

// Start server
server.listen(2000, () => {
  console.log("Server running at http://localhost:2000");
});