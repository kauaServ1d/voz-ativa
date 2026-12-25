/* Voz Ativa — front-end (HTML/CSS/JS) + API PHP/MySQL com modo demonstração.
   TCC de Kauã Silva de Souza Levino. */

const P={
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 4-7 8-7s8 2 8 7"/>',
lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/>',
eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 7 9-7"/>',
card:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6 16c1-3 5-3 6 0M15 10h3M15 14h3"/>',
back:'<path d="M15 5l-7 7 7 7"/>',next:'<path d="M9 5l7 7-7 7"/>',go:'<path d="M4 12h16M14 6l6 6-6 6"/>',
menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',more:'<path stroke-width="3.5" d="M5 12h.01M12 12h.01M19 12h.01"/>',
bell:'<path d="M6 17V10a6 6 0 0112 0v7l2 2H4zM10 22h4"/>',
home:'<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>',play:'<path d="M7 4l13 8-13 8z"/>',
cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
plus:'<path d="M12 4v16M4 12h16"/>',
chat:'<path d="M4 4h16v13H9l-5 4zM8 9h8M8 13h5"/>',
horn:'<path d="M3 10v4h4l11 6V4L7 10zM7 14l2 6h3l-2-5M21 9v6"/>',
bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3 11v2h6v-2a6 6 0 00-3-11z"/>',
chart:'<path d="M5 20v-6M12 20V9M19 20V4"/>',
team:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-8 12-8 12 0M15 14c4-1 7 1 6 6"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
help:'<circle cx="12" cy="12" r="9"/><path d="M9 9c1-3 7-2 5 1l-2 2v2M12 17h.01"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',
shield:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8 12l3 3 5-6"/>',
out:'<path d="M10 4H4v16h6M9 12h12M17 8l4 4-4 4"/>',
send:'<path d="M21 3L3 11l7 3 3 7z"/>',
cap:'<path d="M2 9l10-5 10 5-10 5zM6 12v5c3 3 9 3 12 0v-5"/>',
laptop:'<rect x="5" y="5" width="14" height="11" rx="1"/><path d="M2 19h20"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M19 5l-1 1M6 18l-1 1"/>',
cup:'<path d="M7 3h10v6a5 5 0 01-10 0zM7 5H3c0 4 2 5 4 5M17 5h4c0 4-2 5-4 5M12 14v5M8 21h8"/>',
code:'<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
music:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
leaf:'<path d="M5 19C3 8 11 3 21 4c0 11-7 18-16 15zM3 21L14 10"/>',
book:'<path d="M12 6C9 4 5 4 3 5v14c2-1 6-1 9 1 3-2 7-2 9-1V5c-2-1-6-1-9 1v14"/>',
warn:'<path d="M12 3l10 18H2zM12 10v5M12 18h.01"/>',
hand:'<path d="M2 8l5-3 5 2 5-2 5 3-3 8-3 1-4 3-7-6zM12 7l-4 5c2 2 4 0 5-1l5 5"/>',
img:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M5 19l6-6 3 3 3-3 4 4"/>',
news:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h4M7 16h10M15 12h2"/>',
moon:'<path d="M20 15A9 9 0 019 4a9 9 0 1011 11z"/>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const $=s=>document.querySelector(s);

/* ===== API (PHP/MySQL) com modo demonstração =====
   Com servidor PHP (ex.: XAMPP), cadastro/login/solicitações/enquetes
   são salvos no MySQL via api/*.php. Sem servidor (ex.: GitHub Pages),
   o app entra em modo demonstração e guarda tudo no localStorage. */
const Api={
  online:null,
  async call(path,opts={}){
    const r=await fetch('api/'+path,{headers:{'Content-Type':'application/json'},credentials:'same-origin',...opts});
    const data=await r.json().catch(()=>null);
    /* Sem servidor PHP (ex.: GitHub Pages), o arquivo .php é servido como
       texto comum e a resposta não é JSON: trata como modo demonstração. */
    if(!data)throw new Error('Sem servidor PHP');
    if(!r.ok)throw new Error(data.error||'Erro no servidor.');
    return data;
  },
  async detect(){
    if(this.online!==null)return this.online;
    try{await this.call('me.php');this.online=true}catch(e){this.online=!/Failed to fetch|NetworkError|404|Unexpected|Sem servidor PHP/.test(e.message)&&e.message!=='Erro no servidor.'}
    return this.online;
  }
};
const demoUsers=()=>{try{return JSON.parse(localStorage.getItem('vozativa_users'))||[]}catch(e){return[]}};
const saveDemoUsers=u=>{try{localStorage.setItem('vozativa_users',JSON.stringify(u))}catch(e){}};
const demoHash=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return 'demo'+h};


/* Estado da interface. Com PHP/MySQL, os dados vêm do servidor;
   em modo demonstração ficam no localStorage deste navegador. */
