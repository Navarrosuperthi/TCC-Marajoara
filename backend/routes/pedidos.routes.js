const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const verificarTokenAdmin = require('../middleware/auth');

// POST /api/pedidos -> cria um pedido novo (usado na tela de pagamento.html)
// Espera um corpo assim:
// {
//   "clienteId": 1,
//   "valorProdutos": 89.50,
//   "valorFrete": 12.00,
//   "formaPagamento": "PIX",
//   "itens": [
//      { "produtoId": 12, "nomeProduto": "X-burguer", "precoUnitario": 20.00, "quantidade": 1 }
//   ]
// }
router.post('/', async (req, res) => {
    const { clienteId, valorProdutos, valorFrete, formaPagamento, itens } = req.body;

    if (!clienteId || valorProdutos === undefined || !formaPagamento || !itens || itens.length === 0) {
        return res.status(400).json({ erro: 'Dados incompletos para criar o pedido.' });
    }

    const conexao = await pool.getConnection();

    try {
        await conexao.beginTransaction();

        const valorTotal = Number(valorProdutos) + Number(valorFrete || 0);

        const [resultadoPedido] = await conexao.query(
            `INSERT INTO pedidos (cliente_id, valor_produtos, valor_frete, valor_total, forma_pagamento, status)
             VALUES (?, ?, ?, ?, ?, 'recebido')`,
            [clienteId, valorProdutos, valorFrete || 0, valorTotal, formaPagamento]
        );

        const pedidoId = resultadoPedido.insertId;

        // Insere cada item do carrinho vinculado a esse pedido
        for (const item of itens) {
            await conexao.query(
                `INSERT INTO itens_pedido (pedido_id, produto_id, nome_produto, preco_unitario, quantidade)
                 VALUES (?, ?, ?, ?, ?)`,
                [pedidoId, item.produtoId, item.nomeProduto, item.precoUnitario, item.quantidade || 1]
            );
        }

        await conexao.commit();

        res.status(201).json({
            mensagem: 'Pedido registrado com sucesso!',
            pedidoId,
            valorTotal
        });

    } catch (erro) {
        await conexao.rollback();
        console.error(erro);
        res.status(500).json({ erro: 'Erro no servidor ao registrar o pedido.' });
    } finally {
        conexao.release();
    }
});

// GET /api/pedidos -> lista todos os pedidos (painel do admin)
router.get('/', verificarTokenAdmin, async (req, res) => {
    try {
        const [pedidos] = await pool.query(
            `SELECT p.*, c.nome AS nome_cliente, c.cep
             FROM pedidos p
             JOIN clientes c ON c.id = p.cliente_id
             ORDER BY p.criado_em DESC`
        );
        res.json(pedidos);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'Erro no servidor ao buscar pedidos.' });
    }
});

// GET /api/pedidos/:id -> detalhe de um pedido, com os itens (painel do admin)
router.get('/:id', verificarTokenAdmin, async (req, res) => {
    try {
        const [pedidos] = await pool.query(
            `SELECT p.*, c.nome AS nome_cliente, c.cep
             FROM pedidos p JOIN clientes c ON c.id = p.cliente_id
             WHERE p.id = ?`, [req.params.id]
        );

        if (pedidos.length === 0) {
            return res.status(404).json({ erro: 'Pedido não encontrado.' });
        }

        const [itens] = await pool.query(
            'SELECT * FROM itens_pedido WHERE pedido_id = ?', [req.params.id]
        );

        res.json({ ...pedidos[0], itens });

    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'Erro no servidor ao buscar o pedido.' });
    }
});

// PATCH /api/pedidos/:id/status -> admin atualiza o status do pedido
// Corpo: { "status": "preparando" }  (valores: recebido, preparando, saiu_para_entrega, entregue)
router.patch('/:id/status', verificarTokenAdmin, async (req, res) => {
    const { status } = req.body;
    const statusValidos = ['recebido', 'preparando', 'saiu_para_entrega', 'entregue'];

    if (!statusValidos.includes(status)) {
        return res.status(400).json({ erro: `Status inválido. Use um destes: ${statusValidos.join(', ')}` });
    }

    try {
        const [resultado] = await pool.query(
            'UPDATE pedidos SET status = ? WHERE id = ?', [status, req.params.id]
        );
        if (resultado.affectedRows === 0) {
            return res.status(404).json({ erro: 'Pedido não encontrado.' });
        }
        res.json({ mensagem: 'Status do pedido atualizado com sucesso!' });
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'Erro no servidor ao atualizar status.' });
    }
});

module.exports = router;
