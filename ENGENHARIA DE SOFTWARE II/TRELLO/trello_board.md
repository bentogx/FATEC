# MATHARAZZO DOLLS ACESSÍVEL — Engenharia de Software II

Guia completo do board, pronto para copiar para o Trello.

## Estrutura do board

| Lista | Cards |
|---|---|
| 1 - Product Backlog | US01, US02, US03, US04, US05, US06, US07, US08, US09 (9) |
| 2 - Sprint Backlog | US01, US02, US03, US04 (4) |
| 3 - Em andamento | DEV (1) |
| 4 - Em testes | TEST (1) |
| 5 - Concluído | US01, US02, US03, US04, US05, US06, US07, US08 (8) |
| 6 - Impedimentos | IMP01, IMP02 (2) |

## Etiquetas

- **Prioridade Alta** (red)
- **Prioridade Média** (orange)
- **Sprint 1** (blue)
- **Sprint 2** (purple)
- **Sprint 3** (pink)
- **Desenvolvimento** (lime)
- **Teste** (sky)
- **Impedimento** (yellow)

## Planejamento das sprints

| Sprint | US | Story points |
|---|---|---|
| 1 | US01, US02, US03, US04 | 13 |
| 2 | US05, US06, US07, US08 | 16 |
| 3 | US09 + correção de IMP01 e IMP02 | 3 |

---

## Cards

### US01 — Criar botão de acessibilidade

**Etiquetas:** Prioridade Alta, Sprint 1

**HISTÓRIA DE USUÁRIO**
Como usuário da loja Matharazzo Dolls, quero acessar um botão de acessibilidade para adaptar a visualização do site às minhas necessidades.

**OBJETIVO**
Disponibilizar um botão fixo na lateral da tela, presente em todas as páginas, que permita abrir e fechar o painel de acessibilidade.

**CRITÉRIOS DE ACEITAÇÃO**
- O botão deve aparecer em todas as páginas (fixo na lateral direita).
- Ao clicar, o painel de acessibilidade deve abrir.
- O painel deve apresentar os modos de visualização.
- Deve ser possível fechar o painel (botão ×, clique no botão "Aa" ou tecla Esc).
- O recurso não deve prejudicar a navegação.

**PRIORIDADE:** Alta
**SPRINT:** 1
**STORY POINTS:** 3

**ARQUIVOS NO CÓDIGO:** src/app/acessibilidade/ (acessibilidade.ts, .html, .css), src/styles.css, src/app/app.html

**Checklist — Tarefas de Desenvolvimento — US01**

- [x] Criar o componente Acessibilidade (acessibilidade.ts, .html e .css)
- [x] Inserir <app-acessibilidade /> no app.html, fora do router-outlet
- [x] Criar o signal painelAberto e os métodos alternarPainel() e fecharPainel()
- [x] Adicionar atributos ARIA (aria-expanded, aria-controls e aria-label dinâmico)
- [x] Estilizar botão fixo e painel (posição, z-index e largura responsiva)

---

### US02 — Implementar modos de daltonismo

**Etiquetas:** Prioridade Alta, Sprint 1

**HISTÓRIA DE USUÁRIO**
Como usuário com daltonismo ou baixa visão, quero ativar modos de cor alternativos para distinguir os elementos da loja sem depender das cores originais.

**OBJETIVO**
Oferecer os modos "Alto contraste" e "Paleta para daltonismo", que podem ser usados isoladamente ou combinados.

**CRITÉRIOS DE ACEITAÇÃO**
- O painel deve exibir as opções "Alto contraste" e "Paleta para daltonismo".
- Ao ativar um modo, as cores do site mudam imediatamente, sem recarregar a página.
- A paleta para daltonismo não deve depender de vermelho/verde (usa azul e laranja).
- Os dois modos podem ser ativados juntos, com uma paleta própria para a combinação.
- O estado de cada botão deve ser comunicado por aria-pressed.

**PRIORIDADE:** Alta
**SPRINT:** 1
**STORY POINTS:** 5

**ARQUIVOS NO CÓDIGO:** src/app/acessibilidade/ (acessibilidade.ts, .html, .css), src/styles.css, src/app/app.html

**Checklist — Tarefas de Desenvolvimento — US02**

- [x] Definir variáveis CSS globais (--cor-primaria, --cor-titulo, --cor-fundo, --cor-foco...) em :root
- [x] Criar as classes alto-contraste e paleta-daltonismo via host bindings do componente
- [x] Sobrescrever as variáveis com body:has(app-acessibilidade.<modo>) no styles.css
- [x] Definir paleta específica para a combinação alto contraste + daltonismo
- [x] Criar botões com aria-pressed e texto que alterna (Ativar / Desativar)
- [x] Validar contraste mínimo de 4.5:1 (WCAG 2.1 AA) em cada paleta

