
const http = require("http");
const fs = require("fs");
const path = require("path");

const cors = require("cors");
const corsMiddleware = cors();

const server = http.createServer((req, res) => {
  corsMiddleware(req, res, () => {

    if (req.method === "GET" && req.url === "/") {
      const filePath = path.join(__dirname, "index.html");

      fs.readFile(filePath, (err, content) => {
        if (err) {
          res.writeHead(500);
          res.end("AI MAX page could not be loaded");
          return;
        }

        res.writeHead(200, {
          "Content-Type": "text/html"
        });

        res.end(content);
      });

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
          res.writeHead(400);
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
  console.log("AI MAX server running on port " + PORT);
});
