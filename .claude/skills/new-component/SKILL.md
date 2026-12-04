---
name: new-component
description: Cria um novo componente React do Dio Bank seguindo as convenções do projeto (pasta própria, interface de props, Chakra UI v3, paleta de cores). Use quando pedirem um novo componente, card, botão, input, etc.
---

# Criar componente

Argumento: o nome do componente em PascalCase e o que ele deve fazer.

## Passos

1. Verifique se já existe um componente parecido em `src/components/` que possa ser reaproveitado ou estendido (`ButtonForm`, `InputForm`, `CardInfo`, `Header`, etc.). Se existir, proponha isso antes de criar um novo.
2. Crie `src/components/<Nome>/<Nome>.tsx` com este formato:

```tsx
import { Box } from "@chakra-ui/react";

interface I<Nome> {
  // props tipadas; nada de `any`
}

export const <Nome> = ({ ... }: I<Nome>) => {
  return (
    <Box>...</Box>
  );
};
```

## Convenções

- Use **named export** (`export const`), que é o padrão da maioria dos componentes. `CardInfo` usa default export por exceção; não replique isso.
- Use Chakra UI **v3**: `gap`, `Field.Root`/`Field.Label`, `InputGroup startElement/endElement`, `loading`/`disabled`. Não use APIs de v2 (`FormControl`, `isLoading`, `spacing`, `extendTheme`).
- Paleta: `#082249` (azul-marinho/títulos), `#1546B3` (botão primário), `#2563EB` (links/foco), `#DCE4EF` (bordas), `#64748B` (texto secundário), `#F3F6FD` (fundo da página), `white` (cards).
- Ícones e imagens ficam em `public/icons/` e são referenciados como `"/icons/arquivo.svg"`. Também é possível usar `react-icons`.
- Textos visíveis em português.
- Handlers vindos do pai são tipados (ex.: `onClick?: () => void`, `onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void`).

## Depois de criar

- Se o componente tiver lógica (estado, formatação, condicionais), ofereça usar o agente `test-writer` para criar `<Nome>.test.tsx`.
- Rode `npx tsc --noEmit` para garantir que tipa.
