# PRD — Fogão Gaúcho Taquaral

Versão: 1 · Escopo derivado de project1.md · 19/12/2026

## Resumo
Site editorial de demonstração para o restaurante, com informações públicas atribuídas e contato direto.
Nenhuma publicação, confirmação de reserva ou tarifa definitiva é presumida.

## 01. Produto e objetivo

### 01.01
Nome público: Fogão Gaúcho — Taquaral.
### 01.02
Fonte de escopo: .opencode/project1.md, preservada integralmente.
### 01.03
Entrega: site institucional de restaurante em português brasileiro.
### 01.04
Objetivo primário: transformar descoberta em contato com a unidade correta.
### 01.05
Objetivo secundário: explicar buffet, jantar e ocasiões de encontro.
### 01.06
Qualidade: visual editorial e identidade acolhedora, sem alegação de premiação.
### 01.07
Não oferecer sistema administrativo sem solicitação.
### 01.08
Não implementar checkout nem disponibilidade de mesas fictícia.
### 01.09
Proposta pronta para demonstração, não publicação automática.

## 02. Estado confirmado

### 02.01
A página inicial contém somente o marcador padrão do template.
### 02.02
A estrutura usa TanStack Start, React 19 e Tailwind 4.
### 02.03
Não existe serviço de dados conectado conforme os fatos de projeto.
### 02.04
project1.md contém briefing e levantamento público completo.
### 02.05
prd-project1.md e roadmap-proj1.md contêm null na leitura inicial.
### 02.06
A pesquisa é datada de 19 de dezembro de 2026.
### 02.07
As informações não foram confirmadas diretamente pelo empresário.
### 02.08
A unidade alvo é Taquaral, em Campinas.
### 02.09
A unidade Jardim Campineiro não pertence ao escopo público deste site.

## 03. Direção de arte

### 03.01
Paleta: creme quente, verde oliva profundo e terracota.
### 03.02
Fundo claro e contraste com seções verdes.
### 03.03
Tipografia de títulos serifada com itálico expressivo.
### 03.04
Tipografia utilitária sem serifa, simples e legível.
### 03.05
Fotografia culinária grande, com enquadramento editorial.
### 03.06
Evitar aparência de painel, cartões excessivos e efeitos neon.
### 03.07
Espaço generoso entre blocos e linhas de composição sutis.
### 03.08
Pílulas discretas apenas para ações e pequenos selos.
### 03.09
Identificação textual provisória, sem simular logotipo oficial.

## 04. Arquitetura

### 04.01
Manter src/routes/index.tsx como página inicial.
### 04.02
Manter __root.tsx e seu Outlet obrigatório.
### 04.03
Usar páginas /experiencia, /cardapio, /celebracoes e /visite.
### 04.04
Navegação entre páginas utiliza Link do TanStack.
### 04.05
Componentes compartilhados ficam em src/components/restaurant.tsx.
### 04.06
Dados públicos e utilitários puros ficam em src/lib/restaurant.ts.
### 04.07
Não adicionar roteador alternativo.
### 04.08
Não alterar os arquivos gerados de rotas.
### 04.09
Não depender de OpenCode, proxy ou monitor para a produção.

## 05. Página inicial

### 05.01
Cabeçalho com nome e identificação de unidade.
### 05.02
Navegação desktop visível, menu móvel operável.
### 05.03
Primeira dobra com mensagem de acolhimento.
### 05.04
Fotografia de churrasco destacada com prioridade alta.
### 05.05
Ação principal de contato para reserva no WhatsApp.
### 05.06
Ação secundária de descoberta do cardápio.
### 05.07
Faixa de reputação atribuída ao levantamento público.
### 05.08
Apresentação das categorias do buffet e pizzas.
### 05.09
Chamadas para valores, celebrações e visita.

## 06. Página experiência

