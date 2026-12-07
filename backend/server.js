const jsonServer = require("json-server");
const path = require("node:path");

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, "db.json"));
const middlewares = jsonServer.defaults();
const port = process.env.PORT || 3001;

server.use(middlewares);
server.use(router);
server.listen(port, "0.0.0.0", () => {
  console.log(`Notes API listening on port ${port}`);
});
