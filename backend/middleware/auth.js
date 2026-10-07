// Middleware que protege rotas de admin.
// Verifica se o token JWT enviado no cabeçalho "Authorization" é válido.
const jsonWebToken = require('jsonwebtoken');

function verificarTokenAdmin(req, res, next) {
    const cabecalho = req.headers['authorization'];

    if (!cabecalho) {
        return res.status(401).json({ erro: 'Token não informado. Faça login como admin.' });
    }

    // O cabeçalho vem no formato: "Bearer TOKEN_AQUI"
    const token = cabecalho.split(' ')[1];

    if (!token) {
        return res.status(401).json({ erro: 'Token mal formatado.' });
    }

    jsonWebToken.verify(token, process.env.JWT_SECRET, (erro, dadosAdmin) => {
        if (erro) {
            return res.status(403).json({ erro: 'Token inválido ou expirado. Faça login novamente.' });
        }
        req.admin = dadosAdmin; // Disponibiliza os dados do admin logado nas próximas rotas
        next();
    });
}

module.exports = verificarTokenAdmin;