---

### US03 — Restaurar tema original

**Etiquetas:** Prioridade Alta, Sprint 1

**HISTÓRIA DE USUÁRIO**
Como usuário, quero voltar ao visual original do site quando eu não precisar mais dos modos de acessibilidade.

**OBJETIVO**
Garantir que desativar um modo restaure imediatamente o tema padrão (rosa) da loja.

**CRITÉRIOS DE ACEITAÇÃO**
- Cada modo deve poder ser desativado no mesmo botão que o ativou.
- O rótulo do botão deve indicar a ação (ex.: "Desativar alto contraste", "Texto padrão").
- Ao desativar todos os modos, o site volta às cores originais definidas em :root.
- A restauração acontece sem recarregar a página e sem alterações residuais no layout.

**PRIORIDADE:** Alta
**SPRINT:** 1
**STORY POINTS:** 2

**ARQUIVOS NO CÓDIGO:** src/app/acessibilidade/ (acessibilidade.ts, .html, .css), src/styles.css, src/app/app.html

**Checklist — Tarefas de Desenvolvimento — US03**

- [x] Implementar rótulos dinâmicos nos botões conforme o estado
- [x] Garantir que a ausência da classe do modo restaure as variáveis de :root
- [x] Remover o zoom ao desativar o texto ampliado
- [x] Testar ativar/desativar em sequência e em combinações de modos

---

### US04 — Salvar preferência de visualização

**Etiquetas:** Prioridade Alta, Sprint 1

**HISTÓRIA DE USUÁRIO**
Como usuário recorrente, quero que o site lembre minhas escolhas de acessibilidade para não precisar configurá-las a cada visita.

**OBJETIVO**
Persistir no navegador as preferências escolhidas e reaplicá-las automaticamente ao abrir qualquer página.

**CRITÉRIOS DE ACEITAÇÃO**
- As preferências devem ser gravadas ao alternar cada modo.
- Ao recarregar a página ou voltar ao site, as preferências são reaplicadas.
- Se o navegador bloquear o localStorage, o modo continua ativo na sessão, sem erro.
- A renderização no servidor (SSR) não deve quebrar por falta de localStorage.

**PRIORIDADE:** Alta
**SPRINT:** 1
**STORY POINTS:** 3

**ARQUIVOS NO CÓDIGO:** src/app/acessibilidade/acessibilidade.ts

**Checklist — Tarefas de Desenvolvimento — US04**

- [x] Definir chaves no padrão acessibilidade-<preferência> no localStorage
- [x] Criar lerPreferencia() com verificação de typeof localStorage e try/catch
- [x] Gravar o valor em alternarPreferencia() dentro de try/catch
- [x] Testar recarregamento, aba anônima e localStorage bloqueado

---

### US05 — Adaptar botões, alertas e cores

**Etiquetas:** Prioridade Alta, Sprint 2

**HISTÓRIA DE USUÁRIO**
Como usuário que ativou um modo de visualização, quero que botões, mensagens de alerta e demais cores acompanhem o modo escolhido para que nenhum elemento fique ilegível.

**OBJETIVO**
Fazer todos os componentes da loja consumirem as variáveis de cor do tema ativo.

**CRITÉRIOS DE ACEITAÇÃO**
- Botões (.botao, busca, navegação) devem usar as variáveis de cor do modo ativo.
- Alertas e avisos (estoque, formulários, role="status") devem permanecer legíveis em todos os modos.
- O foco visível deve ter cor própria em cada modo.
- Texto normal deve manter contraste mínimo de 4.5:1.
- A adaptação deve ser consistente em Home, Produtos, Carrinho, Contato, Cadastro e Login.

**PRIORIDADE:** Alta
**SPRINT:** 2
**STORY POINTS:** 5