const base={logged:false,name:'Kauã Silva',turma:'B',serie:'3º ano',curso:'',periodo:'',interests:[],ideas:'',part:'',news:'',
 videos:3,votes:{},liked:[],light:false,big:false,notif:3,demo:false,
 reqs:[['Enviar sugestão','bulb','03/11/2026','Em análise','Mais bancos no pátio.'],['Propor evento','cal','31/10/2026','Em andamento','Feira cultural.'],['Enviar pauta para o Jornal','play','28/10/2026','Aprovada','Entrevista com professores.'],['Ser voluntário','hand','25/10/2026','Não aprovada','Ajudar nos jogos.']]};
let S={...base};
try{Object.assign(S,JSON.parse(localStorage.getItem('vozativa'))||{})}catch(e){}
const save=()=>{try{localStorage.setItem('vozativa',JSON.stringify(S))}catch(e){}};

let route=S.logged?'home':'login',arg=null,hist=[],step=1,jcat='Vídeos',slide=0,acat='Todos',month=new Date(2026,10,1),sel='2026-11-28';
function nav(r,a=null){hist.push([route,arg]);route=r;arg=a;close_();render(true)}
function back(){const p=hist.pop()||['home',null];[route,arg]=p;render(true)}
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(t.t);t.t=setTimeout(()=>t.classList.remove('show'),2600)}
const close_=()=>$('#layer').innerHTML='';

const logo=()=>`<div class="logo"><svg width="64" height="58" viewBox="0 0 64 58" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" aria-hidden="true"><path fill="currentColor" stroke="none" d="M32 7c-12-6-14 15 0 14 14 1 12-20 0-14z"/><path d="M32 7l4-6M50 27H20q-8 4 0 9h30M52 40H12q-9 6 0 13h48"/></svg><div><b>Voz Ativa</b><span>Grêmio Estudantil</span></div></div>`;
const vlogo=s=>`<div class="c"><svg width="${s}" height="${s*.8}" viewBox="0 0 100 80" aria-hidden="true"><path d="M18 14q14-4 22 3l14 38-9 17Z" fill="#6b36dc"/><path d="M82 3l11 9-40 61q-6 6-10-2Z" fill="#9b6bff"/><path d="M30 53C8 70 28 76 55 62S100 29 82 28" stroke="#d9ccff" stroke-width="2.5" fill="none"/></svg><div style="font-size:${s*.3}px;font-weight:800">Voz <span class="sub">Ativa</span></div><div class="sub" style="letter-spacing:1px">Grêmio Estudantil</div></div>`;
const bk=()=>`<button class="back" data-a="back" aria-label="Voltar">${ic('back')}</button>`;
const top_=()=>`<header class="top"><button class="menubtn" data-a="drawer" aria-label="Abrir menu">${ic('menu')}</button>${logo()}<div class="row"><button class="badge" data-a="notif" aria-label="Notificações">${ic('bell')}${S.notif?`<i>${S.notif}</i>`:''}</button><button data-a="more" aria-label="Mais opções">${ic('more')}</button></div></header>`;
const field=(icon,ph,name,type='text',extra='required')=>`<div class="field">${ic(icon)}<input name="${name}" type="${type}" placeholder="${ph}" aria-label="${ph}" ${extra}>${type=='password'?`<button type="button" data-a="eye" aria-label="Mostrar senha">${ic('eye')}</button>`:''}</div>`;
const sec=(t,r,a='Ver todos')=>`<div class="sec"><h2>${t}</h2>${r?`<button class="link" data-a="go" data-v="${r}">${a} →</button>`:''}</div>`;

