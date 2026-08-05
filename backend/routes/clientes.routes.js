const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const verificarTokenAdmin = require('../middleware/auth');

// POST /api/clientes  -> cria um cliente novo (usado na tela de cadastro.html)
router.post('/', async (req, res) => {
    const { nome, idade, cep, logradouro, bairro, cidade, uf, numero } = req.body;

    if (!nome || !idade || !cep) {
        return res.status(400).json({ erro: 'Nome, idade e CEP são obrigatórios.' });
    }

    if (idade < 18) {
        return res.status(400).json({ erro: 'Cliente precisa ter 18 anos ou mais.' });
    }

    try {
        const [resultado] = await pool.query(
            `INSERT INTO clientes (nome, idade, cep, logradouro, bairro, cidade, uf, numero)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [nome, idade, cep, logradouro || null, bairro || null, cidade || null, uf || null, numero || null]
        );

        res.status(201).json({
            mensagem: 'Cliente cadastrado com sucesso!',
            clienteId: resultado.insertId
        });

    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'Erro no servidor ao cadastrar cliente.' });
    }
});

// GET /api/clientes  -> lista todos os clientes (só o admin pode ver)
router.get('/', verificarTokenAdmin, async (req, res) => {
    try {
        const [clientes] = await pool.query('SELECT * FROM clientes ORDER BY criado_em DESC');
        res.json(clientes);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'Erro no servidor ao buscar clientes.' });
    }
});

// GET /api/clientes/:id  -> busca um cliente específico (só admin)
router.get('/:id', verificarTokenAdmin, async (req, res) => {
    try {
        const [linhas] = await pool.query('SELECT * FROM clientes WHERE id = ?', [req.params.id]);
        if (linhas.length === 0) {
            return res.status(404).json({ erro: 'Cliente não encontrado.' });
        }
        res.json(linhas[0]);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'Erro no servidor ao buscar cliente.' });
    }
});

module.exports = router;
