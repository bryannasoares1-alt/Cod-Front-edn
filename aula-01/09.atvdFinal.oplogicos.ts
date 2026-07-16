class Aluno {
    nome: string;
    idade: number;
    nota: number;

    constructor(nome: string, idade: number, nota: number) {
        this.nome = nome;
        this.idade = idade;
        this.nota = nota;
    }

    verificarAprovacao(): string {
        if (this.nota >= 6) {
            return (`${this.nome} está APROVADO com nota ${this.nota}`);
        } else {
            return (`${this.nome} está REPROVADO com nota ${this.nota}`);
        }
    
     } exibirPerfil(): void {
        console.log("===== PERFIL DO ALUNO ====");
        console.log(`Nome: ${this.nome}`);
        console.log(`Idade: ${this.idade}`);
        console.log(`Nota: ${this.nota}`);
        console.log(this.verificarAprovacao());
        console.log("---------------------------");
    }
}

let Aluno1 = new Aluno("Bryanna", 22, 8.5);
let Aluno2 = new Aluno("Carolina", 18, 7.0);
let Aluno3 = new Aluno("Daniel", 21, 5.5);
let Aluno4 = new Aluno("Henry", 18, 4.5);
let Aluno5 = new Aluno("Luan", 19, 4.5);

const alunos: Aluno[] = [Aluno1, Aluno2, Aluno3, Aluno4, Aluno5];
alunos.forEach(aluno => {
    aluno.exibirPerfil();
});