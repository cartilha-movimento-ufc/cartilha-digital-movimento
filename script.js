// 1. Banco de dados com os exercícios e as 8 semanas do programa
const exerciseCatalog = {
  marcha: {
    name: "Marcha estacionária",
    file: "marcha-estacionaria.MP4",
    hasVariationVideo: false,
    howTo: "Em pé, segurando-se levemente no encosto de uma cadeira, alterne a elevação dos joelhos de forma suave, simulando uma caminhada no mesmo lugar.",
    variation: "Faça o movimento sentado(a) na cadeira, elevando os joelhos alternadamente de forma leve.",
    duration: "1 a 2 minutos"
  },
  alongamentos: {
    name: "Alongamentos gerais",
    file: "alongamentos-gerais.MP4",
    hasVariationVideo: true,
    howTo: "Em pé, flexione suavemente o tronco para frente, deslizando as mãos em direção aos joelhos ou canelas, e retorne devagar à posição ereta com as mãos na cintura, olhando para frente.",
    variation: "Sentado(a) na cadeira com os pés firmes no chão, incline suavemente o tronco para frente, espreguiçando os braços em direção aos pés ou joelhos, e retorne devagar.",
    duration: "3 repetições de 20 segundos"
  },
  mob_pelvica: {
    name: "Mob. pélvica",
    file: "mobilidade-pelvica.MP4",
    hasVariationVideo: false,
    howTo: "Sentado(a) em uma cadeira firme, com os pés apoiados no chão, balance suavemente o quadril para frente e para trás, arqueando e arredondando levemente a coluna lombar.",
    variation: "Realize o movimento de forma mais lenta e com menor amplitude caso sinta rigidez na lombar.",
    duration: "2 a 3 minutos"
  },
  respiracao: {
    name: "Controle da respiração/respiração diafragmática",
    file: "respiracao-diafragmatica.MP4",
    hasVariationVideo: false,
    howTo: "Inspire profundamente pelo nariz enchendo o abdômen e solte o ar devagar pela boca com os lábios semicerrados, relaxando os ombros.",
    variation: "Sentado (a) confortavelmente com as costas apoiadas, feche os olhos levemente se preferir. Apoie uma mão no peito e a outra no abdômen. Inspire pelo nariz sentindo a mão da barriga subir e expire devagar pela boca.",
    duration: "1 a 2 minutos"
  },
  sentar_levantar: {
    name: "Sentar/levantar",
    file: "sentar-levantar.MP4",
    hasVariationVideo: true,
    howTo: "Em pé, com os pés afastados na largura do quadril, flexione levemente os joelhos e o quadril para sentar-se de forma controlada na cadeira e, em seguida, levante-se novamente para a posição inicial.",
    variation: "Sentado(a) na cadeira com os pés firmes no chão, utilize um apoio firme à sua frente (pode ser um bastão, um cabo de vassoura, o encosto de outra cadeira ou um móvel firme). Segure com as duas mãos, incline levemente o tronco para frente e levante-se com segurança, retornando devagar para a cadeira.",
  },
  ponte: {
    name: "Ponte",
    file: "ponte.MP4",
    hasVariationVideo: false,
    howTo: "Deitado(a) de barriga para cima com os joelhos dobrados e pés no chão, eleve suavemente o quadril contraindo os glúteos e retorne devagar.",
    variation: "Deitado(a) confortavelmente de barriga para cima na cama, com os joelhos dobrados e pés firmes, apoie os braços ao lado do corpo. Eleve o quadril apenas alguns centímetros, respeitando o seu limite de conforto, e retorne devagar.",
    duration: "8 a 10 repetições"
  },
  flexao_plantar: {
    name: "Flexão plantar",
    file: "flexao-plantar.MP4",
    hasVariationVideo: false,
    howTo: "Em pé, apoiado(a) na parede ou cadeira, eleve os calcanhares ficando na ponta dos pés e abaixe-os lentamente.",
    variation: "Realize o exercício sentado(a) com os pés apoiados no chão, elevando apenas os calcanhares.",
    duration: "10 a 12 repetições"
  },
  abducao: {
    name: "Abdução/abertura lateral da perna",
    file: "abertura-lateral-perna.MP4",
    hasVariationVideo: true,
    howTo: "Em pé, com o corpo ereto, afaste uma das pernas para o lado de forma controlada e retorne à posição inicial, alternando os lados.",
    variation: "Apoie-se firmemente na parede ou no encosto de uma cadeira para manter o equilíbrio durante o movimento.",
    duration: "8 repetições para cada perna"
  },
  degrau: {
    name: "Subir/descer degrau",
    file: "subir-descer-degrau.MP4",
    hasVariationVideo: false,
    howTo: "Com apoio firme, suba com um pé em um degrau baixo ou plataforma segura e desça em seguida, alternando as pernas.",
    variation: "Com o apoio firme das mãos em um corrimão ou parede, escolha um único degrau baixo ou um pequeno desnível dentro de casa. Suba com um pé e depois com o outro no mesmo degrau, e em seguida desça com calma, repetindo o movimento de subir e descer no mesmo lugar.",
    duration: "6 a 8 repetições por perna"
  }
};

