# Rick and Morty Episodes

Aplicacao React + TypeScript para explorar episodios de Rick and Morty com foco em UX responsiva e detalhamento completo de episodio em modal.

## Objetivo funcional

A tela principal lista episódios e permite abrir um modal com informações completas do episódio selecionado:

- Número do episódio
- Nome
- Data em que foi ao ar
- Lista de personagens do episódio
- Para cada personagem: foto, nome, espécie e status
- Favoritar e desfavoritar episódios
- Marcar episódios como vistos
- Listar episódios favoritos com filtro dedicado na interface
- Buscar episódios pelo nome

## Ecossistema e arquitetura

- React 19 + TypeScript + Vite para renderizacao moderna com HMR e build otimizado
- Zustand para estado global de episódios, seleção, favoritos e assistidos
- Axios para consumo da API GraphQL pública
- Zod para validação de contrato em runtime dos dados recebidos
- CSS modular por responsabilidades de layout e componentes visuais

## Estrutura do projeto

```text
.
├── index.html
├── package.json
├── README.md
├── tsconfig.json
├── vite.config.js
├── public/
└── src/
	├── App.tsx
	├── index.css
	├── main.tsx
	├── vite-env.d.ts
	├── api/
	│   └── episodeApi.ts
	├── components/
	│   └── EpisodeModal.tsx
	├── schemas/
	│   └── episodeSchema.ts
	└── store/
		└── useEpisodeStore.ts
```

## Fluxo de dados

1. `useEpisodeStore` dispara `fetchEpisodes`.
2. `episodeApi` consulta GraphQL paginado (`info.next`) até carregar todos os episódios e valida com `EpisodeArraySchema`.
3. `App` renderiza lista/tabela responsiva, busca, favoritos e assistidos.
4. Clique no episódio abre `EpisodeModal` com detalhes e grid de personagens.

## Regras de interface

- Alternância de visualização entre `Todos` e `Favoritos`.
- Busca por nome aplicada sobre a visualização atual.
- Favoritos e assistidos persistidos em `localStorage`.

## Experiência responsiva

- Desktop: tabela com ações e leitura rápida de metadados.
- Mobile/tablet: cartões de episódios com mesma capacidade funcional.
- Modal com rolagem interna, grid adaptativo de personagens e imagens otimizadas com `loading="lazy"`.

## Instalação e execução

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run typecheck
npm run build
npm run preview
```

## Testes

```bash
npm run test
npm run test:watch
```

Arquivos de teste criados:

- `src/App.test.tsx`
- `src/api/episodeApi.test.ts`
- `src/store/useEpisodeStore.test.ts`
- `src/test/setup.ts`

## API

Endpoint GraphQL utilizado: `https://rickandmortyapi.com/graphql`
