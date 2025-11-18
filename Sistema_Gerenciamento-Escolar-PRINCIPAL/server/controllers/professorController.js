const Professor = require("../models/Professor");
const Usuario = require("../models/Usuario");

// ===========================
// CRIAR PROFESSOR
// ===========================
exports.createProfessor = async (req, res) => {
    try {
        const { nome, email, telefone, cargo, usuarioId } = req.body;

        // Verifica se usuário existe
        const usuario = await Usuario.findById(usuarioId);
        if (!usuario) {
            return res.status(400).json({ erro: "Usuário não encontrado." });
        }

        // Verifica se já existe professor ligado a esse usuário
        const jaExiste = await Professor.findOne({ usuarioId });
        if (jaExiste) {
            return res.status(400).json({ erro: "Esse usuário já é professor." });
        }

        const novoProfessor = await Professor.create({
            nome,
            email,
            telefone,
            cargo,
            usuarioId
        });

        res.status(201).json(novoProfessor);

    } catch (error) {
        console.error(error);
        res.status(500).json({ erro: "Erro ao criar professor." });
    }
};

// ===========================
// LISTAR PROFESSORES
// ===========================
exports.getProfessores = async (req, res) => {
    try {
        const professores = await Professor.find().select("nome _id email cargo");
        res.json(professores);
    } catch (e) {
        console.error(e);
        res.status(500).json({ erro: "Erro ao listar professores." });
    }
};