const weeksData = [
  {
    week: 1,
    title: "Semana 01",
    painTopic: "O que é a dor? Dor crônica x Dor aguda",
    painDesc: "A dor aguda é um alerta rápido do corpo (como um corte). Já a dor crônica persiste por mais tempo porque o sistema de alarme ficou sensível — mas movimentar-se com segurança ajuda a acalmar esse alerta!",
    exercises: ["marcha", "alongamentos", "mob_pelvica", "respiracao"]
  },
  {
    week: 2,
    title: "Semana 02",
    painTopic: "A Importância de movimentar-se",
    painDesc: "Ficar muito tempo parado enrijece as articulações e enfraquece a musculatura que protege a lombar. O movimento suave lubrifica a coluna e traz alívio.",
    exercises: ["marcha", "alongamentos", "sentar_levantar", "mob_pelvica", "respiracao"]
  },
  {
    week: 3,
    title: "Semana 03",
    painTopic: "Exposição gradual",
    painDesc: "Não precisamos fazer tudo de uma vez. Aumentar os exercícios aos poucos ensina ao seu corpo que o movimento é seguro e fortalece sua confiança.",
    exercises: ["marcha", "alongamentos", "sentar_levantar", "ponte", "mob_pelvica", "respiracao"]
  },
  {
    week: 4,
    title: "Semana 04",
    painTopic: "Planejamento das atividades de vida diária",
    painDesc: "Dividir tarefas domésticas ao longo do dia e fazer pequenas pausas evita sobrecarga na lombar e permite que você faça tudo o que gosta sem exaustão.",
    exercises: ["marcha", "alongamentos", "sentar_levantar", "ponte", "flexao_plantar", "mob_pelvica", "respiracao"]
  },
  {
    week: 5,
    title: "Semana 05",
    painTopic: "A importância do exercício físico",
    painDesc: "O exercício regular libera substâncias naturais de bem-estar no cérebro, melhora o sono, o equilíbrio e dá mais autonomia no dia a dia.",
    exercises: ["alongamentos", "marcha", "mob_pelvica", "respiracao", "ponte", "sentar_levantar", "flexao_plantar", "abducao"]
  },
  {
    week: 6,
    title: "Semana 06",
    painTopic: "Resumo dos assuntos anteriores",
    painDesc: "Você já aprendeu que dor não significa dano grave, que o movimento é seu aliado e que progredir aos poucos traz força e liberdade!",
    exercises: ["alongamentos", "marcha", "mob_pelvica", "respiracao", "ponte", "sentar_levantar", "abducao", "degrau", "flexao_plantar"]
  },
  {
    week: 7,
    title: "Semana 07 (Consolidação)",
    painTopic: "Mantendo os hábitos saudáveis",
    painDesc: "Continue praticando sua sequência favorita e observando como seu corpo responde com mais disposição.",
    exercises: ["alongamentos", "marcha", "mob_pelvica", "respiracao", "ponte", "sentar_levantar", "abducao", "degrau", "flexao_plantar"]
  },
  {
    week: 8,
    title: "Semana 08 (Autonomia)",
    painTopic: "Celebração da sua jornada!",
    painDesc: "Parabéns por chegar até aqui! Você agora conhece os exercícios e variações para cuidar da sua lombar por toda a vida.",
    exercises: ["alongamentos", "marcha", "mob_pelvica", "respiracao", "ponte", "sentar_levantar", "abducao", "degrau", "flexao_plantar"]
  }
];

