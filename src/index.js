const http = require("http");
const { getUsers } = require("./modules/users");

const HOST = "127.0.0.1";
const PORT = process.env.PORT || 3003;

function sendText(res, status, text) {
  res.writeHead(status, { "Content-Type": "text/plain; charset=utf-8" });
  res.end(text);
}

function sendJson(res, status, json) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(json);
}

function sendEmpty(res) {
  res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("");
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${HOST}`);
    const params = url.searchParams;
    const keys = [...params.keys()];

    if (keys.length === 0) {
      return sendText(res, 200, "Hello, World!");
    }

    if (keys.length === 1 && params.has("hello")) {
      const name = params.get("hello");
      if (name) {
        return sendText(res, 200, `Hello, ${name}.`);
      }
      return sendText(res, 400, "Enter a name");
    }

    if (keys.length === 1 && params.has("users")) {
      const users = await getUsers();
      return sendJson(res, 200, users);
    }

    return sendEmpty(res);
  } catch {
    return sendEmpty(res);
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Server started on http://${HOST}:${PORT}`);
});
