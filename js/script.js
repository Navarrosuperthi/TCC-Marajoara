// Endereço da API 
const API_URL = 'http://localhost:3000/api';

// O cardápio agora vem do banco de dados através da API, em vez de ficar fixo aqui no código. Começa vazio e é preenchido assim que a página carrega.
let cardapio = [];

async function carregarCardapio() {
    try {
        const resposta = await fetch(`${API_URL}/produtos`);
        cardapio = await resposta.json();
        renderizarProdutos('lanches');
    } catch (erro) {
        console.error('Erro ao carregar cardápio da API:', erro);
        const vitrine = document.getElementById('lista-produtos');
        if (vitrine) {
            vitrine.innerHTML = '<p style="color:#ff4444;grid-column:1/-1;text-align:center;">⚠️ Não foi possível carregar o cardápio. Verifique se o back-end está rodando (npm start) em ' + API_URL + '.</p>';
        }
    }
}


let carrinho = [];

// Função para renderizar os produtos na tela
function renderizarProdutos(categoriaSelecionada = 'lanches') {
    const vitrine = document.getElementById('lista-produtos');
    if (!vitrine) return; // Evita erros se a tela não tiver a vitrine carregada
    
    vitrine.innerHTML = '';

    const produtosFiltrados = cardapio.filter(p => p.categoria === categoriaSelecionada);

    produtosFiltrados.forEach(produto => {
        const preco = Number(produto.preco); // o MySQL retorna DECIMAL como string, converte
        vitrine.innerHTML += `
            <div class="card-item">
                <img src="${produto.imagem}" alt="${produto.nome}" style="cursor: pointer;" onclick="abrirModal(${produto.id})">
                <h4 style="color: white; margin-bottom: 5px;">${produto.nome}</h4>
                <p style="color: var(--roxo-claro); font-weight: bold; margin-bottom: 15px;">R$ ${preco.toFixed(2)}</p>
                <button class= "botao-reliquia" style="padding: 10px; font-size: 0.9rem; width: 100%;" onclick="adicionar(${produto.id})">
                    Adicionar +
                </button>
            </div>
        `;
    });
}

// Muda de categoria de forma segura
function filtrar(categoria, elemento) {
    // 1. Busca TODOS os botões que têm a classe 'btn-menu'
    const botoes = document.querySelectorAll('.btn-menu');
    
    // 2. Remove a classe 'active' de cada um deles.
    botoes.forEach(botao => {
        botao.classList.remove('active');
    });
    
    // 3. Adiciona a classe 'active' APENAS no botão que você clicou agora
    if (elemento) {
        elemento.classList.add('active');
    }
    
    // 4. Chama a função que já tem para desenhar os lanches na tela
    renderizarProdutos(categoria);
}

// Adiciona o lanche no carrinho lateral, buscando os dados pelo ID
function adicionar(produtoId) {
    const produto = cardapio.find(p => p.id === produtoId);
    if (!produto) return;

    carrinho.push({
        produtoId: produto.id,
        nome: produto.nome,
        preco: Number(produto.preco)
    });
    atualizarCarrinho();
}

// Retirar do carrinho pelo índice
function removerDoCarrinho(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

// Atualiza a barra lateral
function atualizarCarrinho() {
    const conteudo = document.getElementById('carrinho-conteudo');
    const totalTexto = document.getElementById('total-valor');
    
    if (!conteudo || !totalTexto) return;
    
    conteudo.innerHTML = '';
    let soma = 0;

    if (carrinho.length === 0) {
        conteudo.innerHTML = '<p style="color: #666; font-size: 0.9rem; text-align: center; margin-top: 20px;">Seu carrinho está vazio...</p>';
    } else {
        carrinho.forEach((item, index) => {
            soma += item.preco;
            conteudo.innerHTML += `
                <div style="display: flex; justify-content: space-between; align-items: center; color: white; margin-bottom: 15px; font-size: 0.9rem; background: #1a1a1a; padding: 10px; border-radius: 8px;">
                    <div>
                        <span>${item.nome}</span><br>
                        <span style="color: var(--roxo-claro);">R$ ${item.preco.toFixed(2)}</span>
                    </div>
                    <button onclick="removerDoCarrinho(${index})" style="background: none; border: none; color: #ff4444; font-size: 1.2rem; cursor: pointer; padding: 0 5px;">&times;</button>
                </div>
            `;
        });
    }

    totalTexto.innerText = `R$ ${soma.toFixed(2)}`;
}

// Bloquear avanço se estiver vazio
function verificarEAvancar() {
    if (carrinho.length === 0) {
        alert("⚠️ Seu carrinho está vazio! Adicione pelo menos um item para continuar.");
    } else {
        // Soma o valor de todos os itens do carrinho
        const totalCarrinho = carrinho.reduce((soma, item) => soma + item.preco, 0);

        // Salva o total e o carrinho completo (com os IDs) para a tela de pagamento
        // conseguir registrar o pedido de verdade no banco de dados
        localStorage.setItem('valorTotalCarrinho', totalCarrinho.toFixed(2));
        localStorage.setItem('carrinhoAtual', JSON.stringify(carrinho));

        window.location.href = 'pagamento.html';
    }
}

// Trava de segurança: Garante que o cardápio execute APENAS quando o HTML estiver totalmente desenhado na tela
document.addEventListener('DOMContentLoaded', () => {
    // Só roda a função se estivermos de fato na página do menu (onde existe a vitrine)
    if (document.getElementById('lista-produtos')) {
        carregarCardapio();
    }
});
// Função para abrir o modal com as informações do produto
function abrirModal(idProduto) {
    // Busca o produto exato na lista pelo ID
    const produto = cardapio.find(p => p.id === idProduto);
    
    if (!produto) return;

    const preco = Number(produto.preco);

    // Preenche os campos do modal com as informações do produto
    document.getElementById('modal-img').src = produto.imagem;
    document.getElementById('modal-nome').innerText = produto.nome;
    document.getElementById('modal-descricao').innerText = produto.descricao || "Ingredientes não informados.";
    document.getElementById('modal-preco').innerText = `R$ ${preco.toFixed(2)}`;
    
    // Configura o botão do modal para adicionar o item ao carrinho
    document.getElementById('modal-btn-add').onclick = () => {
        adicionar(produto.id);
        fecharModal();
    };

    // Exibe o modal na tela usando Flexbox
    document.getElementById('modal-detalhes').style.display = 'flex';
}

// Função para fechar o modal
function fecharModal() {
    document.getElementById('modal-detalhes').style.display = 'none';
}
