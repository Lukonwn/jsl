---
name: clone-website
description: Rebuild existing web pages as working local code, matching their real content, assets, responsive layout, and interactions. Use for website cloning, replication, or reverse engineering, including Framer sites and animated pages.
---

# Clone a website

Recreate the supplied pages in the current app. Match the source before adding a new design direction. Deliver working, editable code: screenshots, iframes, and downloaded production bundles are references, not the implementation.

## Projeto atual (JSL Carreiras - Express.js)

Este projeto é um servidor Node.js/Express que serve:
- Site público em `public/index.html` com CSS em `public/css/` e JS em `public/js/`
- Painel admin em `admin/login.html` e `admin/index.html`
- Upload de APK via `server.js` (Express + multer + express-session)
- APKs salvos em `uploads/` e estado em `data/apk.json`

## 1. Map the work

Leia as instruções do projeto, o framework/scripts existentes e as rotas. Abra as URLs de origem com o navegador disponível. Prefira HTTP direto, ferramentas de asset ou APIs para extração quando prático; use o navegador para estabelecer aparência e comportamento.

Registre um breve mapa de rota de origem para local e os arquivos que cada página possui. Siga as convenções do app; neste projeto use `public/` para assets públicos, `public/css/` para estilos, `public/js/` para scripts, e `admin/` para páginas do painel.

- Um clone raiz inicial pode substituir a home não tocada.
- Preserve pathnames de origem para múltiplas páginas de uma mesma origem. Variações de query/fragment geralmente representam estados da mesma rota; reproduza esses estados.
- Preserve rotas/assets existentes. Atualize quando solicitado; resolva colisões de rota não solicitadas antes de substituir qualquer coisa.
- Ao adicionar páginas a um clone existente, estenda seu layout e estilos globais sem substituir os estilos usados por páginas existentes.
- Use apps separados para diferentes origens a menos que o usuário queira um app combinado. Sites combinados precisam de prefixos de rota distintos e fonts, estilos e layout escopados.
- Escape segmentos de URL literais que conflitam com sintaxe do framework (`_`, `@`, colchetes, parênteses) usando o mecanismo suportado, então verifique a URL realmente solicitada.

Clones existentes são pontos de partida úteis: compare-os com a fonte atual e registre o que foi reutilizado. Termine quando toda URL solicitada tiver um destino e a propriedade de arquivos estiver clara.

## 2. Observe before building

Inspecione a página inteira em larguras desktop e mobile. Role de cima a baixo para carregar mídia lazy e revelar cenas sticky/pinned. Então exercite menus, abas, accordions, carrosséis, estados de hover e links principais. Distinga mudanças impulsionadas por **scroll, clique, hover ou tempo**; uma imitação de clique de uma seção impulsionada por scroll é um produto diferente.

Trate cada observação como uma amostra de uma **regra**. Leia valores declarados (estilos computados, variáveis CSS, opções ao vivo de uma biblioteca) em vez de inferi-los de uma renderização, e varie largura de viewport (incluindo mais larga que o design), altura de viewport, input e estado até saber o que impulsiona cada mudança. Dirija a página com os inputs que visitantes usam (roda, touch, teclado, ponteiro); rolagem scriptada ignora comportamento anexado a eles, como smooth scrolling.

Salve screenshots da fonte rotulados com viewport, posição de scroll e estado de interação. Capture conteúdo/assets de estados alternados. Mantenha um brief de página compacto: ordem de seções, tipografia, medidas de layout, mapeamento de assets e interações. Adicione section briefs apenas quando ajudarem construtores independentes.

Leia [o guia de inspeção](references/inspection-guide.md) para extração e comparação de estados. Para **páginas Framer, cenas sticky, animações de reveal ou mídia animada**, leia [Framer and motion](references/framer-and-motion.md).

Use o texto real da fonte e os arquivos que ela realmente carrega: fontes, imagens, SVGs e vídeo. Um substituto de mesmo nome de outro provedor ou conjunto de ícones tem métricas ou formas diferentes. Meça geometria/estilos computados importantes. Inspecione imagens e mídia em camadas antes de reconstruir um visual como HTML. Rastreie URL de origem → caminho local do asset e verifique tipo de conteúdo/dimensões: uma URL `.png` pode retornar AVIF.

Termine quando toda seção e estado significativo tiver evidência suficiente para construir, com detalhes indisponíveis identificados. Um grande dump de DOM não substitui olhar para a página.

## 3. Build a complete first pass

Estabeleça fontes, largura de página, cores, assets, rotas, comportamento de página inteira e componentes compartilhados primeiro. Construa cada componente compartilhado com todos os estados observados (hover, focus, breakpoints) para que construtores o reutilizem assim. Reutilize componentes que encaixam. Prefira CSS para layout/movimento simples e uma biblioteca de animação quando o comportamento da fonte precisar dela.

Construa seções coerentes com conteúdo real. Delegue páginas/seções independentes após arquivos compartilhados terem um dono. Dê aos construtores screenshots, notas de medida/estado relevantes, caminhos de assets, arquivos de destino e uma linha de chegada concreta. Um brief conciso com referências precisas de arquivo é suficiente; não há número fixo de agentes ou papelada por componente requerida.

Recreie interações in-escopo. Preserve destinos de saída reais. Reescreva links para rotas locais quando essas rotas estiverem incluídas; deixe destinos fora de escopo apontando para a fonte e divulgue-os. Controles visíveis devem executar o comportamento que prometem.

Rode o check apropriado do projeto após uma fatia integrada. Termine este passo quando toda seção/rota render com assets reais e controles importantes funcionarem.

## 4. Compare, repair, repeat

Abra páginas fonte/local no **mesmo viewport, posição de scroll e estado**. Deixe fontes, mídia e animações de reveal se assentarem. Revise toda a página onde o passo 2 encontrou uma regra mudando, além de um viewport mais largo que o design; julgue scroll e comportamento de ponteiro com input real. Uma montagem lado a lado localiza deriva; seções inteiras em tamanho real estabelecem detalhe.

Corrija as maiores diferenças visíveis primeiro: geometria, seções/camadas ausentes, tipografia/quebra, crop de asset, então espaçamento e movimento. Rechecke visões afetadas. Compare regiões animadas em estados inicial, ativo e assentado, incluindo scroll reverso quando relevante.

Exercite o fluxo de trabalho real local: navegação entre rotas clonadas, menu mobile, estados de aba/accordion, limites de carrossel, ações primárias, controles de mídia e transições vinculadas a scroll observadas. Verifique erros de runtime, assets ausentes e overflow horizontal. Ao adicionar páginas, verifique se rotas existentes ainda funcionam. Use algumas verificações de navegador nesses limites em vez de afirmações sobre nomes de classes.

Rode o check de produção do projeto. Conclusão requer um build bem-sucedido **e** renderização comparada. Apresente diferenças restantes precisamente em vez de chamar um resultado não verificado de pixel-perfeito.

## Deliver

Retorne instruções de preview/run, o mapa de rota de origem para local, comparações desktop/mobile representativas, checks realmente executados e lacunas visuais/funcionais restantes. Mantenha clones de referência em apps separados ao manter o template reutilizável.
