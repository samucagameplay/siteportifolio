# samuelfelipedev.com.br

Página de links do Samuel Felipe, feita com Next.js e Tailwind.

## Mudar os links

Edite só o arquivo `src/data/links.ts`. Cada link tem título, descrição, URL, grupo, destaque, afiliado e ativo. O significado de cada campo está explicado no começo do arquivo.

Os textos do quadro "Conceito rápido" e os artigos de `/conceitos` ficam em `src/data/conceitos.ts`. A frase do topo, o WhatsApp, o código do Umami e o do Google ficam em `src/data/site.ts`.

## Testar no computador

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

Antes de publicar, rode `npm run lint` e `npm run build`.

## Publicar

O site está na Vercel.
