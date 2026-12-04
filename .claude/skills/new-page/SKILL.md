---
name: new-page
description: Cria uma nova página/rota no Dio Bank (arquivo em src/pages, registro em App.tsx, carregamento de dados via api). Use quando pedirem uma nova tela, página ou rota.
---

# Criar página

Argumento: o nome da página, o path da rota (em português, como `/conta/:id` e `/infoconta`) e o que a página exibe.

## Passos

1. Crie `src/pages/<Nome>.tsx` com **default export** (padrão das páginas existentes: `Home`, `Account`, `InfoAccount`).
2. Registre a rota em `src/App.tsx`, dentro de `<Routes>`, **antes** da rota `path="*"`:
   ```tsx
   <Route path="/caminho" element={<Nome />} />
   ```
   O `Layout` (Header + fundo `#F3F6FD`) já envolve todas as rotas; não o repita na página.
3. Se a página precisar de dados da conta:
   - Busque com `api()` (de `src/api.ts`) dentro de `useEffect`.
   - Enquanto os dados forem `null`/`undefined`, mostre `<Spinner size="xl" color="#082249" />` centralizado.
   - Tipe o retorno com uma interface. Não use `any`. Se já existir uma interface equivalente em outra página, mova-a para um lugar compartilhado (ex.: `src/types.ts`) em vez de duplicá-la.
4. Se a página depender de um parâmetro de rota (`useParams`), inclua esse parâmetro nas dependências do `useEffect`. Faça redirects com `navigate(...)` **dentro de `useEffect`**, nunca durante o render.
5. Para links internos, use `Link` de `react-router-dom`, não `<a href>`.
6. Os textos visíveis ficam em português; use a paleta e os componentes existentes (`CardInfo`, `ButtonForm`, etc.).

## Depois de criar

- Rode `npx tsc --noEmit`.
- Ofereça usar o agente `test-writer` para um teste da página (com `MemoryRouter` e `api` mockado).
