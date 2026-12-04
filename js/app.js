let currentLesson=0,currentChallenge=null,completedChallenges=[],currentModule=null,completedModules=[],currentFilter="all";const challenges=[{id:1,title:"Verificar Instala\xE7\xEAo",description:"Execute o comando que mostra o status da instala\xE7\xEAo do BMad",difficulty:"easy",solution:"status",hint:"Use o comando 'status' para ver informa\xE7\xF5es da instala\xE7\xEAo"},{id:2,title:"Listar Agentes",description:"Execute o comando que lista todos os agentes dispon\xEDveis",difficulty:"easy",solution:"list:agents",hint:"O comando come\xE7a com 'list:' seguido do que voc\xEA quer listar"},{id:3,title:"Explorar Expans\xF5es",description:"Descubra quais pacotes de expans\xEAo est\xEAo dispon\xEDveis",difficulty:"medium",solution:"list:expansions",hint:"Similar ao comando de listar agentes, mas para expansions"},{id:4,title:"Ver Configura\xE7\xF5es",description:"Liste os arquivos de configura\xE7\xEAo do BMad",difficulty:"medium",solution:"list:config",hint:"Use list:config para ver arquivos de configura\xE7\xEAo"}];document.addEventListener("DOMContentLoaded",function(){initNavigation(),initLessons(),initTerminal(),initChallenges(),initModules()});function initNavigation(){const e=document.querySelectorAll(".nav-btn"),t=document.querySelectorAll(".section");e.forEach(n=>{n.addEventListener("click",()=>{const s=n.getAttribute("data-section");e.forEach(o=>o.classList.remove("active")),n.classList.add("active"),t.forEach(o=>o.classList.remove("active")),document.getElementById(s).classList.add("active")})})}function initLessons(){const e=document.getElementById("lesson-list");lessons.forEach((t,n)=>{const s=document.createElement("button");s.className="lesson-item",s.textContent=`${n+1}. ${t.title}`,s.onclick=()=>loadLesson(n),e.appendChild(s)}),lessons.length>0&&loadLesson(0)}function loadLesson(e){if(e<0||e>=lessons.length)return;currentLesson=e;const t=lessons[e];document.getElementById("lesson-content").innerHTML=t.content,document.querySelectorAll(".lesson-item").forEach((s,o)=>{o===e?s.classList.add("active"):s.classList.remove("active")}),updateLessonNavigation()}function updateLessonNavigation(){const e=document.getElementById("prev-lesson"),t=document.getElementById("next-lesson");e.disabled=currentLesson===0,t.disabled=currentLesson===lessons.length-1}function nextLesson(){currentLesson<lessons.length-1&&loadLesson(currentLesson+1)}function previousLesson(){currentLesson>0&&loadLesson(currentLesson-1)}function startTutorial(){document.querySelectorAll(".nav-btn").forEach(e=>e.classList.remove("active")),document.querySelector('[data-section="tutorial"]').classList.add("active"),document.querySelectorAll(".section").forEach(e=>e.classList.remove("active")),document.getElementById("tutorial").classList.add("active"),loadLesson(0)}function goToLesson(e){document.querySelectorAll(".nav-btn").forEach(t=>t.classList.remove("active")),document.querySelector('[data-section="tutorial"]').classList.add("active"),document.querySelectorAll(".section").forEach(t=>t.classList.remove("active")),document.getElementById("tutorial").classList.add("active"),loadLesson(e)}function initTerminal(){const e=document.getElementById("terminal-input");e.addEventListener("keypress",function(t){if(t.key==="Enter"){const n=e.value.trim();n&&(executeCommand(n),e.value="")}})}function executeCommand(e){const t=document.getElementById("terminal-output");addTerminalLine(`$ ${e}`,"command"),currentChallenge&&checkChallengeSolution(e),setTimeout(()=>{let n=simulateCommand(e);addTerminalLine(n)},500)}function simulateCommand(e){const t=e.toLowerCase();return t.includes("status")?`BMad Installation Status:
  Version:        4.44.1
  Type:           full
  IDE Setup:      cursor, claude-code
  Total Files:    74
  Status:         \u2713 Instalado e funcionando
  Config:         .bmad-core/bmad-config.json`:t.includes("list:agents")?`Agentes Dispon\xEDveis:
  \u{1F680} dev - Desenvolvedor Full Stack
  \u{1F3A8} ux-expert (Sally) - Designer UX/UI
  \u{1F4CB} pm - Gerente de Produto
  \u{1F3D7}\uFE0F architect - Arquiteto de Software
  \u{1F50D} analyst - Analista de Neg\xF3cios
  \u{1F9EA} qa - Especialista em Testes
  \u270D\uFE0F writer - Escritor T\xE9cnico
  \u{1F4CA} data-scientist - Cientista de Dados

  Total: 8 agentes instalados
  Use: npx bmad-method list:agents --detailed`:t.includes("list:expansions")?`Pacotes de Expans\xEAo:
  \u{1F4E6} bmad-2d-phaser-game-dev - Desenvolvimento de jogos 2D com Phaser
  \u{1F4E6} bmad-infrastructure-devops - DevOps e Infraestrutura
  \u{1F4E6} bmad-creative-writing - Escrita criativa e storytelling
  \u{1F4E6} bmad-godot-game-dev - Desenvolvimento com Godot
  \u{1F4E6} bmad-mobile-dev - Desenvolvimento Mobile

  Para instalar: npx bmad-method add:expansion <nome-do-pacote>`:t.includes("list:config")||t.includes("config")?`Arquivos de Configura\xE7\xEAo:
  .bmad-core/
    \u251C\u2500\u2500 bmad-config.json          - Configura\xE7\xEAo principal
    \u251C\u2500\u2500 bmad-registry.json        - Registro de agentes
    \u2514\u2500\u2500 agents/                   - Diret\xF3rio de agentes

  .cursor/, .claude/, .gemini/    - Configura\xE7\xF5es IDE

  Use: npx bmad-method show:config (para ver conte\xFAdo)`:t.includes("update-check")?`Verificando atualiza\xE7\xF5es...
  \u2713 Vers\xEAo atual: 4.44.1
  \u2713 \xDAltima vers\xEAo: 4.44.1

  Voc\xEA est\xE1 usando a vers\xEAo mais recente!`:t.includes("install")?`Iniciando instala\xE7\xEAo do BMad...

  Este comando deve ser executado manualmente no terminal real.
  O instalador \xE9 interativo e permite voc\xEA escolher:
  - Agentes a serem instalados
  - IDEs a serem configuradas
  - Pacotes de expans\xEAo

  Execute: npx bmad-method install`:t.includes("update")?`Atualizando BMad...
  \u2713 Baixando vers\xEAo mais recente
  \u2713 Atualizando arquivos de configura\xE7\xEAo
  \u2713 Verificando integridade

  BMad atualizado com sucesso!`:t.includes("help")?`Comandos BMad Method:

  B\xC1SICOS:
    install              - Instalar BMad no projeto
    status               - Ver status da instala\xE7\xEAo
    update               - Atualizar BMad
    update-check         - Verificar atualiza\xE7\xF5es
    help                 - Mostrar esta ajuda

  LISTAGEM:
    list:agents          - Listar agentes dispon\xEDveis
    list:expansions      - Listar pacotes de expans\xEAo
    list:config          - Listar arquivos de configura\xE7\xEAo

  GERENCIAMENTO:
    add:expansion <nome> - Adicionar pacote de expans\xEAo
    remove:agent <nome>  - Remover agente
    show:config          - Mostrar configura\xE7\xEAo

  Digite qualquer comando para testar!`:`Comando n\xEAo reconhecido: "${e}"

Comandos dispon\xEDveis:
  \u2022 help - Ver todos os comandos
  \u2022 status - Ver status da instala\xE7\xEAo
  \u2022 list:agents - Listar agentes
  \u2022 list:config - Ver arquivos de configura\xE7\xEAo

Digite 'help' para ver a lista completa.`}function addTerminalLine(e,t="output"){const n=document.getElementById("terminal-output"),s=document.createElement("div");s.className=`terminal-line ${t}`,s.textContent=e,n.appendChild(s),n.scrollTop=n.scrollHeight}function runExample(e){const n={status:"npx bmad-method status",list:"npx bmad-method list:agents",help:"npx bmad-method help",config:"npx bmad-method list:config",expansions:"npx bmad-method list:expansions","update-check":"npx bmad-method update-check"}[e];n&&(document.getElementById("terminal-input").value=n,executeCommand(n))}function initChallenges(){const e=document.getElementById("challenge-list");e&&challenges.forEach(t=>{const n=completedChallenges.includes(t.id),s=document.createElement("div");s.className="challenge-item",s.innerHTML=`
            <div class="challenge-header">
                <div class="challenge-title">
                    ${n?"\u2705":"\u{1F3AF}"} ${t.title}
                </div>
                <span class="challenge-difficulty ${t.difficulty}">${t.difficulty==="easy"?"F\xE1cil":"M\xE9dio"}</span>
            </div>
            <div class="challenge-desc">${t.description}</div>
        `,s.onclick=()=>selectChallenge(t),e.appendChild(s)})}function selectChallenge(e){if(completedChallenges.includes(e.id)){addTerminalLine("\u2705 Voc\xEA j\xE1 completou este desafio!","success");return}currentChallenge=e,document.querySelectorAll(".challenge-item").forEach((s,o)=>{s.classList.toggle("active",challenges[o].id===e.id)});const n=document.querySelector(".challenge-hint-btn");n&&(n.style.display="block"),addTerminalLine(`
\u{1F3AF} Desafio selecionado: ${e.title}`,"challenge"),addTerminalLine(`\u{1F4DD} ${e.description}`,"info"),addTerminalLine(`\u{1F4A1} Clique em "Ver Dica" se precisar de ajuda
`,"info")}function showHint(){currentChallenge?addTerminalLine(`
\u{1F4A1} DICA: ${currentChallenge.hint}
`,"hint"):addTerminalLine(`
\u26A0\uFE0F Selecione um desafio primeiro!
`,"warning")}function checkChallengeSolution(e){if(!currentChallenge)return;const t=e.toLowerCase().trim(),n=currentChallenge.solution.toLowerCase();t.includes(n)&&setTimeout(()=>{addTerminalLine(`
\u{1F389} PARAB\xC9NS! Voc\xEA completou o desafio!`,"success"),addTerminalLine(`\u2705 ${currentChallenge.title} - Conclu\xEDdo!
`,"success"),completedChallenges.includes(currentChallenge.id)||completedChallenges.push(currentChallenge.id),updateChallengeList(),completedChallenges.length===challenges.length&&setTimeout(()=>{addTerminalLine(`
\u{1F3C6} INCR\xCDVEL! Voc\xEA completou TODOS os desafios!`,"success"),addTerminalLine(`\u{1F393} Voc\xEA dominou os comandos b\xE1sicos do BMad!
`,"success")},1e3),currentChallenge=null;const s=document.querySelector(".challenge-hint-btn");s&&(s.style.display="none")},600)}function updateChallengeList(){const e=document.getElementById("challenge-list");e&&(e.innerHTML="",challenges.forEach(t=>{const n=completedChallenges.includes(t.id),s=document.createElement("div");s.className="challenge-item"+(n?" completed":""),s.innerHTML=`
            <div class="challenge-header">
                <div class="challenge-title">
                    ${n?"\u2705":"\u{1F3AF}"} ${t.title}
                </div>
                <span class="challenge-difficulty ${t.difficulty}">${t.difficulty==="easy"?"F\xE1cil":"M\xE9dio"}</span>
            </div>
            <div class="challenge-desc">${t.description}</div>
        `,n||(s.onclick=()=>selectChallenge(t)),e.appendChild(s)}))}function initModules(){document.getElementById("module-list")&&renderModules()}function renderModules(){const e=document.getElementById("module-list");if(!e)return;e.innerHTML="",(currentFilter==="all"?playgroundModules:playgroundModules.filter(n=>n.level===currentFilter)).forEach(n=>{const s=completedModules.includes(n.id),o=document.createElement("button");o.className="module-item",currentModule&&currentModule.id===n.id&&o.classList.add("active"),s&&o.classList.add("completed");const i={basico:"\u{1F4D7}",intermediario:"\u{1F4D8}",avancado:"\u{1F4D9}",profissional:"\u{1F4D5}"};o.innerHTML=`
            ${s?"\u2705":i[n.level]} <span>${n.id}. ${n.title}</span>
        `,o.onclick=()=>loadModule(n),e.appendChild(o)})}function loadModule(e){currentModule=e,renderModules();const t=document.getElementById("module-content");if(!t)return;const n=completedModules.includes(e.id),s={basico:"B\xE1sico",intermediario:"Intermedi\xE1rio",avancado:"Avan\xE7ado",profissional:"Profissional"};t.innerHTML=`
        <div class="module-header">
            <span class="module-level level-${e.level}">${s[e.level]}</span>
            <h3>M\xF3dulo ${e.id}: ${e.title}</h3>
            ${n?'<span class="module-completed">\u2705 Completado</span>':""}
        </div>

        <div class="module-topics">
            <h4>\u{1F4DA} T\xF3picos (${e.topics.length})</h4>
            <ul>
                ${e.topics.map(o=>`
                    <li>
                        <strong>${o.title}</strong>
                        <p>${o.desc}</p>
                    </li>
                `).join("")}
            </ul>
        </div>

        <div class="module-challenge">
            <h4>\u{1F3C6} Desafio do M\xF3dulo</h4>
            <div class="module-challenge-card ${n?"completed":""}">
                <div class="challenge-title">${e.challenge.title}</div>
                <p>${e.challenge.desc}</p>
                ${n?'<p class="challenge-completed">\u2705 Desafio Completado!</p>':`
                    <button class="challenge-start-btn" onclick="startModuleChallenge(${e.id})">
                        \u{1F3AF} Come\xE7ar Desafio
                    </button>
                `}
            </div>
        </div>
    `,addTerminalLine(`
\u{1F4D6} M\xF3dulo ${e.id} carregado: ${e.title}`,"info"),addTerminalLine(`   N\xEDvel: ${s[e.level]} | T\xF3picos: ${e.topics.length}
`,"info")}function startModuleChallenge(e){const t=playgroundModules.find(n=>n.id===e);t&&(addTerminalLine(`
\u{1F3AF} DESAFIO DO M\xD3DULO ${e}`,"challenge"),addTerminalLine(`\u{1F4DD} ${t.challenge.title}`,"challenge"),addTerminalLine(`   ${t.challenge.desc}`,"info"),addTerminalLine(`\u{1F4A1} Dica: ${t.challenge.hint}
`,"hint"),currentChallenge={id:`module-${e}`,title:t.challenge.title,solution:t.challenge.solution,solutions:t.challenge.solutions,moduleId:e})}function filterModules(e){currentFilter=e,document.querySelectorAll(".filter-btn").forEach(n=>{n.classList.remove("active"),(e==="all"&&n.textContent.startsWith("Todos")||n.textContent.toLowerCase().includes(e.substring(0,5)))&&n.classList.add("active")}),renderModules(),addTerminalLine(`
\u{1F50D} Filtrando m\xF3dulos: ${e==="all"?"Todos":e}`,"info")}function clearTerminal(){const e=document.getElementById("terminal-output");e&&(e.innerHTML="",addTerminalLine("$ Terminal limpo. Digite um comando para come\xE7ar.","info"))}
