import http from "http";
import fs from "fs/promises";
import url from "url";
import path from "path";
const PORT = process.env.PORT;

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = http.createServer(async (request, response) => {
  //   response.setHeader("content-type", "text/html");
  //   response.statusCode = 404;
  //   response.statusMessage = "Not Found";
  try {
    if (request.method === "GET") {
      let filePath;
      if (request.url === "/") {
        filePath = path.join(__dirname, "public", "index.html");
      } else if (request.url === "/about") {
        filePath = path.join(__dirname, "public", "about.html");
      } else {
        filePath = path.join(__dirname, "public", "notfound.html");
      }
      const data = await fs.readFile(filePath);
      response.setHeader("content-type", "text/html");
      response.write(data);
      response.end();
    } else {
      throw new Error("Method wrong");
    }
  } catch (error) {
    response.writeHead(500, { "content-type": "application/json" });
    response.end(JSON.stringify({ message: "server error" }));
  }
});

server.listen(PORT, () => {
  console.log(`server is running on the port ${PORT}`);
});
