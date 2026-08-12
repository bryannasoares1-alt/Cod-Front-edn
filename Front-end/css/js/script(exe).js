const produtos = [
    {
        nome: "Caneta", 
        preco: 4.99
    },{
        nome: "Borracha",
        preco: 2.58
    },{
        nome: "Caderno",
        preco: 25.90
    }
];

console.log(produtos[0].nome);
console.log(produtos[2].preco);
console.log(produtos[1])

const produtoJSON = JSON.stringify(produtos[1]);
console.log(produtoJSON);

const produtoObjeto = JSON.parse(produtoJSON);
console.log(produtoObjeto);

const produtosBaratos = produtos.filter(
    produto => produto.preco < 5
    /*produto => produto.nome.substring(0,1) === "C"*/
);

for (let i=0; i< produtosBaratos.length; i++){
    const {nome, preco} = produtosBaratos[i];
    console.log(`Nome: ${nome} - Preco: ${preco}`);
}

const produtosNovo = [
    ...produtos,
    {
        nome: "livro",
        preco: 120
    }
]