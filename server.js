const jsonServer = require("json-server");
const server = jsonServer.create();
const router = jsonServer.router("db.json"); // ensure db.json exists here
const middlewares = jsonServer.defaults();

const PORT = process.env.PORT || 3001;

server.use(middlewares);                     // includes CORS by default
server.use(jsonServer.bodyParser);           // parse JSON bodies

// Optional: custom CORS (not required because defaults() enables CORS)
server.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, PATCH, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
  next();
});

server.use(router);                          // mount routes after middleware

server.listen(PORT, '0.0.0.0', () => {
  console.log(`JSON Server is running on port ${PORT}`);
});
