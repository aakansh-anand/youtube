export const logger = (request, response, next) => {
  console.log(`${request.method}: ${request.url}`);
  next();
};

export const jsonMiddleware = (request, response, next) => {
  response.setHeader("Content-Type", "application/json");
  next();
};