**ARQUIVOS NO CÓDIGO:** src/styles.css, src/app/app.css, src/app/*/*.css

**Checklist — Tarefas de Desenvolvimento — US05**

- [x] Criar as variáveis --cor-primaria, --cor-destaque, --cor-titulo, --cor-texto-suave, --cor-fundo, --cor-superficie e --cor-foco
- [x] Aplicar as variáveis no cabeçalho, na navegação e na classe .botao
- [x] Aplicar as variáveis nos componentes de produtos, carrinho e formulários
- [x] Definir cor de foco (:focus-visible) específica para cada modo
- [x] Revisar mensagens de aviso e estoque em todos os modos
- [x] Auditar contraste das páginas com Lighthouse/axe

---

### US06 — Permitir navegação por teclado

**Etiquetas:** Prioridade Alta, Sprint 2

**HISTÓRIA DE USUÁRIO**
Como usuário que não utiliza mouse, quero navegar e operar o site e o painel de acessibilidade somente com o teclado.

**OBJETIVO**
Garantir que todas as funcionalidades da loja possam ser acessadas e acionadas por teclado, com foco sempre visível.

**CRITÉRIOS DE ACEITAÇÃO**
- Deve existir o link "Pular para o conteúdo" como primeiro item focável.
- Todos os controles devem ser alcançáveis por Tab, em ordem lógica.
- O foco deve ser sempre visível (contorno de 3px).
- Os botões do painel devem ser acionados com Enter e Espaço.
- A tecla Esc deve fechar o painel e o modal de detalhes do produto.
- Os cards de produto devem abrir com Enter e Espaço.

**PRIORIDADE:** Alta
**SPRINT:** 2
**STORY POINTS:** 5

**ARQUIVOS NO CÓDIGO:** src/app/app.html, src/styles.css, src/app/produtos/produtos.html

**Checklist — Tarefas de Desenvolvimento — US06**

- [x] Criar o link "Pular para o conteúdo" apontando para #conteudo-principal
- [x] Definir estilo global :focus-visible com cor variável por modo
- [x] Tratar keydown.escape no painel de acessibilidade e no modal de produto
- [x] Adicionar role="button", tabindex="0" e keydown.enter/space nos cards de produto
- [x] Testar o fluxo completo (buscar, adicionar ao carrinho, cadastrar) somente com teclado

---

### US07 — Garantir funcionamento em todas as páginas e dispositivos

**Etiquetas:** Prioridade Média, Sprint 2

**HISTÓRIA DE USUÁRIO**
Como usuário, quero que os modos de acessibilidade funcionem em qualquer página e em qualquer tamanho de tela.

**OBJETIVO**
Assegurar que o painel e os modos de visualização sejam consistentes em todas as rotas, dispositivos e navegadores.

**CRITÉRIOS DE ACEITAÇÃO**
- O botão e o painel devem estar disponíveis em todas as rotas (Início, Produtos, Contato, Carrinho, Cadastro e Login).
- As preferências devem ser mantidas ao navegar entre páginas.
- O painel não deve cobrir conteúdo essencial em telas pequenas.
- O layout deve permanecer íntegro em 320px, 768px e 1280px de largura.
- O recurso deve funcionar em Chrome, Edge, Firefox e Safari atuais.

**PRIORIDADE:** Média
**SPRINT:** 2
**STORY POINTS:** 3

**ARQUIVOS NO CÓDIGO:** src/app/app.html, src/app/app.routes.ts

**Checklist — Tarefas de Desenvolvimento — US07**

- [x] Manter <app-acessibilidade /> no shell da aplicação (fora do router-outlet)
- [x] Testar os modos em todas as 6 rotas
- [x] Testar responsividade em 320px, 768px e 1280px
- [x] Testar nos navegadores suportados (atenção ao seletor :has())
- [x] Corrigir quebras de layout encontradas

---

### US08 — Ampliar texto e reduzir movimento

**Etiquetas:** Prioridade Média, Sprint 2

**HISTÓRIA DE USUÁRIO**
Como usuário com baixa visão ou sensibilidade a movimento, quero aumentar o tamanho do texto e reduzir animações para navegar com conforto.

**OBJETIVO**
Oferecer os modos "Aumentar texto" e "Reduzir movimento" no painel de acessibilidade.

**CRITÉRIOS DE ACEITAÇÃO**
- "Aumentar texto" deve ampliar o conteúdo da página (cerca de 15%) sem quebrar o layout.
- "Reduzir movimento" deve desativar animações, transições e rolagem suave.
- O site deve respeitar também a preferência prefers-reduced-motion do sistema.
- Ambas as preferências devem ser salvas (US04).

**PRIORIDADE:** Média
**SPRINT:** 2
**STORY POINTS:** 3

**ARQUIVOS NO CÓDIGO:** src/styles.css, src/app/acessibilidade/

**Checklist — Tarefas de Desenvolvimento — US08**

- [x] Aplicar zoom de 1.15 em app-root quando texto-ampliado estiver ativo
- [x] Neutralizar animation, transition e scroll-behavior no modo movimento-reduzido
- [x] Adicionar @media (prefers-reduced-motion: reduce) no styles.css
- [x] Testar os dois modos isolados e combinados com os modos de cor

---

### US09 — Restaurar padrão com um clique e respeitar o sistema

**Etiquetas:** Prioridade Média, Sprint 3

**HISTÓRIA DE USUÁRIO**
Como usuário, quero um único botão "Restaurar padrão" e que o site respeite as preferências de acessibilidade do meu sistema operacional.

**OBJETIVO**
Simplificar o retorno ao estado original e aplicar automaticamente preferências já definidas no dispositivo.

**CRITÉRIOS DE ACEITAÇÃO**
- O painel deve ter o botão "Restaurar padrão", que desativa todos os modos de uma vez.
- Ao restaurar, as preferências salvas no localStorage devem ser removidas.
- Na primeira visita, o site deve ler prefers-contrast e ativar o alto contraste se solicitado.
- A restauração deve ser anunciada a leitores de tela (aria-live).

**PRIORIDADE:** Média
**SPRINT:** 3
**STORY POINTS:** 3

**ARQUIVOS NO CÓDIGO:** src/app/acessibilidade/acessibilidade.ts, .html

**Checklist — Tarefas de Desenvolvimento — US09**

- [ ] Criar o método restaurarPadrao() no componente Acessibilidade
- [ ] Remover as chaves acessibilidade-* do localStorage ao restaurar
- [ ] Ler prefers-contrast na primeira visita (matchMedia)
- [ ] Adicionar região aria-live para anunciar a restauração

---

### DESENVOLVIMENTO

**Etiquetas:** Sprint 3, Desenvolvimento

**SPRINT 3 — Refinamento e correção de impedimentos**
Tarefas em andamento para resolver IMP01 e IMP02 e entregar a US09.

**SPRINT:** 3

**Checklist — Tarefas de Desenvolvimento — Sprint 3**

- [ ] Trocar cores fixas dos CSS (app, produtos, carrinho, contato, cadastro) por variáveis --cor-* (IMP01)
- [ ] Criar variáveis de sucesso/erro com versões adaptadas à paleta de daltonismo, substituindo #2e7d32 e #c62828 (IMP01)
- [ ] Mover o foco para o painel ao abrir e devolvê-lo ao botão "Aa" ao fechar (IMP02)
- [ ] Fechar o painel com Esc a partir de qualquer ponto da página (IMP02)
- [ ] Implementar o botão "Restaurar padrão" (US09)
- [ ] Ler prefers-contrast na primeira visita (US09)
- [ ] Remover acessibilidade.js (arquivo compilado duplicado) da pasta src
- [ ] Criar testes unitários do componente Acessibilidade no app.spec.ts

---

### TESTES — Validação das funcionalidades de acessibilidade

**Etiquetas:** Teste

**OBJETIVO**
Validar todas as funcionalidades de acessibilidade entregues nas Sprints 1 e 2 antes da apresentação.

**FERRAMENTAS:** DevTools (simulação de daltonismo), Lighthouse, axe DevTools, NVDA/VoiceOver.

**Checklist — Casos de teste**

- [ ] Abrir e fechar o painel (clique no botão, ×, e tecla Esc)
- [ ] Alto contraste aplicado em todas as páginas
- [ ] Paleta para daltonismo validada com simulação de deuteranopia, protanopia e tritanopia
- [ ] Combinação alto contraste + daltonismo
- [ ] Texto ampliado e movimento reduzido sem quebrar o layout (320px, 768px e 1280px)
- [ ] Persistência após recarregar a página e com localStorage bloqueado
- [ ] Navegação completa somente com teclado (Tab, Shift+Tab, Enter, Espaço, Esc)
- [ ] Leitor de tela anuncia aria-pressed e aria-expanded; contraste auditado com Lighthouse/axe

---

### IMP01 — Cores fixas nos componentes não acompanhavam os modos de acessibilidade

**Etiquetas:** Impedimento

**PROBLEMA**
Ao ativar alto contraste ou a paleta para daltonismo, parte da interface (fundos de cards, bordas, mensagens de sucesso e erro) continuava com as cores originais.

**CAUSA**
Mais de 20 ocorrências de cores hexadecimais fixas (#fff, #f8edf1, #2e7d32, #c62828...) nos CSS dos componentes, que não usam as variáveis --cor-*.

**IMPACTO**
Elementos com contraste insuficiente e verde/vermelho no modo daltonismo.

**SOLUÇÃO**
Substituir as cores fixas por variáveis CSS (ver card DESENVOLVIMENTO).

**STATUS:** Em resolução

---

### IMP02 — Painel de acessibilidade não gerencia o foco do teclado

**Etiquetas:** Impedimento

**PROBLEMA**
A tecla Esc só fecha o painel quando o foco já está dentro dele, e o foco não vai para o painel ao abrir nem volta ao botão ao fechar.

**CAUSA**
O evento keydown.escape está no elemento <aside> e não há controle de foco no componente.

**IMPACTO**
Usuários de teclado e leitor de tela perdem a posição na página.

**SOLUÇÃO**
Mover o foco ao abrir, devolvê-lo ao botão ao fechar e ouvir Esc no documento (ver card DESENVOLVIMENTO).

**STATUS:** Em resolução

---
