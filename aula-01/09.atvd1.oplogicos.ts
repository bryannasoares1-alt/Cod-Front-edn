class Pessoa {
    nome: string;
    idade: number;

constructor(
    nome: string,
    idade: number
) {
this.nome = nome;
this.idade = idade;
}
apresentar(): void {
    console.log(
        `Meu nome é ${this.nome}`
);}}

///

class Aluno extends Pessoa {
    nota: number;
    
constructor(
nome: string,
idade: number,
nota: number
) {
super(nome, idade);
this.nota = nota;
}
estaAprovado(): boolean {
return this.nota >= 6;
}
}
let a = new Aluno("Ana", 20, 8);
a.apresentar();
console.log(a.estaAprovado());