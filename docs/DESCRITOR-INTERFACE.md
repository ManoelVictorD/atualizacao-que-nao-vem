# Descritor de interface do Atualização Que Não Vem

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

```json
{
  "nome": "atualizacao-que-nao-vem",
  "tipo_interface": "Automação/IA",
  "secoes": ["industrial-topo", "formulario", "resultado", "fontes"],
  "header_nav": "marca-esquerda",
  "cards": {"geometria": "placa-industrial", "raio": "0px", "sombra": "dura", "colunas": 2},
  "tipografia": {"display": "ui-monospace, SFMono-Regular, Menlo, monospace", "corpo": "Liberation Sans", "escala": "1.2"},
  "espacamento": {"ritmo": "16px", "container": "980px"},
  "grafico": "score-exposicao",
  "rolagem": "pagina-unica"
}
```

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.
