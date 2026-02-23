console.log("-------------------------------")
console.log("Exercicio1")

const nomes = ["Ana","Carlos","Bruna","Diego"]

nomes.forEach(nome => console.log(`Nome:${nome}`))

console.log("-------------------------------")
console.log("Exercicio2")
console.log()

const numeros = [2,4,6,8]

numeros.forEach(numero => console.log(`${numero * 2}`))

console.log("-------------------------------")
console.log("Exercicio3")
console.log()

const numeros2 = [1, 2, 3, 4, 5];

const quadrados = numeros2.map(numero => numero * numero);

console.log(quadrados);

console.log("-------------------------------")
console.log("Exercicio4")
console.log()

const alunos = ["João", "Maria", "Pedro"];

const novoaluno = alunos.map(novo => console.log(`Nome:${novo} ativo: true`))

console.log("-------------------------------")
console.log("Exercicio5")
console.log()

const numeros3 = [10, 15, 20, 25, 30];

const maioresQue20 = numeros3.filter(numero => numero > 20);

console.log(maioresQue20)

console.log("-------------------------------")
console.log("Exercicio6")
console.log()

const tarefas = [
{ id: 1, titulo: "Estudar JS", concluida: true },
{ id: 2, titulo: "Praticar React", concluida: false },
{ id: 3, titulo: "Fazer exercícios", concluida: true }
];

const tarefafeita = tarefas.filter(feito => feito.concluida)

console.log(tarefafeita)

console.log("-------------------------------")
console.log("Exercicio7")
console.log()

const valores = [10, 20, 30, 40];

const total = valores.reduce((acumulador, valorAtual) => {
  return acumulador + valorAtual;
}, 0);

console.log(total);

console.log("-------------------------------")
console.log("Exercicio8")
console.log()

const frutas = ["maçã", "banana", "maçã", "laranja", "banana"];

const contagem = frutas.reduce((acumulador, fruta) => {
  if (acumulador[fruta]) {
    acumulador[fruta] += 1;
  } else {
    acumulador[fruta] = 1;
  }
  return acumulador;
}, {});

console.log(contagem);

console.log("-------------------------------")
console.log("Exercicio9")
console.log()

const produtos = [
{ nome: "Notebook", preco: 3500 },
{ nome: "Mouse", preco: 80 },
{ nome: "Teclado", preco: 150 }
];

const nomesCaros = produtos
  .filter(produto => produto.preco > 100)
  .map(produto => produto.nome);

console.log(nomesCaros); 

console.log("-------------------------------")
console.log("Exercicio10")
console.log()


/*1 - a) Renderizar uma lista na tela
R: map, Porque precisamos transformar cada item em JSX. map retorna um novo array sem modificar o original.

2 - b) Somar o total de um carrinho
R: reduce, Porque precisamos reduzir todos os valores a um único número (total).

3 - c) Exibir apenas itens ativos
R: filter, Porque queremos selecionar somente os itens que atendem a uma condição.

4 - d) Apenas executar um console.log para cada item
R: forEach, Porque queremos executar efeitos colaterais sem criar um novo array.
*/


