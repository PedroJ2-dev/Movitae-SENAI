// Playground de inserção de dados de exemplo do Movitae.
// Para executar: clique em "Play" (Run All) no canto superior direito do VS Code.
//
// Todos os usuários usam a senha: Movitae@123
// (o valor abaixo é o hash bcrypt dessa senha, igual ao que a API gera no cadastro)
//
// O script pode ser executado várias vezes: antes de inserir, ele apaga
// somente os documentos de exemplo (pelos _id fixos abaixo), sem mexer no resto do banco.

use('Movitae');

const SENHA_HASH = '$2b$10$Y.919YPZPs6FwRaGbqm9WuS707wmAKJAuii3RAvef4Ujh1JuY0ybG';

// IDs fixos para conseguir ligar aulas, instrutores, academias e alunos
const ids = {
  gestores: [
    ObjectId('6a0000000000000000000001'),
    ObjectId('6a0000000000000000000002'),
  ],
  instrutores: [
    ObjectId('6a0000000000000000000011'),
    ObjectId('6a0000000000000000000012'),
    ObjectId('6a0000000000000000000013'),
  ],
  clientes: [
    ObjectId('6a0000000000000000000021'),
    ObjectId('6a0000000000000000000022'),
    ObjectId('6a0000000000000000000023'),
    ObjectId('6a0000000000000000000024'),
    ObjectId('6a0000000000000000000025'),
  ],
  academias: [
    ObjectId('6a0000000000000000000101'),
    ObjectId('6a0000000000000000000102'),
    ObjectId('6a0000000000000000000103'),
  ],
  aulas: [
    ObjectId('6a0000000000000000001001'),
    ObjectId('6a0000000000000000001002'),
    ObjectId('6a0000000000000000001003'),
    ObjectId('6a0000000000000000001004'),
    ObjectId('6a0000000000000000001005'),
    ObjectId('6a0000000000000000001006'),
    ObjectId('6a0000000000000000001007'),
    ObjectId('6a0000000000000000001008'),
  ],
};

const [anaGestora, brunoGestor] = ids.gestores;
const [ruiInstrutor, julianaInstrutora, marcosInstrutor] = ids.instrutores;
const [carla, diego, fernanda, gabriel, helena] = ids.clientes;
const [academiaCentro, academiaLapa, academiaPracaMaua] = ids.academias;

// Insere os usuarios de exemplo
db.usuarios.insertMany([
  // Gestores
  { _id: anaGestora, nome: 'Ana Paula Ribeiro', email: 'ana.ribeiro@movitae.com', senha: SENHA_HASH, genero: 'feminino', nascimento: new Date('1985-03-12'), assinante: false, tipo: 'gestor' },
  { _id: brunoGestor, nome: 'Bruno Carvalho', email: 'bruno.carvalho@movitae.com', senha: SENHA_HASH, genero: 'masculino', nascimento: new Date('1982-11-30'), assinante: false, tipo: 'gestor' },

  // Instrutores
  { _id: ruiInstrutor, nome: 'Rui Fernandes', email: 'rui.fernandes@movitae.com', senha: SENHA_HASH, genero: 'masculino', nascimento: new Date('1990-07-08'), assinante: false, tipo: 'instrutor' },
  { _id: julianaInstrutora, nome: 'Juliana Souza', email: 'juliana.souza@movitae.com', senha: SENHA_HASH, genero: 'feminino', nascimento: new Date('1994-01-25'), assinante: false, tipo: 'instrutor' },
  { _id: marcosInstrutor, nome: 'Marcos Oliveira', email: 'marcos.oliveira@movitae.com', senha: SENHA_HASH, genero: 'masculino', nascimento: new Date('1988-09-14'), assinante: false, tipo: 'instrutor' },

  // Clientes
  { _id: carla, nome: 'Carla Mendes', email: 'carla.mendes@gmail.com', senha: SENHA_HASH, genero: 'feminino', nascimento: new Date('2000-05-15'), assinante: true, tipo: 'cliente' },
  { _id: diego, nome: 'Diego Santos', email: 'diego.santos@gmail.com', senha: SENHA_HASH, genero: 'masculino', nascimento: new Date('1998-02-20'), assinante: false, tipo: 'cliente' },
  { _id: fernanda, nome: 'Fernanda Lima', email: 'fernanda.lima@gmail.com', senha: SENHA_HASH, genero: 'feminino', nascimento: new Date('1995-10-03'), assinante: true, tipo: 'cliente' },
  { _id: gabriel, nome: 'Gabriel Rocha', email: 'gabriel.rocha@gmail.com', senha: SENHA_HASH, genero: 'masculino', nascimento: new Date('2003-12-11'), assinante: false, tipo: 'cliente' },
  { _id: helena, nome: 'Helena Costa', email: 'helena.costa@gmail.com', senha: SENHA_HASH, genero: 'naoInformou', nascimento: new Date('1960-06-22'), assinante: true, tipo: 'cliente' },
]);

