import http from "http";
import fs from "fs/promises";
import url from "url";
import path from "path";

// These are very useful when you want to work file paths
const __filename = url.fileURLToPath(import.meta.url); // It takes a file URL and turns into a file path. It is used to get the current file path.
const __dirname = path.dirname(__filename); // It takes a file path and returns the directory name. It is used to get the current directory path.

const PORT = process.env.PORT;
const server = http.createServer(async function (request, response) {
  /* Alternative approach:
    response.setHeader("Content-Type", "text/html");
    response.statusCode = 404;
    */

  // Find request URL and method
  // no parenthesis required in the request.url and request.method because they are properties, not functions.
  console.log(
    "request url: ",
    request.url,
    "\nrequest method: ",
    request.method,
  );

  try {
    if (request.method === "GET") {
      let filePath;
      if (request.url === "/") {
        filePath = path.join(__dirname, "public", "index.html");
      } else if (request.url === "/about") {
        filePath = path.join(__dirname, "public", "about.html");
      } else {
        throw new Error("Page not found");
      }
      const data = await fs.readFile(filePath);
      response.setHeader("Content-Type", "text/html");
      response.write(data);
      response.end();
    } else if (request.method === "POST") {
      response.writeHead(200, "OK", {
        "Content-Type": "application/json",
      });
      response.end(
        JSON.stringify({
          Data: "You're asking data for wrong method, Try GET request",
        }),
      );
    }
  } catch (err) {
    response.writeHead(500, "OK", {
      "Content-Type": "text/plain",
    });
    response.end("Internal Server Error");
  }
}); // It takes a callback func, that will be executed when a request is made to the server.

server.listen(PORT, () => {
  console.log(`Server is running http://localhost:${PORT}`);
});
