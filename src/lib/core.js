
// core.js - regras puras e testaveis do produto. Sem DOM, sem rede,
// sem relogio escondido: a data de referência entra por parametro.
import { REGRAS } from './dados.js';

export function sinal(nivel, titulo, detalhe, regra) {
  const r = REGRAS[regra] || { fonte: 'Fonte não declarada', dataFonte: '2026-12-31' };
  return { nivel, titulo, detalhe, fonte: r.fonte, dataFonte: r.dataFonte };
}
export function parseData(v) {
  if (typeof v !== 'string') return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v.trim());
  if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  if (d.getUTCFullYear() !== +m[1] || d.getUTCMonth() !== +m[2] - 1 || d.getUTCDate() !== +m[3]) return null;
  return d;
}
export function isoData(d) { return d.toISOString().slice(0, 10); }
export function somarDias(iso, dias) {
  const d = parseData(iso); if (!d) return '';
  d.setUTCDate(d.getUTCDate() + dias); return isoData(d);
}
export function somarMeses(iso, meses) {
  const d = parseData(iso); if (!d) return '';
  const dia = d.getUTCDate();
  d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + meses);
  const ultimo = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(dia, ultimo)); return isoData(d);
}
export function diffDias(a, b) {
  const da = parseData(a); const db = parseData(b);
  if (!da || !db) return null;
  return Math.round((db.getTime() - da.getTime()) / 86400000);
}
export function formatarData(iso) {
  const d = parseData(iso); if (!d) return 'data não informada';
  const p = (n) => String(n).padStart(2, '0');
  return `${p(d.getUTCDate())}/${p(d.getUTCMonth() + 1)}/${d.getUTCFullYear()}`;
}
export function moeda(v) {
  const n = Number.isFinite(v) ? v : 0;
  return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
export function numero(v, casas = 0) {
  const n = Number.isFinite(v) ? v : 0;
  return n.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
}
export function pct(v, casas = 1) { return `${numero(v, casas)}%`; }
export function limitar(v, min, max) { return Math.min(max, Math.max(min, v)); }
export function arredondar(v, casas = 2) {
  const f = 10 ** casas; return Math.round((Number.isFinite(v) ? v : 0) * f) / f;
}
export function resultadoBase(veredito, rotulo, titulo, resumo) {
  return { ok: true, veredito, rotulo, titulo, resumo, sinais: [], acoes: [],
    listaConferencia: [], roteiro: [], alertas: [], metricas: [], textoPronto: '' };
}
export function fechar(r) {
  r.contadores = {
    graves: r.sinais.filter((s) => s.nivel === 'grave').length,
    impeditivos: r.sinais.filter((s) => s.nivel === 'impeditivo').length,
    atencoes: r.sinais.filter((s) => s.nivel === 'atencao').length,
    ok: r.sinais.filter((s) => s.nivel === 'ok').length,
  };
  return r;
}


export const PACOTES = {
  gmail: { nome: '@gongrzhe/server-gmail-autoauth-mcp', cve: 'CVE-2026-161558', cvss: '8.8',
    situacao: 'repositório arquivado, sem correção no npm', acao: 'remover o pacote original ou migrar para fork mantido, e bloquear a ferramenta de baixar anexo enquanto isso' },
  godot: { nome: '@coding-solo/godot-mcp', cve: 'CVE-2026-161559', cvss: '7.3',
    situacao: 'correção no GitHub desde abril de 2026, nunca publicada no npm', acao: 'compilar do repositório principal ou remover, e so usar em projeto escrito por voce' },
  outro: { nome: 'outro servidor MCP', cve: 'sem CVE informado', cvss: 'não publicado',
    situacao: 'conferir registro, repositório e data da última publicação', acao: 'conferir se existe versão corrigida publicada onde voce instala' },
};
export function validarEntrada(e) {
  const erros = [];
  if (!e || typeof e !== 'object') return ['Entrada ausente.'];
  if (!PACOTES[e.pacote]) erros.push('Escolha o pacote conferido.');
  if (!['producao', 'trabalho', 'teste'].includes(e.uso)) erros.push('Informe onde o servidor roda.');
  return erros;
}
export function analisarConfig(texto) {
  const t = texto || '';
  return {
    temGmail: t.includes('server-gmail-autoauth-mcp'),
    temGodot: t.includes('godot-mcp'),
    npxSemVersao: /npx[\s\S]{0,60}-y/.test(t) && !/@\d+\.\d+\.\d+/.test(t),
    versaoFixada: /@\d+\.\d+\.\d+/.test(t),
    temTokenNoTexto: /(token|api[_-]?key|secret)["']?\s*[:=]\s*["'][A-Za-z0-9_\-]{12,}/i.test(t),
    tamanho: t.length,
  };
}
export function avaliar(e, hoje) {
  const erros = validarEntrada(e);
  if (erros.length) return { ok: false, erros };
  const p = PACOTES[e.pacote];
  const config = analisarConfig(e.config || '');
  const exposto = e.ferramentaExposta === true;
  const pontos = limitar((e.pacote === 'outro' ? 20 : 55) + (exposto ? 25 : 0)
    + (e.uso === 'producao' ? 15 : e.uso === 'trabalho' ? 8 : 0)
    + (config.npxSemVersao ? 10 : 0) + (config.temTokenNoTexto ? 20 : 0), 0, 100);
  const r = resultadoBase(pontos >= 70 ? 'grave' : pontos >= 40 ? 'atencao' : 'ok',
    `${p.cve}: atualizar não resolve`,
    'ATUALIZAÇÃO QUE NÃO VEM: TROCAR A ROTA',
    `O pacote ${p.nome} (${p.cve}, CVSS ${p.cvss}) esta com ${p.situacao}. Rodar a atualização do npm não resolve, porque a versão corrigida não esta onde voce instala. A saída e ${p.acao}. Pontuação de exposição deste caso: ${pontos}/100.`);
  r.metricas = [
    { rotulo: 'Exposição', valor: `${pontos}/100`, contexto: `uso em ${e.uso}` },
    { rotulo: 'CVE', valor: p.cve, contexto: `CVSS ${p.cvss}` },
    { rotulo: 'Correção no npm', valor: e.pacote === 'outro' ? 'Conferir' : 'Não existe', contexto: p.situacao },
    { rotulo: 'Ferramenta exposta', valor: exposto ? 'Sim' : 'Não', contexto: exposto ? 'bloquear hoje' : 'manter bloqueada' },
    { rotulo: 'Config colada', valor: config.tamanho ? `${config.tamanho} caracteres` : 'não colada', contexto: config.npxSemVersao ? 'npx sem versão fixada' : 'sem sinal de npx solto' },
  ];
  r.sinais.push(sinal(e.pacote === 'outro' ? 'atencao' : 'grave', 'Sem versão corrigida no registro',
    e.pacote === 'gmail'
      ? 'CVE-2026-161558: o nome do anexo pode escapar da pasta de destino ao baixar. O repositório original esta arquivado e a versão mais nova do npm segue vulneravel.'
      : e.pacote === 'godot'
        ? 'CVE-2026-161559: tipo de no não saneado pode carregar script arbitrario. A correção existe no código desde abril de 2026, mas o npm nunca recebeu a publicacao.'
        : 'Antes de confiar na atualizacao, confira três lugares: o registro onde instala, o repositório do código e a data da última publicacao. Correção so no código não protege quem instala do registro.', 'cves'));
  if (exposto) r.sinais.push(sinal('grave', 'Ferramenta perigosa liberada', 'A ferramenta que dispara a falha esta liberada para o agente. Bloqueie na lista de ferramentas permitidas hoje, antes de qualquer migracao.', 'cves'));
  if (config.temGmail || config.temGodot) r.sinais.push(sinal('grave', 'Pacote vulnerável na configuração colada', 'A configuração colada cita pacote com CVE sem correção no npm. Remova a entrada ou troque a rota e reinicie o cliente MCP.', 'cves'));
  if (config.npxSemVersao) r.sinais.push(sinal('atencao', 'npx sem versão fixada', 'Configuração que chama pacote sem versão instala o que o registro entregar no dia, sem revisao. Fixe a versão conferida e revise a cada troca.', 'fixar'));
  if (config.temTokenNoTexto) r.sinais.push(sinal('grave', 'Possivel segredo na configuração', 'A configuração colada parece conter token ou chave em texto puro. Não compartilhe esse arquivo, mova o segredo para o cofre do sistema e troque o valor se ele já circulou.', 'segredo'));
  r.listaConferencia = [
    'Listar todos os servidores MCP configurados e a versão que realmente roda.',
    'Para cada CVE, conferir se a correção esta publicada no registro de instalacao.',
    'Bloquear ferramenta perigosa na lista permitida enquanto migra.',
    'Fixar versão de cada pacote e registrar a data da conferencia.',
    'Automatizar a conferência semanal com a CLI deste repositorio, falhando alto quando achar pacote sem correcao.',
  ];
  r.roteiro = [
    'Hoje: bloquear a ferramenta exposta e remover o pacote sem correção do uso diario.',
    'Nesta semana: migrar para fork mantido, compilar do código corrigido ou trocar de servidor.',
    'Depois: ligar a conferência automática semanal e revisar o relatorio.',
    'Sempre: desconfiar de atualização que não muda a versão instalada.',
  ];
  r.alertas = ['A análise da configuração roda no seu aparelho e nada e enviado. Não cole segredo real em ferramenta nenhuma, nem nesta: apague valores antes de colar.'];
  r.textoPronto = `${p.nome} (${p.cve}) não tem correção publicada no npm: ${p.situacao}. Acao: ${p.acao}. Exposição calculada: ${pontos}/100.`;
  r.detalhe = { pontos, config };
  return fechar(r);
}
export function verificarConfigTexto(texto) {
  const c = analisarConfig(texto);
  const achados = [];
  if (c.temGmail) achados.push('CVE-2026-161558 sem correção no npm: @gongrzhe/server-gmail-autoauth-mcp');
  if (c.temGodot) achados.push('CVE-2026-161559 sem correção no npm: @coding-solo/godot-mcp');
  if (c.npxSemVersao) achados.push('npx sem versão fixada na configuração');
  if (c.temTokenNoTexto) achados.push('possível segredo em texto puro na configuração');
  return { ok: achados.length === 0, achados };
}
