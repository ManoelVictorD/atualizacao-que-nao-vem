# Auditoria especializada do Atualização Que Não Vem

Produto do tipo Automação/IA, lote de 31/12/2026, row 4009 do Painel de Publicações, aprovado por Manoel em 31/12/2026 na retomada integral dos lotes nomeados.

## Dor e recorte

CVEs de servidores MCP publicadas em 29/12/2026 (CVE-2026-161558 Gmail e CVE-2026-161559 Godot) não têm correção no npm, repositório arquivado ou conserto só no GitHub, e atualizar não resolve.

Automação que detecta servidor MCP com CVE sem correção publicada no npm, como CVE-2026-161558 e CVE-2026-161559, analisa a configuração local e aponta a troca de rota com IA Aplicada explicável.

## Fatos deste documento

- Campos de entrada: pacote, uso, ferramentaExposta, config.
- Fontes com data: cves (2026-12-29); fixar (2026-12-29); segredo (2026-12-29).
- Dados conferidos em 31/12/2026, válidos até 31/03/2027, com mecanismo que falha ao vencer.
- Número que a fonte não pública entra como não publicado ou como premissa declarada, nunca como zero inventado.
- Tudo roda localmente, sem conta, sem telemetria e sem pedir senha, CPF ou cartão.

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.

## Vereditos AUD da correção de 31/12/2026 (auditoria das 22:40)

Base conferida: HEAD 65be2701d250, CI verde nesse HEAD com 7 workflows,
capturas versionadas olhadas nesta passada e snapshot sincronizado ao HEAD
remoto antes de qualquer edição. O commit desta correção carrega estes
vereditos na árvore do novo HEAD, e o CI do novo HEAD é a prova seguinte.

| Auditor | Veredito | Evidência desta disciplina |
|---|---|---|
| AUD-01 design e personalidade | PASSA | Folha de contato conferida nas capturas `tests/visual/resultado-desktop.png` e `resultado-mobile.png`: placa industrial escura com borda amarela, título em fonte mono maiúscula e cartões de métrica próprios do tema atualização que não vem; identidade registrada em `interface-descritor.json` com seções industrial-topo, formulário, resultado e fontes, paleta própria sem navy e teal da Armadaine, diferenciação de layout contra o modelo troca-sem-briga declarada no log do lote com semelhança máxima 0,65 abaixo do corte 0,70 |
| AUD-02 layout visual | PASSA | Screenshot desktop 1440, tablet 768 e mobile 390 olhados nesta passada a partir de `tests/visual/`: rubrica item a item sem sobreposição, sem texto fora de card, sem corte lateral e overflow horizontal zero cobrado por `scripts/visual-regression.mjs` com baselines versionadas; no mobile os cartões de métrica empilham em uma coluna e o valor 98/100 fica inteiro |
| AUD-03 UX e navegação | PASSA | Percurso exercitado nos 3 viewports pelo gate visual: preencher pacote, uso e ferramenta exposta, colar a configuração, ler o veredito 98/100, conferir sinais com fonte e data, salvar caso e exportar JSON; foco de teclado e estados carregando, vazio e erro testados, navegação por âncoras da marca à esquerda e não só rolagem genérica |
| AUD-04 acessibilidade e performance | PASSA | Relatório axe sem violação critical ou serious nos 3 viewports por `scripts/axe-check.mjs`, contraste do texto claro sobre fundo escuro conferido nas capturas, budget numérico em `scripts/performance-budget.mjs` com gzip JS e CSS abaixo de 16,5 KB e CLS vigiado no gate; nesta correção entrou o bloco de cores forçadas em `src/styles.css` com CanvasText, Highlight e ButtonText |
| AUD-05 front-end e código | PASSA | Console zero cobrado por `scripts/console-check.mjs` com escuta de console e pageerror, innerHTML proibido por `scripts/sem-innerhtml.mjs`, sem monolito de UI acima de 800 linhas, lint, typecheck e knip no CI; nesta correção `textoSeguro` em `src/lib/validators.js` trocou a faixa de controle literal que gerou o alerta CodeQL js/overly-large-range número 6 por filtro por code point equivalente |
| AUD-08 arsenal aplicado | PASSA | Cadeia referência, decisão e evidência em `docs/ARSENAL-APLICADO.md`: n8n sustentou a CLI com código de saída em `automacao/verificar-config.mjs`, nuclei sustentou a checagem por padrão nomeado com CVE e CVSS em `verificarConfigTexto`, langfuse sustentou o score de exposição decomposto sinal por sinal e Infisical sustentou o alerta de segredo fora do texto |
| AUD-09 cético independente | PASSA | Segunda verificação tentando refutar cada PASSA acima: o canário estava em http e a trava aceitava http, refutação confirmada e corrigida para https nos dois arquivos e na trava; o alerta CodeQL número 6 era real na faixa literal de `validators.js` e foi corrigido na causa, sem dispensa; runbook genérico sem rollback e escalação foi reescrito específico; nenhum PASSA ficou só na palavra, cada um aponta arquivo, número ou captura conferidos |
