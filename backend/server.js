require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');
const clientesRoutes = require('./routes/clientes.routes');
const produtosRoutes = require('./routes/produtos.routes');
const pedidosRoutes = require('./routes/pedidos.routes');

const app = express();

app.use(cors());            // Permite que o front-end (arquivo HTML aberto no navegador) chame essa API
app.use(express.json());    // Permite receber JSON no corpo das requisições

// Rota de teste rápido, pra saber se a API está no ar
app.get('/', (req, res) => {
    res.json({ mensagem: '🍔 API da Relíquia dos Lanches está funcionando!' });
});

app.use('/api/auth', authRoutes);
app.use('/api/clientes', clientesRoutes);
app.use('/api/produtos', produtosRoutes);
app.use('/api/pedidos', pedidosRoutes);

const PORTA = process.env.PORTA_API || 3000;
app.listen(PORTA, () => {
    console.log(`✅ Servidor rodando em http://localhost:${PORTA}`);
});