### 06.01
Explicar o conceito de variedade à vontade.
### 06.02
Destacar momentos de almoço e jantar.
### 06.03
Descrever a mesa como lugar de encontro.
### 06.04
Não criar história de fundação.
### 06.05
Não inventar nomes de chefs ou proprietários.
### 06.06
Não inventar lotação ou capacidade.
### 06.07
Não prometer pratos específicos todos os dias.
### 06.08
Usar imagens ilustrativas com aviso legível.
### 06.09
Contato encaminhado exclusivamente à unidade alvo.

## 07. Página cardápio

### 07.01
Tratar o conteúdo como apresentação de categorias.
### 07.02
Categorias: carnes e churrasco.
### 07.03
Categorias: buffet, saladas e pratos quentes.
### 07.04
Categorias: comida japonesa, massas e sobremesas.
### 07.05
Pizzas associadas ao jantar.
### 07.06
Valores publicados usados somente como referências.
### 07.07
Valores finais precisam de confirmação com a unidade.
### 07.08
Não apresentar política infantil como definitiva.
### 07.09
Não disponibilizar PDF de cardápio inexistente.

## 08. Seleção de períodos

### 08.01
Controle de almoço e jantar altera resumo do período.
### 08.02
Almoço apresenta horário de dias úteis 11h–15h.
### 08.03
Almoço apresenta horário de fim de semana 11h–16h.
### 08.04
Jantar apresenta horário diário 18h–23h.
### 08.05
Referência almoço de dias úteis: R$49,90.
### 08.06
Referência jantar de dias úteis: R$59,90.
### 08.07
Finais de semana e feriados orientam consulta direta.
### 08.08
O aviso de referência acompanha os valores.
### 08.09
Não calcular total de grupo com tarifas não confirmadas.

## 09. Página celebrações

### 09.01
Apresentar aniversário e encontros familiares.
### 09.02
Apresentar confraternização empresarial.
### 09.03
Explicar que condições são combinadas por WhatsApp.
### 09.04
Não garantir benefícios do aniversariante.
### 09.05
Não exibir ceia passada como oferta ativa.
### 09.06
Não criar reserva confirmada ao clicar.
### 09.07
Usar mensagem pré-preenchida de consulta de grupo.
### 09.08
Não coletar dados pessoais em formulário próprio.
### 09.09
Não enviar mensagens automaticamente.

## 10. Página visita

### 10.01
Endereço completo da unidade Taquaral.
### 10.02
Link de direções ao Google Maps.
### 10.03
Telefone com href tel válido.
### 10.04
Instagram com URL exata da unidade.
### 10.05
Tabela de horários publicada no levantamento.
### 10.06
Aviso para confirmar horários de feriados.
### 10.07
WhatsApp com país e DDD.
### 10.08
Nenhum mapa com rastreamento ou iframe externo automático.
### 10.09
Nenhuma informação de outra unidade no endereço de contato.

## 11. Contato e privacidade

### 11.01
Usar wa.me/551932911462.
### 11.02
Mensagem codificada com encodeURIComponent.
### 11.03
Clique abre aplicativo ou site do WhatsApp.
### 11.04
Nenhum envio é realizado pelo site.
### 11.05
Reserva depende de resposta e confirmação do restaurante.
### 11.06
Links externos em nova aba com rel noopener noreferrer.
### 11.07
Não implementar formulário de leads ou banco de dados.
### 11.08
Sem analytics, pixels e cookies opcionais.
### 11.09
Sem credenciais ou segredos no código.

## 12. Conteúdo e evidência

### 12.01
Preservar os links da pesquisa dentro de project1.md.
### 12.02
Não transferir o levantamento para serviços de mídia.
### 12.03
Não afirmar verificação independente das fontes.
### 12.04
Google: nota 4,8 e 1.515 avaliações no levantamento.
### 12.05
Data da nota indicada como dezembro de 2026.
### 12.06
Não inventar depoimentos com nomes e retratos.
### 12.07
Não repetir ranking de diretório como prêmio próprio.
### 12.08
Valores da marca podem misturar campanhas ou unidades.
### 12.09
CNPJ e links de delivery permanecem não confirmados.

## 13. Imagens

