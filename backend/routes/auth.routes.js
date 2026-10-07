const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jsonWebToken = require('jsonwebtoken');
const pool = require('../config/db');

// POST /api/auth/login  -> login do administrador
router.post('/login', async (req, res) => {
    const { usuario, senha } = req.body;

    if (!usuario || !senha) {
        return res.status(400).json({ erro: 'Informe usuário e senha.' });
    }

    try {
        const [linhas] = await pool.query(
            'SELECT * FROM administradores WHERE usuario = ?', [usuario]
        );

        if (linhas.length === 0) {
            return res.status(401).json({ erro: 'Usuário ou senha inválidos.' });
        }

        const admin = linhas[0];
        const senhaCorreta = await bcrypt.compare(senha, admin.senha_hash);

        if (!senhaCorreta) {
            return res.status(401).json({ erro: 'Usuário ou senha inválidos.' });
        }

        // Gera o token JWT, válido por 8 horas
        const token = jsonWebToken.sign(
            { id: admin.id, usuario: admin.usuario },
            process.env.JWT_SECRET,
            { expiresIn: '8h' }
        );

        res.json({ mensagem: 'Login realizado com sucesso!', token });

    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'Erro no servidor ao tentar logar.' });
    }
});

module.exports = router;
