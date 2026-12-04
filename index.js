const http = require("http");
const cors = require("cors");

const corsMiddleware = cors();

const server = http.createServer((req, res) => {
  corsMiddleware(req, res, () => {

    if (req.method === "GET" && req.url === "/") {
      res.writeHead(200, {
        "Content-Type": "application/json"
      });

      res.end(JSON.stringify({
        message: "AI MAX Backend is Working!",
        status: "Success"
      }));
      return;
    }

    if (req.method === "POST" && req.url === "/generate") {
      let body = "";

      req.on("data", chunk => {
        body += chunk;
      });

      req.on("end", () => {
        let data = {};

        try {
          data = JSON.parse(body);
        } catch (error) {
          res.writeHead(400, {
            "Content-Type": "application/json"
          });
          res.end(JSON.stringify({ error: "Invalid JSON" }));
          return;
        }

        res.writeHead(200, {
          "Content-Type": "application/json"
        });

        res.end(JSON.stringify({
          success: true,
          topic: data.topic || "",
          message: "AI MAX received your topic!"
        }));
      });

      return;
    }

    res.writeHead(404);
    res.end("Not Found");
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`AI MAX server running on port ${PORT}`);
});