// Insere academias de exemplo
db.academias.insertMany([
  {
    _id: academiaCentro,
    nome: 'Academia Centro',
    endereco: { cep: '20090003', logradouro: 'Avenida Rio Branco', numero: '156', complemento: 'Loja 2', bairro: 'Centro', cidade: 'Rio de Janeiro', estado: 'RJ' },
    contato: '2132145000',
    imagens: ['https://exemplo.com/academia-centro-1.jpg', 'https://exemplo.com/academia-centro-2.jpg'],
    funcionamento: {
      diasUteis: { abertura: '05:30', fechamento: '23:00' },
      sabado: { abertura: '08:00', fechamento: '16:00' },
    },
  },
  {
    _id: academiaLapa,
    nome: 'Academia Lapa',
    endereco: { cep: '20230070', logradouro: 'Rua do Lavradio', numero: '84', bairro: 'Lapa', cidade: 'Rio de Janeiro', estado: 'RJ' },
    contato: '21987654321',
    imagens: ['https://exemplo.com/academia-lapa-1.jpg'],
    funcionamento: {
      diasUteis: { abertura: '06:00', fechamento: '22:00' },
      sabado: { abertura: '08:00', fechamento: '18:00' },
      domingo: { abertura: '09:00', fechamento: '13:00' },
    },
  },
  {
    _id: academiaPracaMaua,
    nome: 'Academia Praça Mauá',
    endereco: { cep: '20081262', logradouro: 'Rua Sacadura Cabral', numero: '120', bairro: 'Saúde', cidade: 'Rio de Janeiro', estado: 'RJ' },
    contato: '2125437788',
    imagens: [],
    funcionamento: {
      diasUteis: { abertura: '06:00', fechamento: '21:00' },
      sabado: { abertura: '08:00', fechamento: '12:00' },
      feriados: { abertura: '09:00', fechamento: '12:00' },
    },
  },
]);

// Insere aulas de exemplo
db.aulas.insertMany([
  {
    _id: ids.aulas[0],
    nome: 'Centro - Muay Thai',
    data: new Date('2027-01-11T18:00:00-03:00'),
    instrutor: ruiInstrutor,
    academia: academiaCentro,
    alunos: [carla, fernanda],
    maxAlunos: 20,
    tags: ['adulto', 'luta', 'intermediario'],
  },
  {
    _id: ids.aulas[1],
    nome: 'Centro - Defesa Pessoal Feminina',
    data: new Date('2027-01-12T19:00:00-03:00'),
    instrutor: ruiInstrutor,
    academia: academiaCentro,
    alunos: [carla, fernanda],
    maxAlunos: 15,
    tags: ['feminino', 'defesaPessoal', 'gratuita', 'iniciante'],
  },
  {
    _id: ids.aulas[2],
    nome: 'Centro - Funcional Express',
    data: new Date('2027-01-13T07:00:00-03:00'),
    instrutor: marcosInstrutor,
    academia: academiaCentro,
    alunos: [fernanda],
    maxAlunos: 25,
    tags: ['adulto', 'funcional'],
  },
  {
    _id: ids.aulas[3],
    nome: 'Lapa - Dança de Salão',
    data: new Date('2027-01-14T20:00:00-03:00'),
    instrutor: julianaInstrutora,
    academia: academiaLapa,
    alunos: [carla, helena],
    maxAlunos: 30,
    tags: ['adulto', 'danca', 'iniciante'],
  },
  {
    _id: ids.aulas[4],
    nome: 'Lapa - Yoga ao Amanhecer',
    data: new Date('2027-01-16T08:00:00-03:00'),
    instrutor: julianaInstrutora,
    academia: academiaLapa,
    // Aula lotada: serve para testar a mensagem "Não há vagas disponíveis"
    alunos: [fernanda, helena],
    maxAlunos: 2,
    tags: ['adulto', 'yoga', 'intermediario'],
  },
  {
    _id: ids.aulas[5],
    nome: 'Lapa - Pilates para a Melhor Idade',
    data: new Date('2027-01-18T10:00:00-03:00'),
    instrutor: julianaInstrutora,
    academia: academiaLapa,
    alunos: [helena],
    maxAlunos: 10,
    tags: ['idoso', 'pilates', 'iniciante'],
  },
  {
    _id: ids.aulas[6],
    nome: 'Praça Mauá - Aulão de Aeróbico',
    data: new Date('2027-01-17T09:00:00-03:00'),
    instrutor: marcosInstrutor,
    academia: academiaPracaMaua,
    alunos: [carla, diego, fernanda, gabriel],
    maxAlunos: 50,
    tags: ['adulto', 'aerobico', 'gratuita'],
  },
  {
    _id: ids.aulas[7],
    nome: 'Praça Mauá - Judô Infantil',
    data: new Date('2027-01-19T15:00:00-03:00'),
    instrutor: ruiInstrutor,
    academia: academiaPracaMaua,
    alunos: [],
    maxAlunos: 12,
    tags: ['infantil', 'luta', 'iniciante'],
  },
]);

// Resumo do que ficou no banco
({
  usuarios: db.usuarios.countDocuments(),
  academias: db.academias.countDocuments(),
  aulas: db.aulas.countDocuments(),
});