// Dados oficiais da Escala de Borg com cores
const borgScaleData = [
  { num: 0, label: "Repouso", color: "#4CAF50" },
  { num: 1, label: "Demasiado Leve", color: "#66BB6A" },
  { num: 2, label: "Muito muito Leve", color: "#81C784" },
  { num: 3, label: "Muito Leve", color: "#AED581" },
  { num: 4, label: "Leve", color: "#DCE775" },
  { num: 5, label: "Leve - Moderado", color: "#FFD54F" },
  { num: 6, label: "Moderado", color: "#FFB74D" },
  { num: 7, label: "Moderado - Intenso", color: "#FF8A65" },
  { num: 8, label: "Intenso", color: "#E57373" },
  { num: 9, label: "Muito Intenso", color: "#EF5350" },
  { num: 10, label: "Exaustivo", color: "#D32F2F" }
];

// 2. Estado atual do aplicativo salvo no navegador
let currentWeekNum = 1;
let formState = { mood: "", sleep: "", borg: null };
let savedRecords = JSON.parse(localStorage.getItem("movimento_ufc_records") || "{}");

// 3. Funções de navegação e renderização de telas
function goTo(screenId) {
  window.speechSynthesis.cancel();
  document.getElementById("btnGlobalAudio").classList.remove("speaking");

  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(screenId).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (screenId === "screen-weeks") renderWeeks();
  if (screenId === "screen-records") renderRecords();
}

function renderWeeks() {
  const container = document.getElementById("weeksListContainer");
  container.innerHTML = "";
  let completedCount = 0;

  weeksData.forEach(w => {
    const isDone = Boolean(savedRecords[w.week]);
    if (isDone) completedCount++;

    const fruitEl = document.getElementById(`fruit-${w.week}`);
    if (fruitEl) {
      fruitEl.setAttribute("fill", isDone ? "#FF8C00" : "#E2E8F0");
      fruitEl.setAttribute("stroke", isDone ? "#C05621" : "#085884");
      fruitEl.setAttribute("r", isDone ? "11" : "9");
    }

    const badgeContent = isDone 
      ? `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="white" stroke="white" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>`;

    const badgeBg = isDone ? 'var(--verde-escuro, #30B532)' : 'var(--azul-medio, #0B6E99)';

   const btn = document.createElement("button");
    btn.className = `week-item ${isDone ? "completed" : ""}`;
    btn.style.padding = "12px 14px";
    btn.onclick = () => openWeekDetail(w.week);
    btn.innerHTML = `
      <div class="week-left" style="display: flex; align-items: center; gap: 12px; width: 100%;">
        <div style="width: 42px; height: 42px; border-radius: 50%; background-color: ${badgeBg}; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 3px 8px rgba(0,0,0,0.1);">
          ${badgeContent}
        </div>
        <div style="display: flex; flex-direction: column; align-items: flex-start; flex: 1; min-width: 0;">
          <h3 style="font-size: 20px !important; font-weight: 800; color: var(--azul-escuro); margin-bottom: 2px; text-align: left; width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${w.title}</h3>
          <span class="week-status" style="font-size: 14px; padding: 2px 10px; display: inline-block; width: fit-content; text-align: left;">${isDone ? "✓ Concluída • Fruto colhido!" : "Toque para iniciar"}</span>
        </div>
      </div>
      <span style="font-size: 20px; color: var(--azul-medio); flex-shrink: 0; margin-left: 8px;">›</span>
    `;
    container.appendChild(btn);
  });

  const treeStatus = document.getElementById("treeStatusText");
  if (treeStatus) {
    treeStatus.innerText = `${completedCount} de 8 frutos colhidos`;
  }
}

