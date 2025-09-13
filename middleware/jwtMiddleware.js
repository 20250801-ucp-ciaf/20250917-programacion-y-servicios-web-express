// Middleware para manejo de JWT (JSON Web Token)
const jwt = require("jsonwebtoken");

// Clave secreta para firmar los tokens
const JWT_SECRET = process.env.JWT_SECRET || "mi-clave-secreta-super-segura";

// Middleware para verificar JWT
const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      success: false,
      message: "Token de acceso requerido",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Token expirado",
      });
    }
    return res.status(401).json({
      success: false,
      message: "Token inválido",
    });
  }
};

// Función para generar un JWT
const generateToken = (userData) => {
  const payload = {
    id: userData.id,
    email: userData.email,
    name: userData.name,
    role: userData.role || "user",
  };

  return jwt.sign(payload, JWT_SECRET, { expiresIn: "1h" });
};

module.exports = { verifyToken, generateToken };