### 13.01
Gerar imagens genéricas pelo Lovable CLI.
### 13.02
Não enviar o texto de pesquisa como entrada da geração.
### 13.03
Fotografia principal: churrasco com acompanhamentos.
### 13.04
Fotografia secundária: buffet brasileiro variado.
### 13.05
Fotografia secundária: pizza artesanal.
### 13.06
Fotografia secundária: sobremesa.
### 13.07
Imagens não representam instalações reais.
### 13.08
Aviso público de fotografias ilustrativas.
### 13.09
Substituição por fotos autorizadas é dependência de lançamento.

## 14. Carregamento de mídia

### 14.01
Imagem principal usa img e fetchPriority high.
### 14.02
Imagem principal reserva dimensões antes da chegada.
### 14.03
Imagens abaixo da dobra usam loading lazy.
### 14.04
Galerias não avançam automaticamente.
### 14.05
Não criar vídeos ou música para esta entrega.
### 14.06
Não manter imagens binárias grandes no repositório.
### 14.07
Guardar referências asset.json e URLs servidas.
### 14.08
Imagens com descrição útil e honesta.
### 14.09
Sem placeholders visuais no resultado final.

## 15. Navegação

### 15.01
Marca retorna à página inicial.
### 15.02
Cada item abre uma página verdadeira.
### 15.03
Item ativo indicado de maneira sutil.
### 15.04
Menu móvel abre e fecha por botão.
### 15.05
Botão expõe aria-expanded e aria-controls.
### 15.06
Ao navegar, o menu móvel fecha.
### 15.07
Links de contato permanecem utilizáveis sem cadastro.
### 15.08
A página desconhecida mostra retorno ao início.
### 15.09
Nenhuma rota /oc é apresentada ao visitante.

## 16. Acessibilidade

### 16.01
Um h1 por página.
### 16.02
Hierarquia de h2 e h3 coerente.
### 16.03
Link de pular para conteúdo.
### 16.04
Botões e links com foco visível.
### 16.05
Texto de preço nunca depende apenas de cor.
### 16.06
Menu móvel operável por teclado.
### 16.07
Seleção de período usa aria-pressed.
### 16.08
Respeitar prefers-reduced-motion.
### 16.09
Não usar carrossel automático nem texto piscante.

## 17. Comportamento móvel

### 17.01
Verificar página em largura de 390 pixels.
### 17.02
Título da primeira dobra reduz proporcionalmente.
### 17.03
Imagem e texto empilham sem corte.
### 17.04
Menu desktop dá lugar ao botão de menu.
### 17.05
Cartões passam a uma coluna quando necessário.
### 17.06
Ações de contato não cobrem conteúdo.
### 17.07
Rodapé permanece legível e completo.
### 17.08
Nenhum scroll horizontal em 390 pixels.
### 17.09
Alvos de interação confortáveis.

## 18. SEO e identidade

### 18.01
Metadados específicos em todas as novas rotas.
### 18.02
Título raiz usa nome do restaurante e unidade.
### 18.03
Descrição raiz em português brasileiro.
### 18.04
Documento html com lang pt-BR.
### 18.05
Imagem culinária absoluta pode compor og:image.
### 18.06
Sem domínio ou canonical inventado.
### 18.07
Favicon quadrado com monograma provisório.
### 18.08
Não anunciar marca oficial no favicon provisório.
### 18.09
Não adicionar schema com tarifas não confirmadas.

## 19. Testes puros

### 19.01
Testar URL WhatsApp e número da unidade.
### 19.02
Testar codificação de mensagem em português.
### 19.03
Testar resumo de almoço de dias úteis.
### 19.04
Testar resumo de almoço de fim de semana.
### 19.05
Testar resumo de jantar.
### 19.06
Testar que referências não são tarifas finais.
### 19.07
Testar rotas de conteúdo sem fallback 404.
### 19.08
Manter testes no diretório src/test.
### 19.09
Executar Vitest com no máximo dois workers.

## 20. Verificação de navegador