function openWeekDetail(weekNum) {
  if (weekNum > 1) {
    const previousWeekDone = Boolean(savedRecords[weekNum - 1]);
    if (!previousWeekDone) {
      const prevNumStr = weekNum - 1 < 10 ? '0' + (weekNum - 1) : weekNum - 1;
      showTemporaryAlert(`🔒 Conclua a Semana ${prevNumStr} primeiro para desbloquear esta etapa!`);
      return; 
    }
  }

  currentWeekNum = weekNum;
  const data = weeksData.find(w => w.week === weekNum);
  
  document.getElementById("detailWeekTitle").innerText = data.title;

  const exContainer = document.getElementById("exercisesContainer");
  exContainer.innerHTML = "";

  data.exercises.forEach((exKey, index) => {
    const ex = exerciseCatalog[exKey];
    const card = document.createElement("div");
    card.className = "exercise-card";
    card.id = `exercise-card-${index}`;
    
    card.innerHTML = `
      <div class="exercise-header">
        <span class="ex-num">${index + 1}</span>
        <span class="ex-title">${ex.name}</span>
      </div>

<div class="media-container" style="border-radius: 16px; -webkit-border-radius: 16px; overflow: hidden; transform: translateZ(0); margin-bottom: 12px;">
  <video src="assets/${ex.file}" autoplay loop muted playsinline webkit-playsinline style="width: 100%; height: auto; max-height: 480px; display: block; object-fit: contain; border-radius: 16px; -webkit-border-radius: 16px;" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"></video>
  <div class="media-placeholder" style="display: none; flex-direction: column; align-items: center; justify-content: center; padding: 20px; background: #f5f5f5; border-radius: 16px; border: 2px dashed #ccc;">
    
  </div>
</div>

      <div>
        <h3 style="font-size: 18px;">Como fazer?</h3>
        <p style="margin-top: 4px;">${ex.howTo}</p>
        <p style="margin-top: 6px; font-weight: 700; color: var(--petroleo-escuro);">⏱ Tempo/Repetições: ${ex.duration}</p>
      </div>

     <div class="ex-actions" style="display: flex; flex-direction: column; gap: 10px; margin-top: 8px;">
        <!-- Primeiro botão totalmente verde -->
        <button onclick="completeExercise(${index}, ${data.exercises.length})" style="background-color: var(--verde-escuro, #30B532); color: white; border: none; border-radius: 50px; padding: 14px 16px; font-size: 16px; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; margin-bottom: 8px; box-shadow: 0 4px 10px rgba(48,181,50,0.2);">
          Consegui fazer, avançar!
        </button>

        <!-- Botão de Variações -->
        <button class="btn-variation" onclick="openVariation('${exKey}')">
          Não conseguiu? Ver variações ›
        </button>
      </div>
    `;
    exContainer.appendChild(card);
  });

  goTo("screen-week-detail");
}

function completeExercise(currentIndex, totalExercises) {
  const nextIndex = currentIndex + 1;
  
  if (nextIndex < totalExercises) {
    const nextCard = document.getElementById(`exercise-card-${nextIndex}`);
    if (nextCard) {
      nextCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      nextCard.style.borderColor = 'var(--verde-escuro)';
      setTimeout(() => nextCard.style.borderColor = 'var(--borda)', 1000);
    }
  } else {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    showTemporaryAlert("🎉 Você concluiu todos os exercícios desta semana! Agora toque em 'Concluir Semana e Registrar'.");
  }
}

