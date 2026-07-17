
type Endereco = {logradouro: string; numero: number; cidade: string; estado: string; cep: number;
};

type Usuario = {nome: string; idade: number; ativo: boolean; email: string; endereco: Endereco;
};

const usuario: Usuario = {nome: "Henry Sargedo", idade: 19, ativo: true, email: "henrysgd@email.com",
  endereco: {
    logradouro: "Rua das Flores",
    numero: 120,
    cidade: "Nova Iguaçu",
    estado: "RJ",
    cep: 21532197
  }
};

console.log("=== OBJETO USUÁRIO ===");
console.log(`Nome: ${usuario.nome}`);
console.log(`Idade: ${usuario.idade}`);
console.log(`Ativo: ${usuario.ativo}`);
console.log(`Email: ${usuario.email}`);
console.log(
  `Endereço: ${usuario.endereco.logradouro}, ${usuario.endereco.numero} - ${usuario.endereco.cidade}/${usuario.endereco.estado} - CEP: ${usuario.endereco.cep}`
);

const usuarios: Usuario[] = [
  {nome: "Henry Sargedo", idade: 19, ativo: true, email: "ana.silva@email.com",
    endereco: {
      logradouro: "Rua das Flores",
      numero: 120,
      cidade: "Nova Iguaçu",
      estado: "RJ",
      cep: 21532197
    }
  },
  {
    nome: "Bryanna Leonna S. de Castro", idade: 22, ativo: true, email: "bryanna.soares1@gmail.com",
    endereco: {
      logradouro: "Avenida Luís Silveira",
      numero: 10,
      cidade: "Pavuna",
      estado: "RJ",
      cep: 21532197
    }
  },
  {
    nome: "Maria Carolina Soares", idade: 18, ativo: false, email: "carol@gmail.com",
    endereco: {
      logradouro: "Jardim Noia",
      numero: 455,
      cidade: "São João de Meriti",
      estado: "RJ",
      cep: 21532197
    }
  },
  {
    nome: "João Daniel dos Santos", idade: 22, ativo: true, email: "mariana.santos@email.com",
    endereco: {
      logradouro: "Rua São Pedro",
      numero: 89,
      cidade: "Duque de Caxias",
      estado: "RJ",
      cep: 21532197
    }
  }
];

console.log("\n=== LISTA DE USUÁRIOS ===");

for (const usuario of usuarios) {
  console.log(
    `Nome: ${usuario.nome} | Idade: ${usuario.idade} | Ativo: ${usuario.ativo} | Email: ${usuario.email} | Endereço: ${usuario.endereco.logradouro}, ${usuario.endereco.numero} - ${usuario.endereco.cidade}/${usuario.endereco.estado} - CEP: ${usuario.endereco.cep}`
  );
}

usuarios[2].ativo = true;

console.log("\n=== LISTA DE USUÁRIOS APÓS ALTERAÇÃO ===");

for (const usuario of usuarios) {
  console.log(
    `Nome: ${usuario.nome} | Idade: ${usuario.idade} | Ativo: ${usuario.ativo} | Email: ${usuario.email} | Endereço: ${usuario.endereco.logradouro}, ${usuario.endereco.numero} - ${usuario.endereco.cidade}/${usuario.endereco.estado} - CEP: ${usuario.endereco.cep}`
  );
}