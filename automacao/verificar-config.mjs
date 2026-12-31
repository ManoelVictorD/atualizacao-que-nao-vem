#!/usr/bin/env node
// CLI de automação: lê um arquivo de configuração MCP local e
// falha alto quando encontra pacote com CVE sem correção no npm,
// npx sem versão fixada ou possível segredo em texto puro.
// Uso: node automação/verificar-config.mjs caminho/da/config.json
import { readFileSync } from 'node:fs';
import { verificarConfigTexto } from '../src/lib/core.js';

const caminho = process.argv[2];
if (!caminho) {
  process.stderr.write('Uso: node automação/verificar-config.mjs <arquivo-de-configuracao>\n');
  process.exit(2);
}
const texto = readFileSync(caminho, 'utf8');
const resultado = verificarConfigTexto(texto);
if (!resultado.ok) {
  for (const achado of resultado.achados) process.stderr.write(`ACHADO: ${achado}\n`);
  process.exit(1);
}
process.stdout.write('Configuração sem achado conhecido de pacote MCP sem correção.\n');