const VIDEOS=[['Semana do Estudante','02:34','Há 2 dias','SEMANA DO<br>ESTUDANTE','Confira como foi o nosso evento!'],['Projetos em Ação','05:12','Há 1 semana','PROJETOS<br>EM AÇÃO','Ideias que fazem a diferença.'],['Bastidores do Grêmio','05:24','Há 1 semana','BASTIDORES','Conheça nossa equipe!']];
const vid=i=>{const v=VIDEOS[i];return `<button class="vid" data-a="video" data-v="${i}"><div class="thumb">${v[3]}<em>▶ ${v[1]}</em></div><p><b class="sm">${v[0]}</b><br><span class="sm sub">${v[2]}</span></p></button>`};
const EVENTS=[['2026-11-13','Entrega de propostas','Até o fim do dia','Prazos e inscrições'],['2026-11-26','Torneio entre turmas','Quadra da escola','Esportes e cultura'],['2026-11-27','Reunião do Grêmio','14h00 · Local a confirmar','Reuniões'],['2026-11-28','Mutirão do Grêmio','Horário a confirmar','Atividades do grêmio'],['2026-11-30','Atividade Cultural','Durante o período escolar','Eventos escolares']];
const evCard=e=>`<div class="card row"><div class="date" style="--c:${e[3]=='Reuniões'?'#ee86ae':'#9b8cff'}">${e[0].slice(8)}<br><small>${['JAN','FEV','MAR','ABR','MAI','JUN','JUL','AGO','SET','OUT','NOV','DEZ'][e[0].slice(5,7)-1]}</small></div><div class="grow"><b>${e[1]}</b><div class="sm sub">${e[2]}</div><div class="sm">${e[3]}</div></div><button class="chip" data-a="like" data-v="${e[0]}" aria-pressed="${S.liked.includes(e[0])}">${S.liked.includes(e[0])?'★':'☆'}</button></div>`;
const FORMS=[['Enviar sugestão','bulb','Dar ideias para melhorar a escola.'],['Propor evento','cal','Sugerir festas, campanhas e atividades.'],['Enviar pauta para o Jornal','play','Sugerir entrevistas, notícias e vídeos.'],['Participar de projeto','team','Demonstrar interesse nos projetos.'],['Relatar problemas','warn','Comunicar problemas de forma reservada.'],['Ser voluntário','hand','Ajudar em eventos e ações.'],['Pedir reunião','chat','Solicitar uma conversa com o Grêmio.'],['Enviar conteúdo','img','Compartilhar textos e materiais.']];
const COLORS={'Em análise':'#2c4bb0','Em andamento':'#6a35c9','Aprovada':'#2d9e68','Não aprovada':'#d4475f'};
const reqList=n=>`<div class="card">${S.reqs.slice(0,n).map((r,i)=>`<button class="item" style="padding:9px 0;gap:10px" data-a="req" data-v="${i}">${ic(r[1])}<span class="grow"><b class="sm">${esc(r[0])}</b><br><span class="sm sub">Enviada em ${r[2]}</span></span><span class="tag" style="background:${COLORS[r[3]]}">${r[3]}</span></button>`).join('')}</div>`;
const MENU=[['home','Início','home'],['comunicados','Comunicados','horn'],['eventos','Eventos','cal'],['projetos','Projetos','bulb'],['ideias','Caixa de Ideias','chat'],['enquetes','Enquetes','chart'],['jornal','Jornal do Grêmio','play'],['equipe','Nossa Equipe','team']];
const page=(t,s,body)=>`${top_()}<div class="row">${bk()}<div><h1 style="font-size:24px">${t}</h1><div class="sm sub">${s}</div></div></div>${body}`;
const info=(t,p)=>`<div class="card"><b>${t}</b><p class="sm sub">${p}</p></div>`;

