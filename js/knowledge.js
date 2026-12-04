const knowledgeBase={about:{keywords:["o que \xE9","que \xE9","defini\xE7\xEAo","sobre","bmad","explicar"],answer:"O BMad Method \xE9 um framework universal de agentes de IA que permite qualquer pessoa criar solu\xE7\xF5es complexas sem precisar ser programador. \xC9 como ter uma equipe completa de especialistas (desenvolvedores, designers, gerentes) trabalhando para voc\xEA atrav\xE9s de comandos simples."},install:{keywords:["instalar","instala\xE7\xEAo","como instalar","setup","come\xE7ar"],answer:`Para instalar o BMad:

1. Verifique se tem Node.js: node --version
2. Execute: npx bmad-method status
3. Instale no projeto: npx bmad-method install
4. Siga as instru\xE7\xF5es para selecionar os agentes

O instalador \xE9 interativo e deve ser executado manualmente no terminal.`},commands:{keywords:["comandos","comando","como usar","usage","sintaxe"],answer:`Comandos principais do BMad:

\u2022 npx bmad-method status - Ver instala\xE7\xEAo
\u2022 npx bmad-method list:agents - Listar agentes
\u2022 npx bmad-method list:expansions - Ver pacotes
\u2022 npx bmad-method update - Atualizar
\u2022 npx bmad-method help - Ajuda

Para usar agentes na IDE:
"As dev, implemente uma fun\xE7\xEAo de login"
"As ux-expert, crie um mockup de dashboard"`},agents:{keywords:["agentes","agente","quais agentes","especialistas","roles"],answer:`Agentes principais do BMad:

\u{1F680} dev - Desenvolvedor Full Stack
Usar para: criar c\xF3digo, corrigir bugs, implementar features

\u{1F3A8} ux-expert - Designer UX/UI
Usar para: interfaces, wireframes, experi\xEAncia do usu\xE1rio

\u{1F4CB} pm - Gerente de Produto
Usar para: PRDs, estrat\xE9gia, planejamento de features

\u{1F3D7}\uFE0F architect - Arquiteto de Software
Usar para: design de sistema, arquitetura, escolha de tech

\u{1F50D} analyst - Analista de Neg\xF3cios
Usar para: pesquisa, an\xE1lise competitiva, brainstorming

\u{1F9EA} qa - Especialista em Testes
Usar para: testes, qualidade, revis\xEAo de c\xF3digo`},agent_dev:{keywords:["dev","desenvolvedor","programar","c\xF3digo"],answer:`Agente DEV (Desenvolvedor Full Stack)

Nome: dev
Quando usar: Implementa\xE7\xEAo de c\xF3digo, debugging, refatora\xE7\xEAo, desenvolvimento

Exemplos de uso:
\u2022 "As dev, crie uma fun\xE7\xEAo que calcule juros compostos"
\u2022 "As dev, corrija o bug na autentica\xE7\xEAo"
\u2022 "As dev, refatore este c\xF3digo para melhor performance"
\u2022 "As dev, adicione valida\xE7\xEAo de formul\xE1rio"`},agent_ux:{keywords:["ux","designer","interface","ui","design"],answer:`Agente UX-EXPERT (Designer UX/UI)

Nome: Sally (ux-expert)
Quando usar: Design de interfaces, wireframes, prot\xF3tipos, experi\xEAncia do usu\xE1rio

Exemplos de uso:
\u2022 "As ux-expert, desenhe uma tela de login moderna"
\u2022 "As ux-expert, crie wireframes para dashboard"
\u2022 "As ux-expert, melhore a UX do checkout"
\u2022 "As ux-expert, sugira melhorias de acessibilidade"`},agent_pm:{keywords:["pm","product manager","gerente","prd"],answer:`Agente PM (Gerente de Produto)

Nome: pm
Quando usar: Cria\xE7\xEAo de PRDs, estrat\xE9gia de produto, prioriza\xE7\xEAo, planejamento

Exemplos de uso:
\u2022 "As pm, crie um PRD para um app de delivery"
\u2022 "As pm, defina a estrat\xE9gia para o pr\xF3ximo trimestre"
\u2022 "As pm, priorize estas features"
\u2022 "As pm, crie crit\xE9rios de aceita\xE7\xEAo para esta hist\xF3ria"`},first_project:{keywords:["primeiro projeto","come\xE7ar projeto","criar projeto","exemplo pr\xE1tico"],answer:`Para criar seu primeiro projeto com BMad:

1. Planejar: "As analyst, defina requisitos de um sistema de agendamento"
2. PRD: "As pm, crie um PRD baseado nos requisitos"
3. Arquitetura: "As architect, defina a arquitetura t\xE9cnica"
4. Design: "As ux-expert, crie wireframes das telas"
5. Implementar: "As dev, implemente a funcionalidade"

Dica: Trabalhe por etapas, use o agente certo para cada tarefa!`},use_cases:{keywords:["casos de uso","exemplos","usar para","aplica\xE7\xF5es","profiss\xEAo"],answer:`Casos de uso por profiss\xEAo:

\u{1F468}\u200D\u2696\uFE0F Advogados:
\u2022 Sistema de gest\xEAo de processos
\u2022 An\xE1lise autom\xE1tica de contratos
\u2022 Calculadora de honor\xE1rios

\u{1F468}\u200D\u2695\uFE0F M\xE9dicos:
\u2022 Prontu\xE1rio eletr\xF4nico
\u2022 Agendamento de consultas
\u2022 Portal do paciente

\u{1F468}\u200D\u{1F3EB} Professores:
\u2022 Plataforma de exerc\xEDcios
\u2022 Sistema de corre\xE7\xEAo autom\xE1tica
\u2022 Gerador de provas

\u{1F4BC} Empreendedores:
\u2022 Landing pages
\u2022 CRM simples
\u2022 Dashboard de m\xE9tricas`},expansions:{keywords:["expans\xF5es","pacotes","expansion","extens\xF5es"],answer:`Pacotes de Expans\xEAo dispon\xEDveis:

\u{1F4E6} bmad-2d-phaser-game-dev
Desenvolvimento de jogos 2D com Phaser

\u{1F4E6} bmad-infrastructure-devops
DevOps e Infraestrutura

\u{1F4E6} bmad-creative-writing
Escrita criativa e storytelling

\u{1F4E6} bmad-godot-game-dev
Desenvolvimento com Godot

Para ver todos: npx bmad-method list:expansions`},version:{keywords:["vers\xEAo","version","atualizar","update"],answer:`A vers\xEAo atual do BMad mostrada nesta academy \xE9 4.44.1.

Para verificar sua vers\xEAo:
npx bmad-method status

Para atualizar:
npx bmad-method update

Para verificar se h\xE1 atualiza\xE7\xF5es:
npx bmad-method update-check`},help:{keywords:["ajuda","help","socorro","n\xEAo sei","d\xFAvida"],answer:`Como posso te ajudar?

Voc\xEA pode perguntar sobre:
\u2022 O que \xE9 o BMad
\u2022 Como instalar
\u2022 Quais s\xEAo os agentes
\u2022 Como criar um projeto
\u2022 Comandos dispon\xEDveis
\u2022 Casos de uso pr\xE1ticos
\u2022 Pacotes de expans\xEAo

Ou navegue pelo tutorial para aprender passo a passo!`},ides:{keywords:["ide","editor","cursor","vscode","code","copilot"],answer:`IDEs suportadas pelo BMad:

\u2022 Claude Code (VS Code + Claude) - Sintaxe: /agente
\u2022 Cursor - Sintaxe: @agente
\u2022 VS Code + Copilot - Sintaxe: @agente
\u2022 Windsurf (Codeium) - Sintaxe: @agente
\u2022 Gemini (Google AI Studio)
\u2022 OpenCode (via opencode.jsonc)
\u2022 Codex CLI (Terminal)
\u2022 Codex Web (GitHub Web via AGENTS.md)

A sintaxe varia por IDE:
- / (slash) \u2192 Claude Code
- @ (arroba) \u2192 Cursor, VS Code, Windsurf
- "As agente," \u2192 Linguagem natural (funciona em todas)

O BMad se integra com estas IDEs atrav\xE9s de arquivos de configura\xE7\xEAo na pasta .bmad-core do seu projeto.`},qa_advanced:{keywords:["qa avan\xE7ado","test architect","quality gate","risk","*risk","*design","test strategy"],answer:`QA Test Architect - Comandos Avan\xE7ados:

O agente QA do BMad \xE9 um Test Architect profissional, n\xEAo apenas um revisor de c\xF3digo.

COMANDOS PRINCIPAIS:
\u2022 *risk      - An\xE1lise de riscos (antes de desenvolver)
\u2022 *design    - Criar estrat\xE9gia de testes
\u2022 *trace     - Verificar cobertura de requisitos
\u2022 *nfr       - Validar NFRs (Security, Performance, etc)
\u2022 *review    - Revis\xEAo completa + refactoring
\u2022 *gate      - Quality Gate decision (PASS/FAIL/CONCERNS)

QUANDO USAR:
- *risk e *design \u2192 ANTES de codificar (planning)
- *trace e *nfr \u2192 DURANTE desenvolvimento (checkpoints)
- *review e *gate \u2192 DEPOIS de implementar (review)

SINTAXE:
@qa *risk docs/stories/epic1.story1-login.md
@qa *design docs/stories/epic1.story1-login.md
@qa *review docs/stories/epic1.story1-login.md

QUALITY GATES:
- PASS: Tudo ok, pode continuar
- CONCERNS: Issues n\xEAo-cr\xEDticos, revisar
- FAIL: Issues cr\xEDticos, corrigir antes
- WAIVED: Aceito com justificativa`},workflow:{keywords:["workflow","fluxo","processo","como funciona","ordem certa"],answer:`Workflow Completo do BMad Method:

FASE 1: PLANNING (Web UI recomendado)
1. @analyst - Research e requisitos
2. @pm - Criar PRD (Product Requirements Document)
3. @architect - Definir arquitetura t\xE9cnica
4. @ux-expert - (Opcional) Front-end spec
5. @po - Validar documentos

FASE 2: SHARDING (IDE)
6. @po shard PRD - Dividir em \xE9picos/stories
7. @po shard Architecture - Dividir arquitetura

FASE 3: DEVELOPMENT (IDE)
8. @sm - Draftar pr\xF3xima story do \xE9pico
9. @qa *risk - Avaliar riscos da story
10. @qa *design - Criar estrat\xE9gia de testes
11. @dev *develop-story - Implementar
12. @qa *review - Revisar e criar quality gate
13. Commit c\xF3digo
14. Repetir 8-13 at\xE9 completar \xE9pico

PROJETOS PEQUENOS:
pm \u2192 dev \u2192 qa (simplificado)

PROJETOS M\xC9DIOS:
analyst \u2192 pm \u2192 architect \u2192 ux-expert \u2192 dev \u2192 qa

PROJETOS GRANDES:
Workflow completo com SM, PO e QA gates`},sharding:{keywords:["sharding","shard","dividir","epics","stories","epic","story"],answer:`Sharding no BMad Method:

O QUE \xC9:
Sharding = dividir documentos grandes em peda\xE7os menores

POR QU\xCA:
- PRD e Architecture s\xEAo muito grandes
- Dev precisa de peda\xE7os pequenos (stories)
- Cada story = 1 tarefa implement\xE1vel

COMO FUNCIONA:
1. PM cria PRD completo (docs/prd.md)
2. Architect cria Architecture (docs/architecture.md)
3. PO shard PRD \u2192 docs/epics/*.md
4. PO shard Architecture \u2192 docs/architecture/*.md
5. SM pega 1 \xE9pico \u2192 cria stories (docs/stories/*.md)
6. Dev implementa 1 story por vez

COMANDO:
@po shard o PRD em \xE9picos e stories
@po shard a arquitetura por m\xF3dulos

ESTRUTURA GERADA:
docs/
  \u251C\u2500\u2500 prd.md (original)
  \u251C\u2500\u2500 architecture.md (original)
  \u251C\u2500\u2500 epics/
  \u2502   \u251C\u2500\u2500 epic1-authentication.md
  \u2502   \u2514\u2500\u2500 epic2-user-management.md
  \u2514\u2500\u2500 stories/
      \u251C\u2500\u2500 epic1.story1-login.md
      \u2514\u2500\u2500 epic1.story2-register.md`},sm_po:{keywords:["sm","scrum master","po","product owner","stories","sprint"],answer:`SM (Scrum Master) e PO (Product Owner):

SCRUM MASTER (SM):
\u2022 Gerencia stories e sprints
\u2022 Pega \xE9picos e cria stories detalhadas
\u2022 Divide stories em tasks
\u2022 Organiza desenvolvimento iterativo

Quando usar:
@sm crie stories para o pr\xF3ximo sprint baseado neste \xE9pico
@sm draft a pr\xF3xima story do \xE9pico de autentica\xE7\xEAo

PRODUCT OWNER (PO):
\u2022 Valida documentos (PRD vs Architecture)
\u2022 Faz sharding (divide docs grandes)
\u2022 Garante alinhamento entre planejamento e implementa\xE7\xEAo

Quando usar:
@po valide o PRD contra a arquitetura
@po shard o PRD em \xE9picos e stories
@po shard a arquitetura por m\xF3dulos

WORKFLOW:
Planning \u2192 PO valida \u2192 PO shard \u2192 SM cria stories \u2192 Dev implementa`},quality_gates:{keywords:["quality gate","gate","pass","fail","concerns","waived"],answer:`Quality Gates no BMad:

O QUE S\xEAO:
Decis\xF5es de qualidade que o QA faz ap\xF3s revisar c\xF3digo

STATUS POSS\xCDVEIS:
\u2022 PASS - Tudo ok, pode prosseguir
\u2022 CONCERNS - Issues n\xEAo-cr\xEDticos encontrados
\u2022 FAIL - Issues cr\xEDticos, precisa corrigir
\u2022 WAIVED - Issues aceitos com justificativa

QUANDO \xC9 CRIADO:
Ap\xF3s @qa *review da story implementada

ONDE FICA:
docs/qa/gates/{epic}.{story}-{slug}.yml

EXEMPLO:
Status: PASS
Risk Level: LOW
Test Coverage: 95%
P0 Tests: 8/8 passing

COMO USAR:
1. Dev marca story "Ready for Review"
2. @qa *review {story} - QA analisa tudo
3. QA cria quality gate com decis\xEAo
4. Se FAIL \u2192 Dev corrige \u2192 @qa *gate atualiza
5. Se PASS \u2192 Story done \u2192 pr\xF3xima story`}};function findAnswer(a){const s=a.toLowerCase().trim();for(const[o,e]of Object.entries(knowledgeBase))for(const r of e.keywords)if(s.includes(r))return e.answer;return`Desculpe, n\xEAo encontrei uma resposta espec\xEDfica para isso.

Tente perguntar sobre:
\u2022 O que \xE9 o BMad
\u2022 Como instalar
\u2022 Quais agentes existem
\u2022 Como criar um projeto
\u2022 Comandos dispon\xEDveis

Ou explore o Tutorial para aprender mais!`}
