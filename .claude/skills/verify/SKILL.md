---
name: verify
description: Verifica se o Dio Bank está saudável: checagem de tipos, testes (sem watch) e, opcionalmente, o build. Use depois de mudanças no código, antes de um commit ou quando perguntarem se "está tudo funcionando".
---

# Verificar o projeto

Rode os passos em sequência e reporte o resultado **real** de cada um.

1. **Tipos**
   ```
   npx tsc --noEmit
   ```
2. **Testes** (sem watch; a API mock tem atraso de 3 s, então os testes de login são lentos)
   ```
   $env:CI = "true"; npm test -- --watchAll=false
   ```
3. **Build** (só se for pedido, ou antes de entregar o desafio; é mais demorado)
   ```
   npm run build
   ```
   Com `CI=true`, o CRA trata warnings do ESLint como erro. Rode sem `CI` se quiser apenas ver os warnings.

## Relatório

- Para cada passo, informe ✅ ou ❌.
- Para cada falha, mostre o trecho relevante da saída (o arquivo:linha e a mensagem), não o log inteiro.
- Diga se a falha parece ser no teste ou na implementação (ex.: o teste espera o CPF na mensagem de boas-vindas, mas `login` usa o `name`).
- Não corrija nada automaticamente; pergunte antes de alterar código.
