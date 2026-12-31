# Automação do Atualização Que Não Vem

A CLI em `automação/verificar-config.mjs` lê a configuração MCP local, procura pacote com CVE sem correção publicada no npm, chamada npx sem versão fixada e possível segredo em texto puro, e sai com código de erro quando encontra. Agende semanalmente no seu sistema ou no CI do projeto que usa o agente.

A classificação de exposição usa IA Aplicada explicável por regras auditáveis: cada ponto vem de um sinal nomeado com fonte e data, sem caixa-preta e sem enviar a configuração para fora da máquina.
