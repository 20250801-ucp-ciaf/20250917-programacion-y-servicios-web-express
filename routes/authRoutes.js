// En routes/authRoutes.js
const express = require("express");
const router = express.Router();
const { generateToken } = require("../middleware/jwtMiddleware");

// Simulación de base de datos de usuarios
const users = [
  {
    id: 1,
    email: "admin@email.com",
    password: "admin123",
    name: "Admin",
    role: "admin",
  },
  {
    id: 2,
    email: "user@email.com",
    password: "user123",
    name: "Usuario",
    role: "user",
  },
];

// Endpoint de login
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  // Buscar usuario
  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({
      success: false,
      message: "Credenciales inválidas",
    });
  }

  // Generar token
  const token = generateToken(user);

  res.json({
    success: true,
    message: "Login exitoso",
    token: token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});

module.exports = router;
