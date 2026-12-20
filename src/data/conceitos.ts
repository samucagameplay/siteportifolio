/**
 * Mini-aulas. O título, o texto e o código aparecem no quadro "Conceito
 * rápido" (use até 3 linhas de código). As seções formam o artigo completo
 * em /conceitos/slug. Depois de publicar, não mude o slug: é o endereço.
 */
export interface Conceito {
  slug: string;
  titulo: string;
  /** Como o artigo aparece no Google. */
  tituloDaBusca: string;
  resumoDaBusca: string;
  texto: string;
  codigo: string;
  secoes: { titulo: string; paragrafos: string[]; codigo?: string }[];
}

export const conceitos: Conceito[] = [
  {
    slug: "const-nao-congela-objeto",
    tituloDaBusca: "const em JavaScript: por que o objeto ainda muda",
    resumoDaBusca:
      "Entenda por que um objeto criado com const ainda pode ser alterado em JavaScript, como usar Object.freeze e quando escolher const ou let.",
    titulo: "const não congela o objeto",
    texto:
      "Ele impede trocar a variável, mas o que está dentro do objeto ainda pode mudar.",
    codigo: `const user = { nome: "Ana" };
user.nome = "Bia"; // funciona
user = {};         // erro`,
    secoes: [
      {
        titulo: "O que o const faz em JavaScript",
        paragrafos: [
          "O const cria uma ligação fixa entre o nome e o valor. Depois de criar user, esse nome não pode apontar para outra coisa. Se você tentar, o JavaScript lança um TypeError.",
          "Quando o valor é um objeto ou uma lista, a ligação fixa é com o objeto, não com o que está dentro dele. Por isso user.nome = \"Bia\" funciona: o objeto continua o mesmo, só o conteúdo mudou.",
        ],
      },
      {
        titulo: "Como impedir que o objeto mude",
        paragrafos: [
          "Use Object.freeze. Em módulos e no modo estrito, tentar alterar um objeto congelado gera erro. Fora deles, a alteração é ignorada sem aviso.",
          "O congelamento vale só para o primeiro nível. Se houver um objeto dentro do outro, o de dentro ainda pode mudar.",
        ],
        codigo: `const user = Object.freeze({
  nome: "Ana",
  endereco: { cidade: "Recife" },
});
// Esta linha ainda funciona:
user.endereco.cidade = "Natal";`,
      },
      {
        titulo: "Quando usar const ou let",
        paragrafos: [
          "Comece sempre com const. Troque por let só quando a variável precisar receber outro valor, como em um contador. Assim, quem lê o código já sabe o que pode mudar.",
        ],
      },
    ],
  },
  {
    slug: "diferenca-entre-igualdade-dupla-e-tripla",
    tituloDaBusca: "Diferença entre == e === em JavaScript",
    resumoDaBusca:
      "Veja a diferença entre == e === em JavaScript, com exemplos de conversão de tipos, comparação de objetos e quando usar cada um.",
    titulo: "A diferença entre == e ===",
    texto:
      "O == converte os tipos antes de comparar. O === compara sem converter, por isso é o mais seguro.",
    codigo: `"1" == 1;  // true
"1" === 1; // false`,
    secoes: [
      {
        titulo: "O que o == faz",
        paragrafos: [
          "Quando os tipos são diferentes, o == tenta converter os valores antes de comparar. As regras de conversão são muitas, e o resultado nem sempre é o que parece.",
        ],
        codigo: `0 == "";   // true
0 == "0";  // true
"" == "0"; // false`,
      },
      {
        titulo: "O que o === faz",
        paragrafos: [
          "O === só devolve true quando o tipo e o valor são iguais. Não há conversão, então não há surpresa.",
          "Com objetos, os dois operadores verificam se é o mesmo objeto, não se o conteúdo é igual.",
        ],
        codigo: `const a = { id: 1 };
const b = { id: 1 };
a === b; // false, são dois objetos`,
      },
      {
        titulo: "Existe um bom uso para o ==?",
        paragrafos: [
          "Um uso aceito é valor == null, que dá true tanto para null quanto para undefined. Fora esse caso, use === por padrão.",
        ],
      },
    ],
  },
  {
    slug: "map-cria-uma-lista-nova",
    tituloDaBusca: "map em JavaScript: como funciona, com exemplos",
    resumoDaBusca:
      "Aprenda como o map funciona em JavaScript, a diferença entre map e forEach e os erros mais comuns, com exemplos curtos de código.",
    titulo: "map cria uma lista nova",
    texto: "Ele passa por cada item e devolve outra lista. A original não muda.",
    codigo: `const notas = [1, 2, 3];
notas.map((n) => n * 2); // [2, 4, 6]
notas;                   // [1, 2, 3]`,
    secoes: [
      {
        titulo: "Como o map funciona",
        paragrafos: [
          "O map chama a sua função uma vez para cada item e guarda o que ela devolve. No fim, você recebe uma lista nova com o mesmo tamanho da original.",
          "Um erro comum é abrir chaves na função e esquecer o return. Nesse caso, a lista nova vem cheia de undefined.",
        ],
        codigo: `[1, 2].map((n) => { n * 2; });        // [undefined, undefined]
[1, 2].map((n) => { return n * 2; }); // [2, 4]`,
      },
      {
        titulo: "map ou forEach?",
        paragrafos: [
          "Use map quando você quer a lista transformada. Use forEach quando só quer fazer algo com cada item, como mostrar na tela. O forEach sempre devolve undefined.",
        ],
      },
      {
        titulo: "Cuidado com objetos dentro da lista",
        paragrafos: [
          "A lista é nova, mas os objetos dentro dela são os mesmos. Se você alterar um deles, a lista original também mostra a mudança. Para evitar isso, devolva uma cópia.",
        ],
        codigo: `const users = [{ nome: "Ana" }];
users.map((u) => ({ ...u, ativo: true }));
users; // [{ nome: "Ana" }]`,
      },
    ],
  },
  {
    slug: "optional-chaining-evita-erro",
    tituloDaBusca: "Optional chaining (?.) em JavaScript",
    resumoDaBusca:
      "Saiba o que é optional chaining em JavaScript, como o ?. evita erro com null e undefined e como definir um valor padrão.",
    titulo: "O ?. evita erro com valor vazio",
    texto:
      "Se cliente for null ou undefined, a leitura para ali e o programa não quebra.",
    codigo: `const pedido = { cliente: null };
pedido.cliente?.nome; // undefined
pedido.cliente.nome;  // erro`,
    secoes: [
      {
        titulo: "O que é optional chaining",
        paragrafos: [
          "É o nome do operador ?. em JavaScript. Ele olha o que vem antes: se for null ou undefined, para a leitura e devolve undefined. Se tiver valor, segue normalmente.",
          "Sem ele, ler uma propriedade de null gera um TypeError, um dos erros mais comuns ao trabalhar com dados de uma API.",
        ],
      },
      {
        titulo: "Também funciona com listas e funções",
        paragrafos: [
          "Para listas, use ?. antes dos colchetes. Para funções, use antes dos parênteses: ela só é chamada se existir.",
        ],
        codigo: `const dados = {};
dados.itens?.[0];  // undefined
dados.aoSalvar?.(); // undefined`,
      },
      {
        titulo: "Como definir um valor padrão",
        paragrafos: [
          "Junte com o operador ??, que entra em ação quando o resultado é null ou undefined.",
          "Só não coloque ?. em tudo. Se um valor é obrigatório, é melhor o erro aparecer do que ficar escondido.",
        ],
        codigo: `const pedido = { cliente: null };
pedido.cliente?.nome ?? "Sem nome"; // "Sem nome"`,
      },
    ],
  },
  {
    slug: "diferenca-entre-nullish-e-ou",
    tituloDaBusca: "Diferença entre ?? e || em JavaScript",
    resumoDaBusca:
      "Entenda a diferença entre ?? (nullish coalescing) e || em JavaScript e por que o || pode trocar um 0 ou um texto vazio sem você querer.",
    titulo: "Quando usar ?? no lugar de ||",
    texto:
      "O || também descarta 0 e texto vazio. O ?? só troca null e undefined.",
    codigo: `const estoque = 0;
estoque || 10; // 10
estoque ?? 10; // 0`,
    secoes: [
      {
        titulo: "O problema do || com valor padrão",
        paragrafos: [
          "O || devolve o segundo valor sempre que o primeiro é considerado falso. Isso inclui 0, texto vazio, false e NaN, além de null e undefined.",
          "Em um estoque zerado, por exemplo, o 0 é uma informação válida. Com ||, ele viraria 10 e a tela mostraria um número errado.",
        ],
      },
      {
        titulo: "O que o ?? faz de diferente",
        paragrafos: [
          "O ??, chamado de nullish coalescing, só usa o segundo valor quando o primeiro é null ou undefined. Qualquer outro valor é mantido.",
        ],
        codigo: `false ?? true;    // false
"" ?? "vazio";    // ""
null ?? "padrão"; // "padrão"`,
      },
      {
        titulo: "Quando o || ainda serve",
        paragrafos: [
          "Use || quando um texto vazio também deve ser trocado, como em nome || \"Anônimo\".",
          "Se precisar misturar os dois na mesma expressão, use parênteses. Sem eles, o JavaScript acusa erro de sintaxe.",
        ],
        codigo: `const nome = "";
(nome || null) ?? "Anônimo"; // "Anônimo"`,
      },
    ],
  },
];
