
//ATIVIDADE 4

let i: number = 1;

while (i <= 20) {
    if (i % 2 === 0){
        console.log(i);
    }
    i++;
}

/// OUTRO MAIS EFETIVO

i = 0;

while(i <= 20){
    console.log(i);
    i+=2;
}

//ATIVIVDADE 5

let opcao: number = 0;

do{
    console.log("--Menu--");
    console.log("1-Calcular soma");
    console.log("2-exibir contagem");
    console.log("0-sair");
    console.log("=============");

    opcao = 0;

    switch(opcao){
        case 1:
            console.log("calcular soma");
            break;
        case 2:
            console.log("exibir contagem");
            break;
        case 0:
            console.log("sair");
            break;
        default:
            console.log("opcao invalida");
            break;
    }

}while(opcao !== 0);
console.log("sistema encerrado");