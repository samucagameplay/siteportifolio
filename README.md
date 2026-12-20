# samuelfelipedev.com.br

Página de links do Samuel Felipe, feita com Next.js e Tailwind.

## Mudar os links

Edite só o arquivo `src/data/links.ts`. Cada link tem título, descrição, URL, grupo, destaque, afiliado e ativo. O significado de cada campo está explicado no começo do arquivo.

Os textos do quadro "Conceito rápido" ficam em `src/data/conceitos.ts`. A frase do topo e o código do Umami ficam em `src/data/site.ts`.

## Testar no computador

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

Antes de publicar, rode `npm run lint` e `npm run build`.

## Publicar

O site está na Vercel.
