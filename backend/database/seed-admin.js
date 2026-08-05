// Roda UMA VEZ, depois de "npm install", para criar o administrador inicial.
// Comando: npm run seed-admin
//
// Usuário: admin
// Senha:   admin123   <-- trocar depois de testar

const bcrypt = require('bcryptjs');
const pool = require('../config/db');

async function criarAdmin() {
    const usuario = 'admin';
    const senha = 'admin123';

    try {
        const senhaHash = await bcrypt.hash(senha, 10);

        // Evita duplicar o admin se o script rodar mais de uma vez
        const [existentes] = await pool.query(
            'SELECT id FROM administradores WHERE usuario = ?', [usuario]
        );

        if (existentes.length > 0) {
            console.log('⚠️  Já existe um admin com esse usuário. Nada foi alterado.');
            process.exit(0);
        }

        await pool.query(
            'INSERT INTO administradores (usuario, senha_hash) VALUES (?, ?)',
            [usuario, senhaHash]
        );

        console.log('✅ Admin criado com sucesso!');
        console.log('   Usuário: admin');
        console.log('   Senha:   admin123');
        console.log('   (Trocar a senha depois de testar.)');
        process.exit(0);

    } catch (erro) {
        console.error('❌ Erro ao criar admin:', erro.message);
        process.exit(1);
    }
}

criarAdmin();
