// server.js
const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('db.json'); // <-- Your db.json file
const middlewares = jsonServer.defaults();

// Default middlewares (logger, static, cors, etc.)
server.use(middlewares);

// ✅ Make X-Total-Count readable in Angular
server.use((req, res, next) => {
  res.header('Access-Control-Expose-Headers', 'X-Total-Count');
  next();
});

// Use default router
server.use(router);

// Start JSON Server
server.listen(3000, () => {
  console.log('✅ JSON Server running on http://localhost:3000');
});
