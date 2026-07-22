import { users } from "./api-server.js";

export const getUsersHandler = (request, response) => {
  response.write(JSON.stringify(users));
  response.end();
};

export const getUserByIdHandler = (request, response) => {
  let id = request.url.split("/")[3];
  const user = users.find((usr) => usr.id === parseInt(id));
  if (!user) {
    response.statusCode = 404;
    response.write(JSON.stringify({ error: "User Not Found" }));
    response.end();
    return;
  }
  response.write(JSON.stringify(user));
  response.end();
};

export const createUserHandler = (request, response) => {
  let body;
  // Start listening to the data event to receive the request body
  request.on("data", (chunk) => {
    body += chunk.toString();
  });
  // Stop listening when the end event is emitted, indicating that the entire request body has been received
  request.on("end", () => {
    const newUser = JSON.parse(body);
    users.push(newUser);
    response.statusCode = 201; // 201 is used when something is created successfully.
    response.write(JSON.stringify(newUser));
    response.end();
  });
};

export const notFoundHandler = (request, response) => {
  response.statusCode = 404;
  response.write(JSON.stringify({ error: "Not Found" }));
  response.end();
};
