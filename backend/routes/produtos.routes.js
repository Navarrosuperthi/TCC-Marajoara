const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const verificarTokenAdmin = require('../middleware/auth');

// GET /api/produtos  -> lista o cardápio (uso público, tela de menu.html)
// Pode filtrar por categoria: /api/produtos?categoria=lanches
router.get('/', async (req, res) => {
    try {
        const { categoria } = req.query;
        let sql = 'SELECT * FROM produtos WHERE ativo = 1';
        const params = [];

        if (categoria) {
            sql += ' AND categoria = ?';
            params.push(categoria);
        }

        const [produtos] = await pool.query(sql, params);
        res.json(produtos);

    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'Erro no servidor ao buscar produtos.' });
    }
});

// GET /api/produtos/:id -> detalhe de um produto (uso público, modal de detalhes)
router.get('/:id', async (req, res) => {
    try {
        const [linhas] = await pool.query('SELECT * FROM produtos WHERE id = ?', [req.params.id]);
        if (linhas.length === 0) {
            return res.status(404).json({ erro: 'Produto não encontrado.' });
        }
        res.json(linhas[0]);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'Erro no servidor ao buscar produto.' });
    }
});

// POST /api/produtos -> cria um novo produto (SÓ ADMIN)
router.post('/', verificarTokenAdmin, async (req, res) => {
    const { id, categoria, nome, preco, imagem, descricao } = req.body;

    if (!id || !categoria || !nome || preco === undefined) {
        return res.status(400).json({ erro: 'id, categoria, nome e preco são obrigatórios.' });
    }

    try {
        await pool.query(
            `INSERT INTO produtos (id, categoria, nome, preco, imagem, descricao, ativo)
             VALUES (?, ?, ?, ?, ?, ?, 1)`,
            [id, categoria, nome, preco, imagem || null, descricao || null]
        );
        res.status(201).json({ mensagem: 'Produto criado com sucesso!' });
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'Erro no servidor ao criar produto.' });
    }
});

// PUT /api/produtos/:id -> edita um produto existente (SÓ ADMIN)
router.put('/:id', verificarTokenAdmin, async (req, res) => {
    const { categoria, nome, preco, imagem, descricao, ativo } = req.body;

    try {
        const [resultado] = await pool.query(
            `UPDATE produtos SET categoria = ?, nome = ?, preco = ?, imagem = ?, descricao = ?, ativo = ?
             WHERE id = ?`,
            [categoria, nome, preco, imagem, descricao, ativo !== undefined ? ativo : 1, req.params.id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ erro: 'Produto não encontrado.' });
        }
        res.json({ mensagem: 'Produto atualizado com sucesso!' });
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'Erro no servidor ao atualizar produto.' });
    }
});

// DELETE /api/produtos/:id -> remove um produto (SÓ ADMIN)
// Na prática, só "desativa" (ativo = 0) em vez de apagar de vez, pra não
// quebrar pedidos antigos que já usaram esse produto.
router.delete('/:id', verificarTokenAdmin, async (req, res) => {
    try {
        const [resultado] = await pool.query(
            'UPDATE produtos SET ativo = 0 WHERE id = ?', [req.params.id]
        );
        if (resultado.affectedRows === 0) {
            return res.status(404).json({ erro: 'Produto não encontrado.' });
        }
        res.json({ mensagem: 'Produto removido do cardápio.' });
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'Erro no servidor ao remover produto.' });
    }
});

module.exports = router;
