/* Protocolo LASER — interface (SPA com rotas por hash, View Transitions, PWA). */
(() => {
  "use strict";
  const L = window.LASER, P = window.PROTOCOLO, FIG = window.LASER_FIG, FX = window.LASER_FX;
  const CHAVE = "laser.v1", VERSAO_APP = "3.1.0";
  const ORDEM_SLOTS = ["Joelho", "Puxar", "Empurrar", "Quadril", "Ombros", "Braços", "Core", "Panturrilha"];
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const agoraISO = () => new Date().toISOString();
  const hojeYMD = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const reduzMov = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  let falhaDeGravacao = false;
  let S = carregar();
  let timers = [];
  let instalarEvt = null;
  FX.configurar(() => S.ajustes);
  FIG.estatico(!S.ajustes.animar || reduzMov());

  /* ---------- Persistência ---------- */
  function carregar() {
    try { const raw = localStorage.getItem(CHAVE); return L.migrar(raw ? JSON.parse(raw) : null); }
    catch (e) { return L.estadoInicial(); }
  }
  function salvar() {
    const aviso = $("#falhaGravacao");
    try {
      localStorage.setItem(CHAVE, JSON.stringify(S));
      falhaDeGravacao = false;
      aviso.hidden = true;
      return true;
    } catch (e) {
      falhaDeGravacao = true;
      aviso.hidden = false;
      return false;
    }
  }

  /* ---------- Utilidades de UI ---------- */
  function toast(msg, acao) {
    if (falhaDeGravacao && /salv[oa]|atualizad|registrad|restaurad/.test(msg)) return;
    const t = $("#toast");
    t.innerHTML = `<span>${esc(msg)}</span>` + (acao ? `<button class="btn-link">${esc(acao.rotulo)}</button>` : "");
    t.classList.add("on");
    if (acao) t.querySelector("button").onclick = () => { t.classList.remove("on"); acao.fn(); };
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("on"), acao ? 10000 : 3500);
  }

  function dialogo({ titulo, texto, html, botoes }) {
    return new Promise((res) => {
      const d = $("#dlg");
      d.innerHTML = `<form method="dialog" class="dlg"><h2 id="tituloDialogo">${esc(titulo)}</h2>${texto ? `<p>${esc(texto)}</p>` : ""}${html || ""}
        <div class="dlg-acoes">${botoes.map((b, i) => `<button value="${i}" class="btn ${b.classe || "pri"}">${esc(b.rotulo)}</button>`).join("")}</div></form>`;
      d.returnValue = "";
      d.onclose = () => { const i = d.returnValue; res(i === "" ? null : (botoes[+i] || {}).valor ?? null); };
      d.showModal();
    });
  }

  function acoes(el, mapa) {
    el.onclick = (e) => {
      const b = e.target.closest("[data-acao]");
      if (b && el.contains(b) && mapa[b.dataset.acao]) { e.preventDefault(); mapa[b.dataset.acao](b, e); }
    };
  }

  function intervalo(fn, ms) { const id = setInterval(fn, ms); timers.push(id); return id; }
  function ir(rota) { if (location.hash !== "#/" + rota) location.hash = "#/" + rota; else render(); }
  function transicao(fn) {
    if (document.startViewTransition && !reduzMov()) document.startViewTransition(fn); else fn();
  }

  const exNome = (id) => P.exercicios[id].nome;
  const curto = (id) => exNome(id).split(/ — | \(/)[0];
  const unidade = (m) => (m === "seg" ? "s" : m === "reps" ? "reps" : "");
  const faixaTxt = (f, m) => (f ? `${f[0]}–${f[1]} ${unidade(m)}` : "feito");
  const fmtN = (n) => Number(n).toLocaleString("pt-BR", { maximumFractionDigits: 2 });
  const fmtTempo = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  const dataBR = (iso) => new Date(iso.length === 10 ? iso + "T12:00:00" : iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });

  /* ---------- Roteador ---------- */
  const TELAS = { hoje: telaHoje, treino: telaTreino, niveis: telaNiveis, biblioteca: telaBiblioteca, painel: telaPainel, guia: telaGuia, ajustes: telaAjustes, inicio: telaInicio };
  function rotaAtual() { const r = (location.hash.replace(/^#\/?/, "") || "hoje").split("/")[0]; return Object.hasOwn(TELAS,r) ? r : "hoje"; }

  function render() {
    fecharCoach();
    limparPlayer();
    timers.forEach(clearInterval); timers = [];
    scrollTo(0, 0);
    let r = rotaAtual();
    if (r !== "hoje") modoHoje=null;
    document.body.dataset.rota = r;
    $$(".nav a").forEach((a) => (a.dataset.rota === r || (r==="niveis"&&a.dataset.rota==="biblioteca")) ? a.setAttribute("aria-current","page") : a.removeAttribute("aria-current"));
    if (r !== "treino") FX.manterAcesa(false);
    const main = $("#app");
    main.onclick = null; main.oninput = null; main.onchange = null;
    TELAS[r](main);
  }

  /* =====================================================================
     HOJE
     ===================================================================== */
  const perfis = {universal:'Universal', feminino:'Feminino', masculino:'Masculino'};
  const focos = {equilibrio:'Equilibrado', superior:'Costas e tronco', inferior:'Glúteos e pernas'};
  const faseNome = f => f === 'escultura' ? 'Avançado' : 'Adaptação';
  let modoHoje = null;
  const dicas = {
    universal:'Escolha o foco pelo que quer desenvolver. Ajuste o nível de cada movimento pela técnica e pelo esforço.',
    feminino:'Se o ciclo menstrual afetar seu conforto, ajuste o esforço pelos sintomas, sem calendário obrigatório. Gestantes e pessoas no pós-parto precisam de orientação individual.',
    masculino:'A dificuldade deve acompanhar a técnica, não uma expectativa de força. Uma queda persistente de energia ou libido durante uma dieta merece atenção.'
  };
  const icon = (key) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${({tempo:'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M12 7v5l3 2',bloco:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',perfil:'M12 3a4 4 0 1 0 0 8 4 4 0 1 0 0-8M4 21v-2a6 6 0 0 1 6-5h4a6 6 0 0 1 6 5v2',play:'M7 4l13 8-13 8Z',edit:'M14 5l5 5M4 20l4-1L21 6l-3-3L5 16Z',ritmo:'M2 12h5l3-8 4 16 3-8h5',cal:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2M3 10h18M8 3v4M16 3v4',info:'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M12 11v5M12 8h.01',voltar:'M4 5v6h6M5 11a8 8 0 1 1 1 6'})[key]}"/></svg>`;
  const perfSelect = () => `<div class="perf">
      <label class="campo"><span>Perfil</span><select id="perfilHoje">${Object.entries(perfis).map(([k,v])=>`<option value="${k}" ${S.ajustes.perfil===k?'selected':''}>${v}</option>`).join('')}</select></label>
      <p class="mini-txt" id="dicaPerfil">${dicas[S.ajustes.perfil]}</p>
      <label class="campo"><span>Ênfase livre</span><select id="focoHoje">${Object.entries(focos).map(([k,v])=>`<option value="${k}" ${S.ajustes.enfase===k?'selected':''}>${v}</option>`).join('')}</select></label>
      <p class="mini-txt">O perfil muda as orientações, não a carga. A ênfase ordena os exercícios. Na Completa avançada, acrescenta uma série de puxada ou quadril.</p>
      <label class="campo"><span>Etapa</span><select id="faseHoje">${[['','Auto · 12 sessões iniciais'],['adaptacao','Adaptação · RIR 2–3'],['escultura','Avançado · RIR 1–2']].map(([k,v])=>`<option value="${k}" ${(S.faseManual||'')===k?'selected':''}>${v}</option>`).join('')}</select></label>
      <p class="mini-txt">Treina há tempo? Escolha Avançado e calibre as variações em Níveis. Ajustes valem para a próxima sessão que iniciar.</p>
    </div>`;
  async function editarPerfil() {
    const resp=dialogo({titulo:'Seu plano',html:perfSelect(),botoes:[{rotulo:'Salvar plano',valor:'sim'},{rotulo:'Cancelar',classe:'sec'}]});
    const perfil=$('#perfilHoje'), foco=$('#focoHoje'), fase=$('#faseHoje');
    perfil.onchange=()=>{$('#dicaPerfil').textContent=dicas[perfil.value]};
    if(!await resp) return;
    S.ajustes.perfil=perfil.value; S.ajustes.enfase=foco.value; S.faseManual=fase.value||null;
    salvar(); render(); toast('Plano atualizado.');
  }
  function avaliarFaltas(now) {
    const f=L.avaliarFaltas(S,now);
    const chave=f.sessaoRef+':'+f.acao;
    if(f.acao==='nada'||S.flags.faltaAvaliada===chave || S.flags.sessaoEmAndamento) return;
    S.flags.reentrada=true; S.flags.diasFora=f.dias; S.flags.faltaAvaliada=chave;
    S.flags.ofertaDescida=f.acao==='descer'?f.dias:null;
    salvar();
  }
  function bannerHoje(now) {
    const sess = S.flags.sessaoEmAndamento;
    const fora = L.avaliarFaltas(S,now).dias;
    if(sess) return `<div class="banner"><p><b>Treino ${sess.plano.sessao} em andamento.</b> ${sess.registros.filter(r=>!r.pulada).length} séries registradas. ${L.diasEntre(new Date(sess.inicio).toISOString(),now)>0?'A sessão começou em outro dia. Antes de retomar, reaqueça ou encerre e recomece sem compensar.':''}</p><div class="banner-acoes"><button class="btn sec" data-acao="encerrarHoje">Encerrar sessão</button></div></div>`;
    if(S.flags.ofertaDescida) return `<div class="banner"><p><b>Retorno após ${fora} dias sem treino.</b> Hoje: até 2 séries, com 3 repetições na reserva. Quer reduzir a dificuldade por quatro sessões?</p><div class="banner-acoes"><button class="btn pri" data-acao="aceitarDescida">Reduzir um nível</button><button class="btn sec" data-acao="recusarDescida">Manter níveis</button></div></div>`;
    if(S.flags.descidaTemporaria>0) return `<div class="banner"><b>Retorno gradual.</b> Até duas séries, RIR 3 e um nível abaixo por mais ${S.flags.descidaTemporaria} sessão(ões).</div>`;
    if(S.flags.reentrada) return `<div class="banner"><b>Retorno após ${fora} dias sem treino.</b> Hoje: até duas séries por exercício, com 3 repetições na reserva.</div>`;
    if(S.flags.moido>0) return `<div class="banner"><b>Recuperação.</b> Até duas séries e RIR 3 por mais ${S.flags.moido} sessão(ões). <button class="btn-link" data-acao="sairRec">Desativar</button></div>`;
    if(fora===0) return `<div class="banner"><b>Recupere-se.</b> Você treinou hoje ou ontem. Planeje o próximo treino para um dia não consecutivo. Não compense faltas.</div>`;
    if(L.testeDevido(S, now))return `<div class="banner">Quer registrar sua evolução? <a href="#/painel">Abrir painel</a></div>`;
    return '';
  }
  function telaHoje(main) {
    const now=agoraISO(); avaliarFaltas(now);
    const sess=S.flags.sessaoEmAndamento;
    const escolhida = /^#\/hoje\/([ABC])$/.exec(location.hash)?.[1];
    const id=escolhida||sess?.plano.sessao||S.proxima, emCurso=sess?.plano.sessao===id;
    const fase=L.fase(S), s=P.sessoes[id], ajustes=S.ajustes;
    const modo = emCurso ? sess.plano.versao : (modoHoje || ((S.flags.moido||S.flags.reentrada)?'expressa':'completa'));
    const plano=emCurso ? sess.plano : L.planoSessao(S,id,modo);
    const dias=L.ultimos28(S,now), n7=L.sessoesNoPeriodo(S,now,7);
    const contagem=L.passos(plano).filter(p=>p.tipo==='serie');
    const minutos=P.versoes[modo].minutos;
    const mapaBlocos={1:'Joelho e puxada',2:'Empurrar e quadril',3:'Acessórios',4:'Core e panturrilhas'};
    const focoABC={A:'O essencial, bem feito.', B:'Controle e força unilateral.', C:'Amplitude com controle.'};
    const pos=P.ordemSessoes.indexOf(id)+1;
    const agenda = new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});
    main.innerHTML=`<div class="page-head"><div><p class="date">${agenda}</p><h1>Treino de hoje<span class="em">.</span></h1><p class="page-intro">Força de corpo inteiro, no seu ritmo.</p></div><button class="perfil-btn" data-acao="perfil">${icon('perfil')}<span>${perfis[ajustes.perfil]}</span>${icon('edit')}</button></div>
      <div class="home-grid"><div class="primary">
        <section class="cycle" aria-label="Escolha seu treino"><div class="card-topo"><h2>Qual treino hoje?</h2><span class="muted">Escolha livre</span></div>
          <div class="cycle-picker" role="group" aria-label="Sessões de corpo inteiro">${P.ordemSessoes.map(k=>`<button data-acao="ver" data-id="${k}" aria-pressed="${id===k}"><b>${k}</b><span>${P.sessoes[k].nome}<small>${k===sess?.plano.sessao?'Em andamento':k===S.proxima?'Sugerido':'Livre'}</small></span></button>`).join('')}</div>
          <p class="mini-txt">${icon('info')} <span>A, B e C são treinos de corpo inteiro. Você pode começar por qualquer um. Faltou? Não precisa compensar.</span></p>
        </section>
        <div class="feature">
          <div class="cover" data-cover="${id}">
            <div class="cover-text">
            <div class="cover-kicker"><span>${emCurso?'Em andamento':id===S.proxima?'Sugestão do ciclo':'Sua escolha'}</span><span class="cover-index">0${pos} / 03</span></div>
            <h2>${s.nome}<span class="em">.</span></h2>
            <p class="cover-sub">${focoABC[id]}</p>
            <div class="specs"><span>${icon('tempo')}${minutos} min</span><span>${icon('bloco')}${contagem.length} séries</span></div>
            </div>
            <span class="cover-foot">${faseNome(plano.fase)} · Corpo inteiro</span><div class="session-stamp" aria-label="Sessão ${id}">${id}</div>
          </div>
          <div class="session-body">
          <div class="section-note"> <strong>${emCurso?'Seu treino ficou salvo':'Escolha a duração'}</strong><span>${emCurso?'Rascunho neste aparelho':'Mesmo núcleo em todas as versões'}</span></div>
          ${emCurso?`<div class="progress-label"><span>${P.versoes[modo].nome}</span><span>Etapa ${sess.idx+1} / ${L.passos(sess.plano).length}</span></div><progress max="${L.passos(sess.plano).length}" value="${sess.idx+1}"></progress>`:
          `<div class="version-picker" role="group" aria-label="Duração da sessão">${Object.entries(P.versoes).map(([k,v])=>`<button data-acao="versao" data-ver="${k}" aria-pressed="${k===modo}"><b>${v.nome}</b><span>${v.minutos} min</span></button>`).join('')}</div>`}
          <button class="btn pri go" data-acao="iniciar" data-id="${id}" data-versao="${modo}">${icon('play')}${emCurso?'Continuar treino '+id:'Iniciar treino '+id}</button>
          <div class="footnote">${icon('info')}<span>Só com o peso do corpo, chão e parede.</span></div>
          </div>
        </div>
        ${bannerHoje(now)}

      </div>
      <aside class="secondary">
        <div class="worklist">
          <p class="eyebrow numero">SESSÃO ${id} / ROTEIRO</p><div class="card-topo"><h2>Blocos do treino ${id}</h2><span class="muted">${plano.blocos.length} blocos</span></div>
          <p class="mini-txt">${focos[plano.enfase]||focos.equilibrio} · RIR ${esc(plano.rir)} · Toque para ver os exercícios</p>
          ${plano.blocos.map((b,i)=>`<details class="lift"><summary><span class="block-index" aria-hidden="true">0${b.n}</span><span><b>${mapaBlocos[b.n]}</b><small>${contagem.filter(p=>p.bloco===b.n).length} séries · ${b.itens.length} exercícios</small></span><i aria-hidden="true"></i></summary>
            <ul>${b.itens.map(e=>{const n=L.infoNivel(S,e);return `<li><b>${esc(curto(e))}</b><span>${b.extras?.includes(e)?1:b.series} × ${faixaTxt(n.faixa,n.medida)}${n.porLado?' por lado':''}</span><small>N${n.nivel} · ${esc(n.nomeNivel)}</small><button type="button" class="btn-chip inline-demo" data-acao="demo" data-id="${e}" data-n="${n.nivel}" aria-label="Como fazer ${esc(curto(e))}">${icon('play')} Como fazer</button></li>`}).join('')}</ul></details>`).join('')}
          <div class="workfoot"><a href="#/niveis">Ajustar níveis</a><button class="quiet" data-acao="moido">Recuperação</button></div>
        </div>
        <a class="biblioteca-cta" href="#/biblioteca"><span class="library-glyph">${icon('play')}</span><span><b>Biblioteca de exercícios</b><small>Demonstrações, níveis e dicas práticas</small></span><i aria-hidden="true">↗</i></a>
        <div class="calendar"><div class="card-topo"><h2>Últimos 28 dias</h2><a href="#/painel">Painel</a></div>
        <div class="days" role="img" aria-label="${dias.filter(d=>d.versao).length} dias com treino em 28 dias">${dias.map(d=>`<i class="dia ${d.versao||''}" title="${new Date(d.t).toLocaleDateString('pt-BR',{timeZone:'UTC'})}${d.versao?' · '+d.versao:''}"></i>`).join('')}</div>
        <div class="totals"><div><b>${n7}</b><span>Nos últimos 7 dias</span></div><div><b>${S.sessoesConcluidas}</b><span>Treinos concluídos</span></div></div></div>
      </aside></div>`;

    const refresh=()=>{const y=scrollY;telaHoje(main);scrollTo(0,y)};
    acoes(main,{
      demo:b=>abrirCoach(b.dataset.id,+b.dataset.n),
      versao:b=>{modoHoje=b.dataset.ver;refresh()},
      ver:b=>{ir('hoje/'+b.dataset.id);},
      iniciar:b=>emCurso?ir('treino'):iniciar(id,b.dataset.versao), perfil:editarPerfil,
      encerrarHoje:()=>encerrarSessao(),
      aceitarDescida:()=>{S.flags.descidaTemporaria=4;S.flags.ofertaDescida=null;salvar();render()},
      recusarDescida:()=>{S.flags.ofertaDescida=null;salvar();render()},
      sairRec:()=>{S.flags.moido=0;modoHoje=null;salvar();render()},
      moido:async()=>{if(await dialogo({titulo:'Recuperação',texto:P.guia.find(x=>x.titulo==='Sinais de excesso').texto,botoes:[{rotulo:'Ativar por 3 sessões',valor:'sim'},{rotulo:'Voltar',classe:'sec'}]})){S.flags.moido=3;modoHoje='expressa';salvar();render()}}
    });
  }

  async function iniciar(id,versao) {
    if (!P.ordemSessoes.includes(id) || !Object.hasOwn(P.versoes,versao)) return;
    FX.desbloquear();
    if(!S.onboarding) {
      const aviso=await dialogo({titulo:"Antes de começar",texto:P.guia.find(x=>x.titulo==='Segurança').texto,html:`<p>Comece no seu nível, sem buscar falha. ${esc(dicas[S.ajustes.perfil])}</p>`,botoes:[{rotulo:"Entendi, iniciar",valor:"sim"},{rotulo:"Ajustar níveis",valor:"nivel",classe:"sec"},{rotulo:"Voltar",classe:"sec"}]});
      if(aviso==="nivel") return ir('niveis');
      if(!aviso) return;
      S.onboarding=true; salvar();
    }
    if(S.flags.ofertaDescida){toast('Escolha como retomar no aviso de retorno.');$('.banner')?.scrollIntoView({block:'center'});return;}
    if (S.flags.sessaoEmAndamento) {
      const aberta=S.flags.sessaoEmAndamento, anterior=aberta.plano.sessao;
      if (anterior===id) return ir('treino');
      const temSeries=aberta.registros.length>0;
      const r = await dialogo({titulo:'O treino '+anterior+' está em andamento',texto:temSeries?'Você já registrou séries. Revise e salve o treino anterior antes de iniciar outro.':'Nenhuma série registrada. Quer trocar de treino?',botoes:[
        {rotulo:temSeries?'Revisar e salvar '+anterior:'Trocar para '+id,valor:'trocar'},
        {rotulo:'Continuar treino '+anterior,valor:'continuar',classe:'sec'},
        {rotulo:'Cancelar',classe:'sec'}]});
      if (r==='continuar') return ir('treino');
      if (r!=='trocar') return;
      if (temSeries) return encerrarSessao();
    }
    if (L.treinouHoje(S, agoraISO())) {
      await dialogo({titulo:'Treino já registrado hoje',texto:'Você já concluiu um treino hoje. Não precisa compensar faltas; na volta, escolha qualquer sessão.',botoes:[{rotulo:'Voltar'}]});return;
    } else if (L.avaliarFaltas(S,agoraISO()).dias===0) {
      if(!await dialogo({titulo:'Você treinou ontem',texto:'Se puder, prefira um dia de recuperação entre sessões. Avalie se está com disposição e sem dor.',botoes:[{rotulo:'Voltar',classe:'sec'},{rotulo:'Continuar',valor:1}]}))return;
    }
    S.flags.sessaoEmAndamento = {
      plano: L.planoSessao(S, id, versao), idx: 0, registros: [], inicio: Date.now(),
      pular: {}, dorEx: {}, descanso: null, anunciado: -1, faiscaSim: false
    };
    salvar();
    ir("treino");
  }

  /* =====================================================================
     TREINO
     ===================================================================== */
  function ajustarIdx(sess, passos, i) {
    while (i < passos.length - 1 && passos[i].tipo === "serie" && sess.pular[passos[i].ex]) i++;
    return Math.min(i, passos.length - 1);
  }

  function rotuloPasso(p) {
    if (!p) return "";
    if (p.tipo === "aquec") return "Aquecimento";
    if (p.tipo === "serie") return `Bloco ${p.bloco} · ${curto(p.ex)} · série ${p.serie}/${p.de}`;
    if (p.tipo === "faisca") return `Faísca — ${P.faisca[p.id].nome}`;
    if (p.tipo === "selo") return "Selo";
    return "Resumo";
  }

  function avancar(sess, passos, de) {
    sess.idx = ajustarIdx(sess, passos, de + 1);
    salvar();
    transicao(render);
  }

  function telaTreino(main) {
    const sess = S.flags.sessaoEmAndamento;
    if (!sess) {
      main.innerHTML = `<section class="vazio"><h1>Nenhuma sessão aberta</h1><p>Escolha a versão do dia na tela Hoje.</p><a class="btn pri" href="#/hoje">Ir para Hoje</a></section>`;
      return;
    }
    FX.manterAcesa(true);
    const passos = L.passos(sess.plano);
    sess.idx = ajustarIdx(sess, passos, sess.idx);
    const p = passos[sess.idx];
    const pct = Math.round((sess.idx / (passos.length - 1)) * 100);
    const topo = `<header class="treino-topo">
        <button class="btn-icone" data-acao="sair" aria-label="Sair do treino">✕</button>
        <div class="treino-titulo"><strong>Sessão ${sess.plano.sessao} · ${esc(P.versoes[sess.plano.versao].nome)}</strong><span>${esc(rotuloPasso(p))}</span></div>
        <span class="cron" id="cron" aria-label="Tempo de sessão">00:00</span></header>
      <div class="barra" role="progressbar" aria-label="Progresso da sessão" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>`;
    const mapa = { sair: () => sairTreino(sess, passos) };
    if (sess.descanso && sess.descanso.ate > Date.now() && p.tipo !== "resumo") passoDescanso(main, sess, passos, p, topo, mapa);
    else {
      if (sess.descanso) { sess.descanso = null; salvar(); }
      const fn = { aquec: passoAquec, serie: passoSerie, faisca: passoFaisca, selo: passoSelo, resumo: passoResumo }[p.tipo];
      fn(main, sess, passos, p, topo, mapa);
    }
    acoes(main, mapa);
    const cron = $("#cron");
    const tick = () => { if (cron) cron.textContent = fmtTempo((Date.now() - sess.inicio) / 1000); };
    tick(); intervalo(tick, 1000);
  }

  async function sairTreino(sess, passos) {
    const r = await dialogo({
      titulo: "Sair do treino?", texto: "Seu progresso desta sessão fica salvo.",
      botoes: [{ rotulo: "Continuar depois", valor: "depois", classe: "sec" }, { rotulo: "Encerrar agora", valor: "fim", classe: "perigo" }, { rotulo: "Voltar ao treino", valor: null }]
    });
    if (r === "depois") ir("hoje");
    else if (r === "fim") encerrarSessao(passos);
  }

  async function encerrarSessao(passosOpc) {
    const sess = S.flags.sessaoEmAndamento;
    if (!sess) return;
    const passos = passosOpc || L.passos(sess.plano);
    if (sess.registros.length) {
      sess.idx = passos.length - 1; sess.descanso = null; salvar();
      ir("treino");
    } else {
      const r = await dialogo({ titulo: "Descartar a sessão?", texto: "Não há séries registradas. Sua sugestão de treino não muda.", botoes: [{ rotulo: "Descartar", valor: "sim", classe: "perigo" }, { rotulo: "Cancelar", valor: null, classe: "sec" }] });
      if (r) { S.flags.sessaoEmAndamento = null; salvar(); ir("hoje"); }
    }
  }

  /* --- Aquecimento --- */
  function passoAquec(main, sess, passos, p, topo, mapa) {
    main.innerHTML = topo + `<section class="passo">
      <p class="eyebrow">Aquecimento</p><h1>Prepare o movimento</h1>
      <ol class="check">${p.itens.map((ix) => { const it = P.aquecimento[ix]; return `<li><label><input type="checkbox"><span>${esc(it.t)}</span></label>${it.seg ? `<button class="btn-chip" data-acao="mini" data-seg="${it.seg}">${it.seg} s ▶</button>` : ""}</li>`; }).join("")}</ol>
      <button class="btn pri grande" data-acao="prox">Começar os blocos</button></section>`;
    mapa.prox = () => avancar(sess, passos, sess.idx);
    mapa.mini = (b) => miniTimer(b, +b.dataset.seg);
    FX.falar("Aquecimento. Só para ligar o corpo.");
  }

  function miniTimer(btn, seg) {
    if (btn._id) return;
    const fim = Date.now() + seg * 1000;
    FX.bipe(660, 0.1);
    btn._id = intervalo(() => {
      const r = Math.max(0, Math.ceil((fim - Date.now()) / 1000));
      btn.textContent = r + " s";
      if (r === 0) { clearInterval(btn._id); btn._id = null; btn.textContent = "✓"; FX.fimDescanso(); const cb = btn.closest("li") && btn.closest("li").querySelector("input"); if (cb) cb.checked = true; }
    }, 200);
  }

  /* ---------- Biblioteca e guia técnico ---------- */
  const tecnico = (id,n) => window.LASER_TECNICA?.get(id,n) || null;
  const fichaTecnica = (id, n, compacta=false) => {
    const d = L.exDados(id), t=tecnico(id,n);
    const passos=t?.passos?.filter(Boolean)||[];
    const ajuste = t?.nivel || d.niveis[n-1]?.nome;
    return `<div class="ficha-tecnica">
      ${ajuste?`<div class="level-cue"><small>NÍVEL ${n} · AJUSTE DE TÉCNICA</small><p>${esc(ajuste)}</p></div>`:''}
      ${t?.preparo?`<div class="prep-cue"><b>Prepare</b><p>${esc(t.preparo)}</p></div>`:''}
      ${passos.length?`<ol class="cue-list">${passos.map((p,i)=>`<li><span>0${i+1}</span><p>${esc(p)}</p></li>`).join('')}</ol>`:`<p>${esc(d.como)}</p>`}
      ${compacta?'':`<div class="cue-notes"><p><b>Evite</b> ${esc(t?.evite||d.erros)}</p>${t?.facilite?`<p><b>Para facilitar</b> ${esc(t.facilite)}</p>`:''}${t?.alerta?`<p class="cuidado"><b>Cuidados</b> ${esc(t.alerta)}</p>`:''}${d.cuidado&&d.cuidado!==t?.alerta?`<p class="cuidado">${esc(d.cuidado)}</p>`:''}</div>`}
    </div>`;
  };
  function playerHTML(id, fase=false) {
    return `<section class="player" aria-label="Demonstração de ${esc(curto(id))}">
      <div class="player-stage"><span class="player-format">ILUSTRAÇÃO DE TÉCNICA</span><span class="player-angle">01 · VISTA TÉCNICA</span><div data-player-fig class="player-figure fig" aria-hidden="true"></div></div>
      <div class="player-controls">
        <button type="button" data-player-play class="play-control" aria-pressed="false">${icon('play')} <span>Reproduzir</span></button>
        <label class="sr" for="${fase?'barraTreino':'barraGuia'}">Posição na demonstração</label><input id="${fase?'barraTreino':'barraGuia'}" type="range" min="0" max="100" value="0" data-player-seek>
        <label class="sr" for="${fase?'velTreino':'velGuia'}">Velocidade</label><select id="${fase?'velTreino':'velGuia'}" data-player-speed><option value="0.5">0,5×</option><option value="1" selected>1×</option></select>
      </div>
      <div class="player-footer"><span data-player-phase>Posição inicial</span><span>${fase?'Animação didática':'Padrão de movimento'}</span></div>
    </section>`;
  }
  let jogadorTreino=null, jogadorCoach=null;
  function limparPlayer() { jogadorTreino?.destroy(); jogadorTreino=null; }
  function ligarPlayer(moldura,id,n,op={}) {
    const fig=$('[data-player-fig]',moldura), play=$('[data-player-play]',moldura), seek=$('[data-player-seek]',moldura), speed=$('[data-player-speed]',moldura), fase=$('[data-player-phase]',moldura);
    const reduz=reduzMov()||!S.ajustes.animar;
    let playing=false;
    const tick = x => {
      if(Number.isFinite(x.fracao)) seek.value=String(Math.round(100*x.fracao));
      fase.textContent=x.rotulo||'Posição inicial';
      if(typeof x.paused==='boolean'&&x.paused===playing){playing=!x.paused;atualizar()}
    };
    const atualizar=()=>{play.setAttribute('aria-pressed',String(playing));play.innerHTML=playing?'<span aria-hidden="true">❚❚</span> <span>Pausar</span>':`${icon('play')} <span>Reproduzir</span>`;};
    if(!FIG.demonstrar){
      const toy=FIG.montar(fig,FIG.chave(id,n));if(toy.def)toy.desenhar(toy.pb);FIG.parar(fig);
      play.hidden=true; speed.hidden=true; seek.hidden=true; fase.textContent='Posição de referência';
      return {destroy(){FIG.parar(fig)}};
    }
    // Respeita a preferência de movimento e mantém a demonstração parada ao abrir.
    const api=FIG.demonstrar(fig,{id,nivel:n,paused:true,reduced:reduz,onTick:tick,onFase:(i,rotulo,tipo)=>{if(playing)op.onFase?.(tipo)}});
    if(!api||!api.total){play.hidden=true;seek.hidden=true;speed.hidden=true;return api||{destroy(){}};}
    play.onclick=()=>{if(playing){playing=false;api.pause()}else{playing=true;api.play()}atualizar()};
    seek.oninput=()=>api.seek(Number(seek.value)/100);
    speed.onchange=()=>api.speed(Number(speed.value));
    return api;
  }
  function fecharCoach() {
    const dlg=$('#coachDlg');
    jogadorCoach?.destroy(); jogadorCoach=null;
    if(dlg?.open)dlg.close();
  }
  function abrirCoach(id,n) {
    const d=L.exDados(id);
    if(!d?.niveis?.length)return;
    const dlg=$('#coachDlg');
    const nivel=Math.max(1,Math.min(d.niveis.length,Number(n)||1));
    const carregarNivel=valor=>{
      jogadorCoach?.destroy(); jogadorCoach=null;
      const nk=Math.max(1,Math.min(d.niveis.length,Number(valor)||1));
      $('.coach-player',dlg).innerHTML=playerHTML(id);
      $('.coach-text',dlg).innerHTML=fichaTecnica(id,nk);
      jogadorCoach=ligarPlayer($('.coach-player',dlg),id,nk);
    };
    dlg.innerHTML=`<div class="coach-shell">
      <header class="coach-head"><div><p class="eyebrow">Guia de execução · ${esc(d.slot)}</p><h2 id="tituloCoach">${esc(d.nome)}</h2></div><form method="dialog"><button class="btn-icone" autofocus aria-label="Fechar demonstração">✕</button></form></header>
      <div class="coach-layout"><div><div class="coach-player"></div>
      <p class="coach-caption">A ilustração mostra o padrão. Use as instruções para os detalhes desta variação.</p>
      <label class="campo coach-level"><span>Variação</span><select id="coachNivel">${d.niveis.map((x,i)=>`<option value="${i+1}" ${i+1===nivel?'selected':''}>N${i+1} · ${esc(x.nome)}</option>`).join('')}</select></label></div>
      <div class="coach-text"></div></div></div>`;
    $('#coachNivel',dlg).onchange=e=>carregarNivel(e.target.value);
    dlg.onclose=()=>{if(!dlg.open){jogadorCoach?.destroy();jogadorCoach=null;}};
    dlg.showModal();
    carregarNivel(nivel);
  }
  function telaBiblioteca(main) {
    const ids=Object.entries(P.exercicios).filter(([,x])=>!x.legado).map(([id])=>id);
    main.innerHTML=`<section class="library-head"><p class="eyebrow numero">Guia de movimento</p><div><h1>Biblioteca<span class="em">.</span></h1><a class="btn sec" href="#/niveis">Meus níveis ↗</a></div><p>Veja o movimento, escolha uma variação e leia os pontos de atenção antes de treinar.</p></section>
      <section class="library-browser" aria-label="Encontrar exercícios"><div class="library-search"><label for="buscarEx">Buscar exercício</label><input type="search" id="buscarEx" placeholder="Ex.: agachamento ou puxar" autocomplete="off"></div><div class="filters" role="group" aria-label="Padrão de movimento">${['Todos',...ORDEM_SLOTS].map(x=>`<button class="btn-chip" data-acao="filtro" data-slot="${esc(x)}" aria-pressed="${x==='Todos'}">${esc(x)}</button>`).join('')}</div><p class="mini-txt" id="numAchados" role="status"></p></section><section id="libraryGrid" class="library-grid" aria-label="Exercícios disponíveis"></section>`;
    let slot='Todos';
    const simple=x=>x.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    const renderLista=()=>{
      const busca=simple($('#buscarEx').value.trim());
      const resultado=ids.filter(id=>{const d=L.exDados(id);return (slot==='Todos'||d.slot===slot)&&simple(d.nome+' '+d.slot+' '+(d.musculos||'')).includes(busca)});
      $('#numAchados').textContent=resultado.length===1?'1 exercício':resultado.length+' exercícios';
      $('#libraryGrid').innerHTML=resultado.length?resultado.map(id=>{
        const n=L.infoNivel(S,id),d=n.dados;return `<article class="exercise-card"><div class="exercise-art"><span class="badge">${esc(d.slot)}</span><div class="fig" data-cardfig="${id}" aria-hidden="true"></div></div><div class="exercise-name"><h2>${esc(d.nome)}</h2><p>N${n.nivelSalvo} · ${esc(d.niveis[n.nivelSalvo-1].nome)}</p><button class="btn sec" data-acao="demo" data-id="${id}" data-n="${n.nivelSalvo}">${icon('play')} Como fazer<span class="sr"> ${esc(curto(id))}</span></button></div></article>`;
      }).join(''):'<p class="vazio">Nenhum resultado. Tente outro termo ou escolha Todos.</p>';
      $$('[data-cardfig]',main).forEach(el=>{const id=el.dataset.cardfig;const f=FIG.montar(el,FIG.chave(id,L.infoNivel(S,id).nivelSalvo),{paused:true});if(f.def)f.desenhar(f.pb);FIG.parar(el);});
    };
    $('#buscarEx').oninput=renderLista;
    acoes(main,{filtro:b=>{slot=b.dataset.slot;$$('[data-acao=filtro]',main).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));renderLista()},demo:b=>abrirCoach(b.dataset.id,+b.dataset.n)});
    renderLista();
  }

  /* --- Série --- */
  function falarSerie(info, p) {
    const f = info.faixa;
    const alvo = f ? `${f[0]} a ${f[1]} ${info.medida === "seg" ? "segundos" : "repetições"}` : "";
    FX.falar(`${curto(p.ex)}. Nível ${info.nivel}. ${info.nomeNivel}. ${alvo}${info.porLado ? ", por lado" : ""}. Série ${p.serie} de ${p.de}.`);
  }

  function passoSerie(main, sess, passos, p, topo, mapa) {
    const info = L.infoNivel(S, p.ex), d = info.dados;
    const ult = L.ultimoValor(S, p.ex, p.serie);
    const ultV = ult && ult.nivel === info.nivel ? ult.valor : null;
    const primeira = sess.registros.find((r) => r.ex === p.ex && r.serie === 1);
    const mecanica = info.faixa && primeira && Number(primeira.valor) < info.faixa[0];
    const bloco = sess.plano.blocos.find((b) => b.n === p.bloco);
    const rir = info.medida==='seg'?'Com controle':'RIR '+sess.plano.rir;
    const valor0 = sess.rascunho?.idx === sess.idx ? sess.rascunho.valor : (ultV != null ? ultV : (info.faixa ? info.faixa[0] : 1));
    const rir0 = sess.rascunho?.idx === sess.idx ? sess.rascunho.rir : '';
    const metro = sess.metro != null ? sess.metro : !!S.ajustes.cadencia;
    let entrada = "";
    if (info.medida === "reps") {
      entrada = `<div class="stepper"><button type="button" data-acao="menos" aria-label="Menos uma">−</button>
        <input id="val" type="number" inputmode="numeric" min="0" max="300" value="${esc(valor0)}" aria-label="Repetições feitas">
        <button type="button" data-acao="mais" aria-label="Mais uma">+</button></div><p class="dica">repetições${info.porLado ? " por lado" : ""} — toque em −/+ ou digite</p>`;
    } else if (info.medida === "seg") {
      entrada = `<div class="stepper"><button type="button" data-acao="menos" aria-label="Menos um segundo">−</button>
        <input id="val" type="number" inputmode="numeric" min="0" max="600" value="${esc(valor0)}" aria-label="Segundos sustentados">
        <button type="button" data-acao="mais" aria-label="Mais um segundo">+</button></div>
        <button type="button" class="btn sec" data-acao="crono" id="btnCrono">▶ Cronometrar</button><p class="dica">segundos${info.porLado ? " por lado" : ""}</p>`;
    } else {
      entrada = `<button type="button" class="btn sec" data-acao="guiarPescoco" id="btnGuia">▶ Guiar 4 × 10 s</button><p class="dica">Frente, trás, direita, esquerda — 10 s cada.</p>`;
    }
    main.innerHTML = topo + `<section class="serie">
      <header class="series-head">
        <p class="eyebrow numero">Bloco ${p.bloco}  /  Série ${p.serie} de ${p.de}</p>
        <h1>${esc(d.nome)}<span class="em">.</span></h1>
        <p class="nivel"><b>N${info.nivel}/${info.total}</b> ${esc(info.nomeNivel)}${info.porLado ? ' <em>por lado</em>' : ""}</p>
        <div class="par" aria-label="Exercícios deste bloco">${bloco.itens.map((id) => `<span class="${id === p.ex ? "on" : ""}">${esc(curto(id))}</span>`).join('<i aria-hidden="true">⇄</i>')}</div>
      </header>
      <div class="series-grid">
       <div class="series-coach">
        ${playerHTML(p.ex,true)}
        <div class="coach-tools"><button type="button" class="btn-chip metro" data-acao="metro" aria-pressed="${metro}">♪ Metrônomo ${metro ? "ligado" : "desligado"}</button><button type="button" class="btn-chip" data-acao="demoDetalhes">Guia completo ↗</button></div>
        ${tecnico(p.ex,info.nivel)?.nivel?`<p class="quick-cue"><b>Ajuste do nível:</b> ${esc(tecnico(p.ex,info.nivel).nivel)}</p>`:''}<details class="como"><summary>Dicas desta variação</summary>${fichaTecnica(p.ex,info.nivel,true)}</details>
       </div>
       <div class="series-record">
        <div class="record-head"><p class="eyebrow numero">Diário de força</p><h2>Registrar série</h2></div>
      <dl class="alvo"><div><dt>Alvo</dt><dd>${faixaTxt(info.faixa, info.medida)}</dd></div><div><dt>Parar com</dt><dd>${esc(rir)}</dd></div><div><dt>Última vez</dt><dd>${ultV != null ? esc(ultV) : "—"}</dd></div></dl>
      ${info.intens ? `<p class="aviso">Intensificador: ${esc(P.intensificadores[info.intens])}</p>` : ""}
      ${info.temporario ? `<p class="aviso">Descida temporária: usando N${info.nivel} (seu nível é N${info.nivelSalvo}).</p>` : ""}
      ${mecanica ? `<p class="aviso forte">${esc(P.regras.serieMecanica)}</p>` : ""}
      <div class="entrada">${entrada}</div>
      ${info.medida==='reps'?`<div class="rir-entry"><label for="rir">Quantas repetições sobraram?</label><select id="rir"><option value="">Não sei · opcional</option>${[0,1,2,3,4].map(x=>`<option value="${x}" ${String(rir0)===String(x)?'selected':''}>${x===4?'4+':x} RIR${x===0?' · sem reserva':''}</option>`).join('')}</select></div><p class="mini-txt">Registre a reserva para habilitar a progressão. Não precisa chegar à falha.</p>`:'<p class="mini-txt">Interrompa antes de perder a posição. Respire sem prender o ar.</p>'}
        ${d.cuidado?`<p class="cuidado">${esc(d.cuidado)}</p>`:''}
      <div class="botoes"><button type="button" class="btn sec" data-acao="dor" aria-pressed="${!!sess.dorEx[p.ex]}">Dor articular</button>
        <button type="button" class="btn pri grande" data-acao="feita">Série feita ✓</button></div>
      <p class="atalho">Teclado: Enter = série feita · ↑↓ = ajustar</p>
       </div>
      </div>
    </section>`;
    jogadorTreino=ligarPlayer($(".series-coach"),p.ex,info.nivel,{onFase:tipo=>{if (sess.metro != null ? sess.metro : S.ajustes.cadencia) FX.fase(tipo);}});
    mapa.demoDetalhes=()=>{jogadorTreino?.pause();abrirCoach(p.ex,info.nivel);};
    if (sess.anunciado !== sess.idx) { sess.anunciado = sess.idx; salvar(); falarSerie(info, p); }

    const inp = $("#val");
    const draft=()=>{sess.rascunho={idx:sess.idx,valor:inp?.value??1,rir:$('#rir')?.value??''};salvar()};
    if(inp) inp.oninput=draft; if($('#rir')) $('#rir').onchange=draft;
    const ajusta = (dv) => { if (inp) { inp.value = Math.min(+inp.max, Math.max(0, (Number(inp.value) || 0) + dv)); draft(); FX.vibrar(8); } };
    mapa.menos = () => ajusta(-1);
    mapa.mais = () => ajusta(1);
    mapa.metro = (b) => { sess.metro = !(sess.metro != null ? sess.metro : S.ajustes.cadencia); salvar(); b.setAttribute("aria-pressed", sess.metro); b.textContent = `♪ Metrônomo ${sess.metro ? "ligado" : "desligado"}`; };
    mapa.crono = (b) => cronometro(b, inp, info);
    mapa.guiarPescoco = (b) => guiaPescoco(b);
    mapa.dor = async (b) => {
      if (sess.dorEx[p.ex]) { sess.dorEx[p.ex] = false; salvar(); b.setAttribute("aria-pressed", "false"); return; }
      const r = await dialogo({
        titulo: "Dor articular registrada",
        texto: "Interrompa o movimento. O app vai pular suas séries restantes. Se a dor persistir, for intensa ou houver inchaço, procure avaliação.",
        botoes: [{ rotulo: "Pular o restante dele hoje", valor: "pular", classe: "perigo" }, { rotulo: "Cancelar", valor: null, classe: "sec" }]
      });
      if (!r) return;
      sess.dorEx[p.ex] = true;
      if (r === "pular") {
        sess.registros.push({ ex: p.ex, nivel: info.nivel, serie: p.serie, valor: 0, medida: info.medida, dor: true, pulada: true });
        sess.pular[p.ex] = true;
        return concluirSerie(sess, passos, info, true);
      }
      salvar(); b.setAttribute("aria-pressed", "true");
    };
    mapa.feita = () => {
      if(sess.registros.some(r=>r.ex===p.ex&&r.serie===p.serie))return;
      const v = info.medida === "feito" ? 1 : Math.max(0, Number(inp && inp.value) || 0);
      if(v<=0||!Number.isInteger(v)||(inp&&v>+inp.max)) { toast('Registre uma quantidade inteira e positiva dentro do limite.'); return; }
      const rirReal=$('#rir')?.value;
      sess.registros.push({ ex: p.ex, nivel: info.nivel, serie: p.serie, valor: v, medida: info.medida, rir: rirReal!==undefined&&rirReal!==''?Number(rirReal):null, dor: !!sess.dorEx[p.ex] });
      concluirSerie(sess, passos, info, false);
    };
    teclado = (e) => {
      if (e.target.closest("dialog,select,summary,a,input[type=range]") || e.repeat) return;
      if (e.key === "Enter" && !e.target.closest("button")) { e.preventDefault(); mapa.feita(); }
      else if (e.key === "ArrowUp" && inp) { e.preventDefault(); ajusta(1); }
      else if (e.key === "ArrowDown" && inp) { e.preventDefault(); ajusta(-1); }
    };
  }
  let teclado = null;
  document.addEventListener("keydown", (e) => { if (document.body.dataset.rota === "treino" && teclado && $(".serie")) teclado(e); });

  function concluirSerie(sess, passos, info, pulou) {
    sess.rascunho=null; FX.vibrar(30);
    const prox = ajustarIdx(sess, passos, sess.idx + 1);
    sess.idx = prox;
    if (!pulou && passos[prox].tipo !== "resumo") {
      const dur = info.pesado ? S.ajustes.descansoPesadoSeg : S.ajustes.descansoSeg;
      sess.descanso = { ate: Date.now() + dur * 1000, total: dur };
    }
    salvar();
    if (pulou) toast("Movimento interrompido. Não insista com dor.");
    transicao(render);
  }

  function cronometro(btn, inp, info) {
    if (btn._id) {
      clearInterval(btn._id); btn._id = null;
      btn.textContent = "▶ Cronometrar"; FX.bipe(523, 0.12); return;
    }
    const ini = Date.now(); let avisado = 0;
    btn.textContent = "■ Parar"; FX.bipe(784, 0.1);
    btn._id = intervalo(() => {
      const s = Math.floor((Date.now() - ini) / 1000);
      inp.value = s;
      if (info.faixa && s >= info.faixa[0] && avisado < 1) { avisado = 1; FX.bipe(880, 0.12); }
      if (info.faixa && s >= info.faixa[1] && avisado < 2) { avisado = 2; FX.fimDescanso(); FX.falar("Topo da faixa!"); }
    }, 200);
  }

  function guiaPescoco(btn) {
    if (btn._id) return;
    const dirs = ["Frente", "Trás", "Direita", "Esquerda"];
    let k = 0, fim = Date.now() + 10000;
    FX.falar(dirs[0]);
    btn._id = intervalo(() => {
      const r = Math.max(0, Math.ceil((fim - Date.now()) / 1000));
      btn.textContent = `${dirs[k]} · ${r} s`;
      if (r === 0) {
        k++;
        if (k >= dirs.length) { clearInterval(btn._id); btn._id = null; btn.textContent = "✓ Concluído"; FX.fimDescanso(); return; }
        fim = Date.now() + 10000; FX.bipe(660, 0.1); FX.falar(dirs[k]);
      }
    }, 200);
  }

  /* --- Descanso --- */
  function passoDescanso(main, sess, passos, p, topo, mapa) {
    let html = `<h2>${esc(rotuloPasso(p))}</h2>`, info = null;
    if (p.tipo === "serie") {
      info = L.infoNivel(S, p.ex);
      html = `<h2>${esc(exNome(p.ex))}</h2><p>N${info.nivel} — ${esc(info.nomeNivel)} · série ${p.serie} de ${p.de} · alvo ${faixaTxt(info.faixa, info.medida)}</p><div class="fig mini" id="figProx"></div>`;
    }
    main.innerHTML = topo + `<section class="descanso">
      <p class="eyebrow">Descanso</p>
      <div class="anel" id="anel" role="timer" aria-live="off"><output id="restam">--</output><span>segundos</span></div>
      <div class="acoes-linha"><button class="btn sec" data-acao="mais15">+15 s</button><button class="btn pri" data-acao="pularDesc">Pular descanso</button></div>
      <div class="prox"><p class="eyebrow">A seguir</p>${html}</div>
      <p class="dica">No par, um músculo descansa enquanto o outro trabalha. Respire fundo.</p></section>`;
    if (info) FIG.montar($("#figProx"), FIG.chave(p.ex, info.nivel));
    const anel = $("#anel"), out = $("#restam");
    let ultimo = -1;
    const fim = () => {
      sess.descanso = null; salvar();
      FX.fimDescanso();
      if (p.tipo === "serie") FX.falar("Vai! " + curto(p.ex));
      transicao(render);
    };
    const tick = () => {
      if (!sess.descanso) return;
      const rest = Math.max(0, Math.ceil((sess.descanso.ate - Date.now()) / 1000));
      out.textContent = rest;
      anel.style.setProperty("--p", Math.max(0, (sess.descanso.ate - Date.now()) / (sess.descanso.total * 1000)));
      if (rest !== ultimo && rest > 0 && rest <= 3) FX.contagem();
      ultimo = rest;
      if (rest === 0) fim();
    };
    tick(); intervalo(tick, 200);
    mapa.mais15 = () => { sess.descanso.ate += 15000; sess.descanso.total += 15; salvar(); tick(); };
    mapa.pularDesc = () => { sess.descanso = null; salvar(); transicao(render); };
  }

  /* --- Roteiro guiado (Faísca e Selo) --- */
  function roteiro(box, itens, aoFim) {
    let j = -1, fimItem = 0, ultimo = -1;
    const desenha = () => {
      box.innerHTML = `<ol class="roteiro">${itens.map((it, k) => `<li class="${k < j ? "feito" : k === j ? "atual" : ""}"><span>${esc(it.t)}</span>${it.seg ? `<em>${it.seg} s</em>` : ""}</li>`).join("")}</ol>
        <div class="roteiro-ctrl">${j < 0 ? `<button class="btn pri grande" data-r="ini">▶ Iniciar</button>`
          : itens[j] && itens[j].seg ? `<div class="contagem"><output id="rCont">${itens[j].seg}</output><span>s</span></div><button class="btn sec" data-r="pula">Pular este</button>`
          : `<button class="btn pri grande" data-r="ok">Feito ✓</button>`}</div>`;
    };
    const proximo = () => {
      j++;
      if (j >= itens.length) { aoFim(); return; }
      const it = itens[j];
      FX.falar(it.t);
      if (it.seg) { fimItem = Date.now() + it.seg * 1000; ultimo = -1; FX.bipe(784, 0.1); }
      desenha();
    };
    box.onclick = (e) => {
      const b = e.target.closest("[data-r]");
      if (!b) return;
      if (b.dataset.r === "ini") FX.desbloquear();
      proximo();
    };
    intervalo(() => {
      const it = itens[j];
      if (!it || !it.seg) return;
      const r = Math.max(0, Math.ceil((fimItem - Date.now()) / 1000));
      const o = $("#rCont", box);
      if (o) o.textContent = r;
      if (r !== ultimo && r > 0 && r <= 3) FX.contagem();
      ultimo = r;
      if (r === 0) { FX.fimDescanso(); proximo(); }
    }, 200);
    desenha();
  }

  function expandir(lista) {
    const out = [];
    lista.forEach((it) => {
      if (it.porLado) { out.push({ t: it.t + " — lado 1", seg: it.seg }); out.push({ t: it.t + " — lado 2", seg: it.seg }); }
      else out.push(it);
    });
    return out;
  }

  function passoFaisca(main, sess, passos, p, topo, mapa) {
    const f = P.faisca[p.id];
    if (p.opcional && !sess.faiscaSim) {
      main.innerHTML = topo + `<section class="passo"><p class="eyebrow">Opcional</p><h1>Fazer a Faísca hoje?</h1>
        <p>${esc(f.nome)} — 3 a 4 minutos de condicionamento. Só faça se estiver confortável e recuperado.</p>
        <div class="acoes-linha"><button class="btn pri" data-acao="sim">Fazer a Faísca</button><button class="btn sec" data-acao="nao">Pular</button></div></section>`;
      mapa.sim = () => { sess.faiscaSim = true; salvar(); render(); };
      mapa.nao = () => avancar(sess, passos, sess.idx);
      return;
    }
    main.innerHTML = topo + `<section class="passo">
      <p class="eyebrow">Faísca · condicionamento</p><h1>${esc(f.nome)}</h1>
      <p class="sub">Esforço: ${esc(f.esforco)}</p>
      ${sess.plano.fase === "adaptacao" ? `<p class="aviso">${esc(P.faisca.fase1)}</p>` : ""}
      ${f.alternativa ? `<p class="mini-txt">${esc(f.alternativa)}</p>` : ""}
      <div class="fig" id="fig"></div>
      <div id="rot"></div>
      <button class="btn sec" data-acao="prox">Concluir Faísca</button></section>`;
    FIG.montar($("#fig"), FIG.chave("faisca" + p.id));
    roteiro($("#rot"), f.passos, () => { FX.falar("Faísca concluída."); avancar(sess, passos, sess.idx); });
    mapa.prox = () => avancar(sess, passos, sess.idx);
  }

  function passoSelo(main, sess, passos, p, topo, mapa) {
    main.innerHTML = topo + `<section class="passo">
      <p class="eyebrow">Selo · mobilidade</p><h1>Mobilidade e equilíbrio</h1>
      <div class="fig" id="fig"></div>
      <div id="rot"></div>
      <button class="btn sec" data-acao="prox">Concluir Selo</button></section>`;
    FIG.montar($("#fig"), "agachamentoFundo");
    roteiro($("#rot"), expandir(p.itens.map((ix) => P.selo[ix])), () => avancar(sess, passos, sess.idx));
    mapa.prox = () => avancar(sess, passos, sess.idx);
  }

  /* --- Resumo --- */
  function textoMudanca(m) {
    const d = L.exDados(m.ex);
    if (m.tipo === "subiu") return `▲ ${curto(m.ex)}: sobe para N${m.para} — ${d.niveis[m.para - 1].nome}`;
    if (m.tipo === "desceu") return m.de === m.para
      ? `▼ ${curto(m.ex)}: fica no N1 (dor articular). Se a dor persistir, troque por outro exercício do mesmo grupo e procure avaliação.`
      : `▼ ${curto(m.ex)}: desce para N${m.para} (dor articular)`;
    return `◆ ${curto(m.ex)}: intensificador — ${P.intensificadores[m.para]}`;
  }

  function passoResumo(main, sess, passos, p, topo, mapa) {
    const prev = L.concluir(S, sess, agoraISO());
    const series = sess.registros.filter((r) => !r.pulada).length;
    const min = Math.max(1, Math.round((Date.now() - sess.inicio) / 60000));
    main.innerHTML = topo + `<section class="resumo">
      <div class="selo-ok" aria-hidden="true"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44"/><path d="M30 52l13 13 27-30"/></svg></div>
      <h1>Sessão ${sess.plano.sessao} ${prev.conta?'concluída':'parcial'}</h1>
      ${prev.conta?'':'<p class="aviso">Os blocos 1 e 2 não foram completados sem dor. O registro parcial ficará no diário e a sugestão não muda.</p>'}
      <p class="sub">${series} séries · ${min} min · versão ${esc(P.versoes[sess.plano.versao].nome)}</p>
      ${prev.mudancas.length ? `<h2>Na próxima vez</h2><ul class="mudancas">${prev.mudancas.map((m) => `<li class="${m.tipo}">${esc(textoMudanca(m))}</li>`).join("")}</ul>`
        : `<p class="mini-txt">Mantenha os níveis. Aumente as repetições aos poucos, sem perder a técnica.</p>`}
      <p>Próxima sugestão: <b>Sessão ${prev.estado.proxima}</b></p>
      <button class="btn pri grande" data-acao="concluir">${prev.conta?"Concluir e salvar":"Salvar parcial"}</button></section>`;
    mapa.concluir = () => {
      if (S.flags.sessaoEmAndamento!==sess) return;
      const r = L.concluir(S, sess, agoraISO());
      S = r.estado; salvar();
      if(!r.conta){ir("hoje");toast("Parcial salvo. A sugestão não mudou.");return;}
      FX.concluido();
      FX.falar(`Sessão concluída. Próxima sugestão: sessão ${S.proxima}.`);
      document.body.classList.add("laser-fx"); setTimeout(() => document.body.classList.remove("laser-fx"), 1400);
      ir("hoje");
      toast(r.mudancas.some((m) => m.tipo === "subiu") ? "Sessão salva. Você subiu de nível!" : "Sessão salva. Descanse antes do próximo treino.");
    };
  }

  /* =====================================================================
     NÍVEIS
     ===================================================================== */
  function historicoEx(ref, n) {
    const out = [];
    for (let i = S.historico.length - 1; i >= 0 && out.length < n; i--) {
      const ss = (S.historico[i].series || []).filter((r) => L.refId(r.ex) === ref && !r.pulada);
      if (ss.length) out.push({ data: S.historico[i].data, nivel: ss[0].nivel, vals: ss.map((r) => r.valor) });
    }
    return out;
  }
  const compart = { "5A": "5C", "8A": "8C", "8B2": "8C2" };

  function telaNiveis(main) {
    const ids = L.idsComNivel().filter(id=>!P.exercicios[id].legado);
    main.innerHTML = `<section class="cab"><h1>Níveis</h1><p class="sub">Escolha a variação que consegue controlar. Na fase avançada, movimentos técnicos como pike e nórdico exigem ajuste manual.</p></section>` +
      ORDEM_SLOTS.map((slot) => {
        const doSlot = ids.filter((id) => P.exercicios[id].slot === slot);
        return `<section class="slot"><h2>${esc(slot)}</h2>${doSlot.map((id) => {
          const info = L.infoNivel(S, id), d = info.dados, h = historicoEx(id, 3);
          return `<article class="nv">
            <div class="fig mini" data-fig="${id}" data-n="${info.nivelSalvo}"></div>
            <div class="nv-info">
              <h3><span class="id">${id}${compart[id] ? "/" + compart[id] : ""}</span> ${esc(d.nome)}</h3>
              <p class="nv-nivel"><b>N${info.nivelSalvo}</b>/${info.total} — ${esc(d.niveis[info.nivelSalvo - 1].nome)}</p>
              ${info.intens ? `<p class="mini-txt">Intensificador: ${esc(P.intensificadores[info.intens])}</p>` : ""}
              <p class="hist">${h.length ? h.map((x) => `<span>${dataBR(x.data)} · N${x.nivel}: ${x.vals.join("·")}</span>`).join("") : "<span>Sem registros ainda</span>"}</p>
              <div class="nv-acoes"><button class="btn-chip" data-acao="demo" data-id="${id}" data-n="${info.nivelSalvo}">Como fazer</button><button class="btn-chip" data-acao="nv" data-id="${id}" data-d="-1" aria-label="Descer um nível de ${esc(d.nome)}">− nível</button>
                <button class="btn-chip" data-acao="nv" data-id="${id}" data-d="1" aria-label="Subir um nível de ${esc(d.nome)}">+ nível</button></div>
              <details><summary>Escada completa</summary><ol class="escada">${d.niveis.map((n, k) => `<li class="${k + 1 === info.nivelSalvo ? "atual" : ""}">${esc(n.nome)} <small>${faixaTxt(n.faixa || d.faixa, n.medida || d.medida)}${n.porLado ? " · por lado" : ""}</small></li>`).join("")}</ol></details>
            </div></article>`;
        }).join("")}</section>`;
      }).join("");
    $$("[data-fig]", main).forEach((el) => FIG.montar(el, FIG.chave(el.dataset.fig, +el.dataset.n)));
    acoes(main, {
      demo: b => abrirCoach(b.dataset.id,+b.dataset.n),
      nv: (b) => { if(S.flags.sessaoEmAndamento){toast("Termine a sessão aberta antes de alterar níveis.");return;} S = L.ajustarNivel(S, b.dataset.id, +b.dataset.d); salvar(); const y = scrollY; render(); scrollTo(0, y); }
    });
  }

  /* =====================================================================
     PAINEL
     ===================================================================== */
  function grafico(serie, ref, un) {
    const W = 320, H = 120, px = 30, py = 16;
    const vs = serie.map((s) => s.v);
    let min = Math.min(...vs, ref != null ? ref : Infinity), max = Math.max(...vs, ref != null ? ref : -Infinity);
    if (min === max) { min -= 1; max += 1; }
    const x = (i) => px + (serie.length === 1 ? (W - 2 * px) / 2 : (i * (W - 2 * px)) / (serie.length - 1));
    const y = (v) => H - py - ((v - min) * (H - 2 * py)) / (max - min);
    const pts = serie.map((s, i) => `${x(i).toFixed(1)},${y(s.v).toFixed(1)}`).join(" ");
    return `<svg viewBox="0 0 ${W} ${H}" class="graf" role="img" aria-label="Evolução: ${serie.map((s) => fmtN(s.v) + un).join("; ")}">
      ${ref != null ? `<line x1="${px}" x2="${W - px}" y1="${y(ref)}" y2="${y(ref)}" class="ref"/><text x="${W - px}" y="${y(ref) - 4}" text-anchor="end" class="ref-t">meta ${ref}${un}</text>` : ""}
      <polyline points="${pts}" class="linha"/>
      ${serie.map((s, i) => `<circle cx="${x(i)}" cy="${y(s.v)}" r="3.5" class="ponto"><title>${dataBR(s.data)}: ${fmtN(s.v)}${un}</title></circle>`).join("")}
      <text x="${x(serie.length - 1)}" y="${y(serie[serie.length - 1].v) - 8}" text-anchor="middle" class="val">${fmtN(serie[serie.length - 1].v)}</text>
    </svg>`;
  }

  function graficoSemanas() {
    const now = agoraISO(), sem = [];
    for (let k = 11; k >= 0; k--) {
      const n = S.historico.filter((h) => { const d = L.diasEntre(h.data, now); return d >= k * 7 && d < (k + 1) * 7; }).length;
      sem.push(n);
    }
    const W = 320, H = 110, bw = (W - 20) / 12;
    return `<svg viewBox="0 0 ${W} ${H}" class="graf" role="img" aria-label="Sessões por semana nas últimas 12 semanas: ${sem.join(", ")}">
      ${sem.map((n, i) => { const h = (Math.min(n, 7) / 7) * (H - 30); return `<rect x="${10 + i * bw + 3}" y="${H - 18 - h}" width="${bw - 6}" height="${Math.max(h, 1.5)}" rx="3" class="barra-s ${i === 11 ? "atual" : ""}"><title>${n} sessões</title></rect>${n ? `<text x="${10 + i * bw + bw / 2}" y="${H - 22 - h}" text-anchor="middle" class="val">${n}</text>` : ""}`; }).join("")}
      <text x="10" y="${H - 4}" class="eixo">12 semanas atrás</text><text x="${W - 10}" y="${H - 4}" text-anchor="end" class="eixo">esta semana</text></svg>`;
  }

  function cardioPainel() {
    const ativos=S.cardio.filter(c=>L.diasEntre(c.data,agoraISO())>=0&&L.diasEntre(c.data,agoraISO())<7);
    const total=ativos.reduce((n,c)=>n+c.min*(c.tipo==='vigoroso'?2:1),0);
    return `<section class="card cardio"><div class="card-topo"><h2>Aeróbico</h2><span class="muted">Últimos 7 dias</span></div><p><b>${total} min</b> equivalentes de atividade moderada</p><progress max="150" value="${Math.min(150,total)}" aria-label="Minutos equivalentes em relação a 150"></progress><p class="mini-txt">Referência para adultos: 150–300 min moderados. Cada minuto vigoroso equivale a cerca de dois moderados. Registre aqui o que fez hoje.</p>
    <form class="cardio-entry" id="addCardio"><label>Minutos<input name="min" inputmode="numeric" type="number" required min="1" max="1440" placeholder="30"></label><label>Esforço<select name="tipo"><option value="moderado">Moderado</option><option value="vigoroso">Vigoroso</option></select></label><button class="btn sec">Registrar</button></form>
    ${ativos.length?`<details><summary>Atividades recentes (${ativos.length})</summary>${ativos.map(c=>`<p>${dataBR(c.data)} · ${c.min} min · ${c.tipo}</p>`).join('')}<button class="btn-link" data-acao="desfazerCardio">Desfazer último registro</button></details>`:''}</section>`;
  }
  function historicoPainel() {
    const lista=S.historico.map(h=>({...h,parcial:false})).concat(S.parciais.map(h=>({...h,parcial:true}))).sort((a,b)=>Date.parse(b.data)-Date.parse(a.data));
    return `<section class="card"><h2>Diário de treino</h2>${!lista.length?'<p class="mini-txt">Seu primeiro registro aparecerá aqui, com repetições, nível e esforço.</p>':lista.slice(0,40).map(h=>`<details class="diario"><summary>${dataBR(h.data)} · Sessão ${esc(h.sessao)} · ${h.parcial?'Parcial':esc(P.versoes[h.versao]?.nome)}</summary><ul>${h.series.map(r=>`<li><b>${esc(curto(r.ex))} · N${r.nivel}</b> <span>${r.pulada?'Interrompida':esc(r.valor)+' '+unidade(r.medida)}${r.rir!=null?' · RIR '+r.rir:''}${r.dor?' · Dor':''}</span></li>`).join('')}</ul></details>`).join('')}${lista.length>40?'<p class="mini-txt">Mostrando os 40 registros mais recentes. O backup conserva todo o histórico.</p>':''}</section>`;
  }

  function telaPainel(main) {
    const t = S.testes, ult = t[t.length - 1];
    const series = (id) => t.filter((x) => x[id] != null && x[id] !== "").map((x) => ({ data: x.data, v: Number(x[id]) }));
    const wh = ult ? L.cinturaAltura(ult.cintura, ult.altura) : null;
    const vo2 = ult ? L.vo2Cooper(ult.cooper) : null;
    main.innerHTML = `<section class="cab"><h1>Seu progresso</h1><p class="sub">Registre o que fez e compare seu desempenho em condições semelhantes. Os testes são opcionais e não medem longevidade.</p></section>
      ${historicoPainel()}${cardioPainel()}
      <section class="card"><h2>Treinos por semana</h2>${graficoSemanas()}</section>
      ${ult ? `<section class="kpis">
          ${wh != null ? `<div class="ratio"><b>${fmtN(wh)}</b><span>cintura ÷ altura</span></div>` : ""}
          ${vo2 != null ? `<div><b>${fmtN(vo2)}</b><span>VO2máx estimado (Cooper)</span></div>` : ""}
          <div><b>${dataBR(ult.data)}</b><span>último teste</span></div></section>` : ""}
      <section class="graficos">${P.testes.filter((x) => !["altura", "cintura"].includes(x.id)).map((x) => {
        const s = series(x.id);
        return s.length ? `<article class="card"><h3>${esc(x.nome)}</h3>${grafico(s, x.referencia, x.unidade === "s" ? " s" : "")}${x.nota ? `<p class="mini-txt">${esc(x.nota)}</p>` : ""}</article>` : "";
      }).join("")}</section>
      <form class="card teste" id="fTeste"><h2>Registrar teste de hoje</h2>
        ${P.testes.map((x) => `<label><span>${esc(x.nome)} <small>(${esc(x.unidade)})</small></span>
          <input name="${x.id}" type="number" inputmode="decimal" step="any" min="0">${x.nota ? `<small class="nota-campo">${esc(x.nota)}</small>` : ""}</label>`).join("")}
        <button class="btn pri grande" type="submit">Salvar teste</button></form>
      ${t.length ? `<section class="card"><h2>Histórico de testes</h2><div class="tabela-wrap"><table><thead><tr><th>Data</th>${P.testes.map((x) => `<th>${esc(x.id)}</th>`).join("")}</tr></thead>
        <tbody>${t.slice().reverse().map((r) => `<tr><td>${dataBR(r.data)}</td>${P.testes.map((x) => `<td>${r[x.id] != null ? fmtN(r[x.id]) : "—"}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
        <button class="btn-link" data-acao="apagarTeste">Apagar o último teste</button></section>` : ""}`;
    $("#addCardio").onsubmit = e=>{e.preventDefault();const fd=new FormData(e.target), min=Number(fd.get('min'));if(!Number.isInteger(min)||min<1||min>1440)return;S.cardio.push({data:agoraISO(),min,tipo:fd.get('tipo')}); salvar(); render(); toast('Atividade registrada.');};
    $("#fTeste").onsubmit = (e) => {
      e.preventDefault();
      const fd = new FormData(e.target), reg = { data: hojeYMD() };
      let algum = false;
      P.testes.forEach((x) => { const v = fd.get(x.id); reg[x.id] = v === "" || v == null ? null : Number(v); if (reg[x.id] != null) algum = true; });
      if (!algum) { toast("Preencha pelo menos um teste."); return; }
      S.testes.push(reg); salvar(); toast("Teste salvo."); render();
    };
    acoes(main, {
      desfazerCardio:async()=>{if(await dialogo({titulo:"Remover última atividade?",botoes:[{rotulo:"Remover",valor:1,classe:"perigo"},{rotulo:"Voltar",classe:"sec"}]})){S.cardio.pop();salvar();render()}},
      apagarTeste: async () => {
        const r = await dialogo({ titulo: "Apagar o último teste?", texto: "Isso não pode ser desfeito.", botoes: [{ rotulo: "Apagar", valor: 1, classe: "perigo" }, { rotulo: "Cancelar", valor: null, classe: "sec" }] });
        if (r) { S.testes.pop(); salvar(); render(); }
      }
    });
  }

  /* =====================================================================
     GUIA
     ===================================================================== */
  const REFS = [
    ['ACSM · 2026','Panorama de revisões em adultos saudáveis sobre treinamento de força, função e hipertrofia.','https://pubmed.ncbi.nlm.nih.gov/41843416/'],
    ['Corpo inteiro ou dividido? · 2024','Resultados semelhantes para hipertrofia e força quando o volume é equiparado.','https://pubmed.ncbi.nlm.nih.gov/38595233/'],
    ['Repetições em reserva · 2024','A falha não é obrigatória para progredir; use uma margem compatível com a recuperação.','https://pubmed.ncbi.nlm.nih.gov/38393985/'],
    ['Progressão · 2022','Aumentar repetições ou carga são estratégias possíveis. A escada do LASER é uma adaptação prática.','https://pubmed.ncbi.nlm.nih.gov/36199287/'],
    ['OMS · atividade física','Recomendações gerais de força, atividade aeróbica e equilíbrio.','https://www.who.int/publications/i/item/9789240015128'],
    ['COI · saúde e desempenho','Consenso sobre baixa disponibilidade de energia e riscos em diferentes perfis.','https://bjsm.bmj.com/content/57/17/1073']
  ];
  function telaGuia(main) {
    const g = t => P.guia.find(x=>x.titulo===t)?.texto||'';
    const sec = (titulo,conteudo,aberta=false) => `<details class="guia-sec" ${aberta?'open':''}><summary><h2>${titulo}</h2></summary><div class="guia-corpo">${conteudo}</div></details>`;
    const bib=ORDEM_SLOTS.map(slot=>`<h3 class="slot-t">${esc(slot)}</h3>`+L.idsComNivel().filter(id=>P.exercicios[id].slot===slot&&!P.exercicios[id].legado).map(id=>{
      const d=L.exDados(id), info=L.infoNivel(S,id);
      return `<article class="lib"><div class="fig" data-fig="${id}" data-n="${info.nivelSalvo}"></div><div><h4>${esc(d.nome)}</h4><p class="mini-txt">${esc(d.musculos)}</p><p>${esc(d.como)}</p><p><b>Evite:</b> ${esc(d.erros)}</p>${d.cuidado?`<p class="cuidado">${esc(d.cuidado)}</p>`:''}
      <ol class="escada">${d.niveis.map((n,i)=>`<li class="${i+1===info.nivelSalvo?'atual':''}">${esc(n.nome)} · ${faixaTxt(n.faixa||d.faixa,n.medida||d.medida)}${n.porLado?' por lado':''}</li>`).join('')}</ol></div></article>`;
    }).join('')).join('');
    main.innerHTML=`<section class="cab"><p class="eyebrow">Método LASER</p><h1>Ciência e prática</h1><p class="sub">Força com o peso do corpo, em casa. Os estudos orientam o plano, mas não validam esta sequência específica como a melhor para todo mundo.</p></section>
      ${sec('Como usar o ciclo',`<p>${esc(g('Faltas'))}</p><ul><li><b>Completa:</b> quatro blocos, condicionamento opcional e mobilidade.</li><li><b>Expressa:</b> duas séries de cada exercício dos dois primeiros blocos, condicionamento opcional e equilíbrio.</li><li><b>Mínima:</b> aquecimento breve e uma série de cada um dos quatro movimentos centrais.</li></ul><p>Você pode fazer A, B ou C em qualquer ordem. Ao salvar os dois blocos centrais completos, a sugestão passa à letra seguinte à que você fez. Uma sessão parcial fica no painel sem alterar a sugestão. Não precisa terminá-la no mesmo dia.</p><p>As durações são estimativas. Elas podem aumentar com descanso, repetições extras e séries por lado.</p>`,true)}
      ${sec('Hipertrofia natural e volume',`<p>${esc(g('Por que funciona'))}</p><p>Na etapa avançada, três sessões completas equilibradas somam nove séries por padrão principal de movimento. Isso não significa nove séries diretas para cada músculo. Com ênfase, há uma série extra de puxada ou quadril por sessão. Frequência, intensidade e recuperação também importam.</p><p>Sem equipamento, a tração e a sobrecarga das pernas podem ficar limitadas com o tempo. Uma barra ou elástico pode ser útil no futuro, mas não é necessário neste programa.</p>`)}
      ${sec('Perfis e ênfase',`<p>O trabalho central é o mesmo em todos os perfis. Qualquer pessoa pode usar a ênfase de tronco ou pernas. Ela ordena primeiro os movimentos prioritários e, na Completa avançada, aumenta uma série em puxada ou quadril.</p><p>${esc(dicas[S.ajustes.perfil])}</p><p>Altere os ajustes pelo botão de perfil na tela Hoje. Durante uma sessão iniciada, as novas preferências entram no treino seguinte.</p>`)}
      ${sec('Intensidade, níveis e descanso',`<p>${esc(P.regras.rir)}</p><p>RIR 0 significa que outra repetição não sairia com técnica. Em isometrias, em vez de contar repetições, pare antes de perder a posição.</p><p>${esc(P.regras.nivelInicial)}</p><p>${esc(P.regras.subir)} Registre a reserva para habilitar progressão em repetições. Pike e nórdico sobem apenas por ajuste manual; nos exercícios comuns, há intensificadores no último nível.</p><p>${esc(P.regras.serieMecanica)}</p><p>${esc(P.descanso.texto)}</p><p>${esc(P.cadencia)} As figuras são esquemas gerais e não substituem as instruções de cada variação.</p><a href="#/niveis">Revisar níveis</a> · <a href="#/biblioteca">Abrir biblioteca de movimentos</a>`)}
      ${sec('Segurança, recuperação e definição',`<p>${esc(g('Segurança'))}</p><p>${esc(g('Sinais de excesso'))}</p><p>${esc(g('Honestidade'))}</p>`)}
      ${sec('Aeróbico e mobilidade',`<p>${esc(g('Fora do treino'))}</p><p>O treino inclui uma Faísca opcional de 3–4 min, sem sprints máximos nem saltos obrigatórios. O Selo é uma sequência curta de mobilidade e equilíbrio. Sempre use apoio seguro.</p><a href="#/painel">Registrar minutos de aeróbico</a>`)}
      ${sec('Biblioteca de exercícios',`<p>Estas imagens ilustram o padrão de movimento. Leia a variação e os cuidados do seu nível.</p><p><a href="#/biblioteca">Ver demonstrações e controles na Biblioteca</a></p>${bib}`)}
      ${sec('Estudos e recomendações',`<ul class="refs">${REFS.map(([t,descr,url])=>`<li><a href="${url}" rel="noopener noreferrer" target="_blank">${esc(t)}</a><p>${esc(descr)}</p></li>`).join('')}</ul>`)}
      ${sec('Instalação e seus dados',`<p>Em um endereço HTTPS compatível, abra o menu do navegador no Android e procure “Instalar app”. No Safari do iPhone, use Compartilhar e “Adicionar à Tela de Início”. O uso offline depende da instalação do cache pelo navegador e das regras da hospedagem.</p><p>Os registros ficam no navegador deste aparelho. Se você trocar de endereço, navegador ou aparelho, exporte o backup na versão anterior e importe em Ajustes. A versão antiga pode guardar séries de uma sessão aberta; ao importar, elas ficam como histórico parcial, sem retomar orientações antigas.</p>`)}
      <div class="acoes-linha"><button class="btn sec" data-acao="imprimir">Imprimir guia</button></div>`;
    $$('[data-fig]',main).forEach(el=>FIG.montar(el,FIG.chave(el.dataset.fig,+el.dataset.n)));
    acoes(main,{imprimir:()=>{$$('details',main).forEach(d=>d.open=true);setTimeout(()=>print(),50)}});
  }

  function telaAjustes(main) {
    const a = S.ajustes;
    const tg = (k, rot, desc) => `<label class="toggle"><span><b>${rot}</b><small>${desc}</small></span><input type="checkbox" data-aj="${k}" ${a[k] ? "checked" : ""}></label>`;
    main.innerHTML = `<section class="cab"><h1>Ajustes</h1></section><section class="card"><h2>Seu plano</h2><p>${perfis[a.perfil]} · ${focos[a.enfase]} · ${faseNome(L.fase(S))}</p><p class="mini-txt">${dicas[a.perfil]}</p><button class="btn sec" data-acao="perfil">Editar plano</button></section>
      <section class="card form">
        <label class="campo"><span><b>Tema</b></span><select data-aj="tema"><option value="escuro">Escuro</option><option value="claro">Claro</option><option value="sistema">Seguir o sistema</option></select></label>
        ${tg("voz", "Voz", "Anuncia exercícios, níveis e o fim do descanso. A síntese de voz do aparelho pode usar a internet.")}
        ${tg("som", "Bipes", "Contagem regressiva e fim de descanso.")}
        ${tg("vibrar", "Vibração", "No fim do descanso e ao registrar séries.")}
        ${tg("cadencia", "Metrônomo ligado por padrão", "Bipe em cada fase da repetição (descida, pausa, subida).")}
        ${tg("animar", "Bonecos animados", "Aplica a preferência de movimento. A demonstração principal abre pausada e pode ser inspecionada pela barra de posição.")}
        <div class="acoes-linha"><button class="btn sec" data-acao="testarVoz">Testar voz e som</button></div>
        <label class="campo"><span><b>Descanso padrão</b> <small>(s)</small></span><input type="number" min="10" max="300" data-aj="descansoSeg" value="${a.descansoSeg}"></label>
        <label class="campo"><span><b>Descanso nos blocos principais</b> <small>(s)</small></span><input type="number" min="10" max="300" data-aj="descansoPesadoSeg" value="${a.descansoPesadoSeg}"></label>
        <label class="campo"><span><b>Fase</b></span><select id="selFase"><option value="">Automática (recomendado)</option><option value="adaptacao">Fixar: Fase 1 — Adaptação</option><option value="escultura">Fixar: Fase 2 — Avançada</option></select></label>
      </section>
      <section class="card form"><h2>Seus dados</h2>
        <p class="mini-txt">Registros ficam no navegador atual. Para trocar de domínio ou aparelho, exporte aqui e importe no destino. Guarde o arquivo com cuidado: ele contém dados pessoais.</p>
        <div class="acoes-linha"><button class="btn pri" data-acao="exportar">Exportar backup</button><button class="btn sec" data-acao="copiar">Copiar backup</button>
        <label class="btn sec arquivo">Importar backup<input type="file" accept="application/json,.json" id="fImport" hidden></label></div>
        <button class="btn perigo" data-acao="apagar">Apagar tudo</button>
      </section>
      <section class="card"><h2>Sobre</h2><p>Protocolo LASER · app v${VERSAO_APP} · ${S.sessoesConcluidas} ${S.sessoesConcluidas===1?'sessão registrada':'sessões registradas'}.</p>
        <div class="acoes-linha">${instalarEvt ? `<button class="btn pri" data-acao="instalar">Instalar app</button>` : ""}<button class="btn sec" data-acao="refazerInicio">Rever orientações</button><button class="btn sec" data-acao="atualizar">Procurar atualização</button></div></section>`;
    $('[data-aj="tema"]', main).value = a.tema;
    $("#selFase", main).value = S.faseManual || "";
    main.onchange = (e) => {
      const el = e.target;
      if (el.id === "selFase") { S.faseManual = el.value || null; salvar(); toast("Fase atualizada."); return; }
      if (el.id === "fImport") return importar(el.files[0]);
      const k = el.dataset.aj;
      if (!k) return;
      S.ajustes[k] = el.type === "checkbox" ? el.checked : el.type === "number" ? Math.max(10, Math.min(300, Number(el.value) || 40)) : el.value;
      salvar();
      if (k === "tema") aplicarTema();
      if (k === "animar") FIG.estatico(!S.ajustes.animar || reduzMov());
    };
    acoes(main, {
      perfil: editarPerfil,
      testarVoz: () => { FX.desbloquear(); FX.fimDescanso(); FX.falar(FX.temVoz() ? "Voz funcionando. Bom treino." : ""); if (!FX.temVoz()) toast("Este navegador não tem voz sintetizada."); },
      exportar: exportar,
      copiar: async () => { try { await navigator.clipboard.writeText(JSON.stringify(S)); toast("Backup copiado. Cole num e-mail ou nota para guardar."); } catch (e) { toast("Não consegui copiar. Use Exportar."); } },
      apagar: async () => {
        const r1 = await dialogo({ titulo: "Apagar tudo?", texto: "Histórico, níveis e testes serão apagados deste aparelho.", botoes: [{ rotulo: "Continuar", valor: 1, classe: "perigo" }, { rotulo: "Cancelar", valor: null, classe: "sec" }] });
        if (!r1) return;
        const r2 = await dialogo({ titulo: "Tem certeza mesmo?", texto: "Não há como desfazer. Exporte um backup antes se quiser guardar.", botoes: [{ rotulo: "Apagar definitivamente", valor: 1, classe: "perigo" }, { rotulo: "Cancelar", valor: null, classe: "sec" }] });
        if (!r2) return;
        const original = S; S = L.estadoInicial(); if (!salvar()) { S = original; toast("Não foi possível apagar o histórico."); return; } aplicarTema(); FIG.estatico(reduzMov()); ir("hoje");
      },
      instalar: async () => { if (!instalarEvt) return; instalarEvt.prompt(); await instalarEvt.userChoice; instalarEvt = null; render(); },
      refazerInicio: () => ir("guia"),
      atualizar: async () => {
        if (!navigator.serviceWorker) return toast("Atualização automática indisponível aqui.");
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg) { await reg.update(); toast(reg.waiting ? "Nova versão pronta." : "Você está na versão mais recente."); } else toast("Abra pelo endereço do site para ativar o modo offline.");
      }
    });
  }

  function exportar() {
    const blob = new Blob([JSON.stringify(S, null, 1)], { type: "application/json" });
    const nome = `laser-backup-${hojeYMD()}.json`;
    const file = typeof File !== "undefined" ? new File([blob], nome, { type: "application/json" }) : null;
    if (file && navigator.canShare && navigator.canShare({ files: [file] }) && /Android|iPhone|iPad/i.test(navigator.userAgent)) {
      navigator.share({ files: [file], title: "Backup LASER" }).catch(() => baixar(blob, nome));
    } else baixar(blob, nome);
  }
  function baixar(blob, nome) {
    const u = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = u; a.download = nome; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 2000);
    toast("Backup exportado: " + nome);
  }
  function importar(file) {
    if (!file) return;
    const fr = new FileReader();
    fr.onload = async () => {
      try {
        const obj = JSON.parse(fr.result);
        if (!L.validarBackup(obj)) throw new Error("inválido");
        const r = await dialogo({ titulo: "Restaurar este backup?", texto: `${(obj.historico || []).length} sessões. Os dados atuais deste aparelho serão substituídos.`, botoes: [{ rotulo: "Restaurar", valor: 1 }, { rotulo: "Cancelar", valor: null, classe: "sec" }] });
        if (!r) return;
        const original = S; S = L.migrar(obj); if (!salvar()) { S = original; toast("Não foi possível importar. O histórico anterior foi preservado."); return; } modoHoje=null; aplicarTema(); FIG.estatico(!S.ajustes.animar || reduzMov()); toast("Backup restaurado."); ir("hoje");
      } catch (e) { toast("Arquivo inválido: não é um backup do LASER."); }
    };
    fr.readAsText(file);
  }

  /* =====================================================================
     BOAS-VINDAS
     ===================================================================== */
  function telaInicio(main) { ir("hoje"); }

  function aplicarTema() {
    document.documentElement.dataset.tema = S.ajustes.tema || "escuro";
    const escuro = S.ajustes.tema === "escuro" || (S.ajustes.tema === "sistema" && matchMedia("(prefers-color-scheme: dark)").matches);
    const m = $('meta[name="theme-color"]');
    if (m) m.content = escuro ? "#101013" : "#f6f2ed";
  }

  window.addEventListener("hashchange", () => transicao(render));
  window.addEventListener("storage", (e) => { if (e.key === CHAVE) { S = carregar(); render(); } });
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); instalarEvt = e; const b = $("#btnInstalar"); if (b) b.hidden = false; });
  window.addEventListener("appinstalled", () => { instalarEvt = null; const b = $("#btnInstalar"); if (b) b.hidden = true; toast("App instalado."); });
  $("#btnInstalar").onclick = async () => { if (!instalarEvt) return; instalarEvt.prompt(); await instalarEvt.userChoice; instalarEvt = null; $("#btnInstalar").hidden = true; };

  if ("serviceWorker" in navigator && /^https?:/.test(location.protocol)) {
    navigator.serviceWorker.register("sw.js").then((reg) => {
      const avisar = (w) => toast("Nova versão do LASER disponível.", { rotulo: "Atualizar", fn: () => w.postMessage("skipWaiting") });
      if (reg.waiting && navigator.serviceWorker.controller) avisar(reg.waiting);
      reg.addEventListener("updatefound", () => {
        const w = reg.installing;
        if (w) w.addEventListener("statechange", () => { if (w.state === "installed" && navigator.serviceWorker.controller) avisar(w); });
      });
    }).catch(() => { /* offline indisponível */ });
    let recarregou = !navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (!recarregou) { recarregou = true; location.reload(); } });
  }

  aplicarTema();
  render();
})();
