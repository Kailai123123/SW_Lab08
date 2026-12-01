// Autenticación: hace falta la cabecera Authorization: Bearer <token>.
function authMiddleware(req, res, next) {
  const cabecera = req.headers["authorization"];

  if (!cabecera || !cabecera.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  next();
}

module.exports = authMiddleware;
