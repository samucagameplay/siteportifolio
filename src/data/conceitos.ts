/** Mini-aulas do quadro "Conceito rápido". Use no máximo 3 linhas de código. */
export const conceitos = [
  {
    titulo: "const não congela o objeto",
    texto:
      "Ele impede trocar a variável, mas o que está dentro do objeto ainda pode mudar.",
    codigo: `const user = { nome: "Ana" };
user.nome = "Bia"; // funciona
user = {};         // erro`,
  },
  {
    titulo: "A diferença entre == e ===",
    texto:
      "O == converte os tipos antes de comparar. O === compara sem converter, por isso é o mais seguro.",
    codigo: `"1" == 1;  // true
"1" === 1; // false`,
  },
  {
    titulo: "map cria uma lista nova",
    texto: "Ele passa por cada item e devolve outra lista. A original não muda.",
    codigo: `const notas = [1, 2, 3];
notas.map((n) => n * 2); // [2, 4, 6]
notas;                   // [1, 2, 3]`,
  },
  {
    titulo: "O ?. evita erro com valor vazio",
    texto:
      "Se cliente for null ou undefined, a leitura para ali e o programa não quebra.",
    codigo: `const pedido = { cliente: null };
pedido.cliente?.nome; // undefined
pedido.cliente.nome;  // erro`,
  },
  {
    titulo: "Quando usar ?? no lugar de ||",
    texto:
      "O || também descarta 0 e texto vazio. O ?? só troca null e undefined.",
    codigo: `const estoque = 0;
estoque || 10; // 10
estoque ?? 10; // 0`,
  },
];
