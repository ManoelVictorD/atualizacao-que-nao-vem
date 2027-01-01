# Runbook de operação do Atualização Que Não Vem

Este runbook cobre a operação do site estático e da CLI de conferência de
configuração MCP. Não há servidor próprio: a subida é o GitHub Pages a partir
da main, e o dado de quem usa fica no navegador da pessoa.

## Subida e publicação

1. Conferir localmente com `npm ci --ignore-scripts`, `npm test` e
   `npm run build`, sem rodar script de instalação de dependência.
2. Publicar um commit na main pela rota de API do conector GitHub, com
   dry-run antes e conferência do HEAD remoto antes e depois.
3. O workflow `pages.yml` publica o artefato; a página pública é
   https://manoelvictord.github.io/atualizacao-que-nao-vem/ e o título
   conferido ao vivo fecha a subida. Se o Pages não atualizar, olhar o run
   do workflow `pages.yml` no HEAD publicado antes de republicar qualquer
   coisa, para não duplicar publicação.

## Saúde e sinais

- Uptime: workflow `uptime.yml` confere a página publicada e falha alto se
  o endereço sair do ar.
- Frescor: `scripts/check-frescor.mjs` e `tests/frescor.test.js` falham
  quando a validade de 31/03/2027 vencer sem reconferência das fontes de
  CVE-2026-161558 e CVE-2026-161559 em `src/lib/dados.js`.
- Canário A49: o workflow `canary-trava.yml` exige a URL https do canário
  no README e no THREAT-MODEL, sem nunca acessar essa URL.
- CI do HEAD: testes com coverage, lint, typecheck, knip, links, console
  silencioso, axe, regressão visual e budget de performance precisam estar
  verdes no HEAD publicado; fila pendente não é saúde.

## Diagnóstico de incidente

- Página fora do ar ou título errado: ler o log do run de `pages.yml` e do
  `uptime.yml` no HEAD, nunca republicar às cegas.
- Veredito errado para um pacote: reproduzir com o caso em
  `tests/produto.test.js`, conferir `PACOTES` e `analisarConfig` em
  `src/lib/core.js` e a fonte datada em `src/lib/dados.js`. Correção de
  regra entra com teste novo na mesma passada.
- Alerta de segurança novo: ler a regra e a linha do alerta, corrigir a
  causa no código e só então deixar a varredura seguinte fechar o alerta.
  Dispensa sem correção real não é procedimento deste repositório.
- Segredo colado por quem usa: o produto alerta e não envia nada; a
  orientação é apagar o valor da configuração, mover para o cofre do
  sistema e trocar o segredo se ele já circulou.
- CLI semanal falhando: rodar `node automacao/verificar-config.mjs` no
  arquivo de configuração local e ler o código de saída; achado de pacote
  sem correção no npm é falha esperada até trocar a rota do servidor MCP.

## Rollback

1. Identificar o último HEAD com CI verde e página conferida.
2. Reverter o commit defeituoso com um commit novo de reversão na main,
   nunca reescrevendo o histórico publicado.
3. Aguardar o workflow `pages.yml` republicar e conferir a página ao vivo
   e o título antes de declarar o rollback concluído.
4. Registrar o incidente, a causa e o HEAD restaurado em
   `docs/INCIDENT-RESPONSE.md`, com o teste de regressão que impede a
   volta do defeito.

## Escalação e contatos

- Mantenedor e dono da decisão: Manoel Victor Duarte, pelo canal privado
  de relato de vulnerabilidade do repositório e pelo `SECURITY.md`.
- Vulnerabilidade neste produto: relato privado, nunca issue pública com
  detalhe explorável.
- Fonte de CVE desatualizada ou correção publicada no npm: escalar para
  reconferência da fonte antes de mudar qualquer veredito exibido, porque
  o produto inteiro depende de a correção estar ou não no registro onde a
  pessoa instala.
- Procedimento exercitado nesta correção de 31/12/2026: snapshot
  sincronizado ao HEAD remoto, dry-run de publicação conferido e página
  pública relida após o push, com o resultado registrado no log da
  correção.