### 20.01
Abrir a página inicial em 1280 por 1800.
### 20.02
Confirmar conteúdo e imagem carregados.
### 20.03
Selecionar jantar e verificar alteração do período.
### 20.04
Abrir todas as páginas por navegação real.
### 20.05
Conferir o link de WhatsApp sem enviar mensagens.
### 20.06
Testar menu em 390 por 844.
### 20.07
Conferir ausência de overflow horizontal.
### 20.08
Registrar erros de console e página.
### 20.09
Capturar e inspecionar screenshots sem full-page.

## 21. Verificação técnica

### 21.01
Ler build-errors.log depois das últimas mudanças.
### 21.02
Corrigir erros novos e preexistentes reportados.
### 21.03
Executar typecheck apenas se não houver entrada atual.
### 21.04
Usar oj typecheck, nunca tsc.
### 21.05
Não rodar build pesado em paralelo com testes.
### 21.06
Conferir logs do servidor antes de diagnosticar falha.
### 21.07
Verificar diferença final e arquivos tocados.
### 21.08
Comitar mudanças no fim da entrega.
### 21.09
Não publicar sem autorização.

## 22. Fases e dependências

### 22.01
Fase 1: escopo, evidência e PRD.
### 22.02
Fase 2: imagens e direção visual.
### 22.03
Fase 3: estrutura e página inicial.
### 22.04
Fase 4: páginas informativas e contato.
### 22.05
Fase 5: testes e verificação visual.
### 22.06
Fase 6: ajuste e fechamento de documentação.
### 22.07
Publicação é dependência externa autorizada.
### 22.08
Fotos reais são dependência externa fornecida.
### 22.09
Monitor temporariamente indisponível não bloqueia produção.

## 23. Entrega ao empresário

### 23.01
Demonstração útil sem cadastro e sem painel vazio.
### 23.02
Mensagem de abertura focada em valor e acolhimento.
### 23.03
Contato facilmente encontrado em todas as páginas.
### 23.04
Nota pública não apresentada como dado em tempo real.
### 23.05
A informação prática é mais importante que animações.
### 23.06
Resumo do que ficou pronto em português simples.
### 23.07
Enumerar dependências reais de publicação.
### 23.08
Não declarar envio de reserva como comprovado.
### 23.09
Não declarar teste em dispositivo físico.

## 24. Riscos e mitigação

### 24.01
Risco: preços conflitantes entre campanhas.
### 24.02
Mitigação: referências acompanhadas de confirmação.
### 24.03
Risco: imagens confundidas com fotos reais.
### 24.04
Mitigação: identificação explícita de ilustração.
### 24.05
Risco: números de outra unidade.
### 24.06
Mitigação: um único objeto de dados Taquaral.
### 24.07
Risco: WhatsApp público não responder.
### 24.08
Mitigação: telefone e Instagram alternativos.
### 24.09
Risco: inferir conteúdo sem evidência; não inventar.

## 25. Fora de escopo

### 25.01
Sistema de reservas com disponibilidade.
### 25.02
Pagamento de sinal ou consumo.
### 25.03
Autenticação de administradores.
### 25.04
Gestão de funcionários e clientes.
### 25.05
Delivery sem endereço de pedido confirmado.
### 25.06
Cardápio fixo diário sem dados do negócio.
### 25.07
Integração do OpenCode no site.
### 25.08
Automação de monitoramento ou cron.
### 25.09
Publicação automática e compra de domínio.

## 26. Gate final

### 26.01
Todas as cinco páginas abrem no navegador.
### 26.02
Nenhum marcador padrão do template permanece.
### 26.03
Todos os contatos apontam ao Taquaral.
### 26.04
Preços exibidos com ressalva pública.
### 26.05
Imagens ilustrativas carregam sem placeholder.
### 26.06
Testes puros e de roteamento passam.
### 26.07
Typecheck sem erros atuais.
### 26.08
Capturas desktop e móvel conferidas.
### 26.09
Pendências externas claramente registradas.

