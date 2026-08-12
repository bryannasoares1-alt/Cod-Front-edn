const produtosexe1 = [
    {
        id: 1,
        nome: "Carrinho controle remoto",
        preco: 340.00,
        categoria: "Brinqquedos",
        imagem: "carrinho.jpg"
    },
    {
        id: 2,
        nome: "Smartphone",
        preco: 1340.00,
        categoria: "eletroico",
        imagem: "celular.jpg"
    },
      {
        id: 3,
        nome: "Camisa",
        preco: 340.00,
        categoria: "Brinqquedos",
        imagem: "camiseta.jpg"
    },
      {
        id: 1,
        nome: "",
        preco: 340.00,
        categoria: "Brinqquedos",
        imagem: "carrinho.jpg"
    },
      {
        id: 5,
        nome: "Relógio",
        preco: 690.00,
        categoria: "Acessórios",
        imagem: "carrinho.jpg"
    }
];

function listarProdutos(lista){
    lista.forEach(produto => {
        const {id,nome,preco,categoria,imagem} = produto;
        console.log(`Id: ${id}
            Nome: ${nome}
            preço: ${preco}
            Categoria: ${categoria}
            Imagem: ${imagem}`);
    });
}

listarProdutos (produtosexe1);

function filtrarPorCategoria(categoria){
    return produtosexe1.filter(produto => produto.categoria === categoria)
}