const V={
login:()=>`<div class="authwrap"><form data-f="login">${vlogo(120)}<h1 style="margin:22px 0 8px">Sua voz<br>constrói<br>uma escola <span style="color:#9b6bff">melhor.</span></h1>${field('user','Usuário (RA ou e-mail)','user')}${field('lock','Senha','pass','password')}<button class="btn">Entrar ${ic('go')}</button><p class="c sub" style="margin-top:12px">ou</p><button type="button" class="btn out" data-a="google">Entrar com Google</button><p class="c" style="margin-top:16px">Não tem uma conta? <button type="button" class="link" data-a="go" data-v="signup">Cadastre-se</button></p><p class="c sm sub" style="margin-top:16px"><i><b>Voz Ativa.</b><br>Por uma escola mais participativa.</i></p>${S.demo?'<p class="c sm sub demo-note">Modo demonstração: sem servidor PHP, os dados ficam só neste navegador.</p>':''}</form></div>`,
signup:()=>`<div class="authwrap"><form data-f="signup">${bk()}${vlogo(84)}<h1 class="c" style="margin-top:14px">Criar sua conta</h1><p class="c sub">Faça parte do grêmio e ajude a construir uma escola melhor!</p>${field('user','Nome completo','name')}${field('mail','E-mail institucional','email','email')}${field('card','RA (ou número de chamada)','ra')}${field('lock','Senha (mín. 6)','pass','password','required minlength="6"')}${field('lock','Confirmar senha','pass2','password')}<label class="opt sm" style="margin-top:8px"><input type="checkbox" required><span>Li e concordo com os <button type="button" class="link" data-a="legal">Termos de Uso e a Política de Privacidade</button>.</span></label><button class="btn">Cadastrar ${ic('go')}</button><p class="c" style="margin-top:14px">Já tem uma conta? <button type="button" class="link" data-a="back">Entrar</button></p>${S.demo?'<p class="c sm sub demo-note">Modo demonstração: sem servidor PHP, o cadastro fica só neste navegador.</p>':''}</form></div>`,
onboard:()=>{const head=`<button class="back" data-a="prev" aria-label="Voltar">${ic('back')}</button>${logo()}<div class="steps">${['Sobre você','Seus interesses','Sua participação'].map((t,i)=>`<div class="${step==i+1?'on':''}"><i>${i+1}</i>${t}</div>`).join('')}</div>`;
 const title=(a,b)=>`<h1 class="c">${a}</h1><p class="c sub">${b}</p>`;
 const sl=(i,q,k,o)=>`<div class="card"><div class="row">${ic(i)}<b>${q}</b></div><div class="field"><select data-k="${k}" aria-label="${q}"><option value="">Selecione</option>${o.map(x=>`<option ${S[k]==x?'selected':''}>${x}</option>`).join('')}</select></div></div>`;
 const radios=(k,o)=>o.map(x=>`<label class="opt"><input type="radio" name="${k}" data-k="${k}" value="${x}" ${S[k]==x?'checked':''}>${x}</label>`).join('');
 let b;
 if(step==1)b=title('Vamos começar!','Conte pra gente um pouco sobre você.')+sl('cap','Qual é sua turma?','turma',['A','B','C','D'])+sl('cal','Qual é sua série?','serie',['6º ano','7º ano','8º ano','9º ano','1º ano','2º ano','3º ano'])+sl('laptop','Qual é seu curso?','curso',['Ensino Fundamental','Ensino Médio','Ensino Técnico'])+`<div class="card"><div class="row">${ic('sun')}<b>Em qual período você estuda?</b></div><div class="wrap" style="margin-top:10px">${['Manhã','Tarde','Noite','Integral'].map(p=>`<button class="chip ${S.periodo==p?'on':''}" data-a="periodo" data-v="${p}">${p}</button>`).join('')}</div></div>`;
 if(step==2)b=title('O que te interessa?',`Selecione até 5 opções (${S.interests.length}/5).`)+`<div class="grid">${[['gear','Projetos escolares'],['cal','Eventos e festas'],['cup','Esportes'],['code','Tecnologia'],['music','Artes e cultura'],['horn','Comunicação'],['leaf','Meio ambiente'],['book','Educação e estudos'],['team','Direitos estudantis'],['more','Outro']].map(([i,t])=>`<button class="int ${S.interests.includes(t)?'on':''}" data-a="interest" data-v="${t}" aria-pressed="${S.interests.includes(t)}">${ic(i)}${t}</button>`).join('')}</div>`;
 if(step==3)b=title('Sua voz importa!','Algumas perguntas finais para te conectar melhor com o grêmio.')+`<div class="card"><b>Você gostaria de participar de projetos do grêmio?</b>${radios('part',['Sim','Talvez','Não'])}</div><div class="card"><b>Como prefere receber as novidades?</b>${radios('news',['Notificações no app','E-mail','Ambas'])}</div><div class="card"><b>Tem alguma ideia ou sugestão para melhorar nossa escola?</b><div class="field"><input data-k="ideas" value="${esc(S.ideas)}" placeholder="Escreva aqui..."></div></div>`;
 return head+b+`<button class="btn" data-a="advance">${step<3?'Próximo '+ic('go'):'Finalizar ✓'}</button><p class="c" style="margin-top:14px"><button class="link" data-a="${step==1?'finish':'prev'}">${step==1?'Pular por enquanto':'Voltar'}</button></p>`},
home:()=>`${top_()}<h1>Olá, ${esc(S.name.split(' ')[0])}!</h1><p class="sub">Sua voz constrói<br>uma escola melhor.</p><form data-f="quick" class="field" style="background:var(--cream);color:#0b1240;border-radius:40px;padding-right:7px">${ic('chat')}<input name="q" required style="color:#0b1240" placeholder="Faça uma pergunta, sugestão..." aria-label="Pergunta ou sugestão"><button class="back" style="color:#fff" aria-label="Enviar">${ic('send')}</button></form><div class="grid">${[['comunicados','horn','Comunicados','Fique por dentro','#9b99fb'],['eventos','cal','Eventos','Participe!','#ee86a8'],['projetos','bulb','Projetos','Conheça nossas iniciativas','#8fd8cc'],['enquetes','chart','Enquetes','Vote e opine','#f8e3c4'],['equipe','team','Nossa Equipe','Quem faz o grêmio','#2d3680','#fff'],['ideias','chat','Caixa de Ideias','Compartilhe suas sugestões','#4b3c92','#fff']].map(t=>`<button class="tile" style="--c:${t[4]};--t:${t[5]||'#0b1240'}" data-a="go" data-v="${t[0]}">${ic(t[1])}<span><b>${t[2]}</b><small>${t[3]}</small></span></button>`).join('')}</div>${sec('Jornal do Grêmio','jornal')}<div class="scroll">${[0,1,2].map(vid).join('')}</div>`,
jornal:()=>{const v=VIDEOS[slide];return `${top_()}<h1>Jornal</h1><p class="sub">Informação, cultura e voz estudantil.</p><div class="card" style="background:linear-gradient(160deg,#4a2bb0,#10143f);padding-top:70px"><h2>${v[0]}</h2><p class="sm sub">${v[4]}</p><div class="row" style="margin-top:10px"><button class="chip" style="background:var(--cream);color:#0b1240" data-a="video" data-v="${slide}">▶ Assistir agora</button><span class="grow"></span><span class="sm">${slide+1} / 3</span><button data-a="slide" data-v="-1" aria-label="Anterior">${ic('back')}</button><button data-a="slide" data-v="1" aria-label="Próximo">${ic('next')}</button></div></div>${sec('Categorias')}<div class="scroll">${[['Vídeos','play'],['Notícias','news'],['Projetos','gear'],['Eventos','cal']].map(([c,i])=>`<button class="chip ${jcat==c?'on':''}" data-a="jcat" data-v="${c}">${ic(i)}${c}</button>`).join('')}</div>${jcat=='Vídeos'?sec('Em alta')+`<div class="scroll">${[2,1,0].map(vid).join('')}</div>`:''}${jcat=='Eventos'?EVENTS.filter(e=>e[0]>='2026-11-28').map(evCard).join(''):''}${jcat=='Projetos'?info('Projetos em Ação','Ideias que fazem a diferença.'):''}${sec('Últimas Notícias','comunicados','Ver todas')}<button class="card" data-a="news"><b>Novas regras para o uso dos laboratórios</b><p class="sm sub">Confira as atualizações divulgadas pela coordenação.<br>22 de nov. de 2026</p></button><button class="card row" data-a="form" data-v="2">${ic('bulb')}<span class="grow"><b class="sm">Tem uma pauta ou sugestão?</b><br><span class="sm sub">Compartilhe com o Jornal!</span></span>${ic('next')}</button>`},
participacao:()=>`${top_()}<div class="row"><div style="font-size:48px;color:var(--lil)">${ic('horn')}</div><div><h1 style="font-size:25px">Central de Participação</h1><b class="sub">Sua voz faz a diferença!</b></div></div><div class="grid">${FORMS.map((f,i)=>`<button class="card" style="margin:0;padding:12px" data-a="form" data-v="${i}"><span class="sub" style="font-size:20px">${ic(f[1])}</span><b class="sm" style="display:block">${f[0]}</b><span class="sm sub">${f[2]}</span></button>`).join('')}</div>${sec('Minhas Solicitações','solicitacoes','Ver todas')}${reqList(4)}${info('Como vai funcionar?','Você envia, o Grêmio analisa no painel administrativo e atualiza o status. Nada é publicado automaticamente. Os envios ficam registrados para análise do Grêmio.')}`,
solicitacoes:()=>page('Minhas Solicitações','Acompanhe o status.',reqList(999)),
form:()=>{const f=FORMS[arg.i];return page(f[0],f[2],`<form data-f="req"><div class="field"><input name="title" required maxlength="80" placeholder="Título" aria-label="Título"></div><div class="field"><textarea name="msg" required rows="6" maxlength="600" placeholder="Conte os detalhes..." aria-label="Detalhes">${esc(arg.text||'')}</textarea></div><button class="btn">Enviar ${ic('send')}</button></form>`)},
agenda:()=>{const y=month.getFullYear(),m=month.getMonth(),first=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate();
 let cells='<span></span>'.repeat(first);for(let d=1;d<=n;d++){const k=`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;cells+=`<button class="${k==sel?'on':''} ${EVENTS.some(e=>e[0]==k)?'ev':''}" data-a="day" data-v="${k}">${d}</button>`}
 const match=e=>acat=='Todos'||e[3]==acat, day=EVENTS.filter(e=>e[0]==sel&&match(e)), up=EVENTS.filter(e=>e[0]>sel&&match(e));
 const name=month.toLocaleDateString('pt-BR',{month:'long',year:'numeric'});
 return `${top_()}<h1>Minha Agenda</h1><p class="sub">Fique por dentro do que acontece na escola.</p><div class="card"><div class="row"><button data-a="month" data-v="-1" aria-label="Mês anterior">${ic('back')}</button><b class="grow c">${name[0].toUpperCase()+name.slice(1)}</b><button data-a="month" data-v="1" aria-label="Próximo mês">${ic('next')}</button></div><div class="cal">${[...'DSTQQSS'].map(x=>`<b>${x}</b>`).join('')}${cells}</div></div><div class="wrap" style="margin-top:14px">${['Todos','Eventos escolares','Atividades do grêmio','Reuniões','Prazos e inscrições','Esportes e cultura'].map(c=>`<button class="chip ${acat==c?'on':''}" data-a="acat" data-v="${c}">${c}</button>`).join('')}</div>${sec('No dia '+sel.slice(8)+'/'+sel.slice(5,7))}${day.map(evCard).join('')||'<p class="sub">Nada marcado neste dia.</p>'}${sec('Próximos acontecimentos','eventos')}${up.map(evCard).join('')||'<p class="sub">Sem próximos eventos.</p>'}`},
perfil:()=>`${top_()}<div class="row" style="gap:18px"><div class="av">${esc(S.name[0]||'?').toUpperCase()}</div><div class="grow"><h2 style="font-size:23px">${esc(S.name)}</h2><span class="chip">${ic('cap')}Estudante</span><p class="sm sub" style="margin-top:6px">Parque dos Servidores<br>${esc(S.serie)} ${esc(S.turma)}</p></div></div><div class="card"><b>Minha participação</b><div class="row c" style="margin-top:12px;align-items:start">${[['play',S.videos,'Vídeos vistos'],['chat',S.reqs.filter(r=>r[0]=='Enviar sugestão').length,'Sugestões'],['chart',Object.keys(S.votes).length,'Enquetes'],['cal',S.liked.length,'Eventos de interesse']].map(a=>`<div class="grow sm">${ic(a[0])}<br><b style="font-size:19px">${a[1]}</b><br><span class="sub">${a[2]}</span></div>`).join('')}</div></div><div class="card"><b>Minha conta</b><button class="item" data-a="go" data-v="dados">${ic('user')}<span class="grow">Meus dados</span>${ic('next')}</button><button class="item" data-a="notif">${ic('bell')}<span class="grow">Minhas notificações</span>${ic('next')}</button><label class="item">${ic('moon')}<span class="grow">Tema escuro</span><input type="checkbox" data-t="dark" ${S.light?'':'checked'}></label><label class="item">${ic('eye')}<span class="grow">Texto maior</span><input type="checkbox" data-t="big" ${S.big?'checked':''}></label></div><div class="card"><b>Sobre</b>${[['sobre','info','Sobre o Voz Ativa'],['privacidade','shield','Privacidade'],['ajuda','help','Ajuda']].map(a=>`<button class="item" data-a="go" data-v="${a[0]}">${ic(a[1])}<span class="grow">${a[2]}</span>${ic('next')}</button>`).join('')}</div><button class="btn pink" data-a="logout">${ic('out')}Sair da conta</button>`,
dados:()=>page('Meus dados','Atualize seu perfil.',`<form data-f="dados"><div class="field">${ic('user')}<input name="name" required maxlength="40" value="${esc(S.name)}" aria-label="Nome"></div><div class="field">${ic('cap')}<input name="serie" value="${esc(S.serie)}" aria-label="Série"></div><div class="field">${ic('team')}<input name="turma" value="${esc(S.turma)}" aria-label="Turma"></div><button class="btn">Salvar</button></form>`),
comunicados:()=>page('Comunicados','Fique por dentro.',info('Novas regras para o uso dos laboratórios','Atualizações da coordenação · 22/11/2026')+info('Reunião do Grêmio','27/11 às 14h00, local a confirmar.')+info('Atividade Cultural','30/11, durante o período escolar.')),
eventos:()=>page('Eventos','Toque na estrela para marcar interesse.',EVENTS.map(evCard).join('')),
projetos:()=>page('Projetos','Conheça nossas iniciativas.',['Horta escolar','Jornal do Grêmio','Jogos entre turmas'].map(p=>`<button class="card" data-a="form" data-v="3"><b>${p}</b><p class="sm sub">Toque para demonstrar interesse. (exemplo)</p></button>`).join('')),
enquetes:()=>page('Enquetes','Vote e opine.',[['Qual evento você quer ver primeiro?',['Feira cultural','Campeonato','Show de talentos'],[18,25,14]],['O que mais precisa melhorar?',['Pátio','Biblioteca','Quadra'],[11,9,22]]].map((q,i)=>{const v=S.votes[i],t=q[2].reduce((a,b)=>a+b,0)+1;return `<div class="card"><b>${q[0]}</b>${q[1].map((o,j)=>{const p=Math.round((q[2][j]+(v==j))/t*100);return v==null?`<button class="btn out" style="margin-top:10px;padding:10px" data-a="vote" data-v="${i},${j}">${o}</button>`:`<div style="margin-top:10px" class="sm">${o} · ${p}% ${v==j?'✓':''}<div class="bar"><i style="width:${p}%"></i></div></div>`}).join('')}</div>`}).join('')+'<p class="sm sub c" style="margin-top:10px">Resultados de exemplo.</p>'),
equipe:()=>page('Nossa Equipe','Quem faz o grêmio.',['Presidência','Vice-presidência','Secretaria','Tesouraria','Comunicação','Cultura e Esportes'].map(c=>info(c,'Nome a definir')).join('')),
ideias:()=>page('Caixa de Ideias','Compartilhe suas sugestões.',`<button class="btn" data-a="form" data-v="0">${ic('plus')}Nova sugestão</button>${S.reqs.map((r,i)=>[r,i]).filter(([r])=>r[0]=='Enviar sugestão').map(([r,i])=>`<button class="card" data-a="req" data-v="${i}"><b>${esc(r[4])}</b><p class="sm sub">${r[2]} · ${r[3]}</p></button>`).join('')}`),
config:()=>page('Configurações','Ajuste o app.',`<label class="card item">${ic('moon')}<span class="grow">Tema escuro</span><input type="checkbox" data-t="dark" ${S.light?'':'checked'}></label><label class="card item">${ic('eye')}<span class="grow">Texto maior</span><input type="checkbox" data-t="big" ${S.big?'checked':''}></label>`),
ajuda:()=>page('Ajuda','Dúvidas comuns.',info('Como envio uma ideia?','Toque no botão + e escolha o tipo de participação.')+info('Vejo o status onde?','Na Central de Participação, em Minhas Solicitações.')),
sobre:()=>page('Sobre o Voz Ativa','Por uma escola mais participativa.',info('Grêmio Estudantil','App para aproximar estudantes e grêmio. Versão de demonstração.')),
privacidade:()=>page('Privacidade','Como os dados são tratados.',info('Seus dados',S.demo?'Modo demonstração: os dados ficam apenas neste navegador.':'Cadastro e solicitações ficam no banco de dados da escola; senhas são guardadas com hash (password_hash), nunca em texto puro.'))
};

function render(top){
 const tabs=!['login','signup','onboard'].includes(route),v=$('#view'),y=v.scrollTop;
 document.body.classList.toggle('light',S.light);document.body.classList.toggle('big',S.big);
 v.className=tabs?'tabs':'';v.innerHTML=V[route]();v.scrollTop=top?0:y;
 let n=$('#main>nav');if(n)n.remove();renderSidebar(tabs);
 if(tabs){const b=(r,i,t)=>`<button class="${route==r?'on':''}" data-a="tab" data-v="${r}">${ic(i)}${t}</button>`;
  $('#layer').insertAdjacentHTML('beforebegin',`<nav class="bottomnav">${b('home','home','Início')}${b('jornal','play','Jornal')}<button class="plus ${route=='participacao'?'on':''}" data-a="tab" data-v="participacao" aria-label="Participação"><i>${ic('plus')}</i>${route=='participacao'?'Participação':''}</button>${b('agenda','cal','Agenda')}${b('perfil','user','Perfil')}</nav>`)}
}

function renderSidebar(tabs){
 const sb=$('#sidebar');if(!sb)return;
 if(!tabs){sb.innerHTML='';return}
 sb.innerHTML=`${logo()}${MENU.map(m=>item(m[0],m[1],m[2],route==m[0]?'on':'')).join('')}<hr style="border-color:#3b3590;margin:8px 0;width:100%">${extra.map(m=>item(...m)).join('')}<button class="btn" style="background:var(--cream);color:#0b1240" data-a="form" data-v="0">Enviar sugestão →</button><button class="item" data-a="go" data-v="perfil">${ic('user')}<span><b>${esc(S.name)}</b><br><span class="sm sub">Estudante${S.demo?' · demonstração':''}</span></span></button>`;
}
const sheet=h=>$('#layer').innerHTML=`<div class="scrim" data-a="close"></div>${h}`;
const modal=(t,p)=>sheet(`<div class="card" style="position:absolute;left:20px;right:20px;top:22%;max-height:65%;overflow:auto;background:#151a48;z-index:6"><h2>${t}</h2><p class="sub" style="margin-top:8px;overflow-wrap:anywhere">${p}</p><button class="btn" data-a="close">Fechar</button></div>`);
const item=(r,t,i,on='')=>`<button class="item ${on}" data-a="${r=='logout'?'logout':'go'}" data-v="${r}">${ic(i)}<span class="grow">${t}</span></button>`;
const extra=[['config','Configurações','gear'],['ajuda','Ajuda','help'],['sobre','Sobre o Voz Ativa','info'],['privacidade','Privacidade','shield'],['logout','Sair','out']];
const enter=()=>{S.logged=true;save();hist=[];route='home';render(true)};

const A={
go:v=>nav(v),back,close:close_,
tab:v=>{hist=[];route=v;render(true)},
drawer:()=>sheet(`<aside class="drawer">${logo()}<div style="margin-top:20px">${MENU.map(m=>item(m[0],m[1],m[2],route==m[0]?'on':'')).join('')}<hr style="border-color:#3b3590;margin:8px 0">${extra.map(m=>item(...m)).join('')}</div><button class="btn" style="background:var(--cream);color:#0b1240" data-a="form" data-v="0">Enviar sugestão →</button><button class="item" data-a="go" data-v="perfil">${ic('user')}<span><b>${esc(S.name)}</b><br><span class="sm sub">Estudante</span></span></button></aside>`),
more:()=>sheet(`<div class="pop">${extra.filter(e=>e[0]!='privacidade').map(m=>item(...m)).join('')}</div>`),
notif:()=>{S.notif=0;save();render();sheet(`<div class="pop" style="width:270px">${[['Novas regras dos laboratórios','comunicados'],['Mutirão do Grêmio hoje','agenda'],['Sua pauta foi aprovada','solicitacoes']].map(n=>`<button class="item sm" data-a="go" data-v="${n[1]}">${n[0]}</button>`).join('')}</div>`)},
eye:(v,el)=>{const i=el.parentNode.querySelector('input');i.type=i.type=='password'?'text':'password'},
google:()=>toast('Login com Google ainda não está conectado.'),
legal:()=>modal('Termos e Privacidade','Ao se cadastrar, você concorda em usar o Voz Ativa para se comunicar com o grêmio estudantil. Senhas são armazenadas com hash e suas solicitações são visíveis apenas para você e para a equipe do grêmio.'),
periodo:v=>{S.periodo=v;save();render()},
interest:v=>{const a=S.interests,i=a.indexOf(v);if(i>=0)a.splice(i,1);else if(a.length<5)a.push(v);else return toast('Escolha no máximo 5.');save();render()},
advance:async()=>{if(step<3){step++;render(true)}else{await saveProfile();enter();toast('Tudo pronto! Boas-vindas.')}},
prev:()=>{if(step>1){step--;render(true)}else{route='signup';render(true)}},
finish:async()=>{await saveProfile();enter()},
logout:async()=>{close_();if(!S.demo){try{await Api.call('logout.php',{method:'POST'})}catch(e){}}S.logged=false;save();hist=[];route='login';render(true)},
form:v=>nav('form',{i:+v}),
req:v=>{const r=S.reqs[v];modal(esc(r[0]),`${esc(r[4])}<br><br>Enviada em ${r[2]}<br>Status: <b>${r[3]}</b>`)},
video:v=>{S.videos++;save();modal(VIDEOS[v][0],'O vídeo ainda não foi adicionado. Aqui entra o player.')},
news:()=>modal('Novas regras para o uso dos laboratórios','O texto completo da coordenação entra aqui.'),
slide:v=>{slide=(slide+ +v+3)%3;render()},
jcat:v=>{jcat=v;render()},acat:v=>{acat=v;render()},day:v=>{sel=v;render()},
month:v=>{month=new Date(month.getFullYear(),month.getMonth()+ +v,1);render()},
like:v=>{const i=S.liked.indexOf(v);i<0?S.liked.push(v):S.liked.splice(i,1);save();render()},
vote:async v=>{const[q,o]=v.split(',');S.votes[q]=+o;save();render();
  if(!S.demo){try{await Api.call('polls.php',{method:'POST',body:JSON.stringify({poll_id:+q+1,option_id:+o+1})})}catch(e){}}}
};
const send=async(i,text)=>{const f=FORMS[i];S.reqs.unshift([f[0],f[1],new Date().toLocaleDateString('pt-BR'),'Em análise',text]);save();
 if(!S.demo){try{await Api.call('requests.php',{method:'POST',body:JSON.stringify({type:f[0],icon:f[1],message:text})})}catch(e){toast('Salvo neste aparelho; servidor indisponível.')}}};

async function saveProfile(){
 if(S.demo){const users=demoUsers();const u=users.find(x=>x.profile&&x.profile.name===S.name);
   if(u){u.profile={...S};saveDemoUsers(users)}return}
 try{await Api.call('profile.php',{method:'POST',body:JSON.stringify({name:S.name,turma:S.turma,serie:S.serie,curso:S.curso,periodo:S.periodo,interests:S.interests,part:S.part,news:S.news})})}catch(e){}
}
async function loadServerData(){
 try{const r=await Api.call('requests.php');
   if(Array.isArray(r.requests)&&r.requests.length)S.reqs=r.requests.map(x=>[x.type,x.icon,x.created_at,x.status,x.message]);
 }catch(e){}
 try{const p=await Api.call('polls.php');
   if(p.votes)S.votes=p.votes;
 }catch(e){}
 save();
}
const F={
login:async d=>{
   if(await Api.detect()){S.demo=false;
     try{const r=await Api.call('login.php',{method:'POST',body:JSON.stringify({login:d.user,password:d.pass})});
       Object.assign(S,r.user);await loadServerData();enter();return}
     catch(e){return toast(e.message)}}
   S.demo=true;const u=demoUsers().find(x=>(x.email===d.user||x.ra===d.user)&&x.pass===demoHash(d.pass));
   if(!u)return toast('Usuário ou senha incorretos. Cadastre-se primeiro neste navegador.');
   Object.assign(S,u.profile);save();enter()},
signup:async d=>{if(d.pass!==d.pass2)return toast('As senhas não são iguais.');
   const profile={...base,name:d.name.trim()||'Estudante',reqs:[],videos:0,votes:{},liked:[],interests:[]};
   if(await Api.detect()){S.demo=false;
     try{const r=await Api.call('register.php',{method:'POST',body:JSON.stringify({name:profile.name,email:d.email,ra:d.ra,password:d.pass})});
       Object.assign(S,profile,r.user);save();step=1;route='onboard';render(true);return}
     catch(e){return toast(e.message)}}
   S={...profile,demo:true};const users=demoUsers();
   if(users.some(x=>x.email===d.email||x.ra===d.ra))return toast('Já existe cadastro com esse e-mail ou RA neste navegador.');
   users.push({email:d.email,ra:d.ra,pass:demoHash(d.pass),profile:S});saveDemoUsers(users);
   save();step=1;route='onboard';render(true)},
quick:d=>{send(0,d.q);render();toast('Sugestão registrada!')},
req:d=>{send(arg.i,d.title+': '+d.msg);hist=[];route='participacao';render(true);toast('Solicitação registrada!')},
dados:async d=>{Object.assign(S,d);S.name=d.name.trim()||'Estudante';save();await saveProfile();back();toast('Dados salvos.')}
};
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(el)A[el.dataset.a](el.dataset.v,el)});
document.addEventListener('submit',e=>{e.preventDefault();F[e.target.dataset.f](Object.fromEntries(new FormData(e.target)))});
document.addEventListener('input',e=>{const d=e.target.dataset;if(d.k){S[d.k]=e.target.value;save()}});
document.addEventListener('change',e=>{const t=e.target.dataset.t;if(t){if(t=='dark')S.light=!e.target.checked;else S.big=e.target.checked;save();render()}});
document.addEventListener('keydown',e=>{if(e.key=='Escape')close_()});
(async()=>{const online=await Api.detect();S.demo=!online;
 if(online){try{const r=await Api.call('me.php');if(r.user){Object.assign(S,r.user,{logged:true});await loadServerData();route='home'}else S.logged=false}catch(e){S.logged=false}}
 save();render(true)})();
