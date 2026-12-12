const lessons=[{id:1,title:"O que \xE9 o BMad?",content:`
            <h2>BMad: Crie Solu\xE7\xF5es com IA em 3 Passos</h2>

            <h3>O que \xE9?</h3>
            <p>BMad \xE9 um sistema que conecta voc\xEA a <strong>especialistas de IA</strong>. Voc\xEA fala o que quer, eles fazem.</p>

            <h3>Como funciona na pr\xE1tica?</h3>

            <p><strong>1. Voc\xEA instala o BMad</strong> (via terminal)</p>
            <code>npx bmad-method install</code>

            <p><strong>2. Voc\xEA pede o que precisa</strong> (via IDE como Claude Code, Cursor)</p>
            <code>As dev, crie um formul\xE1rio de contato</code>

            <p><strong>3. O agente cria para voc\xEA</strong> (c\xF3digo, design, documenta\xE7\xE3o)</p>
            <p>\u2705 Em segundos voc\xEA tem o resultado pronto.</p>

            <h3>Quem s\xE3o os Agentes?</h3>
            <p>S\xE3o especialistas virtuais. Cada um faz uma coisa:</p>
            <ul>
                <li><strong>dev</strong> \u2192 Escreve c\xF3digo</li>
                <li><strong>pm</strong> \u2192 Planeja o projeto</li>
                <li><strong>ux-expert</strong> \u2192 Desenha interfaces</li>
                <li><strong>architect</strong> \u2192 Define arquitetura t\xE9cnica</li>
                <li><strong>qa</strong> \u2192 Cria testes</li>
            </ul>

            <h3>O que voc\xEA pode criar?</h3>
            <p><strong>Qualquer sistema digital:</strong></p>
            <ul>
                <li>\u{1F4DD} Advogados: Gest\xE3o de processos</li>
                <li>\u{1F3E5} M\xE9dicos: Prontu\xE1rio eletr\xF4nico</li>
                <li>\u{1F393} Professores: Plataforma de ensino</li>
                <li>\u{1F4BC} Empresas: CRM, Dashboard, Automa\xE7\xF5es</li>
            </ul>

            <h3>O diferencial?</h3>
            <p><strong>Voc\xEA n\xE3o precisa saber programar.</strong></p>
            <p>Voc\xEA descreve o que quer em portugu\xEAs, os agentes executam.</p>

            <p><strong>Pr\xF3xima li\xE7\xE3o:</strong> Vamos instalar e testar!</p>
        `},{id:2,title:"Instalando o BMad",content:`
            <h2>Instala\xE7\xE3o: 3 Passos R\xE1pidos</h2>

            <h3>Pr\xE9-requisito: Node.js</h3>
            <p><strong>Verifique se tem Node.js instalado:</strong></p>
            <code>node --version</code>
            <p>Se aparecer algo como <code>v18.0.0</code> ou superior, pode continuar.<br>
            Se n\xE3o, baixe em: <strong>nodejs.org</strong></p>

            <h3>Passo 1: Instalar o BMad</h3>
            <code>npx bmad-method install</code>
            <p>\u2705 O instalador \xE9 interativo. Ele pergunta:</p>
            <ul>
                <li>Qual IDE voc\xEA usa? (Cursor, Claude Code, VS Code)</li>
                <li>Quais agentes quer instalar? (dev, pm, ux-expert, etc.)</li>
                <li>Instala\xE7\xE3o full ou minimal?</li>
            </ul>
            <p><strong>Dica:</strong> Iniciante? Escolha instala\xE7\xE3o <strong>full</strong>.</p>

            <h3>Passo 2: Verificar se Funcionou</h3>
            <code>npx bmad-method status</code>
            <p><strong>O que voc\xEA deve ver:</strong></p>
            <code>
\u2705 BMad Method v4.44.1
\u2705 Installation Type: full
\u2705 IDEs configured: cursor, claude-code
\u2705 Agents installed: 8
            </code>
            <p>Se apareceu isso, instalou corretamente!</p>

            <h3>Passo 3: Listar Seus Agentes</h3>
            <code>npx bmad-method list:agents</code>
            <p>Mostra todos os agentes dispon\xEDveis para voc\xEA usar.</p>

            <h3>\u26A0\uFE0F BMad N\xC3O \xE9 um app que "abre"</h3>
            <p><strong>Importante:</strong> BMad n\xE3o tem janela nem interface gr\xE1fica.</p>
            <p>Ele funciona assim:</p>
            <ul>
                <li>\u274C <strong>N\xC3O</strong> clique em \xEDcone para abrir</li>
                <li>\u2705 <strong>SIM</strong> execute comandos no terminal</li>
                <li>\u2705 <strong>SIM</strong> use agentes dentro da sua IDE (Claude Code, Cursor)</li>
            </ul>

            <h3>4. Como Iniciar o BMad Ap\xF3s Instala\xE7\xE3o</h3>

            <p><strong>Voc\xEA N\xC3O precisa "iniciar" o BMad.</strong> Ele j\xE1 est\xE1 instalado e pronto.</p>

            <p><strong>Para usar o BMad, voc\xEA faz comandos:</strong></p>

            <h4>Comandos no Terminal:</h4>
            <code>npx bmad-method status</code>
            <code>npx bmad-method list:agents</code>
            <code>npx bmad-method list:expansions</code>

            <h4>Comandos na IDE (Claude Code, Cursor):</h4>
            <code>As dev, crie um formul\xE1rio de contato</code>
            <code>As pm, crie um PRD para app de delivery</code>
            <code>As ux-expert, desenhe uma tela de login</code>

            <h3>5. O Que Fazer Depois de Instalar</h3>

            <p><strong>Teste 1: Verifique a instala\xE7\xE3o</strong></p>
            <code>npx bmad-method status</code>
            <p>Deve mostrar vers\xE3o, tipo de instala\xE7\xE3o e agentes.</p>

            <p><strong>Teste 2: Liste os agentes</strong></p>
            <code>npx bmad-method list:agents</code>
            <p>Voc\xEA ver\xE1: dev, pm, ux-expert, architect, analyst, qa, etc.</p>

            <p><strong>Teste 3: Veja pacotes de expans\xE3o</strong></p>
            <code>npx bmad-method list:expansions</code>
            <p>Mostra pacotes extras: jogos 2D, DevOps, mobile, etc.</p>

            <p><strong>Teste 4: Use seu primeiro agente!</strong></p>
            <p>Abra sua IDE (Claude Code ou Cursor) e digite:</p>
            <code>As dev, liste os arquivos da pasta atual</code>
            <p>\u2705 Se o agente responder, tudo funcionou!</p>

            <h3>\u{1F517} Integra\xE7\xE3o com IDEs</h3>

            <p><strong>BMad funciona com estas IDEs oficialmente suportadas:</strong></p>
            <ul>
                <li><strong>Claude Code</strong> (VS Code + Claude) - Sintaxe: <code>/agente</code></li>
                <li><strong>Cursor</strong> (IDE com IA integrada) - Sintaxe: <code>@agente</code></li>
                <li><strong>VS Code + Copilot</strong> (GitHub Copilot) - Sintaxe: <code>@agente</code></li>
                <li><strong>Windsurf</strong> (IDE Codeium) - Sintaxe: <code>@agente</code></li>
                <li><strong>Gemini</strong> (Google AI Studio) - Sintaxe customizada</li>
                <li><strong>OpenCode</strong> (via opencode.jsonc) - Sintaxe: arquivo JSON</li>
                <li><strong>Codex CLI</strong> (Terminal) - Linguagem natural</li>
                <li><strong>Codex Web</strong> (GitHub Web) - Via AGENTS.md</li>
            </ul>

            <div style="background: var(--bg-card); padding: 15px; border-left: 4px solid var(--accent); margin: 20px 0;">
                <p><strong>\u{1F4A1} Nota sobre Sintaxe:</strong></p>
                <p>A sintaxe varia por IDE:</p>
                <ul>
                    <li><code>/agente</code> \u2192 Claude Code (slash)</li>
                    <li><code>@agente</code> \u2192 Cursor, VS Code, Windsurf (arroba)</li>
                    <li><code>As agente,</code> \u2192 Linguagem natural (funciona em todas)</li>
                </ul>
            </div>

            <p><strong>Como funciona:</strong></p>
            <p>1. Voc\xEA digita comando na IDE (chat lateral ou terminal)</p>
            <p>2. IDE envia para o BMad</p>
            <p>3. BMad ativa o agente certo</p>
            <p>4. Agente executa e retorna resultado</p>

            <p><strong>Exemplo pr\xE1tico no Claude Code:</strong></p>
            <code>
// No terminal integrado:
npx bmad-method status

// No chat lateral do Claude (sintaxe slash):
/dev crie uma fun\xE7\xE3o que valida email

// Ou em linguagem natural (funciona em todas IDEs):
As dev, crie uma fun\xE7\xE3o que valida email
            </code>

            <p><strong>Exemplo no Cursor/Windsurf:</strong></p>
            <code>
// Sintaxe arroba:
@dev implemente fun\xE7\xE3o de login

// Ou linguagem natural:
As dev, implemente fun\xE7\xE3o de login
            </code>

            <h3>\u2705 Pronto para Come\xE7ar!</h3>
            <p>Agora voc\xEA sabe:</p>
            <ul>
                <li>\u2705 Como instalar o BMad</li>
                <li>\u2705 Como testar se funcionou</li>
                <li>\u2705 Que BMad N\xC3O abre como app</li>
                <li>\u2705 Como rodar comandos via terminal</li>
                <li>\u2705 Como usar agentes na IDE</li>
            </ul>

            <p><strong>Pr\xF3xima li\xE7\xE3o:</strong> Conhecer todos os agentes dispon\xEDveis!</p>
        `},{id:3,title:"Conhecendo os Agentes",content:`
            <h2>Os Agentes do BMad Method</h2>

            <p><strong>Por que ordem importa?</strong></p>
            <p>Um projeto segue um fluxo l\xF3gico: <strong>Planejamento \u2192 Execu\xE7\xE3o \u2192 Valida\xE7\xE3o</strong></p>
            <p>Use os agentes nesta sequ\xEAncia para melhores resultados:</p>

            <h3>\u{1F3AF} 6 Agentes Principais (Workflow Padr\xE3o)</h3>

            <h3>1. \u{1F50D} analyst (Analista de Neg\xF3cios)</h3>
            <p><strong>Quando usar:</strong> In\xEDcio do projeto, antes de tudo</p>
            <p><strong>O que faz:</strong> Pesquisa de mercado, an\xE1lise competitiva, requisitos</p>
            <code>As analyst, pesquise apps de delivery e liste as principais features</code>
            <p><em>\u2705 Resultado: Relat\xF3rio de pesquisa, requisitos iniciais</em></p>

            <h3>2. \u{1F4CB} pm (Gerente de Produto)</h3>
            <p><strong>Quando usar:</strong> Depois do analyst</p>
            <p><strong>O que faz:</strong> Cria PRD (Product Requirements Document), define estrat\xE9gia</p>
            <code>As pm, crie um PRD para app de delivery baseado na pesquisa</code>
            <p><em>\u2705 Resultado: Documento PRD completo com user stories</em></p>

            <h3>3. \u{1F3D7}\uFE0F architect (Arquiteto de Software)</h3>
            <p><strong>Quando usar:</strong> Depois do PM, antes de programar</p>
            <p><strong>O que faz:</strong> Define arquitetura t\xE9cnica, escolhe tecnologias</p>
            <code>As architect, defina arquitetura para o app de delivery</code>
            <p><em>\u2705 Resultado: Diagrama de arquitetura, stack tecnol\xF3gico</em></p>

            <h3>4. \u{1F3A8} ux-expert (Designer UX/UI)</h3>
            <p><strong>Quando usar:</strong> Junto com architect, antes do dev</p>
            <p><strong>O que faz:</strong> Cria wireframes, interfaces, design de telas</p>
            <code>As ux-expert, crie wireframes das telas principais do app</code>
            <p><em>\u2705 Resultado: Wireframes, mockups, guia de estilo</em></p>

            <h3>5. \u{1F680} dev (Desenvolvedor Full Stack)</h3>
            <p><strong>Quando usar:</strong> Depois de ter PRD, arquitetura e design</p>
            <p><strong>O que faz:</strong> Escreve c\xF3digo, implementa funcionalidades</p>
            <code>As dev, implemente o sistema de pedidos do app</code>
            <p><em>\u2705 Resultado: C\xF3digo funcional, features implementadas</em></p>

            <h3>6. \u2705 qa (Quality Assurance)</h3>
            <p><strong>Quando usar:</strong> Depois do dev implementar</p>
            <p><strong>O que faz:</strong> Cria testes, valida qualidade, encontra bugs</p>
            <code>As qa, crie testes para o sistema de pedidos</code>
            <p><em>\u2705 Resultado: Suite de testes, relat\xF3rio de bugs</em></p>

            <h3>\u{1F4CA} Tabela de Refer\xEAncia R\xE1pida</h3>

            <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
                <thead>
                    <tr style="background: var(--bg-card); border-bottom: 2px solid var(--border);">
                        <th style="padding: 12px; text-align: left;">Agente</th>
                        <th style="padding: 12px; text-align: left;">Fun\xE7\xE3o</th>
                        <th style="padding: 12px; text-align: left;">Tipo de Tarefa</th>
                        <th style="padding: 12px; text-align: left;">Exemplo</th>
                    </tr>
                </thead>
                <tbody>
                    <tr style="border-bottom: 1px solid var(--border);">
                        <td style="padding: 12px;"><strong>analyst</strong></td>
                        <td style="padding: 12px;">Pesquisa</td>
                        <td style="padding: 12px;">An\xE1lise de mercado, requisitos</td>
                        <td style="padding: 12px;"><code>pesquise concorrentes</code></td>
                    </tr>
                    <tr style="border-bottom: 1px solid var(--border); background: var(--bg-card);">
                        <td style="padding: 12px;"><strong>pm</strong></td>
                        <td style="padding: 12px;">Planejamento</td>
                        <td style="padding: 12px;">PRD, roadmap, estrat\xE9gia</td>
                        <td style="padding: 12px;"><code>crie PRD completo</code></td>
                    </tr>
                    <tr style="border-bottom: 1px solid var(--border);">
                        <td style="padding: 12px;"><strong>architect</strong></td>
                        <td style="padding: 12px;">Arquitetura</td>
                        <td style="padding: 12px;">Design t\xE9cnico, stack</td>
                        <td style="padding: 12px;"><code>defina arquitetura</code></td>
                    </tr>
                    <tr style="border-bottom: 1px solid var(--border); background: var(--bg-card);">
                        <td style="padding: 12px;"><strong>ux-expert</strong></td>
                        <td style="padding: 12px;">Design</td>
                        <td style="padding: 12px;">Wireframes, UI, prot\xF3tipos</td>
                        <td style="padding: 12px;"><code>crie wireframes</code></td>
                    </tr>
                    <tr style="border-bottom: 1px solid var(--border);">
                        <td style="padding: 12px;"><strong>dev</strong></td>
                        <td style="padding: 12px;">C\xF3digo</td>
                        <td style="padding: 12px;">Implementa\xE7\xE3o, features</td>
                        <td style="padding: 12px;"><code>implemente login</code></td>
                    </tr>
                    <tr style="border-bottom: 1px solid var(--border); background: var(--bg-card);">
                        <td style="padding: 12px;"><strong>qa</strong></td>
                        <td style="padding: 12px;">Testes</td>
                        <td style="padding: 12px;">Valida\xE7\xE3o, testes, bugs</td>
                        <td style="padding: 12px;"><code>crie testes unit\xE1rios</code></td>
                    </tr>
                </tbody>
            </table>

            <h3>\u{1F527} Agentes Especializados Adicionais</h3>

            <p>Al\xE9m dos 6 principais, o BMad tem agentes especializados para tarefas espec\xEDficas:</p>

            <h4>\u{1F4DD} writer (Escritor T\xE9cnico)</h4>
            <p><strong>Quando usar:</strong> Para documenta\xE7\xE3o, READMEs, tutoriais</p>
            <p><strong>O que faz:</strong> Cria documenta\xE7\xE3o t\xE9cnica clara e profissional</p>
            <code>As writer, crie um README.md completo para este projeto</code>
            <p><em>\u2705 Resultado: Documenta\xE7\xE3o t\xE9cnica, guias de usu\xE1rio</em></p>

            <h4>\u{1F4CA} data-scientist (Cientista de Dados)</h4>
            <p><strong>Quando usar:</strong> An\xE1lise de dados, ML, estat\xEDstica</p>
            <p><strong>O que faz:</strong> An\xE1lise de dados, machine learning, visualiza\xE7\xF5es</p>
            <code>As data-scientist, analise estes dados de vendas e crie insights</code>
            <p><em>\u2705 Resultado: An\xE1lises, modelos ML, visualiza\xE7\xF5es</em></p>

            <h4>\u{1F4CB} SM (Scrum Master)</h4>
            <p><strong>Quando usar:</strong> Gerenciamento de sprints e stories (workflow avan\xE7ado)</p>
            <p><strong>O que faz:</strong> Gerencia stories, sprints, divide \xE9picos em tarefas</p>
            <code>As sm, crie stories para o pr\xF3ximo sprint baseado no \xE9pico</code>
            <p><em>\u2705 Resultado: Stories detalhadas, tasks organizadas</em></p>

            <h4>\u2705 PO (Product Owner)</h4>
            <p><strong>Quando usar:</strong> Valida\xE7\xE3o de documentos e sharding (workflow avan\xE7ado)</p>
            <p><strong>O que faz:</strong> Valida PRD/Architecture, divide docs em \xE9picos/stories</p>
            <code>As po, valide o PRD contra a arquitetura</code>
            <code>As po, shard o PRD em \xE9picos e stories</code>
            <p><em>\u2705 Resultado: Documentos validados, \xE9picos/stories geradas</em></p>

            <div style="background: var(--bg-card); padding: 15px; border-left: 4px solid var(--primary); margin: 20px 0;">
                <p><strong>\u{1F4A1} Nota:</strong> SM e PO s\xE3o usados em workflows avan\xE7ados de desenvolvimento. Voc\xEA aprender\xE1 sobre eles nas li\xE7\xF5es avan\xE7adas!</p>
            </div>

            <h3>\u{1F4A1} Fluxo Ideal de Um Projeto</h3>

            <p><strong>Projeto pequeno (CRUD simples):</strong></p>
            <p>pm \u2192 dev \u2192 qa</p>

            <p><strong>Projeto m\xE9dio (App completo):</strong></p>
            <p>analyst \u2192 pm \u2192 architect \u2192 ux-expert \u2192 dev \u2192 qa</p>

            <p><strong>Projeto grande (SaaS complexo):</strong></p>
            <p>analyst \u2192 pm \u2192 architect \u2192 ux-expert \u2192 dev \u2192 qa \u2192 dev (ajustes) \u2192 qa (revalida\xE7\xE3o)</p>

            <h3>\u{1F3AF} Regra de Ouro</h3>

            <p><strong>N\xE3o pule etapas!</strong> Especialmente:</p>
            <ul>
                <li>\u274C <strong>N\xC3O</strong> pe\xE7a pro dev sem ter PRD (pm)</li>
                <li>\u274C <strong>N\xC3O</strong> pule arquitetura em projetos complexos</li>
                <li>\u274C <strong>N\xC3O</strong> esque\xE7a de testar (qa) depois de implementar</li>
            </ul>

            <p><strong>Ver todos os agentes:</strong></p>
            <code>npx bmad-method list:agents</code>

            <p><strong>Pr\xF3xima li\xE7\xE3o:</strong> Comandos essenciais do BMad!</p>
        `},{id:4,title:"Comandos B\xE1sicos",content:`
            <h2>Comandos Essenciais do BMad</h2>
            <p>Aqui est\xE3o os comandos que voc\xEA mais vai usar:</p>

            <h3>Ver Status da Instala\xE7\xE3o</h3>
            <code>npx bmad-method status</code>
            <p>Mostra vers\xE3o, agentes instalados e configura\xE7\xF5es.</p>

            <h3>Listar Agentes Dispon\xEDveis</h3>
            <code>npx bmad-method list:agents</code>
            <p>Lista todos os agentes e suas especialidades.</p>

            <h3>Listar Pacotes de Expans\xE3o</h3>
            <code>npx bmad-method list:expansions</code>
            <p>Mostra pacotes especializados (Game Dev, DevOps, etc.).</p>

            <h3>Atualizar BMad</h3>
            <code>npx bmad-method update</code>
            <p>Atualiza para a vers\xE3o mais recente.</p>

            <h3>Ver Ajuda</h3>
            <code>npx bmad-method help</code>
            <p>Mostra todos os comandos dispon\xEDveis.</p>

            <h3>Usando Agentes</h3>
            <p>Para usar um agente, basta mencionar seu nome na sua IDE:</p>
            <code>As dev, implemente uma fun\xE7\xE3o de login</code>
            <code>As ux-expert, crie um mockup de dashboard</code>

            <p><strong>Importante:</strong> Os agentes funcionam dentro de IDEs compat\xEDveis como VS Code com Claude Code, Cursor, etc.</p>
        `},{id:5,title:"Entendendo o Comando 'As'",content:`
            <h2>O Comando "As": Chamando Seus Especialistas</h2>

            <h3>O Que Significa "As"?</h3>
            <p><strong>"As" = "Atue como"</strong></p>
            <p>\xC9 como voc\xEA chama um especialista da sua equipe virtual.</p>

            <p><strong>Analogia:</strong></p>
            <p>Imagine uma empresa com v\xE1rios departamentos. Quando voc\xEA precisa de algo:</p>
            <ul>
                <li>Voc\xEA vai at\xE9 a sala do desenvolvedor e diz: "Como desenvolvedor, crie esta fun\xE7\xE3o"</li>
                <li>Voc\xEA vai at\xE9 o designer e diz: "Como designer, crie esta tela"</li>
            </ul>
            <p>No BMad, voc\xEA faz a mesma coisa digitalmente: <code>As dev</code> = Atue como desenvolvedor</p>

            <h3>Como o BMad Interpreta o Comando</h3>

            <p><strong>Quando voc\xEA digita:</strong></p>
            <code>As dev, crie um formul\xE1rio de login</code>

            <p><strong>O BMad faz internamente:</strong></p>
            <ol>
                <li>Identifica o agente: <code>dev</code></li>
                <li>Carrega o perfil do agente dev (habilidades, contexto, instru\xE7\xF5es)</li>
                <li>Passa a tarefa: <code>crie um formul\xE1rio de login</code></li>
                <li>O agente dev executa usando seu conhecimento especializado</li>
                <li>Retorna o resultado (c\xF3digo do formul\xE1rio)</li>
            </ol>

            <h3>\u{1F4CB} Sintaxe Correta</h3>

            <p><strong>Estrutura b\xE1sica:</strong></p>
            <code>As [nome do agente], [o que voc\xEA quer]</code>

            <p><strong>Exemplos corretos:</strong></p>
            <ul>
                <li>\u2705 <code>As dev, crie uma fun\xE7\xE3o de valida\xE7\xE3o</code></li>
                <li>\u2705 <code>As pm, crie um PRD para este projeto</code></li>
                <li>\u2705 <code>As qa, teste esta funcionalidade</code></li>
            </ul>

            <p><strong>Exemplos incorretos:</strong></p>
            <ul>
                <li>\u274C <code>dev crie uma fun\xE7\xE3o</code> (falta "As")</li>
                <li>\u274C <code>Como dev, crie fun\xE7\xE3o</code> (use "As", n\xE3o "Como")</li>
                <li>\u274C <code>As desenvolvedor, crie fun\xE7\xE3o</code> (use "dev", n\xE3o "desenvolvedor")</li>
            </ul>

            <h3>\u{1F3AF} Exemplos Pr\xE1ticos para Cada Agente</h3>

            <h4>As analyst</h4>
            <p><strong>Quando usar:</strong> Pesquisas, an\xE1lises de mercado, levantamento de requisitos</p>
            <code>As analyst, fa\xE7a uma an\xE1lise competitiva de apps de delivery</code>
            <code>As analyst, liste os principais requisitos para um sistema de gest\xE3o</code>
            <p><em>\u2705 Resultado: Relat\xF3rio de an\xE1lise, lista de requisitos</em></p>

            <h4>As pm</h4>
            <p><strong>Quando usar:</strong> Planejamento, documenta\xE7\xE3o, estrat\xE9gia de produto</p>
            <code>As pm, crie um PRD para um app de finan\xE7as pessoais</code>
            <code>As pm, defina o roadmap do projeto</code>
            <p><em>\u2705 Resultado: Documento PRD, roadmap, user stories</em></p>

            <h4>As architect</h4>
            <p><strong>Quando usar:</strong> Decis\xF5es t\xE9cnicas, escolha de tecnologias, arquitetura</p>
            <code>As architect, defina a arquitetura de um sistema de e-commerce</code>
            <code>As architect, escolha o melhor banco de dados para este projeto</code>
            <p><em>\u2705 Resultado: Diagrama de arquitetura, stack tecnol\xF3gico definido</em></p>

            <h4>As ux-expert</h4>
            <p><strong>Quando usar:</strong> Design de interfaces, wireframes, experi\xEAncia do usu\xE1rio</p>
            <code>As ux-expert, crie wireframes de uma tela de cadastro</code>
            <code>As ux-expert, melhore a usabilidade deste formul\xE1rio</code>
            <p><em>\u2705 Resultado: Wireframes, mockups, sugest\xF5es de UX</em></p>

            <h4>As dev</h4>
            <p><strong>Quando usar:</strong> Escrever c\xF3digo, implementar funcionalidades, corrigir bugs</p>
            <code>As dev, implemente um sistema de autentica\xE7\xE3o com JWT</code>
            <code>As dev, corrija o bug no formul\xE1rio de login</code>
            <p><em>\u2705 Resultado: C\xF3digo funcional, bug corrigido</em></p>

            <h4>As qa</h4>
            <p><strong>Quando usar:</strong> Criar testes, validar qualidade, encontrar bugs</p>
            <code>As qa, crie testes unit\xE1rios para esta fun\xE7\xE3o</code>
            <code>As qa, teste todos os fluxos do sistema de checkout</code>
            <p><em>\u2705 Resultado: Suite de testes, relat\xF3rio de bugs</em></p>

            <h3>\u{1F4A1} Dicas Importantes</h3>

            <p><strong>1. Use v\xEDrgula ap\xF3s o nome do agente:</strong></p>
            <ul>
                <li>\u2705 <code>As dev, crie fun\xE7\xE3o</code></li>
                <li>\u274C <code>As dev crie fun\xE7\xE3o</code> (sem v\xEDrgula)</li>
            </ul>

            <p><strong>2. Seja espec\xEDfico na tarefa:</strong></p>
            <ul>
                <li>\u2705 <code>As dev, crie uma fun\xE7\xE3o de valida\xE7\xE3o de email usando regex</code></li>
                <li>\u274C <code>As dev, fa\xE7a valida\xE7\xE3o</code> (muito vago)</li>
            </ul>

            <p><strong>3. Um comando, um agente:</strong></p>
            <ul>
                <li>\u2705 <code>As dev, crie o c\xF3digo</code> (depois) <code>As qa, teste o c\xF3digo</code></li>
                <li>\u274C <code>As dev e qa, criem e testem</code> (n\xE3o funciona)</li>
            </ul>

            <h3>\u{1F3AF} Exemplo Pr\xE1tico Completo: Sistema de Agendamento</h3>

            <p>Veja como usar o comando "As" em um projeto real:</p>

            <h4>Passo 1: An\xE1lise</h4>
            <code>As analyst, liste os requisitos essenciais de um sistema de agendamento m\xE9dico</code>
            <p><em>O analyst retorna: gest\xE3o de pacientes, calend\xE1rio de hor\xE1rios, lembretes, etc.</em></p>

            <h4>Passo 2: Planejamento</h4>
            <code>As pm, crie um PRD baseado nos requisitos do analyst</code>
            <p><em>O PM retorna: documento PRD completo com user stories</em></p>

            <h4>Passo 3: Arquitetura</h4>
            <code>As architect, defina a arquitetura t\xE9cnica deste sistema</code>
            <p><em>O Architect retorna: frontend React, backend Node.js, database PostgreSQL</em></p>

            <h4>Passo 4: Design</h4>
            <code>As ux-expert, crie wireframes das telas principais</code>
            <p><em>O UX-Expert retorna: wireframes de login, dashboard, calend\xE1rio</em></p>

            <h4>Passo 5: Implementa\xE7\xE3o</h4>
            <code>As dev, implemente o m\xF3dulo de agendamento seguindo a arquitetura</code>
            <p><em>O Dev retorna: c\xF3digo funcional do sistema</em></p>

            <h4>Passo 6: Testes</h4>
            <code>As qa, crie testes para o fluxo de agendamento</code>
            <p><em>O QA retorna: suite de testes completa</em></p>

            <h3>\u2705 Resumo</h3>

            <p><strong>O comando "As" \xE9 sua ferramenta principal no BMad.</strong></p>

            <ul>
                <li>\u2705 <strong>Significado:</strong> "Atue como"</li>
                <li>\u2705 <strong>Sintaxe:</strong> <code>As [agente], [tarefa]</code></li>
                <li>\u2705 <strong>Fun\xE7\xE3o:</strong> Chama o especialista certo para cada tarefa</li>
                <li>\u2705 <strong>Analogia:</strong> Como pedir ajuda a um colega de equipe espec\xEDfico</li>
            </ul>

            <p><strong>Pr\xF3xima li\xE7\xE3o:</strong> Casos de uso pr\xE1ticos por profiss\xE3o!</p>
        `},{id:6,title:"Casos de Uso Pr\xE1ticos",content:`
            <h2>Casos de Uso por Profiss\xE3o</h2>
            <p>Veja como diferentes profissionais podem usar o BMad:</p>

            <h3>\u{1F468}\u200D\u2696\uFE0F Advogados</h3>
            <ul>
                <li>Criar sistema de gest\xE3o de processos</li>
                <li>Automatizar an\xE1lise de contratos</li>
                <li>Desenvolver calculadora de honor\xE1rios</li>
                <li>Sistema de agendamento com clientes</li>
            </ul>
            <code>As dev, crie um analisador de contratos que identifique cl\xE1usulas importantes</code>

            <h3>\u{1F468}\u200D\u2695\uFE0F M\xE9dicos</h3>
            <ul>
                <li>Sistema de prontu\xE1rio eletr\xF4nico</li>
                <li>Agendamento de consultas online</li>
                <li>Calculadoras m\xE9dicas (IMC, doses, etc.)</li>
                <li>Portal do paciente</li>
            </ul>
            <code>As dev, implemente um sistema de agendamento de consultas com lembretes</code>

            <h3>\u{1F468}\u200D\u{1F3EB} Professores</h3>
            <ul>
                <li>Plataforma de exerc\xEDcios online</li>
                <li>Sistema de corre\xE7\xE3o autom\xE1tica</li>
                <li>Gerador de provas</li>
                <li>Portal de notas e frequ\xEAncia</li>
            </ul>
            <code>As dev, crie um gerador de quest\xF5es de m\xFAltipla escolha</code>

            <h3>\u{1F4BC} Empreendedores</h3>
            <ul>
                <li>Landing pages para produtos</li>
                <li>Sistema de CRM simples</li>
                <li>Automa\xE7\xE3o de marketing</li>
                <li>Dashboard de m\xE9tricas</li>
            </ul>
            <code>As ux-expert, crie uma landing page para meu produto</code>

            <p><strong>O limite \xE9 sua criatividade!</strong> Qualquer ideia pode virar realidade com os agentes certos.</p>
        `},{id:7,title:"Arquivos de Configura\xE7\xE3o",content:`
            <h2>Entendendo os Arquivos de Configura\xE7\xE3o</h2>
            <p>O BMad cria uma estrutura de arquivos no seu projeto. Veja o que cada arquivo faz:</p>

            <h3>\u{1F4C1} Estrutura Principal</h3>
            <code>.bmad-core/</code>
            <p>Pasta principal com todas as configura\xE7\xF5es do BMad.</p>

            <h3>\u2699\uFE0F bmad-config.json</h3>
            <p><strong>Fun\xE7\xE3o:</strong> Configura\xE7\xE3o principal do BMad</p>
            <p><strong>Cont\xE9m:</strong></p>
            <ul>
                <li>Vers\xE3o instalada</li>
                <li>Tipo de instala\xE7\xE3o (full, minimal)</li>
                <li>IDEs configuradas</li>
                <li>Prefer\xEAncias do usu\xE1rio</li>
            </ul>
            <code>
{
  "version": "4.44.1",
  "installationType": "full",
  "ideSetup": ["cursor", "claude-code"],
  "language": "pt-BR"
}
            </code>

            <h3>\u{1F4CB} bmad-registry.json</h3>
            <p><strong>Fun\xE7\xE3o:</strong> Registro de todos os agentes instalados</p>
            <p><strong>Cont\xE9m:</strong></p>
            <ul>
                <li>Lista de agentes ativos</li>
                <li>Caminho de cada agente</li>
                <li>Metadata dos agentes</li>
            </ul>

            <h3>\u{1F916} agents/</h3>
            <p><strong>Fun\xE7\xE3o:</strong> Diret\xF3rio com os arquivos dos agentes</p>
            <p>Cada agente tem seu pr\xF3prio arquivo de configura\xE7\xE3o com:</p>
            <ul>
                <li>Nome e descri\xE7\xE3o</li>
                <li>Habilidades e especialidades</li>
                <li>Instru\xE7\xF5es de comportamento</li>
            </ul>

            <h3>\u{1F527} Configura\xE7\xF5es de IDE</h3>
            <p>Pastas espec\xEDficas para cada IDE:</p>
            <ul>
                <li><code>.cursor/</code> - Configura\xE7\xF5es para Cursor IDE</li>
                <li><code>.claude/</code> - Configura\xE7\xF5es para Claude Code</li>
                <li><code>.gemini/</code> - Configura\xE7\xF5es para Gemini</li>
                <li><code>.github/</code> - Configura\xE7\xF5es para GitHub Copilot</li>
            </ul>

            <h3>\u{1F4DD} Dicas Importantes</h3>
            <ul>
                <li><strong>N\xE3o modifique</strong> manualmente os arquivos, use os comandos BMad</li>
                <li><strong>Fa\xE7a backup</strong> da pasta .bmad-core/ antes de atualiza\xE7\xF5es</li>
                <li><strong>Adicione ao .gitignore</strong> se necess\xE1rio (opcional)</li>
                <li>Use <code>npx bmad-method list:config</code> para ver todos os arquivos</li>
            </ul>

            <p><strong>Pr\xF3ximo passo:</strong> Aprenda todos os comandos dispon\xEDveis!</p>
        `},{id:8,title:"Refer\xEAncia de Comandos",content:`
            <h2>Refer\xEAncia Completa de Comandos</h2>
            <p>Lista completa de todos os comandos BMad com exemplos pr\xE1ticos:</p>

            <h3>\u{1F680} Comandos B\xE1sicos</h3>

            <h4>npx bmad-method install</h4>
            <p>Instala o BMad no seu projeto pela primeira vez.</p>
            <code>cd meu-projeto && npx bmad-method install</code>
            <p><em>O instalador \xE9 interativo e guia voc\xEA passo a passo.</em></p>

            <h4>npx bmad-method status</h4>
            <p>Mostra o status da instala\xE7\xE3o atual.</p>
            <code>npx bmad-method status</code>
            <p><em>Retorna: vers\xE3o, tipo, IDEs configuradas, total de arquivos.</em></p>

            <h4>npx bmad-method update</h4>
            <p>Atualiza o BMad para a vers\xE3o mais recente.</p>
            <code>npx bmad-method update</code>

            <h4>npx bmad-method update-check</h4>
            <p>Verifica se h\xE1 atualiza\xE7\xF5es dispon\xEDveis sem instalar.</p>
            <code>npx bmad-method update-check</code>

            <h3>\u{1F4CB} Comandos de Listagem</h3>

            <h4>npx bmad-method list:agents</h4>
            <p>Lista todos os agentes instalados no projeto.</p>
            <code>npx bmad-method list:agents</code>
            <code>npx bmad-method list:agents --detailed</code>
            <p><em>Use --detailed para ver informa\xE7\xF5es completas de cada agente.</em></p>

            <h4>npx bmad-method list:expansions</h4>
            <p>Lista pacotes de expans\xE3o dispon\xEDveis.</p>
            <code>npx bmad-method list:expansions</code>

            <h4>npx bmad-method list:config</h4>
            <p>Lista todos os arquivos de configura\xE7\xE3o do BMad.</p>
            <code>npx bmad-method list:config</code>

            <h3>\u{1F527} Comandos de Gerenciamento</h3>

            <h4>npx bmad-method add:expansion [nome]</h4>
            <p>Adiciona um pacote de expans\xE3o ao projeto.</p>
            <code>npx bmad-method add:expansion bmad-2d-phaser-game-dev</code>
            <code>npx bmad-method add:expansion bmad-infrastructure-devops</code>

            <h4>npx bmad-method remove:agent [nome]</h4>
            <p>Remove um agente espec\xEDfico do projeto.</p>
            <code>npx bmad-method remove:agent writer</code>

            <h4>npx bmad-method show:config</h4>
            <p>Exibe o conte\xFAdo do arquivo de configura\xE7\xE3o principal.</p>
            <code>npx bmad-method show:config</code>

            <h3>\u{1F4A1} Usando Agentes na IDE</h3>
            <p>Depois de instalado, use os agentes diretamente na sua IDE:</p>

            <code>As dev, crie uma fun\xE7\xE3o que valida emails</code>
            <code>As ux-expert, desenhe uma tela de cadastro moderna</code>
            <code>As pm, crie um PRD para um sistema de chat</code>
            <code>As architect, defina a arquitetura de um microservi\xE7o</code>
            <code>As analyst, fa\xE7a an\xE1lise competitiva do mercado</code>
            <code>As qa, crie testes unit\xE1rios para esta fun\xE7\xE3o</code>

            <h3>\u{1F3AF} Dicas de Uso</h3>
            <ul>
                <li>Sempre use <code>npx bmad-method</code> antes dos comandos</li>
                <li>Execute os comandos na raiz do seu projeto</li>
                <li>Use <code>help</code> para relembrar comandos: <code>npx bmad-method help</code></li>
                <li>Teste os comandos no <strong>Playground</strong> desta academy!</li>
            </ul>

            <p><strong>Parab\xE9ns!</strong> Voc\xEA agora domina todos os comandos do BMad Method! \u{1F389}</p>
        `},{id:9,title:"Criando Projetos com Agentes",content:`
            <h2>Criando Projetos: Do Manual ao Autom\xE1tico</h2>
            <p>O BMad oferece diferentes n\xEDveis de automa\xE7\xE3o para criar projetos. Escolha o que melhor se adapta ao seu estilo!</p>

            <h3>\u{1F4CA} N\xEDveis de Automa\xE7\xE3o - Resumo Pr\xE1tico</h3>

            <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
                <thead>
                    <tr style="background: var(--bg-card); border-bottom: 2px solid var(--border);">
                        <th style="padding: 12px; text-align: left;">N\xEDvel de Automa\xE7\xE3o</th>
                        <th style="padding: 12px; text-align: left;">Como Ativar</th>
                        <th style="padding: 12px; text-align: left;">O que Ele Faz</th>
                    </tr>
                </thead>
                <tbody>
                    <tr style="border-bottom: 1px solid var(--border);">
                        <td style="padding: 12px;"><strong>Manual (Padr\xE3o)</strong></td>
                        <td style="padding: 12px;"><code>/pm</code> <code>/architect</code> <code>/dev</code> <code>/qa</code></td>
                        <td style="padding: 12px;">Voc\xEA chama os agentes conforme precisar, controle total</td>
                    </tr>
                    <tr style="border-bottom: 1px solid var(--border); background: var(--bg-card);">
                        <td style="padding: 12px;"><strong>Semi-autom\xE1tico</strong><br><em style="color: var(--success);">(Recomendado)</em></td>
                        <td style="padding: 12px;"><code>/bmad-master</code></td>
                        <td style="padding: 12px;">Cria tudo em sequ\xEAncia, mas pede confirma\xE7\xE3o entre etapas</td>
                    </tr>
                    <tr style="border-bottom: 1px solid var(--border);">
                        <td style="padding: 12px;"><strong>Totalmente Autom\xE1tico</strong></td>
                        <td style="padding: 12px;"><code>/bmad-master auto</code></td>
                        <td style="padding: 12px;">Cria todo o projeto sozinho, sem pausas</td>
                    </tr>
                </tbody>
            </table>

            <h3>\u{1F527} Modo Manual - Controle Total</h3>
            <p>Ideal para: Aprender, experimentar, projetos simples</p>
            <p><strong>Como funciona:</strong> Voc\xEA invoca cada agente individualmente</p>

            <code>As pm, crie um PRD para um e-commerce de roupas</code>
            <p><em>Aguarda PM criar o documento...</em></p>

            <code>As architect, defina a arquitetura baseada neste PRD</code>
            <p><em>Aguarda Architect criar a arquitetura...</em></p>

            <code>As dev, implemente a tela de produtos</code>
            <p><em>Aguarda Dev implementar...</em></p>

            <code>As qa, crie testes para esta tela</code>
            <p><em>Aguarda QA criar testes...</em></p>

            <p><strong>Vantagens:</strong> Controle total, aprende o processo<br>
            <strong>Desvantagens:</strong> Mais demorado, requer conhecimento da sequ\xEAncia</p>

            <h3>\u26A1 Modo Semi-Autom\xE1tico - Recomendado</h3>
            <p>Ideal para: Projetos m\xE9dios, revis\xE3o entre etapas, aprendizado guiado</p>
            <p><strong>Como funciona:</strong> O BMad Master orquestra todos os agentes, mas pede sua aprova\xE7\xE3o</p>

            <code>/bmad-master Crie um sistema de gest\xE3o de clientes</code>

            <p><strong>O que acontece:</strong></p>
            <ul>
                <li>1\uFE0F\u20E3 <strong>PM cria o PRD</strong> \u2192 Mostra e aguarda sua confirma\xE7\xE3o</li>
                <li>2\uFE0F\u20E3 <strong>Architect define arquitetura</strong> \u2192 Mostra e aguarda confirma\xE7\xE3o</li>
                <li>3\uFE0F\u20E3 <strong>UX-Expert cria wireframes</strong> \u2192 Mostra e aguarda confirma\xE7\xE3o</li>
                <li>4\uFE0F\u20E3 <strong>Dev implementa c\xF3digo</strong> \u2192 Mostra e aguarda confirma\xE7\xE3o</li>
                <li>5\uFE0F\u20E3 <strong>QA cria testes</strong> \u2192 Mostra resultado final</li>
            </ul>

            <p><strong>Vantagens:</strong> R\xE1pido, mant\xE9m controle, aprende o fluxo<br>
            <strong>Desvantagens:</strong> Requer aprova\xE7\xF5es manuais</p>

            <h3>\u{1F680} Modo Totalmente Autom\xE1tico - M\xE1xima Velocidade</h3>
            <p>Ideal para: Prot\xF3tipos r\xE1pidos, MVPs, projetos urgentes</p>
            <p><strong>Como funciona:</strong> Tudo \xE9 criado automaticamente do in\xEDcio ao fim</p>

            <code>/bmad-master auto Crie um blog completo com sistema de posts</code>

            <p><strong>O que acontece:</strong></p>
            <ul>
                <li>\u2705 PM \u2192 Analyst \u2192 Architect \u2192 UX-Expert \u2192 Dev \u2192 QA</li>
                <li>\u2705 Todo o fluxo executado sem interrup\xE7\xF5es</li>
                <li>\u2705 Projeto completo entregue no final</li>
            </ul>

            <p><strong>Vantagens:</strong> Extremamente r\xE1pido, zero interven\xE7\xE3o<br>
            <strong>Desvantagens:</strong> Menos controle sobre cada etapa</p>

            <h3>\u{1F4A1} Qual Escolher?</h3>
            <ul>
                <li><strong>Iniciante?</strong> Use <code>Manual</code> para aprender</li>
                <li><strong>Experiente?</strong> Use <code>Semi-autom\xE1tico</code> para produtividade</li>
                <li><strong>Urgente?</strong> Use <code>Autom\xE1tico</code> para velocidade m\xE1xima</li>
                <li><strong>Projeto complexo?</strong> Use <code>Semi-autom\xE1tico</code> para revisar cada etapa</li>
            </ul>

            <h3>\u{1F3AF} Exemplo Pr\xE1tico Completo</h3>

            <h4>Cen\xE1rio: Sistema de Delivery</h4>

            <p><strong>Op\xE7\xE3o 1 - Manual:</strong></p>
            <code>As analyst, fa\xE7a pesquisa de mercado de apps de delivery</code>
            <code>As pm, crie PRD para app de delivery baseado na pesquisa</code>
            <code>As architect, defina arquitetura do sistema</code>
            <code>As ux-expert, crie wireframes das telas principais</code>
            <code>As dev, implemente o sistema de pedidos</code>
            <code>As qa, crie suite de testes completa</code>

            <p><strong>Op\xE7\xE3o 2 - Semi-autom\xE1tico (Recomendado):</strong></p>
            <code>/bmad-master Crie um app de delivery de comida completo</code>
            <p><em>Revise e aprove cada etapa quando solicitado</em></p>

            <p><strong>Op\xE7\xE3o 3 - Autom\xE1tico:</strong></p>
            <code>/bmad-master auto Crie um app de delivery de comida completo</code>
            <p><em>Aguarde o projeto ser criado completamente</em></p>

            <p><strong>Dica Final:</strong> Comece com manual para aprender, depois migre para semi-autom\xE1tico quando estiver confort\xE1vel!</p>

            <h3>\u{1F4DD} Exemplo de Fluxo Pr\xE1tico: Criando um Curso Online</h3>

            <p>Veja como criar um curso online completo usando o fluxo manual passo a passo:</p>

            <h4>Passo 1: Planejamento</h4>
            <code>/pm \u2192 "Crie o plano geral do curso de JavaScript para iniciantes"</code>
            <p><em>\u2705 PM cria documento com objetivos, p\xFAblico-alvo, estrutura macro</em></p>

            <h4>Passo 2: Arquitetura</h4>
            <code>/architect \u2192 "Crie a estrutura detalhada do curso baseada no PRD"</code>
            <p><em>\u2705 Architect define tecnologias, organiza\xE7\xE3o de conte\xFAdo, recursos necess\xE1rios</em></p>

            <h4>Passo 3: Organiza\xE7\xE3o (Orquestra\xE7\xE3o)</h4>
            <code>/bmad-master \u2192 "Divida o curso em m\xF3dulos e tarefas espec\xEDficas"</code>
            <p><em>\u2705 BMad Master cria breakdown completo: m\xF3dulos, aulas, exerc\xEDcios, cronograma</em></p>

            <h4>Passo 4: Desenvolvimento de Conte\xFAdo</h4>
            <code>/dev \u2192 "Implemente o conte\xFAdo do m\xF3dulo 1: Fundamentos"</code>
            <p><em>\u2705 Dev cria c\xF3digo de exemplo, exerc\xEDcios pr\xE1ticos, desafios</em></p>

            <h4>Passo 5: Qualidade e Did\xE1tica</h4>
            <code>/qa \u2192 "Revise e otimize a did\xE1tica do m\xF3dulo 1"</code>
            <p><em>\u2705 QA verifica clareza, corrige erros, melhora explica\xE7\xF5es, testa exerc\xEDcios</em></p>

            <h4>Repetir Passos 4 e 5 para outros m\xF3dulos</h4>
            <code>/dev \u2192 "Implemente o conte\xFAdo do m\xF3dulo 2: DOM e Eventos"</code>
            <code>/qa \u2192 "Revise e otimize a did\xE1tica do m\xF3dulo 2"</code>

            <p><strong>Resultado:</strong> Curso completo, bem estruturado, com conte\xFAdo did\xE1tico e testado!</p>

            <h3>\u26A1 Mesmo Projeto em Modo Semi-Autom\xE1tico</h3>
            <p>Quer criar o mesmo curso mais r\xE1pido? Use o modo semi-autom\xE1tico:</p>

            <code>/bmad-master Crie um curso completo de JavaScript para iniciantes com 5 m\xF3dulos</code>

            <p><strong>O BMad far\xE1:</strong></p>
            <ul>
                <li>\u2705 PM planeja \u2192 <em>aguarda sua aprova\xE7\xE3o</em></li>
                <li>\u2705 Architect estrutura \u2192 <em>aguarda sua aprova\xE7\xE3o</em></li>
                <li>\u2705 Writer cria conte\xFAdo \u2192 <em>aguarda sua aprova\xE7\xE3o</em></li>
                <li>\u2705 Dev cria exerc\xEDcios \u2192 <em>aguarda sua aprova\xE7\xE3o</em></li>
                <li>\u2705 QA revisa tudo \u2192 <em>apresenta resultado final</em></li>
            </ul>

            <p><strong>Economia de tempo:</strong> 80% mais r\xE1pido que fazer manualmente!</p>
        `},{id:10,title:"Atualiza\xE7\xE3o e Expans\xF5es",content:`
            <h2>Mantendo o BMad Atualizado</h2>
            <p>Aprenda a manter seu BMad sempre na vers\xE3o mais recente e como expandir suas funcionalidades.</p>

            <h3>\u{1F504} Verificando Atualiza\xE7\xF5es</h3>

            <h4>Verificar sem instalar</h4>
            <code>npx bmad-method update-check</code>
            <p><em>Mostra se h\xE1 vers\xE3o mais recente dispon\xEDvel, sem fazer altera\xE7\xF5es</em></p>

            <h4>Ver vers\xE3o atual</h4>
            <code>npx bmad-method status</code>
            <p>A primeira linha mostra a vers\xE3o instalada: <code>Version: 4.44.1</code></p>

            <h3>\u2B06\uFE0F Atualizando o BMad</h3>

            <h4>Passo 1: Fazer Backup</h4>
            <p><strong>Muito importante!</strong> Sempre fa\xE7a backup antes de atualizar:</p>
            <ul>
                <li>Copie a pasta <code>.bmad-core/</code> para local seguro</li>
                <li>Ou fa\xE7a commit no Git: <code>git add . && git commit -m "Backup antes de atualizar BMad"</code></li>
            </ul>

            <h4>Passo 2: Executar Atualiza\xE7\xE3o</h4>
            <code>npx bmad-method update</code>
            <p><em>O comando baixa e instala a vers\xE3o mais recente automaticamente</em></p>

            <h4>Passo 3: Verificar Atualiza\xE7\xE3o</h4>
            <code>npx bmad-method status</code>
            <p>Confirme que a vers\xE3o foi atualizada corretamente</p>

            <h3>\u{1F4E6} Pacotes de Expans\xE3o</h3>

            <p>Expanda as capacidades do BMad com pacotes especializados:</p>

            <h4>Ver Pacotes Dispon\xEDveis</h4>
            <code>npx bmad-method list:expansions</code>

            <p><strong>Pacotes Principais:</strong></p>
            <ul>
                <li><strong>bmad-2d-phaser-game-dev</strong> - Desenvolvimento de jogos 2D</li>
                <li><strong>bmad-infrastructure-devops</strong> - DevOps e infraestrutura</li>
                <li><strong>bmad-creative-writing</strong> - Escrita criativa</li>
                <li><strong>bmad-godot-game-dev</strong> - Desenvolvimento com Godot</li>
                <li><strong>bmad-mobile-dev</strong> - Desenvolvimento mobile</li>
            </ul>

            <h4>Adicionar Expans\xE3o</h4>
            <code>npx bmad-method add:expansion bmad-2d-phaser-game-dev</code>
            <p><em>Adiciona agentes especializados em jogos 2D</em></p>

            <code>npx bmad-method add:expansion bmad-infrastructure-devops</code>
            <p><em>Adiciona agentes DevOps, Docker, Kubernetes, etc.</em></p>

            <h4>Verificar Expans\xF5es Instaladas</h4>
            <code>npx bmad-method list:agents</code>
            <p>Os agentes das expans\xF5es aparecem na lista com suas especialidades</p>

            <h3>\u{1F5D1}\uFE0F Removendo Agentes</h3>

            <p>Se precisar remover um agente que n\xE3o usa mais:</p>
            <code>npx bmad-method remove:agent writer</code>
            <p><em>Remove o agente writer do projeto</em></p>

            <p><strong>\u26A0\uFE0F Aten\xE7\xE3o:</strong> N\xE3o remova agentes essenciais como dev, pm ou architect</p>

            <h3>\u{1F50D} Visualizar Configura\xE7\xE3o</h3>

            <code>npx bmad-method show:config</code>
            <p>Exibe todo o conte\xFAdo do arquivo <code>bmad-config.json</code></p>

            <h3>\u{1F4A1} Boas Pr\xE1ticas de Atualiza\xE7\xE3o</h3>

            <ul>
                <li>\u{1F4C5} <strong>Frequ\xEAncia:</strong> Verifique atualiza\xE7\xF5es semanalmente</li>
                <li>\u{1F4BE} <strong>Backup:</strong> Sempre antes de atualizar</li>
                <li>\u{1F4DD} <strong>Changelog:</strong> Leia as notas de vers\xE3o</li>
                <li>\u{1F9EA} <strong>Teste:</strong> Teste em projeto de teste primeiro</li>
                <li>\u{1F512} <strong>Produ\xE7\xE3o:</strong> S\xF3 atualize em produ\xE7\xE3o ap\xF3s testar</li>
            </ul>

            <h3>\u{1F3AF} Quando Usar Expans\xF5es?</h3>

            <p><strong>Use expans\xF5es quando:</strong></p>
            <ul>
                <li>Precisa de agentes especializados para sua \xE1rea</li>
                <li>Vai desenvolver projetos espec\xEDficos (jogos, DevOps, etc.)</li>
                <li>Quer acelerar trabalho em nicho espec\xEDfico</li>
            </ul>

            <p><strong>N\xE3o use expans\xF5es se:</strong></p>
            <ul>
                <li>\xC9 iniciante (comece com agentes b\xE1sicos)</li>
                <li>N\xE3o precisa de funcionalidades especializadas</li>
                <li>Quer manter instala\xE7\xE3o leve e r\xE1pida</li>
            </ul>

            <p><strong>Pr\xF3xima li\xE7\xE3o:</strong> Aprenda a migrar projetos entre vers\xF5es do BMad!</p>
        `},{id:11,title:"Migra\xE7\xE3o de Projetos",content:`
            <h2>Migrando Projetos Entre Vers\xF5es</h2>
            <p>Como migrar projetos antigos para novas vers\xF5es do BMad sem perder trabalho.</p>

            <h3>\u{1F50D} Detectando Vers\xF5es Antigas</h3>

            <p>Abra um projeto antigo e execute:</p>
            <code>npx bmad-method status</code>

            <p><strong>Sinais de vers\xE3o desatualizada:</strong></p>
            <ul>
                <li>\u274C Vers\xE3o diferente da mais recente</li>
                <li>\u26A0\uFE0F Warnings sobre arquivos obsoletos</li>
                <li>\u{1F534} Erros ao executar comandos</li>
                <li>\u{1F4DD} Estrutura de pastas diferente</li>
            </ul>

            <h3>\u{1F4CB} Checklist de Migra\xE7\xE3o</h3>

            <h4>1. Backup Completo</h4>
            <p>Antes de qualquer coisa:</p>
            <code>cp -r .bmad-core .bmad-core.backup</code>
            <p>Ou fa\xE7a commit no Git:</p>
            <code>git add . && git commit -m "Backup antes de migrar BMad"</code>

            <h4>2. Anotar Configura\xE7\xF5es Atuais</h4>
            <code>npx bmad-method show:config</code>
            <p>Salve a sa\xEDda em um arquivo para refer\xEAncia:</p>
            <code>npx bmad-method show:config > config-backup.txt</code>

            <h4>3. Listar Agentes Instalados</h4>
            <code>npx bmad-method list:agents > agents-backup.txt</code>
            <p>Anote quais agentes voc\xEA tem instalados</p>

            <h3>\u{1F504} Processo de Migra\xE7\xE3o</h3>

            <h4>M\xE9todo 1: Atualiza\xE7\xE3o In-Place (Recomendado)</h4>

            <p><strong>Passo 1:</strong> Atualizar BMad</p>
            <code>npx bmad-method update</code>

            <p><strong>Passo 2:</strong> Verificar compatibilidade</p>
            <code>npx bmad-method status</code>

            <p><strong>Passo 3:</strong> Testar comandos b\xE1sicos</p>
            <code>npx bmad-method list:agents</code>
            <code>npx bmad-method list:config</code>

            <p><strong>Passo 4:</strong> Testar com agente</p>
            <code>As dev, liste os arquivos do projeto</code>
            <p><em>Se funcionar, migra\xE7\xE3o bem-sucedida!</em></p>

            <h4>M\xE9todo 2: Reinstala\xE7\xE3o Limpa</h4>

            <p>Use se a atualiza\xE7\xE3o in-place falhar:</p>

            <p><strong>Passo 1:</strong> Remover instala\xE7\xE3o antiga</p>
            <code>rm -rf .bmad-core</code>

            <p><strong>Passo 2:</strong> Reinstalar BMad</p>
            <code>npx bmad-method install</code>

            <p><strong>Passo 3:</strong> Reinstalar agentes e expans\xF5es</p>
            <p>Use os arquivos de backup para saber quais reinstalar:</p>
            <code>npx bmad-method add:expansion bmad-infrastructure-devops</code>

            <h3>\u2699\uFE0F Adaptando Configura\xE7\xF5es</h3>

            <h4>Verificar Mudan\xE7as de Schema</h4>

            <p>Compare o novo <code>bmad-config.json</code> com o backup:</p>
            <ul>
                <li>Novos campos adicionados?</li>
                <li>Campos removidos ou renomeados?</li>
                <li>Novos valores padr\xE3o?</li>
            </ul>

            <h4>Ajustar Manualmente (se necess\xE1rio)</h4>

            <p>Edite <code>.bmad-core/bmad-config.json</code> cuidadosamente:</p>
            <code>
{
  "version": "4.50.0",  \u2190 Vers\xE3o nova
  "installationType": "full",
  "ideSetup": ["cursor", "claude-code"],
  "language": "pt-BR",
  "newField": "default-value"  \u2190 Campo novo
}
            </code>

            <h3>\u{1F9EA} Testando Ap\xF3s Migra\xE7\xE3o</h3>

            <h4>Teste 1: Comandos B\xE1sicos</h4>
            <code>npx bmad-method status</code>
            <code>npx bmad-method list:agents</code>
            <code>npx bmad-method help</code>

            <h4>Teste 2: Agentes Individuais</h4>
            <code>As dev, liste os arquivos TypeScript do projeto</code>
            <code>As pm, resuma o README.md</code>

            <h4>Teste 3: Projeto Real</h4>
            <p>Tente criar um pequeno projeto com o fluxo completo:</p>
            <code>/bmad-master Crie um componente React de contador</code>

            <h3>\u{1F198} Problemas Comuns e Solu\xE7\xF5es</h3>

            <h4>Problema: "Agente n\xE3o encontrado"</h4>
            <p><strong>Solu\xE7\xE3o:</strong> Reinstale o agente</p>
            <code>npx bmad-method install</code>
            <p>Selecione o agente faltante na lista</p>

            <h4>Problema: "Vers\xE3o incompat\xEDvel"</h4>
            <p><strong>Solu\xE7\xE3o:</strong> Reinstala\xE7\xE3o limpa (M\xE9todo 2)</p>

            <h4>Problema: "Arquivo de configura\xE7\xE3o corrompido"</h4>
            <p><strong>Solu\xE7\xE3o:</strong> Restaurar backup</p>
            <code>cp .bmad-core.backup/bmad-config.json .bmad-core/</code>

            <h3>\u{1F4CA} Checklist Final</h3>

            <p>\u2705 Todos os comandos funcionam?</p>
            <p>\u2705 Todos os agentes est\xE3o dispon\xEDveis?</p>
            <p>\u2705 Expans\xF5es reinstaladas?</p>
            <p>\u2705 Projeto de teste funciona?</p>
            <p>\u2705 Configura\xE7\xF5es preservadas?</p>

            <h3>\u{1F4A1} Dicas de Manuten\xE7\xE3o Cont\xEDnua</h3>

            <ul>
                <li>\u{1F504} Atualize regularmente (n\xE3o deixe acumular vers\xF5es)</li>
                <li>\u{1F4BE} Sempre tenha backup antes de atualizar</li>
                <li>\u{1F4DD} Documente suas expans\xF5es instaladas</li>
                <li>\u{1F9EA} Mantenha um projeto de teste para valida\xE7\xF5es</li>
                <li>\u{1F4DA} Leia changelog antes de atualizar</li>
            </ul>

            <p><strong>Pr\xF3xima li\xE7\xE3o:</strong> Solu\xE7\xE3o de problemas comuns no dia a dia!</p>
        `},{id:12,title:"Solu\xE7\xE3o de Problemas",content:`
            <h2>Solucionando Problemas Comuns</h2>
            <p>Guia pr\xE1tico para resolver os erros mais frequentes do BMad.</p>

            <h3>\u{1F50D} Diagn\xF3stico Inicial</h3>

            <p>Sempre comece com estes comandos para diagnosticar:</p>

            <code>npx bmad-method status</code>
            <p><em>Verifica estado geral da instala\xE7\xE3o</em></p>

            <code>npx bmad-method list:agents</code>
            <p><em>Confirma quais agentes est\xE3o dispon\xEDveis</em></p>

            <code>npx bmad-method list:config</code>
            <p><em>Verifica arquivos de configura\xE7\xE3o</em></p>

            <h3>\u274C Erro: "Comando n\xE3o reconhecido"</h3>

            <h4>Sintoma:</h4>
            <code>npx: command not found: bmad-method</code>

            <h4>Causa:</h4>
            <p>Node.js ou NPX n\xE3o instalado ou fora do PATH</p>

            <h4>Solu\xE7\xE3o:</h4>
            <ol>
                <li>Verificar Node.js: <code>node --version</code></li>
                <li>Se n\xE3o retornar vers\xE3o, instale Node.js</li>
                <li>Reinicie o terminal</li>
                <li>Tente novamente</li>
            </ol>

            <h3>\u274C Erro: "Agente n\xE3o encontrado"</h3>

            <h4>Sintoma:</h4>
            <code>Error: Agent 'dev' not found in registry</code>

            <h4>Causa:</h4>
            <p>Agente n\xE3o foi instalado ou registro corrompido</p>

            <h4>Solu\xE7\xE3o R\xE1pida:</h4>
            <code>npx bmad-method install</code>
            <p>Selecione o agente faltante e instale</p>

            <h4>Solu\xE7\xE3o Completa:</h4>
            <p>Se reinstala\xE7\xE3o n\xE3o funcionar:</p>
            <ol>
                <li>Backup: <code>cp -r .bmad-core .bmad-core.backup</code></li>
                <li>Remover: <code>rm -rf .bmad-core</code></li>
                <li>Reinstalar: <code>npx bmad-method install</code></li>
                <li>Configurar novamente</li>
            </ol>

            <h3>\u274C Erro: "Arquivo JSON inv\xE1lido"</h3>

            <h4>Sintoma:</h4>
            <code>SyntaxError: Unexpected token in JSON at position 45</code>

            <h4>Causa:</h4>
            <p>Arquivo <code>bmad-config.json</code> ou <code>bmad-registry.json</code> corrompido</p>

            <h4>Solu\xE7\xE3o:</h4>
            <ol>
                <li>Identificar arquivo com problema (veja mensagem de erro)</li>
                <li>Abrir arquivo em editor</li>
                <li>Validar JSON online: https://jsonlint.com/</li>
                <li>Corrigir v\xEDrgulas, chaves, aspas faltando</li>
                <li>Salvar e testar</li>
            </ol>

            <h4>Se n\xE3o conseguir corrigir:</h4>
            <p>Restaure backup ou reinstale:</p>
            <code>npx bmad-method install</code>

            <h3>\u274C Erro: "Vers\xE3o incompat\xEDvel"</h3>

            <h4>Sintoma:</h4>
            <code>Warning: BMad version mismatch. Expected 4.50.0, found 4.44.1</code>

            <h4>Causa:</h4>
            <p>Vers\xE3o do BMad desatualizada</p>

            <h4>Solu\xE7\xE3o:</h4>
            <code>npx bmad-method update</code>
            <p>Se falhar, veja Li\xE7\xE3o 11 sobre migra\xE7\xE3o</p>

            <h3>\u274C Erro: "Permiss\xE3o negada"</h3>

            <h4>Sintoma:</h4>
            <code>EACCES: permission denied, mkdir '.bmad-core'</code>

            <h4>Causa:</h4>
            <p>Sem permiss\xE3o para criar arquivos no diret\xF3rio</p>

            <h4>Solu\xE7\xE3o:</h4>
            <ol>
                <li>Verifique permiss\xF5es do diret\xF3rio</li>
                <li>No Linux/Mac: <code>chmod 755 .</code></li>
                <li>No Windows: Execute terminal como Administrador</li>
                <li>Ou mude para diret\xF3rio com permiss\xF5es corretas</li>
            </ol>

            <h3>\u274C Erro: "API Key inv\xE1lida"</h3>

            <h4>Sintoma:</h4>
            <code>Error: Invalid API key for Claude/Gemini</code>

            <h4>Causa:</h4>
            <p>Chave de API n\xE3o configurada ou expirada</p>

            <h4>Solu\xE7\xE3o:</h4>
            <ol>
                <li>Verificar arquivo de configura\xE7\xE3o da IDE</li>
                <li>Obter nova API key no site do provedor</li>
                <li>Atualizar configura\xE7\xE3o</li>
                <li>Reiniciar IDE</li>
            </ol>

            <h3>\u274C Agente n\xE3o responde</h3>

            <h4>Sintoma:</h4>
            <p>Comando enviado mas agente n\xE3o executa nada</p>

            <h4>Causas Poss\xEDveis:</h4>
            <ul>
                <li>Sintaxe incorreta do comando</li>
                <li>IDE n\xE3o configurada corretamente</li>
                <li>Agente n\xE3o suporta a tarefa solicitada</li>
            </ul>

            <h4>Solu\xE7\xE3o:</h4>
            <ol>
                <li>Verifique sintaxe: <code>As dev, [tarefa]</code></li>
                <li>Use agente correto para a tarefa</li>
                <li>Reinicie a IDE</li>
                <li>Tente tarefa mais simples para testar</li>
            </ol>

            <h3>\u{1F6E0}\uFE0F Ferramentas de Diagn\xF3stico</h3>

            <h4>Ver Logs Detalhados</h4>
            <code>npx bmad-method status --verbose</code>

            <h4>Validar Configura\xE7\xE3o</h4>
            <code>npx bmad-method show:config</code>

            <h4>Testar Conectividade</h4>
            <p>Teste um agente com tarefa simples:</p>
            <code>As dev, liste os arquivos da pasta atual</code>

            <h3>\u{1F4A1} Dicas de Preven\xE7\xE3o</h3>

            <ul>
                <li>\u2705 Mantenha backups regulares de <code>.bmad-core/</code></li>
                <li>\u2705 Use Git para versionar configura\xE7\xF5es</li>
                <li>\u2705 Teste em projeto separado antes de produ\xE7\xE3o</li>
                <li>\u2705 Documente suas configura\xE7\xF5es personalizadas</li>
                <li>\u2705 Leia changelog antes de atualizar</li>
                <li>\u2705 N\xE3o edite arquivos JSON manualmente</li>
            </ul>

            <h3>\u{1F198} Quando Pedir Ajuda</h3>

            <p>Se nenhuma solu\xE7\xE3o funcionou:</p>
            <ol>
                <li>Re\xFAna informa\xE7\xF5es:
                    <ul>
                        <li>Sa\xEDda de <code>npx bmad-method status</code></li>
                        <li>Mensagem de erro completa</li>
                        <li>Vers\xE3o do Node.js</li>
                        <li>Sistema operacional</li>
                    </ul>
                </li>
                <li>Abra issue no GitHub: https://github.com/linnoff88-dev/BMAD-Academy/issues</li>
                <li>Ou pergunte no chatbot desta academy!</li>
            </ol>

            <p><strong>Pr\xF3xima li\xE7\xE3o:</strong> Boas pr\xE1ticas para maximizar produtividade!</p>
        `},{id:13,title:"Boas Pr\xE1ticas",content:`
            <h2>Boas Pr\xE1ticas e Otimiza\xE7\xE3o</h2>
            <p>Maximize sua produtividade com BMad seguindo estas pr\xE1ticas recomendadas.</p>

            <h3>\u{1F4CB} Organiza\xE7\xE3o de Projetos</h3>

            <h4>Estrutura de Diret\xF3rios Recomendada</h4>
            <code>
meu-projeto/
\u251C\u2500\u2500 .bmad-core/              \u2190 Configura\xE7\xF5es BMad
\u251C\u2500\u2500 docs/                    \u2190 Documenta\xE7\xE3o gerada
\u2502   \u251C\u2500\u2500 prd.md              \u2190 PRD do PM
\u2502   \u251C\u2500\u2500 architecture.md     \u2190 Arquitetura do Architect
\u2502   \u2514\u2500\u2500 wireframes/         \u2190 Designs do UX-Expert
\u251C\u2500\u2500 src/                     \u2190 C\xF3digo do Dev
\u251C\u2500\u2500 tests/                   \u2190 Testes do QA
\u2514\u2500\u2500 README.md
            </code>

            <h4>Conven\xE7\xF5es de Nomenclatura</h4>
            <ul>
                <li><code>docs/</code> - Documenta\xE7\xE3o gerada pelos agentes</li>
                <li><code>src/</code> - C\xF3digo-fonte implementado</li>
                <li><code>tests/</code> - Testes e valida\xE7\xF5es</li>
                <li><code>.bmad-core/</code> - NUNCA editar manualmente</li>
            </ul>

            <h3>\u{1F3AF} Escolhendo o Agente Certo</h3>

            <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
                <thead>
                    <tr style="background: var(--bg-card); border-bottom: 2px solid var(--border);">
                        <th style="padding: 12px; text-align: left;">Tarefa</th>
                        <th style="padding: 12px; text-align: left;">Agente Ideal</th>
                        <th style="padding: 12px; text-align: left;">Agente Alternativo</th>
                    </tr>
                </thead>
                <tbody>
                    <tr style="border-bottom: 1px solid var(--border);">
                        <td style="padding: 12px;">Planejar produto</td>
                        <td style="padding: 12px;"><strong>pm</strong></td>
                        <td style="padding: 12px;">analyst</td>
                    </tr>
                    <tr style="border-bottom: 1px solid var(--border); background: var(--bg-card);">
                        <td style="padding: 12px;">Escrever c\xF3digo</td>
                        <td style="padding: 12px;"><strong>dev</strong></td>
                        <td style="padding: 12px;">-</td>
                    </tr>
                    <tr style="border-bottom: 1px solid var(--border);">
                        <td style="padding: 12px;">Criar interface</td>
                        <td style="padding: 12px;"><strong>ux-expert</strong></td>
                        <td style="padding: 12px;">dev</td>
                    </tr>
                    <tr style="border-bottom: 1px solid var(--border); background: var(--bg-card);">
                        <td style="padding: 12px;">Definir arquitetura</td>
                        <td style="padding: 12px;"><strong>architect</strong></td>
                        <td style="padding: 12px;">dev</td>
                    </tr>
                    <tr style="border-bottom: 1px solid var(--border);">
                        <td style="padding: 12px;">Pesquisar mercado</td>
                        <td style="padding: 12px;"><strong>analyst</strong></td>
                        <td style="padding: 12px;">pm</td>
                    </tr>
                    <tr style="border-bottom: 1px solid var(--border); background: var(--bg-card);">
                        <td style="padding: 12px;">Criar testes</td>
                        <td style="padding: 12px;"><strong>qa</strong></td>
                        <td style="padding: 12px;">dev</td>
                    </tr>
                </tbody>
            </table>

            <h3>\u26A1 Otimizando Comandos</h3>

            <h4>\u274C Comandos Vagos (Evite)</h4>
            <code>As dev, crie um site</code>
            <p><em>Muito vago, pode gerar resultado inesperado</em></p>

            <h4>\u2705 Comandos Espec\xEDficos (Use)</h4>
            <code>As dev, crie uma landing page HTML com header, hero section e footer responsivo usando Tailwind CSS</code>
            <p><em>Espec\xEDfico, claro, com tecnologias definidas</em></p>

            <h4>\u{1F4A1} Template de Comando Eficaz</h4>
            <code>As [agente], [a\xE7\xE3o] [o qu\xEA] [como] [com quais tecnologias/restri\xE7\xF5es]</code>

            <p><strong>Exemplos:</strong></p>
            <code>As dev, implemente um formul\xE1rio de login com valida\xE7\xE3o de email e senha usando React e Formik</code>
            <code>As ux-expert, crie wireframes de baixa fidelidade para um dashboard de vendas com gr\xE1ficos e tabelas</code>
            <code>As pm, crie um PRD para app mobile de delivery incluindo user stories e crit\xE9rios de aceita\xE7\xE3o</code>

            <h3>\u{1F504} Fluxo de Trabalho Ideal</h3>

            <h4>Para Projetos Novos:</h4>
            <ol>
                <li><strong>Analyst</strong>: Pesquisa e an\xE1lise de requisitos</li>
                <li><strong>PM</strong>: Cria\xE7\xE3o do PRD</li>
                <li><strong>Architect</strong>: Design da arquitetura</li>
                <li><strong>UX-Expert</strong>: Wireframes e design</li>
                <li><strong>Dev</strong>: Implementa\xE7\xE3o</li>
                <li><strong>QA</strong>: Testes e valida\xE7\xE3o</li>
                <li><strong>Dev</strong>: Corre\xE7\xF5es baseadas no QA</li>
            </ol>

            <h4>Para Features Existentes:</h4>
            <ol>
                <li><strong>PM</strong>: Especifica\xE7\xE3o da feature</li>
                <li><strong>Architect</strong>: Design t\xE9cnico (se complexo)</li>
                <li><strong>Dev</strong>: Implementa\xE7\xE3o</li>
                <li><strong>QA</strong>: Testes</li>
            </ol>

            <h4>Para Bugs:</h4>
            <ol>
                <li><strong>QA</strong>: Reproduzir e documentar bug</li>
                <li><strong>Dev</strong>: Corrigir problema</li>
                <li><strong>QA</strong>: Validar corre\xE7\xE3o</li>
            </ol>

            <h3>\u{1F4BE} Versionamento e Backup</h3>

            <h4>O que versionar no Git:</h4>
            <ul>
                <li>\u2705 C\xF3digo-fonte (<code>src/</code>)</li>
                <li>\u2705 Testes (<code>tests/</code>)</li>
                <li>\u2705 Documenta\xE7\xE3o (<code>docs/</code>)</li>
                <li>\u2705 Configura\xE7\xF5es de projeto</li>
            </ul>

            <h4>O que N\xC3O versionar:</h4>
            <ul>
                <li>\u274C <code>.bmad-core/</code> (opcional, depende do time)</li>
                <li>\u274C <code>node_modules/</code></li>
                <li>\u274C Arquivos tempor\xE1rios</li>
                <li>\u274C API keys e secrets</li>
            </ul>

            <h4>Exemplo .gitignore:</h4>
            <code>
# Dependencies
node_modules/

# BMad (opcional)
.bmad-core/

# Secrets
.env
*.key

# Tempor\xE1rios
*.log
.DS_Store
            </code>

            <h3>\u{1F4CA} Medindo Produtividade</h3>

            <h4>M\xE9tricas para Acompanhar:</h4>
            <ul>
                <li>\u23F1\uFE0F <strong>Tempo de projeto:</strong> Manual vs Semi-autom\xE1tico vs Autom\xE1tico</li>
                <li>\u{1F3AF} <strong>Taxa de sucesso:</strong> % de comandos que geram resultado \xFAtil</li>
                <li>\u{1F504} <strong>Itera\xE7\xF5es:</strong> Quantas vezes precisa refinar comando</li>
                <li>\u2705 <strong>Qualidade:</strong> Quantos bugs encontrados depois</li>
            </ul>

            <h4>Meta de Efici\xEAncia:</h4>
            <p>Com pr\xE1tica, voc\xEA deve atingir:</p>
            <ul>
                <li>80% dos comandos geram resultado \xFAtil na primeira tentativa</li>
                <li>Projetos simples em modo semi-autom\xE1tico: < 30 minutos</li>
                <li>Projetos m\xE9dios: 1-2 horas (vs 1-2 dias manual)</li>
            </ul>

            <h3>\u{1F393} Aprendizado Cont\xEDnuo</h3>

            <h4>T\xE9cnicas de Melhoria:</h4>
            <ul>
                <li>\u{1F4DD} Documente comandos que funcionaram bem</li>
                <li>\u{1F504} Crie templates de comandos para tarefas recorrentes</li>
                <li>\u{1F9EA} Experimente diferentes agentes para mesma tarefa</li>
                <li>\u{1F4CA} Compare resultados de modos diferentes</li>
                <li>\u{1F91D} Compartilhe aprendizados com a comunidade</li>
            </ul>

            <h3>\u26A0\uFE0F Erros Comuns a Evitar</h3>

            <ul>
                <li>\u274C Usar modo autom\xE1tico sem conhecer os agentes</li>
                <li>\u274C Pular etapas importantes (arquitetura, testes)</li>
                <li>\u274C Comandos vagos esperando resultado perfeito</li>
                <li>\u274C N\xE3o revisar c\xF3digo gerado</li>
                <li>\u274C Editar <code>.bmad-core/</code> manualmente</li>
                <li>\u274C N\xE3o fazer backup antes de atualizar</li>
            </ul>

            <p><strong>Pr\xF3xima li\xE7\xE3o:</strong> Projetos avan\xE7ados e desafios pr\xE1ticos!</p>
        `},{id:14,title:"Projetos Avan\xE7ados",content:`
            <h2>Projetos Avan\xE7ados e Desafios</h2>
            <p>Coloque em pr\xE1tica tudo que aprendeu com projetos reais e complexos!</p>

            <h3>\u{1F3AF} Projeto 1: E-commerce Completo</h3>

            <h4>Objetivo:</h4>
            <p>Criar uma plataforma de e-commerce funcional do zero</p>

            <h4>Requisitos:</h4>
            <ul>
                <li>Cat\xE1logo de produtos com busca e filtros</li>
                <li>Carrinho de compras</li>
                <li>Sistema de checkout</li>
                <li>Painel administrativo</li>
                <li>Integra\xE7\xE3o com pagamento (simulado)</li>
            </ul>

            <h4>Fluxo Sugerido:</h4>
            <code>As analyst, pesquise as melhores pr\xE1ticas de e-commerce e principais features</code>
            <code>As pm, crie PRD completo para e-commerce baseado na pesquisa</code>
            <code>As architect, defina arquitetura full-stack (frontend, backend, database)</code>
            <code>As ux-expert, crie wireframes de todas as telas principais</code>
            <code>As dev, implemente o frontend com React e backend com Node.js</code>
            <code>As qa, crie suite de testes E2E e unit\xE1rios</code>

            <h4>Tecnologias Sugeridas:</h4>
            <ul>
                <li>Frontend: React + TypeScript + Tailwind CSS</li>
                <li>Backend: Node.js + Express + PostgreSQL</li>
                <li>Pagamento: Stripe (test mode)</li>
                <li>Deploy: Vercel + Railway</li>
            </ul>

            <h4>Tempo Estimado:</h4>
            <p>Manual: 2-3 semanas | Semi-autom\xE1tico: 3-5 dias | Autom\xE1tico: 1-2 dias</p>

            <h3>\u{1F3AF} Projeto 2: Sistema de Gest\xE3o M\xE9dica (SaaS)</h3>

            <h4>Objetivo:</h4>
            <p>Plataforma multi-tenant para consult\xF3rios m\xE9dicos</p>

            <h4>Requisitos:</h4>
            <ul>
                <li>Cadastro de pacientes e m\xE9dicos</li>
                <li>Agendamento de consultas</li>
                <li>Prontu\xE1rio eletr\xF4nico</li>
                <li>Sistema de notifica\xE7\xF5es (email/SMS)</li>
                <li>Relat\xF3rios e dashboards</li>
                <li>Multi-tenancy (um sistema, v\xE1rios consult\xF3rios)</li>
            </ul>

            <h4>Modo Recomendado:</h4>
            <p>Semi-autom\xE1tico com revis\xF5es em cada etapa</p>

            <code>/bmad-master Crie sistema de gest\xE3o m\xE9dica SaaS com prontu\xE1rio, agendamento e multi-tenancy</code>
            <p><em>Revise e aprove cada etapa antes de continuar</em></p>

            <h4>Desafios T\xE9cnicos:</h4>
            <ul>
                <li>Seguran\xE7a (LGPD/HIPAA compliance)</li>
                <li>Performance com muitos usu\xE1rios simult\xE2neos</li>
                <li>Isolamento de dados entre tenants</li>
                <li>Backup autom\xE1tico de prontu\xE1rios</li>
            </ul>

            <h4>Tempo Estimado:</h4>
            <p>Semi-autom\xE1tico: 1-2 semanas | Autom\xE1tico: 3-5 dias</p>

            <h3>\u{1F3AF} Projeto 3: Plataforma de Cursos Online</h3>

            <h4>Objetivo:</h4>
            <p>Sistema completo de ensino \xE0 dist\xE2ncia (tipo Udemy)</p>

            <h4>Requisitos:</h4>
            <ul>
                <li>Cria\xE7\xE3o e gest\xE3o de cursos</li>
                <li>Player de v\xEDdeo com progresso</li>
                <li>Quizzes e exerc\xEDcios</li>
                <li>Certificados de conclus\xE3o</li>
                <li>Sistema de pagamento</li>
                <li>\xC1rea do instrutor e do aluno</li>
            </ul>

            <h4>Fluxo Completo:</h4>
            <code>As analyst, analise principais plataformas de curso e liste features essenciais</code>
            <code>As pm, crie PRD com user stories para alunos e instrutores</code>
            <code>As architect, defina arquitetura escal\xE1vel com CDN para v\xEDdeos</code>
            <code>As ux-expert, crie prot\xF3tipo naveg\xE1vel das jornadas principais</code>
            <code>/bmad-master Implemente a plataforma seguindo PRD e arquitetura</code>
            <code>As qa, crie testes para jornadas cr\xEDticas (compra, assistir aula, certificado)</code>

            <h4>Tempo Estimado:</h4>
            <p>Semi-autom\xE1tico: 2-3 semanas</p>

            <h3>\u{1F3AF} Projeto 4: App Mobile de Produtividade</h3>

            <h4>Objetivo:</h4>
            <p>Aplicativo de gest\xE3o de tarefas e produtividade (tipo Todoist)</p>

            <h4>Requisitos:</h4>
            <ul>
                <li>Cria\xE7\xE3o e organiza\xE7\xE3o de tarefas</li>
                <li>Projetos e sub-tarefas</li>
                <li>Prioridades e datas</li>
                <li>Notifica\xE7\xF5es push</li>
                <li>Sincroniza\xE7\xE3o entre dispositivos</li>
                <li>Modo offline</li>
            </ul>

            <h4>Expans\xE3o Necess\xE1ria:</h4>
            <code>npx bmad-method add:expansion bmad-mobile-dev</code>

            <h4>Tecnologias:</h4>
            <ul>
                <li>React Native + TypeScript</li>
                <li>Firebase (auth, database, notifications)</li>
                <li>Redux para state management</li>
                <li>Expo para desenvolvimento r\xE1pido</li>
            </ul>

            <h4>Tempo Estimado:</h4>
            <p>Semi-autom\xE1tico: 1-2 semanas</p>

            <h3>\u{1F3AF} Projeto 5: Jogo 2D com Phaser</h3>

            <h4>Objetivo:</h4>
            <p>Jogo 2D estilo plataforma com n\xEDveis e power-ups</p>

            <h4>Expans\xE3o Necess\xE1ria:</h4>
            <code>npx bmad-method add:expansion bmad-2d-phaser-game-dev</code>

            <h4>Requisitos:</h4>
            <ul>
                <li>Movimento de personagem (pular, correr)</li>
                <li>3 n\xEDveis com dificuldade crescente</li>
                <li>Inimigos com IA b\xE1sica</li>
                <li>Sistema de pontua\xE7\xE3o</li>
                <li>Power-ups e colet\xE1veis</li>
                <li>Menu e tela de game over</li>
            </ul>

            <h4>Comando Sugerido:</h4>
            <code>/bmad-master Crie jogo de plataforma 2D com Phaser.js, 3 n\xEDveis, inimigos e power-ups</code>

            <h4>Tempo Estimado:</h4>
            <p>Autom\xE1tico: 2-3 dias</p>

            <h3>\u{1F3C6} Desafios Extras</h3>

            <h4>\u{1F525} Desafio Speed Run</h4>
            <p>Crie um CRUD completo em menos de 30 minutos usando modo autom\xE1tico:</p>
            <code>/bmad-master auto Crie CRUD de produtos com React, Node.js e PostgreSQL</code>

            <h4>\u{1F525} Desafio Quality</h4>
            <p>Crie projeto com 100% de cobertura de testes:</p>
            <code>As qa, garanta que todos os componentes e endpoints tenham testes unit\xE1rios e de integra\xE7\xE3o</code>

            <h4>\u{1F525} Desafio Microservices</h4>
            <p>Arquitetura de microservi\xE7os com 3+ servi\xE7os:</p>
            <code>npx bmad-method add:expansion bmad-infrastructure-devops</code>
            <code>As architect, crie arquitetura de microservi\xE7os com API Gateway, Auth Service, Product Service e Order Service</code>

            <h3>\u{1F4CA} Crit\xE9rios de Avalia\xE7\xE3o</h3>

            <p>Para cada projeto, avalie:</p>
            <ul>
                <li>\u2705 Funcionalidades implementadas vs requisitos</li>
                <li>\u2705 Qualidade do c\xF3digo (linting, patterns)</li>
                <li>\u2705 Cobertura de testes</li>
                <li>\u2705 Documenta\xE7\xE3o gerada</li>
                <li>\u2705 Performance e otimiza\xE7\xE3o</li>
                <li>\u2705 UX e design</li>
            </ul>

            <h3>\u{1F4A1} Dicas para Projetos Avan\xE7ados</h3>

            <ul>
                <li>\u{1F4DD} Sempre comece com PRD detalhado</li>
                <li>\u{1F3D7}\uFE0F N\xE3o pule arquitetura em projetos complexos</li>
                <li>\u{1F9EA} Teste continuamente, n\xE3o s\xF3 no final</li>
                <li>\u{1F4E6} Use expans\xF5es para projetos especializados</li>
                <li>\u{1F504} Itere: Vers\xE3o 1 simples, depois melhorias</li>
                <li>\u{1F4BE} Versione tudo no Git</li>
            </ul>

            <p><strong>Parab\xE9ns!</strong> Voc\xEA est\xE1 pronto para projetos profissionais complexos! \u{1F389}</p>
        `},{id:15,title:"Pr\xF3ximos Passos",content:`
            <h2>Pr\xF3ximos Passos e Comunidade</h2>
            <p>Voc\xEA completou o curso! Veja o que fazer agora e como continuar evoluindo.</p>

            <h3>\u{1F393} O Que Voc\xEA Aprendeu</h3>

            <p>Parab\xE9ns! Voc\xEA agora domina:</p>

            <ul>
                <li>\u2705 Fundamentos do BMad Method</li>
                <li>\u2705 Instala\xE7\xE3o e configura\xE7\xE3o completa</li>
                <li>\u2705 Todos os agentes e suas especialidades</li>
                <li>\u2705 Comandos b\xE1sicos e avan\xE7ados</li>
                <li>\u2705 Arquivos de configura\xE7\xE3o</li>
                <li>\u2705 Cria\xE7\xE3o de projetos (manual, semi-autom\xE1tico, autom\xE1tico)</li>
                <li>\u2705 Atualiza\xE7\xE3o e migra\xE7\xE3o</li>
                <li>\u2705 Solu\xE7\xE3o de problemas comuns</li>
                <li>\u2705 Boas pr\xE1ticas de produtividade</li>
                <li>\u2705 Projetos avan\xE7ados e complexos</li>
            </ul>

            <h3>\u{1F3AF} Pr\xF3ximos Passos Pr\xE1ticos</h3>

            <h4>1. Crie Seu Primeiro Projeto Real</h4>
            <p>Escolha um problema real da sua profiss\xE3o e crie uma solu\xE7\xE3o:</p>
            <ul>
                <li>Advogados: Sistema de gest\xE3o de processos</li>
                <li>M\xE9dicos: Prontu\xE1rio eletr\xF4nico</li>
                <li>Professores: Plataforma de exerc\xEDcios</li>
                <li>Empreendedores: MVP do seu produto</li>
            </ul>

            <h4>2. Explore Expans\xF5es Especializadas</h4>
            <code>npx bmad-method list:expansions</code>
            <p>Instale expans\xF5es relevantes para sua \xE1rea:</p>
            <ul>
                <li>Game Dev \u2192 <code>bmad-2d-phaser-game-dev</code></li>
                <li>DevOps \u2192 <code>bmad-infrastructure-devops</code></li>
                <li>Mobile \u2192 <code>bmad-mobile-dev</code></li>
                <li>Escrita \u2192 <code>bmad-creative-writing</code></li>
            </ul>

            <h4>3. Contribua com a Comunidade</h4>
            <p>Compartilhe seus projetos e aprendizados:</p>
            <ul>
                <li>GitHub: Fa\xE7a fork de projetos BMad</li>
                <li>Issues: Reporte bugs e sugira melhorias</li>
                <li>Discussions: Tire d\xFAvidas e ajude outros</li>
                <li>Pull Requests: Contribua com c\xF3digo</li>
            </ul>

            <h3>\u{1F517} Links Importantes</h3>

            <h4>Reposit\xF3rios Oficiais:</h4>
            <ul>
                <li>\u{1F3EB} <strong>ARCKH\xC9 AI BMad Academy:</strong><br>
                    <code>https://github.com/linnoff88-dev/BMAD-Academy</code><br>
                    <em>Este projeto (academy)</em>
                </li>
                <li>\u{1F680} <strong>BMad Method (oficial):</strong><br>
                    <code>https://github.com/bmad-method/bmad-method</code><br>
                    <em>Framework principal</em>
                </li>
            </ul>

            <h4>Documenta\xE7\xE3o:</h4>
            <ul>
                <li>\u{1F4DA} Docs oficiais do BMad</li>
                <li>\u{1F4D6} Exemplos e templates</li>
                <li>\u{1F3A5} V\xEDdeos tutoriais (em breve)</li>
            </ul>

            <h3>\u{1F4AC} Comunidade e Suporte</h3>

            <h4>Onde Pedir Ajuda:</h4>
            <ul>
                <li>\u{1F4AC} <strong>Chatbot desta Academy</strong> - Perguntas r\xE1pidas</li>
                <li>\u{1F41B} <strong>GitHub Issues</strong> - Bugs e problemas t\xE9cnicos</li>
                <li>\u{1F4A1} <strong>GitHub Discussions</strong> - Ideias e d\xFAvidas gerais</li>
                <li>\u{1F4E7} <strong>Email:</strong> linnoff88-dev@gmail.com</li>
            </ul>

            <h4>Como Contribuir:</h4>

            <p><strong>1. Melhorias nesta Academy:</strong></p>
            <ol>
                <li>Fork: <code>https://github.com/linnoff88-dev/BMAD-Academy</code></li>
                <li>Crie branch: <code>git checkout -b feature/minha-melhoria</code></li>
                <li>Fa\xE7a mudan\xE7as</li>
                <li>Commit: <code>git commit -m "feat: adiciona nova li\xE7\xE3o"</code></li>
                <li>Push: <code>git push origin feature/minha-melhoria</code></li>
                <li>Abra Pull Request</li>
            </ol>

            <p><strong>2. Sugest\xF5es de Contribui\xE7\xE3o:</strong></p>
            <ul>
                <li>\u{1F4DD} Novas li\xE7\xF5es ou conte\xFAdo</li>
                <li>\u{1F3AE} Mais desafios no Playground</li>
                <li>\u{1F310} Tradu\xE7\xE3o para outros idiomas</li>
                <li>\u{1F41B} Corre\xE7\xE3o de bugs</li>
                <li>\u{1F3A8} Melhorias de design</li>
                <li>\u{1F4DA} Exemplos de projetos</li>
            </ul>

            <h3>\u{1F3A8} Personalize Sua Experi\xEAncia</h3>

            <h4>Crie Seus Pr\xF3prios Agentes:</h4>
            <p>Agentes customizados para necessidades espec\xEDficas da sua profiss\xE3o</p>

            <h4>Templates de Comandos:</h4>
            <p>Crie biblioteca de comandos que funcionam bem para voc\xEA</p>

            <h4>Workflows Personalizados:</h4>
            <p>Adapte fluxos de trabalho para sua rotina</p>

            <h3>\u{1F4C8} Continue Evoluindo</h3>

            <h4>Metas de Curto Prazo (1-2 semanas):</h4>
            <ul>
                <li>\u2705 Completar 1 projeto pequeno</li>
                <li>\u2705 Experimentar modo semi-autom\xE1tico</li>
                <li>\u2705 Instalar 1 expans\xE3o</li>
            </ul>

            <h4>Metas de M\xE9dio Prazo (1-2 meses):</h4>
            <ul>
                <li>\u2705 Completar 3 projetos m\xE9dios</li>
                <li>\u2705 Dominar modo autom\xE1tico</li>
                <li>\u2705 Contribuir com 1 issue/PR</li>
            </ul>

            <h4>Metas de Longo Prazo (3-6 meses):</h4>
            <ul>
                <li>\u2705 Completar 1 projeto profissional complexo</li>
                <li>\u2705 Criar agentes customizados</li>
                <li>\u2705 Ajudar outros na comunidade</li>
            </ul>

            <h3>\u{1F3C6} Certificado de Conclus\xE3o</h3>

            <p>Voc\xEA completou todas as 15 li\xE7\xF5es da <strong>ARCKH\xC9 AI BMad Academy</strong>!</p>

            <p>Parab\xE9ns por dominar o BMad Method. Voc\xEA agora pode:</p>
            <ul>
                <li>\u{1F680} Criar projetos complexos sem ser programador</li>
                <li>\u26A1 Automatizar tarefas com agentes de IA</li>
                <li>\u{1F3AF} Resolver problemas reais da sua profiss\xE3o</li>
                <li>\u{1F91D} Contribuir com a comunidade BMad</li>
            </ul>

            <p><strong>Compartilhe sua conquista:</strong></p>
            <p>#BMadMethod #ARCKH\xC9 AIBMadAcademy #IAGenerativa #AutomacaoInteligente</p>

            <h3>\u{1F4A1} Mensagem Final</h3>

            <p>O BMad Method \xE9 uma ferramenta poderosa que democratiza a cria\xE7\xE3o de solu\xE7\xF5es tecnol\xF3gicas. Voc\xEA n\xE3o precisa ser programador para criar sistemas incr\xEDveis - voc\xEA s\xF3 precisa ter boas ideias e saber comunic\xE1-las aos agentes.</p>

            <p><strong>Lembre-se:</strong></p>
            <ul>
                <li>\u{1F3AF} Comece pequeno, pense grande</li>
                <li>\u{1F504} Pratique regularmente</li>
                <li>\u{1F4DA} Continue aprendendo</li>
                <li>\u{1F91D} Ajude outros a aprender</li>
                <li>\u{1F680} Transforme suas ideias em realidade</li>
            </ul>

            <p style="text-align: center; font-size: 1.5rem; margin: 40px 0;">
                <strong>Boa sorte na sua jornada com BMad! \u{1F389}</strong>
            </p>

            <p style="text-align: center;">
                <em>Desenvolvido com \u{1F916} por ARCKH\xC9 AI usando BMad Method e Claude Code</em>
            </p>

            <hr style="margin: 40px 0; border-color: var(--border);">

            <p style="text-align: center;">
                <strong>Gostou da academy? D\xEA uma \u2B50 no GitHub!</strong><br>
                <code>https://github.com/linnoff88-dev/BMAD-Academy</code>
            </p>
        `},{id:16,title:"QA Test Architect (Avan\xE7ado)",content:`
            <h2>QA como Test Architect Profissional</h2>

            <p>O agente QA do BMad n\xE3o \xE9 apenas um "revisor de c\xF3digo". Ele \xE9 um <strong>Test Architect</strong> profissional com comandos avan\xE7ados para garantir qualidade em todas as fases do desenvolvimento.</p>

            <h3>\u{1F3AF} Os 6 Comandos do Test Architect</h3>

            <h4>1. *risk - An\xE1lise de Riscos</h4>
            <p><strong>Quando:</strong> Antes de codificar</p>
            <code>@qa *risk docs/stories/epic1.story1-login.md</code>

            <h4>2. *design - Test Design</h4>
            <p><strong>Quando:</strong> Depois de *risk</p>
            <code>@qa *design docs/stories/epic1.story1-login.md</code>

            <h4>3. *trace - Requirements Tracing</h4>
            <p><strong>Quando:</strong> Durante desenvolvimento</p>
            <code>@qa *trace docs/stories/epic1.story1-login.md</code>

            <h4>4. *nfr - Non-Functional Requirements</h4>
            <p><strong>Quando:</strong> Durante ou ap\xF3s implementa\xE7\xE3o</p>
            <code>@qa *nfr docs/stories/epic1.story1-login.md</code>

            <h4>5. *review - Comprehensive Review</h4>
            <p><strong>Quando:</strong> Story marcada "Ready for Review"</p>
            <code>@qa *review docs/stories/epic1.story1-login.md</code>

            <h4>6. *gate - Quality Gate</h4>
            <p><strong>Quando:</strong> Ap\xF3s *review e corre\xE7\xF5es</p>
            <code>@qa *gate docs/stories/epic1.story1-login.md</code>

            <p><strong>Pr\xF3xima li\xE7\xE3o:</strong> Workflow Completo do BMad</p>
        `},{id:17,title:"Workflow Completo BMad",content:`
            <h2>Workflow Completo: Planning \u2192 Development \u2192 Deploy</h2>

            <p>Esta li\xE7\xE3o ensina o <strong>workflow profissional completo</strong> do BMad Method.</p>

            <h3>\u{1F3AF} As 3 Fases</h3>

            <div style="background: var(--bg-card); padding: 20px; border-radius: 8px; margin: 20px 0;">
                <ol>
                    <li><strong>PLANNING</strong> - Criar PRD e Architecture (Web UI)</li>
                    <li><strong>SHARDING</strong> - Dividir docs em \xE9picos e stories (IDE)</li>
                    <li><strong>DEVELOPMENT</strong> - Implementar story por story (IDE)</li>
                </ol>
            </div>

            <h3>\u{1F4CB} FASE 1: Planning</h3>

            <p><strong>Passo 1: Analyst</strong></p>
            <code>@analyst fa\xE7a an\xE1lise competitiva de apps de delivery</code>

            <p><strong>Passo 2: PM</strong></p>
            <code>@pm crie um PRD completo para app de delivery</code>

            <p><strong>Passo 3: Architect</strong></p>
            <code>@architect defina arquitetura para o app</code>

            <p><strong>Passo 4: UX-Expert (Opcional)</strong></p>
            <code>@ux-expert crie front-end spec com wireframes</code>

            <p><strong>Passo 5: PO</strong></p>
            <code>@po valide o PRD contra a arquitetura</code>

            <h3>\u{1F4E6} FASE 2: Sharding</h3>

            <p><strong>Passo 6: PO - Shard PRD</strong></p>
            <code>@po shard o PRD em \xE9picos e salve em docs/epics/</code>

            <p><strong>Passo 7: PO - Shard Architecture</strong></p>
            <code>@po shard a arquitetura por m\xF3dulos</code>

            <h3>\u{1F680} FASE 3: Development Loop</h3>

            <p><strong>Repetir para cada story:</strong></p>

            <ol>
                <li><code>@sm draft next story from epic</code></li>
                <li><code>@qa *risk story</code> (opcional)</li>
                <li><code>@qa *design story</code></li>
                <li><code>@dev *develop-story</code></li>
                <li><code>@qa *review story</code></li>
                <li>Commit e pr\xF3xima story!</li>
            </ol>

            <p style="text-align: center; font-size: 1.5rem; margin: 40px 0;">
                <strong>Parab\xE9ns! Voc\xEA completou o BMAD Academy! \u{1F389}</strong>
            </p>

            <p><strong>Pr\xF3ximos passos:</strong></p>
            <ul>
                <li>\u{1F680} Crie seu primeiro projeto real com BMad</li>
                <li>\u{1F4AC} Discord: <code>discord.gg/gk8jAdXWmj</code></li>
                <li>\u{1F4DA} User Guide: <code>github.com/bmad-code-org/BMAD-METHOD</code></li>
                <li>\u2B50 Estrela no GitHub: BMAD Academy</li>
            </ul>
        `}];
