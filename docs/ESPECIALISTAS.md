# Especialistas e vereditos do Atualização Que Não Vem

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

## Arsenal aplicado: referencia, decisão e evidência

Arsenal e para aplicar, não para colecionar. Cada referência abaixo foi
estudada no arsenal de referências GitHub, incluindo a varredura de
31/12/2026 com 35 referências novas e a fila A108, e sustentou uma
decisão visível neste produto. Referência pertinente sem aplicação
reprova e corrige na mesma passada; superfície inexistente entra como
não aplicável nomeado, nunca por improbabilidade.

| Referencia estudada | Decisao que ela sustentou | Evidencia no produto |
|---|---|---|
| n8n-io/n8n (Automacao) | Automacao que roda na rotina: CLI com código de saída para entrar em verificação semanal sem clique | automacao/verificar-config.mjs com exit code; docs/AUTOMACAO.md |
| projectdiscovery/nuclei (Cybersecurity) | Checagem por padrão nomeado: pacote vulnerável, npx sem versão e possível segredo viram sinal com fonte | verificarConfigTexto em src/lib/core.js com CVE, CVSS e data da fonte |
| langfuse/langfuse (Observabilidade de IA) | IA Aplicada explicável por regras: cada ponto do score de exposição tem motivo legível, sem caixa-preta | score decomposto sinal por sinal em src/lib/core.js e relatório em texto puro |
| Infisical/infisical (Cybersecurity) | Segredo fora do texto: possivel token colado e sinal grave com ordem de apagar e trocar o valor | deteccao de token em analisarConfig e alerta no resultado |

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.
