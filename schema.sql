CREATE DATABASE IF NOT EXISTS reliquia_lanches
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE reliquia_lanches;

CREATE TABLE clientes (
    id           INT AUTO_INCREMENT PRIMARY KEY,
    nome         VARCHAR(100) NOT NULL,
    idade        INT NOT NULL,
    cep          VARCHAR(8)  NOT NULL,
    logradouro   VARCHAR(150),
    bairro       VARCHAR(100),
    cidade       VARCHAR(100),
    uf           VARCHAR(2),
    numero       VARCHAR(10),
    criado_em    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE administradores (
    id           INT AUTO_INCREMENT PRIMARY KEY,
    usuario      VARCHAR(50) NOT NULL UNIQUE,
    senha_hash   VARCHAR(255) NOT NULL,
    criado_em    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE produtos (
    id           INT PRIMARY KEY,
    categoria    VARCHAR(30)  NOT NULL,
    nome         VARCHAR(150) NOT NULL,
    preco        DECIMAL(10,2) NOT NULL,
    imagem       VARCHAR(255),
    descricao    TEXT,
    ativo        TINYINT(1) DEFAULT 1
);

CREATE TABLE pedidos (
    id               INT AUTO_INCREMENT PRIMARY KEY,
    cliente_id       INT NOT NULL,
    valor_produtos   DECIMAL(10,2) NOT NULL,
    valor_frete      DECIMAL(10,2) NOT NULL DEFAULT 0,
    valor_total      DECIMAL(10,2) NOT NULL,
    forma_pagamento  VARCHAR(20) NOT NULL,         
    status           VARCHAR(20) NOT NULL DEFAULT 'recebido', 
    criado_em        TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);

CREATE TABLE itens_pedido (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    pedido_id       INT NOT NULL,
    produto_id      INT NOT NULL,
    nome_produto    VARCHAR(150) NOT NULL,   
    preco_unitario  DECIMAL(10,2) NOT NULL,
    quantidade      INT NOT NULL DEFAULT 1,
    FOREIGN KEY (pedido_id) REFERENCES pedidos(id) ON DELETE CASCADE,
    FOREIGN KEY (produto_id) REFERENCES produtos(id)
);

INSERT INTO produtos (id, categoria, nome, preco, imagem, descricao, ativo) VALUES
(51, 'combos', 'Combo Relíquia', 67.00, '../assets/combos/comborelíquia.jpg', '1 X-Burguer,1 porção batata frita grande e uma coca-colla (500ml).', 1),
(52, 'combos', 'Combo Fera', 76.00, '../assets/combos/combofera.jpg', 'Selecionado especialmente para os mais feras! Contendo 3 X-Burguers e mais uma porção de batata frita média.', 1),
(53, 'combos', 'Combo Feliz no Simples', 50.00, '../assets/combos/combosimples.jpg', 'Feliz no simples,sem segredo e enrolação, X-burguer com porção de batata frita média.', 1),
(54, 'combos', 'Combão do Gordão', 85.00, '../assets/combos/combaodogordao.jpg', 'Combo feito especialmente para quem tem o estômago sem fundo, com 3 X-Burguers grandes e de extrema qualidade, impossível sair com fome.', 1),
(55, 'combos', 'Combo Júnior', 45.30, '../assets/combos/combojunior.jpg', 'Combo perfeito para as crinças, inclui porção de batata frita pequena, e um X-burguer também de tamanho pequeno.', 1),
(56, 'combos', 'Combo Salada', 52.00, '../assets/combos/combosalada.jpg', 'Combo recheado de verde,.', 1),
(57, 'combos', 'Combo Família', 58.00, '../assets/combos/combofamilia.jpg', 'Combo tamanho família, com um X-Burguer pequeno, médio, grande.', 1),
(58, 'combos', 'Combo Mewtwo Lendário', 85.00, '../assets/combos/combodomingao.jpg', 'Combo clássico pra um domingo a noite ou outras ocasiões, contendo dois X-Burguers, uma batata média e uma garrafa de Dolly (600ml).', 1),
(59, 'combos', 'Combo Bom Gosto', 78.00, '../assets/combos/combobomgosto.jpg', 'Combo feito para quem tem bom gosto, contendo dois X-Burguers, uma batata grande e uma garrafa de coca-cola(600ml).', 1),
(60, 'combos', 'Combo Bom e novo', 60.00, '../assets/combos/combobomenovo.jpg', 'Combo perfeito para todos os tipos de gostos.', 1),
(61, 'sobremesas', 'Milk Shake de Morango', 19.00, '../assets/sobremesas/milkmorango.jpg', 'Saboroso e cremoso Milk Shake de Morango, ótimo para refrescar o paladar.', 1),
(62, 'sobremesas', 'Milk Shake de Chocolate', 19.00, '../assets/sobremesas/milkchocolate.jpg', 'Delicioso Milk Shake sabor chocolate, ótimo para refrescar sua refeição.', 1),
(63, 'sobremesas', 'Açaí', 22.00, '../assets/sobremesas/acai.jpg', 'Meio açaí e meio cupuaçu, agradavel para todos os gostos e ideal para refrescar a todos.', 1),
(64, 'sobremesas', 'Brigadeirão', 17.00, '../assets/sobremesas/brigadeirao.jpg', 'Brigadeirão cremoso e saboroso.', 1),
(65, 'sobremesas', 'Sundae de Morango', 15.00, '../assets/sobremesas/sundaemorango.jpg', 'Clássico Sundae de morango.', 1),
(67, 'sobremesas', 'Sundae de Chocolate', 15.00, '../assets/sobremesas/sundaechocolate.jpg', 'Clássico Sundae de chocolate.', 1),
(68, 'sobremesas', 'Pudim', 18.00, '../assets/sobremesas/pudim.jpg', 'Pudim deilicioso para dar um toque final em sua refeição.', 1),
(69, 'sobremesas', 'Sorvete de pote Napolitano', 26.00, '../assets/sobremesas/napolitano.jpg', 'Sorvete tradicional em dias quentes que todo mundo gosta.', 1),
(70, 'sobremesas', 'Torta de Maracujá', 21.00, '../assets/sobremesas/torta.jpg', 'Torta de Maracujá de ótima qualidade.', 1),
(71, 'sobremesas', 'Bolinhos de chuva', 7.00, '../assets/sobremesas/chuva.jpg', 'Bolinho de chuva que todos gostam, para dar a nostálgia dos que as avós preparavam.', 1),
(72, 'sobremesas', 'Gelatina de Morango', 12.00, '../assets/sobremesas/gelatina.jpg', 'Gelatina de morango muito saborosa.', 1),
(73, 'sobremesas', 'Bannoffee', 17.00, '../assets/sobremesas/banoff.jpg', 'Ótima e cremosa sobremesa feita de banana.', 1),
(74, 'sobremesas', 'Salada de Frutas', 14.00, '../assets/sobremesas/salada.jpg', 'Sobremesa Fitness para quem gosta de algo mais saudável.', 1),
(1, 'lanches', 'Poderoso Lanchão', 30.00, '../assets/lanches/poderosolanchao.jpg', 'Grande, mollho da casa, tomate, picles, queijo e tomate.', 1),
(2, 'lanches', 'Mata fome', 35.00, '../assets/lanches/matafome.jpg', 'Lanche ideal para matar a fome de qualquer um, com salada, tomate, cebola, carne, picles e carne.', 1),
(3, 'lanches', 'O glorioso', 40.90, '../assets/lanches/glorioso.jpg', 'Carne direto do ponto, queijo, anéis de cebola empanados por dentro do lanche e molho de queijo, salada e tomate.', 1),
(4, 'lanches', 'Mega Cheddar (Picante)', 28.50, '../assets/lanches/megacheddar.jpg', 'Pão com gergelim, carne, queijo monterey jack derretido, salada com tomate e maionese de pimenta.', 1),
(5, 'lanches', 'Reliquia Vegana', 32.00, '../assets/lanches/reliquiavegana.jpg', 'Lanche recheado de folhas, contem 3 vezes mais alface, com folhas de agrião e cebola com tomate, e carne acompanhada.', 1),
(6, 'lanches', 'Quentinho da Casa', 26.00, '../assets/lanches/quentinhodacasa.jpg', 'Filé de peito de frango super crocante empanado na farinha panko, alface americana fresca, tomate e maionese verde de ervas finas.', 1),
(7, 'lanches', 'Fome zero', 45.00, '../assets/lanches/fomezero.jpg', 'Hambúrguer artesanal feito puramente de salmão grelhado, pronto para matar a fome de qualquer um com suas duas carnes e dois queijos.', 1),
(8, 'lanches', 'O Jovem', 22.00, '../assets/lanches/ojovem.jpg', 'Hambúrguer para quem não ta com tanta fome, ideal para crinaças. Acompanha maionese vegana.', 1),
(9, 'lanches', 'Relíquia da Casa', 37.00, '../assets/lanches/reliquiadacasa.jpg', 'Carne smash fininha e crocante de 100g, queijo cheddar cremoso escorrendo, picles de pepino e ketchup artesanal, tomate e queijo.', 1),
(10, 'lanches', 'X-Queijo', 23.00, '../assets/lanches/x-queijo.jpg', 'Tomate e alface, fatias de queijo brie derretido e molho de queijo especial, com molho da casa.', 1),
(11, 'lanches', 'Faz o simples', 21.00, '../assets/lanches/fazosimples.jpg', 'Lanche clássico e moldável ao seu gosto! Mais simples impossível.', 1),
(12, 'lanches', 'X-burguer', 20.00, '../assets/lanches/x-burguer.jpg', 'Carne de 100g acompanhada de alface, tomate.', 1),
(13, 'lanches', 'Gulosinho(Picante)', 38.00, '../assets/lanches/gulosinho.jpg', 'Blend nobre de costela bovina com 200g, fatias de queijo brie derretido, geleia artesanal de pimenta defumada e rúcula fresca no pão brioche.', 1),
(14, 'lanches', 'Carnívoro', 29.00, '../assets/lanches/carnivoro.jpg', 'Blend nobre de costela bovina com 200g, fatias de queijo brie derretido com carne de porco cortada, adiconada de fatias de calabresa.', 1),
(15, 'lanches', 'Artilheiro (Mais popular)', 41.50, '../assets/lanches/artilheiro.jpg', 'Blend nobre de costela bovina com 200g, fatias de queijo brie derretido, tomate e rúcula fresca no pão brioche.', 1),
(16, 'porcoes', 'Porcão d pimenta', 17.00, '../assets/porções/pimenta.jpg', 'Porção de pimenta fresca e picante.', 1),
(17, 'porcoes', 'Espetinhos de carne', 18.00, '../assets/porções/espetinho.jpg', 'Espetinhos de carne bovina temperada, grelhados na brasa.', 1),
(18, 'porcoes', 'Porção de camarão c/limão', 19.00, '../assets/porções/camarao.jpg', 'Porção grande de batata frita coberta com uma generosa camada de cheddar cremoso aquecido e farofa de bacon crocante.', 1),
(19, 'porcoes', 'Porção de batata frita', 20.00, '../assets/porções/batata.jpg', 'Porção grande de batata frita e salgada.', 1),
(20, 'porcoes', 'Pão de alho', 21.00, '../assets/porções/paodealho.jpg', 'Pão de alho artesanal, grelhado e coberto com manteiga e alho.', 1),
(21, 'porcoes', 'Batata frita c/calabresa', 29.50, '../assets/porções/batataesalada.jpg', 'Porção de batata frita e calabresa, acompanhado de folhas de alface.', 1),
(22, 'porcoes', 'Porcção de calabresa', 16.00, '../assets/porções/calabresa.jpg', 'Porção de calabresa defumada, fatiada e servida quente.', 1),
(23, 'porcoes', 'Porção de calabresa c/cheddar', 22.30, '../assets/porções/calabresaecehddar.jpg', 'Calabresa deliciosa com queijo cheddar cremoso.', 1),
(24, 'porcoes', 'Poção de mini pastéis', 16.00, '../assets/porções/pasteis.jpg', 'Mini pastéis que todo mundo gosta.', 1),
(25, 'porcoes', 'Anéis de cebola frita', 15.00, '../assets/porções/cebolas.jpg', 'Cebola crocante e saborosa para a sua refeição.', 1),
(26, 'porcoes', 'Bolinhos de queijo', 21.90, '../assets/porções/queijo.jpg', 'Bolinhos de queijo de alta qualidade, com queijo derretido.', 1),
(27, 'bebidas', 'Agua Tônica', 1.10, '../assets/bebidas/tonica.jpg', 'Água tônica tradicional (350ml).', 1),
(28, 'bebidas', 'Água com gás', 1.20, '../assets/bebidas/aguacomgas.jpg', 'Água com gás crystal. (500ml)', 1),
(29, 'bebidas', 'Água', 1.00, '../assets/bebidas/agua.jpg', 'Água mineiral. (500ml)', 1),
(30, 'bebidas', 'Coca Cola', 3.50, '../assets/bebidas/coca.jpg', 'Clássica coca-cola que todos adoram. (350ml)', 1),
(31, 'bebidas', 'Coca Cola zero', 3.50, '../assets/bebidas/cocazero.jpg', 'Coca zero pra quem ta firme na dieta. (350ml).', 1),
(32, 'bebidas', 'Coca cola (garrafa)', 14.00, '../assets/bebidas/coca2l.jpg', 'Garrafa de coca para dividir com os colegas. (2l).', 1),
(33, 'bebidas', 'Fanta Laranja', 4.00, '../assets/bebidas/fantalaranja.jpg', 'Fanta sabor laranja. (350ml)', 1),
(34, 'bebidas', 'Fanta Uva', 4.00, '../assets/bebidas/fantauva.jpg', 'Fanta sabor Uva. (350ml)', 1),
(35, 'bebidas', 'Del Valle Uva', 5.00, '../assets/bebidas/delvale.jpg', 'Suco Del Valle sabor Uva. (250ml).', 1),
(36, 'bebidas', 'Sprite', 5.50, '../assets/bebidas/sprite.jpg', 'Sprite para refrescar sua refeição. (250ml)', 1),
(37, 'bebidas', 'Red Bull', 7.00, '../assets/bebidas/redbull.jpg', 'Red Bull, mas você não ganha asas. (500ml)', 1),
(38, 'bebidas', 'Monster', 8.00, '../assets/bebidas/monster.jpg', 'Monster tradicional e clássico. (500ml)', 1),
(39, 'bebidas', 'Monster Laranja', 8.00, '../assets/bebidas/monsterlimao.jpg', 'Sabor: Pêssego maduro, doce e refrescante. (500ml)', 1),
(40, 'bebidas', 'Monster Branco', 8.00, '../assets/bebidas/monsterpessego.jpg', 'Monster sabor cítrico leve e refrescante, com destaque para notas de limão. (500ml)', 1),
(41, 'bebidas', 'Monster Salmão', 8.00, '../assets/bebidas/monsterrosa.jpg', 'É um energético zero açúcar e de baixa caloria com sabor marcante de pêssego suculento. (500ml)', 1),
(42, 'bebidas', 'Monster Roxo', 8.00, '../assets/bebidas/monsterroxo.jpg', 'Versão zero açúcar e de baixa caloria que traz um sabor marcante de uva cítrica. (500ml)', 1),
(43, 'bebidas', 'Monster Azul Marinho', 8.00, '../assets/bebidas/monsterlimonada.jpg', 'É uma versão inspirada nas clássicas limonadas da Austrália, famosa por equilibrar perfeitamente o sabor azedinho e o adocicado. (500ml)', 1),
(44, 'bebidas', 'Chopp', 8.00, '../assets/bebidas/chopp.jpg', 'Chopp de qualidade, direto do barril para o copo. (500ml)', 1),
(45, 'bebidas', 'Skol', 9.00, '../assets/bebidas/skol.jpg', 'A cerveja que desce redondo. (500ml)', 1),
(46, 'bebidas', 'Beats', 9.00, '../assets/bebidas/beats.jpg', 'Versão mais adocicada com sabor pronunciado de frutas vermelhas. (500ml)', 1),
(47, 'bebidas', 'Limonada', 7.00, '../assets/bebidas/limonada.jpg', 'Limonada para refrescar o seu dia.(500ml)', 1),
(48, 'bebidas', 'Gin Melância', 25.00, '../assets/bebidas/ginmelancia.jpg', 'Para descontrair com os amigos. (900ml)', 1),
(49, 'bebidas', 'Gin Morango', 25.00, '../assets/bebidas/ginmorango.jpg', 'Para descontrair com os amigos. (900ml)', 1),
(50, 'bebidas', 'Gin Maça Verde', 25.00, '../assets/bebidas/ginmaca.jpg', 'Para descontrair com os amigos. (900ml)', 1);

