import { createServer } from "http";
import { jsonMiddleware, logger } from "./middlewares.js";
import {
  getUserByIdHandler,
  getUsersHandler,
  createUserHandler,
  notFoundHandler,
} from "./controllers.js";

export const users = [
  { id: 1, name: "John Doe" },
  { id: 2, name: "Jane Doe" },
  { id: 3, name: "Jim Doe" },
];

const server = createServer(function (request, response) {
  logger(request, response, () => {
    jsonMiddleware(request, response, () => {
      if (request.url === "/api/users" && request.method === "GET") {
        getUsersHandler(request, response);
      } else if (
        request.url.match(/\/api\/users\/([0-9]+)/) &&
        request.method === "GET"
      ) {
        getUserByIdHandler(request, response);
      } else if (
        request.url === "/api/users/create" &&
        request.method === "POST"
      ) {
        createUserHandler(request, response);
      } else {
        notFoundHandler(request, response);
      }
    });
  });
});

const PORT = process.env.PORT;
server.listen(PORT, () => {
  console.log(`Server is running http://localhost:${PORT}`);
});
