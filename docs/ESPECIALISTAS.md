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

## Vereditos ESP-01 a ESP-21 da correção de 31/12/2026

Referência, decisão e evidência por departamento, amarrados ao HEAD base
65be2701d250 e ao commit desta correção. N/A só por superfície inexistente.

| Especialista | Veredito | Evidência neste produto |
|---|---|---|
| ESP-01 Produto e requisitos | PASSA | Dor datada de 29/12/2026 com CVE-2026-161558 e CVE-2026-161559, critérios no README e suíte `tests/produto.test.js` |
| ESP-02 Arquitetura de software | PASSA | Núcleo puro em `src/lib/core.js` sem DOM nem rede, UI em `src/ui.js`, CLI em `automacao/verificar-config.mjs` |
| ESP-03 UX, UI e design system | PASSA | Tokens e identidade industrial em `src/styles.css` e `interface-descritor.json`, capturas nos 3 tamanhos olhadas |
| ESP-04 Front-end | PASSA | Console zero, estados carregando, vazio e erro, DOM só com textContent e trava sem-innerhtml |
| ESP-05 Back-end e API | N/A | Sem servidor e sem API: produto estático e local, a CLI lê arquivo local e devolve código de saída |
| ESP-06 Dados e BI | PASSA | Fontes com data e validade até 31/03/2027 em `src/lib/dados.js`, frescor que falha ao vencer, score decomposto |
| ESP-07 Mobile | PASSA | Captura mobile 390 sem overflow, cartões empilhados e PWA com manifesto e ícones |
| ESP-08 Desktop | N/A | Sem app desktop: superfície é navegador e PWA instalável |
| ESP-09 IoT e embarcado | N/A | Sem hardware e sem firmware neste recorte |
| ESP-10 Cloud, DevOps e SRE | PASSA | Pages por workflow, 11 workflows com permissões mínimas, actions fixadas por SHA e uptime agendado |
| ESP-11 Segurança ofensiva | PASSA | Fuzz de 4000 iterações com semente fixa, entrada maliciosa e importação limitada a 200 mil caracteres testadas |
| ESP-12 Segurança defensiva e AppSec | PASSA | CodeQL, Semgrep, Gitleaks, TruffleHog, Trivy, Socket e ZAP agendado; alerta js/overly-large-range corrigido na causa nesta passada |
| ESP-13 Privacidade, LGPD e governança de IA Aplicada | PASSA | Sem conta, sem telemetria, dado só no aparelho, alerta para não colar segredo e `PRIVACY.md` |
| ESP-14 QA e testes em todas as camadas | PASSA | Matriz A65 em `docs/MATRIZ-TESTES.md`, coverage com piso, mutação Stryker semanal e regressão visual com baselines |
| ESP-15 Performance | PASSA | Budget em `scripts/performance-budget.mjs`, gzip JS e CSS abaixo de 16,5 KB e lighthouserc versionado |
| ESP-16 Acessibilidade | PASSA | Axe sem critical ou serious, teclado conferido, foco visível e bloco de cores forçadas adicionado em `src/styles.css` nesta correção |
| ESP-17 Código limpo e higiene | PASSA | Lint, format-check, typecheck e knip no CI, nenhum arquivo de UI acima de 800 linhas |
| ESP-18 Documentação e DX | PASSA | README com como rodar, THREAT-MODEL com catálogo A57 a A64, runbook operacional específico em `docs/RUNBOOK.md` |
| ESP-19 Release e supply chain | PASSA | Lockfile, Dependabot com cooldown, SBOM no CI, actions.lock e rollback documentado |
| ESP-20 Observabilidade e incidente | PASSA | Canário A49 em https no README e no THREAT-MODEL com trava que exige https, `docs/INCIDENT-RESPONSE.md` e runbook com escalação |
| ESP-21 Dados, ML e IA Aplicada | PASSA | Sem modelo treinado: regra explicável sinal por sinal com fonte e data, referência langfuse aplicada ao score decomposto |
