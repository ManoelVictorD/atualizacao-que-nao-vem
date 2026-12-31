// dados.js - fatos, fontes e validade do Atualização Que Não Vem.
// Cada regra carrega fonte e data. O campo validoAte e a marca de
// frescor: o teste de frescor FALHA quando a data passa, obrigando
// reconferir as fontes. Número que a fonte não pública não e
// inventado: entra como não publicado ou como premissa declarada.

export const APP = 'atualizacao-que-nao-vem';
export const NOME = "Atualização Que Não Vem";
export const FRESCOR = {
  atualizadoEm: '2026-12-31',
  validoAte: '2027-03-31',
};
export const CAMPOS = [
  {
    "nome": "pacote",
    "rotulo": "Pacote conferido",
    "tipo": "select",
    "opcoes": [
      {
        "valor": "gmail",
        "rotulo": "Gmail MCP, CVE-2026-161558"
      },
      {
        "valor": "godot",
        "rotulo": "Godot MCP, CVE-2026-161559"
      },
      {
        "valor": "outro",
        "rotulo": "Outro servidor MCP"
      }
    ]
  },
  {
    "nome": "uso",
    "rotulo": "Onde o servidor roda",
    "tipo": "select",
    "opcoes": [
      {
        "valor": "producao",
        "rotulo": "Produção ou conta real"
      },
      {
        "valor": "trabalho",
        "rotulo": "Máquina de trabalho"
      },
      {
        "valor": "teste",
        "rotulo": "Teste isolado"
      }
    ]
  },
  {
    "nome": "ferramentaExposta",
    "rotulo": "A ferramenta perigosa está liberada para o agente",
    "tipo": "checkbox"
  },
  {
    "nome": "config",
    "rotulo": "Trecho da configuração MCP, sem segredo",
    "tipo": "area",
    "max": 20000
  }
];
export const EXEMPLO = {
  "pacote": "gmail",
  "uso": "trabalho",
  "ferramentaExposta": true,
  "config": "{\"mcpServers\":{\"gmail\":{\"command\":\"npx\",\"args\":[\"-y\",\"@gongrzhe/server-gmail-autoauth-mcp\"]}}}"
};
export const REGRAS = {
  "cves": {
    "fonte": "NVD e GitHub Advisory Database via VulnCheck (29/12/2026): CVE-2026-161558 no servidor Gmail MCP, CVSS 8.8, repositório arquivado e sem correção no npm; CVE-2026-161559 no Godot MCP, CVSS 7.3, correção no GitHub desde abril de 2026 e nunca publicada no npm",
    "dataFonte": "2026-12-29"
  },
  "fixar": {
    "fonte": "Boas práticas de Cybersecurity para agente e MCP (dezembro de 2026): fixar versão conferida, bloquear ferramenta perigosa na lista permitida e conferir se a correção está publicada onde se instala",
    "dataFonte": "2026-12-29"
  },
  "segredo": {
    "fonte": "Boas práticas de Cybersecurity (dezembro de 2026): segredo fora de arquivo de configuração compartilhável, guardado no cofre do sistema e trocado se já circulou",
    "dataFonte": "2026-12-29"
  }
};