function showTemporaryAlert(message) {
  const existingAlert = document.getElementById("tempToastAlert");
  if (existingAlert) existingAlert.remove();

  const toast = document.createElement("div");
  toast.id = "tempToastAlert";
  toast.setAttribute("role", "alert");
  toast.setAttribute("aria-live", "assertive");
  toast.setAttribute("aria-atomic", "true");
  toast.innerText = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 24px;
    left: 50%;
    transform: translateX(-50%);
    background-color: var(--azul-escuro, #085884);
    color: white;
    padding: 14px 18px;
    border-radius: 14px;
    font-size: 15px;
    font-weight: 700;
    line-height: 1.4;
    box-shadow: 0 10px 25px rgba(0,0,0,0.25);
    z-index: 99999;
    text-align: center;
    width: 88%;
    max-width: 360px;
    box-sizing: border-box;
    word-break: break-word;
    overflow-wrap: break-word;
  `;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.4s ease';
    setTimeout(() => toast.remove(), 400);
  }, 3200);
}

function openVariation(exerciseKey) {
  const ex = exerciseCatalog[exerciseKey];
  if (!ex) return;

  document.getElementById('varExerciseName').innerText = ex.name;
  document.getElementById('varHowTo').innerText = ex.variation || "Siga as orientações de adaptação com segurança.";

  const mediaBox = document.querySelector('#screen-variations .exercise-card');
  if (mediaBox) {
    let videoEl = mediaBox.querySelector('video');
    let logoBox = mediaBox.querySelector('.variation-logo-box');
    let placeholderEl = mediaBox.querySelector('.media-placeholder');

    if (videoEl) videoEl.remove();
    if (logoBox) logoBox.remove();
    if (placeholderEl) placeholderEl.remove();

    if (ex.hasVariationVideo && ex.file) {
      videoEl = document.createElement('video');
      videoEl.autoplay = true;
      videoEl.loop = true;
      videoEl.muted = true;
      videoEl.playsInline = true;
      videoEl.style.width = '100%';
      videoEl.style.height = 'auto';
      videoEl.style.maxHeight = '480px';
      videoEl.style.display = 'block';
      videoEl.style.objectFit = 'contain';
      videoEl.style.borderRadius = '12px';
      videoEl.style.marginTop = '10px';
      videoEl.src = `assets/var-${ex.file}`;
      videoEl.load();
      
      mediaBox.querySelector('.exercise-header').insertAdjacentElement('afterend', videoEl);
      
      const fileNameSpan = document.getElementById('varMediaFile');
      if (fileNameSpan) fileNameSpan.innerText = `Arquivo: var-${ex.file}`;
    } else {
      const customLogoDiv = document.createElement('div');
      customLogoDiv.className = 'variation-logo-box';
      customLogoDiv.style.cssText = 'text-align: center; padding: 24px; background: #F8FAFC; border-radius: 12px; margin-top: 10px; border: 1px dashed #CBD5E1;';
      
      customLogoDiv.innerHTML = `
        <img src="assets/logo-icone.png" alt="Logo Movimento UFC" style="width: 110px; height: auto; margin: 0 auto 12px; display: block;">
        <strong style="color: var(--azul-escuro); display: block; font-size: 18px; margin-bottom: 6px;">Adaptação guiada por descrição</strong>
        <span style="color: var(--texto-suave); font-size: 15px; display: block;">Siga o passo a passo descrito abaixo com segurança.</span>
      `;
      mediaBox.querySelector('.exercise-header').insertAdjacentElement('afterend', customLogoDiv);
      
      const fileNameSpan = document.getElementById('varMediaFile');
      if (fileNameSpan) fileNameSpan.innerText = "Modo de adaptação ilustrado por texto";
    }
  }

  goTo('screen-variations');
}

// 4. Funções de acompanhamento e escala de esforço (Borg)
function buildBorgScale() {
  const borgList = document.getElementById("borgList");
  borgList.innerHTML = "";
  borgScaleData.forEach(item => {
    const div = document.createElement("div");
    div.className = "borg-item";
    div.style.backgroundColor = item.color;
    div.onclick = () => {
      document.querySelectorAll(".borg-item").forEach(el => el.classList.remove("selected"));
      div.classList.add("selected");
      formState.borg = `${item.num} - ${item.label}`;
    };
    div.innerHTML = `<span class="borg-num">${item.num}</span> <span>${item.label}</span>`;
    borgList.appendChild(div);
  });
}

function selectOption(group, value, btnEl) {
  formState[group] = value;
  btnEl.parentElement.querySelectorAll(".emoji-btn").forEach(b => b.classList.remove("selected"));
  btnEl.classList.add("selected");
}

function openTracking() {
  formState = { mood: "", sleep: "", borg: null };
  document.querySelectorAll(".emoji-btn, .borg-item").forEach(el => el.classList.remove("selected"));
  document.querySelectorAll("input[type='radio']").forEach(r => r.checked = false);
  document.getElementById("userNotes").value = "";

  document.getElementById("trackingProgressLabel").innerText = `Semana ${currentWeekNum} de 8`;
  
  const pct = Math.round((currentWeekNum / 8) * 100);
  document.getElementById("progressPercentText").innerText = `${pct}%`;
  document.getElementById("progressBarFill").style.width = `${pct}%`;

  goTo("screen-tracking");
}

function saveTracking() {
  const completedRadio = document.querySelector("input[name='completedEx']:checked");
  const helpRadio = document.querySelector("input[name='helpNeeded']:checked");
  const notes = document.getElementById("userNotes").value.trim();

  savedRecords[currentWeekNum] = {
    week: currentWeekNum,
    date: new Date().toLocaleDateString("pt-BR"),
    mood: formState.mood || "Não informado",
    sleep: formState.sleep || "Não informado",
    completed: completedRadio ? completedRadio.value : "Não informado",
    help: helpRadio ? helpRadio.value : "Não informado",
    borg: formState.borg || "Não informado",
    notes: notes || "Sem observações."
  };

  localStorage.setItem("movimento_ufc_records", JSON.stringify(savedRecords));

  const modal = document.getElementById("celebrationModal");
  const modalEmoji = document.getElementById("modalEmoji");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");

  // Verifica se é a última semana (Semana 8)
  if (currentWeekNum === 8) {
    speakText("Parabéns! Você concluiu todas as oito semanas do programa Movimento! Celebre sua grande conquista rumo à autonomia.");
    
    modalEmoji.innerText = "🏆🎉";
    modalTitle.innerText = "JORNADA CONCLUÍDA COM SUCESSO!";
    modalDesc.innerText = "Incrível! Você chegou ao final da Semana 8 e completou toda a cartilha. Sua dedicação é inspiradora e um novo fruto coroa a sua Árvore do Movimento. Parabéns por conquistar sua autonomia!";

    // Disparar chuva de confetes festiva
    if (typeof confetti === "function") {
      confetti({ particleCount: 150, spread: 100, origin: { y: 0.5 } });
      setTimeout(() => {
        confetti({ particleCount: 100, angle: 60, spread: 70, origin: { x: 0 } });
        confetti({ particleCount: 100, angle: 120, spread: 70, origin: { x: 1 } });
      }, 400);
    }
  } else {
    speakText(`Parabéns! Semana ${currentWeekNum} concluída com sucesso.`);
    
    modalEmoji.innerText = "🌟";
    modalTitle.innerText = `Semana ${currentWeekNum} Concluída!`;
    modalDesc.innerText = `Excelente trabalho! Um novo fruto cresceu na sua Árvore do Movimento. Continue firme rumo à sua autonomia!`;
  }

  // Mostra o pop-up azul personalizado
  if (modal) {
    modal.style.display = "flex";
  }
}

function closeCelebrationModal() {
  const modal = document.getElementById("celebrationModal");
  if (modal) {
    modal.style.display = "none";
  }
  goTo("screen-weeks");
}

function renderRecords() {
  const container = document.getElementById("recordsContainer");
  const keys = Object.keys(savedRecords);

  if (keys.length === 0) {
    container.innerHTML = `<div class="exercise-card"><p>Você ainda não possui registros salvos. Conclua uma semana para vê-la aqui!</p></div>`;
    return;
  }

  container.innerHTML = "";
  keys.forEach(k => {
    const r = savedRecords[k];
    const card = document.createElement("div");
    card.className = "exercise-card";
    card.innerHTML = `
      <div class="exercise-header">
        <span class="ex-num">${r.week}</span>
        <span class="ex-title">Semana 0${r.week} • ${r.date}</span>
      </div>
      <p><strong>Como se sentiu:</strong> ${r.mood} | <strong>Sono:</strong> ${r.sleep}</p>
      <p><strong>Realização:</strong> ${r.completed}</p>
      <p><strong>Apoio:</strong> ${r.help}</p>
      <p><strong>Esforço (Escala de Borg):</strong> ${r.borg}</p>
      <p><strong>Relato:</strong> "${r.notes}"</p>
    `;
    container.appendChild(card);
  });
}

// 5. Sistema de audiodescrição em voz alta por síntese de fala
function toggleAudioPlayback() {
  if (!("speechSynthesis" in window)) {
    alert("Seu navegador não suporta leitura em voz alta.");
    return;
  }

  const btn = document.getElementById("btnGlobalAudio");

  if (window.speechSynthesis.speaking || window.speechSynthesis.paused) {
    window.speechSynthesis.cancel();
    if (btn) {
      btn.classList.remove("speaking");
      btn.innerHTML = "🔊 Ouvir Tela";
    }
    return;
  }

  const activeScreen = document.querySelector(".screen.active");
  if (!activeScreen) return;
  const textToRead = activeScreen.innerText.replace(/🔊.*?\n/g, "");

  const utterance = new SpeechSynthesisUtterance(textToRead);
  utterance.lang = "pt-BR";
  utterance.rate = 0.92;

  if (btn) {
    btn.classList.add("speaking");
    btn.innerHTML = "⏹ Parar Som";
  }

  utterance.onend = () => {
    if (btn) {
      btn.classList.remove("speaking");
      btn.innerHTML = "🔊 Ouvir Tela";
    }
  };

  utterance.onerror = () => {
    if (btn) {
      btn.classList.remove("speaking");
      btn.innerHTML = "🔊 Ouvir Tela";
    }
  };

  window.speechSynthesis.speak(utterance);
}

function speakText(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "pt-BR";
  utterance.rate = 0.92;

  const btn = document.getElementById("btnGlobalAudio");
  if (btn) {
    btn.classList.add("speaking");
    btn.innerHTML = "⏹ Parar Som";
  }

  utterance.onend = () => {
    if (btn) {
      btn.classList.remove("speaking");
      btn.innerHTML = "🔊 Ouvir Tela";
    }
  };

  utterance.onerror = () => {
    if (btn) {
      btn.classList.remove("speaking");
      btn.innerHTML = "🔊 Ouvir Tela";
    }
  };

  window.speechSynthesis.speak(utterance);
}

function readCurrentScreen() {
  toggleAudioPlayback();
}

function readPainEducation() {
  const topic = document.getElementById("detailPainTopic").innerText;
  const desc = document.getElementById("detailPainDesc").innerText;
  speakText(`${topic}. ${desc}`);
}

// Inicializo a Escala de Borg ao carregar o script
buildBorgScale();

function toggleHomeMenu() {
  const menu = document.getElementById("homeDropdownMenu");
  if (menu) {
    if (menu.style.display === "block" || menu.style.display === "flex") {
      menu.style.display = "none";
    } else {
      menu.style.display = "block";
    }
  }
}

window.onclick = function(event) {
  if (!event.target.closest('#homeDropdownMenu') && !event.target.closest('button[onclick="toggleHomeMenu()"]')) {
    const menu = document.getElementById("homeDropdownMenu");
    if (menu) menu.style.display = "none";
  }
};

// Função para exibir pop-ups acessíveis e responsivos para celulares
function showAccessibleAlert(text) {
  const popup = document.createElement("div");
  popup.className = "alert-banner";
  
  // ATRIBUTOS OBRIGATÓRIOS PARA A AUDIODESCRIÇÃO LER NA HORA:
  popup.setAttribute("role", "alert");
  popup.setAttribute("aria-live", "assertive");
  popup.setAttribute("aria-atomic", "true");
  
  popup.innerHTML = text;
  document.body.appendChild(popup);

  setTimeout(() => popup.remove(), 4000); // Some sozinho após 4 segundos
}