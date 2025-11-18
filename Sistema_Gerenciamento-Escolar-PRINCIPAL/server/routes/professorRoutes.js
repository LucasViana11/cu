const express = require("express");
const router = express.Router();
const professorController = require("../controllers/professorController");
const auth = require("../middlewares/auth");

// Todas rotas aqui exigem login
router.use(auth);

// Criar professor
router.post("/", professorController.createProfessor);

// Listar professores
router.get("/", professorController.getProfessores);

module.exports = router;
