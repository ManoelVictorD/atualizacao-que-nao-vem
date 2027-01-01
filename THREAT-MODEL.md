# Modelo de ameaças do Atualização Que Não Vem

## Superfície

Aplicação estática e local publicada no GitHub Pages, com código aberto em https://github.com/ManoelVictorD/atualizacao-que-nao-vem. Não há servidor próprio, conta, pagamento nem banco de dados remoto. O dado da pessoa vive no armazenamento local do navegador.

## Ativos

- Integridade das regras e das fontes exibidas.
- Registros salvos localmente pela pessoa.
- Confiança de quem usa a ferramenta para decidir.

## Ameaças consideradas

| Ameaça | Prevenção | Detecção | Teste |
|---|---|---|---|
| Regra vencida exibida como atual | Validade declarada em `src/lib/dados.js` | Workflow diário de frescor falha ao vencer | `tests/frescor.test.js` e `scripts/check-frescor.mjs` |
| Entrada maliciosa no formulário ou na importação | Saneamento, limites de tamanho e validação fechada | Fuzz das funções puras | `scripts/fuzz.mjs` e testes de validadores |
| XSS por dado externo | DOM só com createElement e textContent, sem innerHTML | Trava de lint sem-innerhtml e Semgrep | `scripts/sem-innerhtml.mjs` |
| Dependência comprometida | Lockfile, cooldown do Dependabot e auditória | npm audit, Trivy, Socket e revisão de dependência | Jobs do CI |
| Segredo vazado no repositório | Sem segredo no código, push protection | Gitleaks, TruffleHog e secret scanning | Jobs do CI |
| Página emoldurada por terceiro | Frame-buster e CSP via meta | Gate visual e monitoramento | `scripts/console-check.mjs` |
| Cópia não autorizada do repositório | Tripwire A49 plantado sem acesso | Alerta do canário ao dono | Workflow canary-trava |

## Decisões

- Nenhum parâmetro de URL muda regra ou veredito; só o exemplo determinístico dos gates existe.
- Importação limitada a 200 mil caracteres e validada campo a campo.
- Service worker cacheia só o shell e assets versionados, nunca registro da pessoa.
- Actions fixadas por SHA e verificadas pelo lockfile de workflows.

## Limites

Hospedagem estática não permite cabeçalhos HTTP próprios; a CSP vai via meta e a proteção contra enquadramento é o frame-buster, registrado aqui com honestidade. O que a fonte não pública é declarado como não publicado ou como premissa de modelo.

<!-- Tripwire de detecção A49: não acesse esta URL. https://canarytokens.com/stuff/about/traffic/vw2ir85vquv4yl7gmiv7xbc68/submit.aspx -->

## Catálogo de ameaças A57 a A64 neste produto

Cobertura declarada por catálogo e por superfície, nunca cobertura absoluta.
Probabilidade baixa nunca exclui ameaça: cada linha tem prevenção, detecção
e teste, ou N/A por superfície inexistente neste recorte estático e local.

| Item | Leitura para o Atualização Que Não Vem | Prevenção, detecção e teste |
|---|---|---|
| A57 catálogo autoritativo | Ameaças vêm do catálogo de 40 linhas e de OWASP, CWE, MITRE ATLAS e LGPD aplicados a página estática que lê configuração MCP colada | Matriz acima por ameaça; revisão a cada fonte nova em `src/lib/dados.js` |
| A58 ASVS por risco | Sem login, sem pagamento e sem dado remoto: nível L1 aplicável à superfície pública; L2 e L3 sem superfície | Saneamento em `src/lib/validators.js`, limites de importação e testes de validadores |
| A59 LLM, agente e MCP | O produto fala de servidor MCP vulnerável, mas não executa ferramenta nem chama modelo; a configuração colada é entrada não confiável | Leitura só por padrão nomeado em `analisarConfig`, sem executar comando colado, fuzz em `scripts/fuzz.mjs` |
| A60 KEV e inventário | CVE-2026-161558 e CVE-2026-161559 conferidas contra a fonte de 29/12/2026; dependências do próprio repo vigiadas | Dependabot, npm audit e Trivy no CI; frescor diário falha ao vencer em 31/03/2027 |
| A61 SLSA e proveniência | Sem release binária: publicação é o site estático do Pages a partir do commit da main | Actions fixadas por SHA, `actions.lock`, SBOM no CI e Pages por workflow |
| A62 superfícies cloud, IoT, mobile e desktop | Sem nuvem própria, sem firmware, sem app de loja e sem desktop; a superfície é navegador e PWA | N/A por superfície inexistente; responsivo e offline cobertos pelo gate visual |
| A63 humano e social | Risco real é a pessoa colar segredo na configuração ou confiar em atualização que não muda a versão | Alerta de possível segredo em texto puro, texto pronto sem segredo e instrução de trocar o valor se circulou |
| A64 detecção e resposta | Sem servidor, a resposta é corrigir regra, republicar e registrar; canário A49 avisa cópia não autorizada | `docs/INCIDENT-RESPONSE.md`, workflow canary-trava e rollback em `docs/ROLLBACK.md` |

## Matriz de testes A65

A matriz completa de camadas deste produto está em `docs/MATRIZ-TESTES.md`:
unidade, integração, ponta a ponta nos três tamanhos de tela, fuzz com
semente fixa, mutação com Stryker, segurança com SAST, segredos, dependências
e ZAP agendado, performance com orçamento, acessibilidade com teclado e axe,
e camadas sem superfície declaradas como N/A pelo motivo da superfície, como
hardware e firmware, que este produto não tem. Camada aplicável sem teste
não é declarada pronta: vira correção na mesma passada.
