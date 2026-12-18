/* ====== AUDIO (Web Audio API simples) ====== */
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playTone(freq, dur = 0.12, type = 'triangle', vol = 0.08) {
  try {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = type; o.frequency.value = freq; g.gain.value = vol;
    o.connect(g); g.connect(audioCtx.destination); o.start();
    o.stop(audioCtx.currentTime + dur);
  } catch (e) {}
}

/* ====== DADOS: ESTILOS, CHIPS, SKINS, PERSONAGENS ====== */
const STYLES = {
  'Fofo': { icon: '🧸', color: '#f472b6', bonus: 'Cura +15%' },
  'Artes Marciais': { icon: '🥋', color: '#fb923c', bonus: 'Crítico/Combo +15%' },
  'Magia': { icon: '✨', color: '#c084fc', bonus: 'Efeitos +20%' },
  'Tecnologia': { icon: '⚙️', color: '#38bdf8', bonus: 'Carga +15%' },
  'Selvagem': { icon: '🐾', color: '#4ade80', bonus: 'Dano +15%' },
  'Super': { icon: 'S', color: '#ef4444', bonus: 'Vida +15%' }
};

const CHIPS = [
  { id: 'atk1', name: 'Chip Força Alfa', desc: '+20% Dano', stat: 'dmg', val: 0.20, rarity: 2 },
  { id: 'chg1', name: 'Chip Reator Arc', desc: '+25% Carga', stat: 'charge', val: 0.25, rarity: 3 },
  { id: 'hp1', name: 'Chip Vibranium', desc: '+25% Vida', stat: 'hp', val: 0.25, rarity: 3 },
  { id: 'heal1', name: 'Chip Regeneração', desc: '+30% Cura', stat: 'heal', val: 0.30, rarity: 2 },
  { id: 'def1', name: 'Chip Escudo Nano', desc: '-20% Dano Recebido', stat: 'def', val: 0.20, rarity: 4 }
];

const mkMove = (name, cost, type, power, combo = false, effect = null, desc = '') => ({
  name, cost, type, power, combo, effect, desc, level: 1
});

const ROSTER = {
  cap: { id:'cap', name:'Capitão América', team:'Vingadores', style:'Artes Marciais', rarity:2, starter:true, hp:120, color:'#1d4ed8', accent:'#dc2626', head:'#f5d0a9',
    skins:[{name:'Clássico',color:'#1d4ed8',accent:'#dc2626'},{name:'Stealth',color:'#1e293b',accent:'#94a3b8'},{name:'Ultimato',color:'#1e3a8a',accent:'#b91c1c'}],
    moves:[mkMove('Arremesso de Escudo',25,'single',24,true,null,'Combo de 3 cliques'),mkMove('Postura de Escudo',35,'shield',0,false,'shield','Cria escudo protetor'),mkMove('Avanço Vingador',55,'aoe',26,false,'weak','Atinge todos e enfraquece')]},
  ironman: { id:'ironman', name:'Homem de Ferro', team:'Vingadores', style:'Tecnologia', rarity:3, starter:true, hp:110, color:'#dc2626', accent:'#facc15', head:'#dc2626',
    skins:[{name:'Mark 85',color:'#dc2626',accent:'#facc15'},{name:'Prata Centurião',color:'#94a3b8',accent:'#ef4444'},{name:'Furtiva',color:'#0f172a',accent:'#38bdf8'}],
    moves:[mkMove('Raio Repulsor',25,'single',25,false,'laser','Tiro de energia'),mkMove('Mísseis Teleguiados',45,'aoe',24,true,'fire','Combo + fogo'),mkMove('Unibeam',65,'single',52,false,'explode','Explosão máxima')]},
  widow: { id:'widow', name:'Viúva Negra', team:'Vingadores', style:'Artes Marciais', rarity:2, starter:true, hp:105, color:'#1e293b', accent:'#ef4444', head:'#f5d0a9',
    skins:[{name:'S.H.I.E.L.D.',color:'#1e293b',accent:'#ef4444'},{name:'Branca',color:'#e2e8f0',accent:'#f59e0b'}],
    moves:[mkMove('Picada da Viúva',25,'single',22,true,'poison','Veneno'),mkMove('Combo Acrobático',40,'single',34,true,null,'3 cliques rápidos'),mkMove('Bomba de Fumaça',35,'heal',26,false,'shield','Cura e escudo')]},
  hawkeye: { id:'hawkeye', name:'Gavião Arqueiro', team:'Vingadores', style:'Artes Marciais', rarity:1, starter:true, hp:100, color:'#4c1d95', accent:'#a855f7', head:'#f5d0a9',
    skins:[{name:'Roxo Clássico',color:'#4c1d95',accent:'#a855f7'},{name:'Ronin',color:'#111827',accent:'#facc15'}],
    moves:[mkMove('Flecha Congelante',30,'single',20,false,'freeze','Congela inimigo'),mkMove('Flecha Picolé',35,'single',18,false,'popsicle','Vira picolé!'),mkMove('Chuva de Flechas',55,'aoe',25,false,'explode','Explode a equipe')]},
  thor: { id:'thor', name:'Thor', team:'Vingadores', style:'Super', rarity:5, hp:150, color:'#1e293b', accent:'#dc2626', head:'#f5d0a9',
    skins:[{name:'Asgard',color:'#1e293b',accent:'#dc2626'},{name:'Ragnarok',color:'#334155',accent:'#38bdf8'}],
    moves:[mkMove('Martelo Mjolnir',30,'single',32,true,'laser','Dano elétrico'),mkMove('Trovão de Asgard',55,'aoe',34,false,'explode','Raio em todos'),mkMove('Fúria do Trovão',45,'shield',0,false,'shield','Escudo divino')]},
  hulk: { id:'hulk', name:'Hulk', team:'Vingadores', style:'Selvagem', rarity:5, hp:175, color:'#16a34a', accent:'#6d28d9', head:'#16a34a',
    skins:[{name:'Verde Clássico',color:'#16a34a',accent:'#6d28d9'},{name:'Gladiador',color:'#15803d',accent:'#94a3b8'}],
    moves:[mkMove('Hulk Esmaga!',35,'single',38,true,'explode','3 cliques brutais'),mkMove('Palma Sônica',50,'aoe',28,false,'weak','Atordoa todos'),mkMove('Regeneração Gama',40,'heal',36,false,null,'Recupera vida')]},
  panther: { id:'panther', name:'Pantera Negra', team:'Vingadores', style:'Tecnologia', rarity:4, exclusive:'mission', hp:130, color:'#0f172a', accent:'#a855f7', head:'#0f172a',
    skins:[{name:'Vibranium',color:'#0f172a',accent:'#a855f7'},{name:'Dourado',color:'#111827',accent:'#facc15'}],
    moves:[mkMove('Garras de Vibranium',25,'single',28,true,null,'Rápido'),mkMove('Onda Cinética',50,'aoe',30,false,'explode','Devolve energia'),mkMove('Bênção de Bast',40,'shield',0,false,'shield','Escudo de Vibranium')]},
  spiderman: { id:'spiderman', name:'Homem-Aranha', team:'Vingadores', style:'Super', rarity:4, hp:115, color:'#dc2626', accent:'#2563eb', head:'#dc2626',
    skins:[{name:'Clássico',color:'#dc2626',accent:'#2563eb'},{name:'Traje Negro',color:'#0f172a',accent:'#e2e8f0'}],
    moves:[mkMove('Tiro de Teia',25,'single',22,false,'freeze','Prende inimigo'),mkMove('Soco Aranha',35,'single',30,true,null,'Combo 3 cliques'),mkMove('Teia de Tofu!',45,'single',26,false,'tofu','Transforma em tofu!')]},
  scarlet: { id:'scarlet', name:'Feiticeira Escarlate', team:'Vingadores', style:'Magia', rarity:5, hp:115, color:'#991b1b', accent:'#f43f5e', head:'#f5d0a9',
    skins:[{name:'Vingadora',color:'#991b1b',accent:'#f43f5e'},{name:'Clássica',color:'#dc2626',accent:'#fb7185'}],
    moves:[mkMove('Raio do Caos',30,'single',30,false,'magic','Magia vermelha'),mkMove('Feitiço do Tofu',40,'single',22,false,'tofu','Vira tofu!'),mkMove('Realidade Alterada',60,'aoe',36,false,'weak','Dano em todos')]},
  rocket: { id:'rocket', name:'Rocket', team:'Guardiões', style:'Fofo', rarity:3, exclusive:'mission', hp:95, color:'#9a3412', accent:'#f59e0b', head:'#b45309',
    skins:[{name:'Guardião',color:'#9a3412',accent:'#f59e0b'},{name:'Azul Espacial',color:'#1d4ed8',accent:'#facc15'}],
    moves:[mkMove('Canhão Laser',25,'single',26,false,'laser','Tiro rápido'),mkMove('Granada Explosiva',45,'aoe',26,true,'explode','Boom!'),mkMove('Armadilha de Picolé',35,'single',18,false,'popsicle','Congela em picolé')]},
  groot: { id:'groot', name:'Groot', team:'Guardiões', style:'Fofo', rarity:3, hp:145, color:'#78350f', accent:'#22c55e', head:'#92400e',
    skins:[{name:'Baby Groot',color:'#78350f',accent:'#22c55e'},{name:'Adulto',color:'#451a03',accent:'#16a34a'}],
    moves:[mkMove('Eu Sou Groot!',25,'single',22,true,null,'Cipós'),mkMove('Cura Natural',35,'heal',34,false,null,'Cura o herói'),mkMove('Parede de Raízes',40,'shield',0,false,'shield','Escudo vivo')]},
  wolverine: { id:'wolverine', name:'Wolverine', team:'X-Men', style:'Selvagem', rarity:4, exclusive:'mission', hp:135, color:'#facc15', accent:'#1d4ed8', head:'#facc15',
    skins:[{name:'Amarelo 90s',color:'#facc15',accent:'#1d4ed8'},{name:'Marrom Clássico',color:'#92400e',accent:'#f59e0b'}],
    moves:[mkMove('Garras de Adamantium',25,'single',30,true,null,'3 cortes'),mkMove('Fator de Cura',35,'heal',32,false,null,'Regenera vida'),mkMove('Fúria Animal',50,'aoe',29,false,'fire','Frenesi total')]},
  deadpool: { id:'deadpool', name:'Deadpool', team:'X-Men', style:'Fofo', rarity:4, hp:125, color:'#b91c1c', accent:'#0f172a', head:'#b91c1c',
    skins:[{name:'Clássico',color:'#b91c1c',accent:'#0f172a'},{name:'X-Force',color:'#475569',accent:'#111827'}],
    moves:[mkMove('Chimichanga Cura',30,'heal',28,false,null,'Come e cura'),mkMove('Katana Dupla',35,'single',32,true,null,'Combo 3 cliques'),mkMove('Chuva de Tofu',45,'aoe',20,false,'tofu','Todos viram tofu!')]},
  mr_fantastic: { id:'mr_fantastic', name:'Senhor Fantástico', team:'Quarteto', style:'Tecnologia', rarity:3, hp:115, color:'#2563eb', accent:'#f1f5f9', head:'#f5d0a9',
    skins:[{name:'Azul Baxter',color:'#2563eb',accent:'#f1f5f9'}],
    moves:[mkMove('Soco Elástico',25,'single',23,true,null,'Estica e bate'),mkMove('Escudo Borracha',35,'shield',0,false,'shield','Proteção'),mkMove('Campo Científico',50,'aoe',24,false,'weak','Enfraquece')]},
  loki: { id:'loki', name:'Loki', team:'Vilões', style:'Magia', rarity:4, exclusive:'boss', hp:120, color:'#15803d', accent:'#facc15', head:'#f5d0a9',
    skins:[{name:'Deus da Trapaça',color:'#15803d',accent:'#facc15'}],
    moves:[mkMove('Adagas Ilusórias',25,'single',26,true,'poison','Veneno'),mkMove('Trapaça do Tofu',40,'single',20,false,'tofu','Transforma em tofu'),mkMove('Raio do Cetro',55,'aoe',30,false,'laser','Dano mágico')]},
  ultron: { id:'ultron', name:'Ultron', team:'Vilões', style:'Tecnologia', rarity:4, hp:135, color:'#64748b', accent:'#ef4444', head:'#94a3b8',
    skins:[{name:'Prime',color:'#64748b',accent:'#ef4444'}],
    moves:[mkMove('Feixe de Plasma',30,'single',28,false,'laser','Laser'),mkMove('Enxame de Bots',50,'aoe',27,false,'explode','Explosão'),mkMove('Armadura Adamantium',40,'shield',0,false,'shield','Escudo')]},
  goblin: { id:'goblin', name:'Duende Verde', team:'Vilões', style:'Tecnologia', rarity:3, hp:115, color:'#16a34a', accent:'#9333ea', head:'#16a34a',
    skins:[{name:'Clássico',color:'#16a34a',accent:'#9333ea'}],
    moves:[mkMove('Bomba Abóbora',30,'single',26,false,'fire','Fogo'),mkMove('Gás Tóxico',40,'aoe',20,false,'poison','Envenena todos'),mkMove('Risada Picolé',35,'single',19,false,'popsicle','Vira picolé!')]},
  magneto: { id:'magneto', name:'Magneto', team:'Vilões', style:'Magia', rarity:4, hp:130, color:'#991b1b', accent:'#9333ea', head:'#f5d0a9',
    skins:[{name:'Mestre do Magnetismo',color:'#991b1b',accent:'#9333ea'}],
    moves:[mkMove('Sucata Voadora',30,'single',28,true,'explode','3 impactos'),mkMove('Campo Magnético',40,'shield',0,false,'shield','Escudo'),mkMove('Tempestade de Metal',55,'aoe',31,false,'weak','Dano em todos')]},
  thanos: { id:'thanos', name:'Thanos', team:'Vilões', style:'Super', rarity:5, isBoss:true, hp:280, color:'#6d28d9', accent:'#facc15', head:'#9333ea',
    skins:[{name:'Manopla do Infinito',color:'#6d28d9',accent:'#facc15'}],
    moves:[mkMove('Raio da Joia do Poder',30,'single',32,false,'explode','Poder cósmico'),mkMove('Congelar com Joia do Espaço',40,'aoe',24,false,'freeze','Congela todos'),mkMove('Estalar de Dedos',95,'snap',999,false,'explode','Pode derrotar toda a equipe!')]}
};

const LOCATIONS = {
  wakanda: { name:'Wakanda', desc:'Fachada holográfica tecnológica! Ao entrar, revela o reino de Vibranium.', bg:'#1e3a5f', floor:'#0f2942', hologram:true,
    npcs:[{id:'panther',x:260,y:280},{id:'ironman',x:620,y:240}], actions:[{label:'Missão: Invasão em Wakanda',fn:()=>startMission('wakanda_inv')}]},
  guardians: { name:'Nave dos Guardiões da Galáxia', desc:'Base espacial dos Guardiões. Cuidado com Thanos!', bg:'#2b193e', floor:'#1a1026',
    npcs:[{id:'rocket',x:280,y:260},{id:'groot',x:580,y:280}], actions:[{label:'Batalha de Chefe: THANOS',fn:()=>startBattle(['thanos'], 'boss_thanos', 'Nave dos Guardiões')},{label:'Missão: Peças do Rocket',fn:()=>startMission('rocket_parts')}]},
  xmansion: { name:'Mansão dos X-Men', desc:'Casa do Professor Xavier e Sala de Perigo.', bg:'#1d3b2f', floor:'#12241d',
    npcs:[{id:'wolverine',x:300,y:260},{id:'deadpool',x:600,y:250}], actions:[{label:'Treino na Sala de Perigo',fn:()=>startBattle(['magneto','goblin'],'xmen_danger','Sala de Perigo')}]},
  baxter: { name:'Edifício Baxter', desc:'Quartel-general do Quarteto Fantástico.', bg:'#163a5f', floor:'#10253d',
    npcs:[{id:'mr_fantastic',x:320,y:260},{id:'spiderman',x:580,y:260}], actions:[{label:'Enfrentar Ultron',fn:()=>startBattle(['ultron'],'baxter_ultron','Edifício Baxter')}]}
};

const MISSIONS = [
  { id:'wakanda_inv', title:'Invasão em Wakanda', desc:'Derrote os invasores e desbloqueie o Pantera Negra!', rewardText:'Pantera Negra + 180 moedas', enemies:['goblin','ultron'], unlock:'panther', coins:180 },
  { id:'rocket_parts', title:'Peças Roubadas do Rocket', desc:'Recupere as peças para desbloquear Rocket.', rewardText:'Rocket + 150 moedas', enemies:['goblin'], unlock:'rocket', coins:150 },
  { id:'xmen_danger', title:'Missão na Sala de Perigo', desc:'Vença o teste dos X-Men para desbloquear Wolverine.', rewardText:'Wolverine + 200 moedas', enemies:['magneto'], unlock:'wolverine', coins:200 },
  { id:'loki_attack', title:'Invasão de Loki', desc:'Derrote Loki para torná-lo jogável!', rewardText:'Loki + 220 moedas', enemies:['loki'], unlock:'loki', coins:220 }
];

const TOURNAMENTS = [
  { id:'avengers_cup', name:'Copa dos Vingadores', prizeChar:'thor', prizeCoins:250, rounds:[['goblin'],['ultron','goblin'],['loki','ultron']] },
  { id:'xmen_cup', name:'Torneio dos X-Men', prizeChar:'deadpool', prizeCoins:220, rounds:[['goblin'],['magneto'],['magneto','ultron']] },
  { id:'villains_cup', name:'Torneio dos Vilões', prizeChar:'hulk', prizeCoins:300, rounds:[['loki'],['ultron','magneto'],['thanos']] }
];

const MESSAGES = [
  { from:'Homem de Ferro', text:'Ei! Ultron está rondando o Edifício Baxter. Dê uma passada lá quando sua equipe estiver pronta!', action:()=>setLocation('baxter') },
  { from:'Rocket', text:'Preciso de ajuda na Nave dos Guardiões! E... ah, o Thanos está vindo com a Manopla.', action:()=>setLocation('guardians') },
  { from:'Pantera Negra', text:'O holograma de Wakanda está ativo. Entre para ver a cidade real e ajudar na defesa!', action:()=>setLocation('wakanda') }
];

/* ====== ESTADO DO JOGO ====== */
const state = {
  coins: 450,
  trophies: [],
  owned: {},
  team: [],
  location: 'wakanda',
  playerPos: { x: 440, y: 310 },
  wakandaRevealed: false,
  completedMissions: [],
  keys: {},
  battle: null
};

function addChar(id) {
  if (!state.owned[id]) {
    state.owned[id] = { id, copies: 1, skinIdx: 0, chipId: null, movesOrder: [0,1,2], moveLevels: [1,1,1] };
    return true;
  }
  state.owned[id].copies++;
  return false;
}

function getEffectiveStats(id) {
  const base = ROSTER[id], own = state.owned[id] || { skinIdx:0, chipId:null, moveLevels:[1,1,1], movesOrder:[0,1,2] };
  const chip = CHIPS.find(c => c.id === own.chipId);
  let hp = base.hp * (1 + (own.copies - 1) * 0.08);
  if (chip && chip.stat === 'hp') hp *= (1 + chip.val);
  if (base.style === 'Super') hp *= 1.15;
  return {
    hp: Math.round(hp),
    dmgMult: (chip && chip.stat === 'dmg' ? 1 + chip.val : 1) * (base.style === 'Selvagem' ? 1.15 : 1),
    chargeMult: (chip && chip.stat === 'charge' ? 1 + chip.val : 1) * (base.style === 'Tecnologia' ? 1.15 : 1),
    healMult: (chip && chip.stat === 'heal' ? 1 + chip.val : 1) * (base.style === 'Fofo' ? 1.15 : 1),
    defMult: chip && chip.stat === 'def' ? (1 - chip.val) : 1
  };
}

/* ====== DESENHO 2D ESTILO MINI TITANS ====== */
function drawMiniTitan(ctx, charId, x, y, scale = 1, skinIdx = 0, anim = 'idle', t = 0, effects = {}) {
  const c = ROSTER[charId] || ROSTER.cap;
  const skin = c.skins[skinIdx] || c.skins[0];
  ctx.save();
  let bob = Math.sin(t * 5) * 3;
  let tilt = 0;
  if (anim === 'dance') { bob = Math.abs(Math.sin(t * 10)) * -14; tilt = Math.sin(t * 10) * 0.18; }
  if (anim === 'taunt') { tilt = Math.sin(t * 18) * 0.25; }
  if (anim === 'hurt') { bob = 0; x += Math.sin(t * 45) * 5; }
  if (anim === 'ko') { tilt = 1.45; bob = 18; }
  if (anim === 'victory') { bob = -Math.abs(Math.sin(t * 8)) * 12; }

  ctx.translate(x, y + bob);
  ctx.rotate(tilt);
  ctx.scale(scale, scale);

  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(0, 34, 24, 7, 0, 0, Math.PI*2); ctx.fill();

  if (effects.tofu > 0) {
    ctx.fillStyle = '#fef9c3'; ctx.strokeStyle = '#ca8a04'; ctx.lineWidth = 3;
    ctx.fillRect(-22, -24, 44, 52); ctx.strokeRect(-22, -24, 44, 52);
    ctx.fillStyle = '#111'; ctx.fillRect(-10, -6, 5, 5); ctx.fillRect(5, -6, 5, 5);
    ctx.restore(); return;
  }

  ctx.fillStyle = skin.color; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(-18, -4, 36, 32, 10); ctx.fill(); ctx.stroke();
  ctx.fillStyle = skin.accent;
  ctx.fillRect(-10, 4, 20, 10);

  ctx.fillStyle = c.head === c.color ? skin.color : c.head;
  ctx.beginPath(); ctx.roundRect(-24, -46, 48, 44, 16); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.ellipse(-9, -24, 6, 7, 0, 0, Math.PI*2); ctx.ellipse(9, -24, 6, 7, 0, 0, Math.PI*2); ctx.fill();
  ctx.fillStyle = '#0f172a';
  ctx.beginPath(); ctx.arc(-9, -24, 3, 0, Math.PI*2); ctx.arc(9, -24, 3, 0, Math.PI*2); ctx.fill();

  if (effects.popsicle > 0 || effects.freeze > 0) {
    ctx.fillStyle = effects.popsicle > 0 ? 'rgba(244,114,182,0.55)' : 'rgba(56,189,248,0.5)';
    ctx.strokeStyle = '#bae6fd'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(-28, -50, 56, 86, 12); ctx.fill(); ctx.stroke();
  }
  if (effects.shield > 0) {
    ctx.strokeStyle = 'rgba(56,189,248,0.9)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, -8, 44, 0, Math.PI*2); ctx.stroke();
  }
  if (effects.fire > 0) {
    ctx.fillStyle = 'rgba(249,115,22,0.75)';
    ctx.beginPath(); ctx.arc(Math.sin(t*12)*10, -52, 8, 0, Math.PI*2); ctx.fill();
  }
  if (effects.poison > 0) {
    ctx.fillStyle = 'rgba(132,204,22,0.8)';
    ctx.beginPath(); ctx.arc(-16, -48 + Math.sin(t*8)*4, 5, 0, Math.PI*2); ctx.fill();
  }
  ctx.restore();
}

/* ====== TELA INICIAL ====== */
function renderStarters() {
  const grid = document.getElementById('starter-grid');
  grid.innerHTML = '';
  ['cap','ironman','widow','hawkeye'].forEach(id => {
    const c = ROSTER[id], card = document.createElement('div');
    card.className = 'starter-card';
    card.innerHTML = `<canvas width="110" height="100"></canvas><div style="font-weight:900;font-size:16px;">${c.name}</div><div class="stars">${'★'.repeat(c.rarity)}</div><div class="tag">${STYLES[c.style].icon} ${c.style}</div>`;
    card.onclick = () => {
      playTone(620, 0.15);
      addChar(id);
      state.team = [id];
      document.getElementById('starter-screen').classList.add('hidden');
      showScreen('map');
      updateTopBar();
    };
    grid.appendChild(card);
    const ctx = card.querySelector('canvas').getContext('2d');
    drawMiniTitan(ctx, id, 55, 62, 0.9, 0, 'idle', 0);
  });
}

/* ====== NAVEGAÇÃO ====== */
function showScreen(name) {
  ['map','battle','collection','boxes','tournaments','missions'].forEach(s => {
    document.getElementById(s+'-screen').classList.toggle('hidden', s !== name);
  });
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  if (name === 'collection') renderCollection();
  if (name === 'boxes') renderBoxes();
  if (name === 'tournaments') renderTournaments();
  if (name === 'missions') renderMissions();
  updateTopBar();
}
function updateTopBar() {
  document.getElementById('coins-val').textContent = state.coins;
  document.getElementById('trophies-val').textContent = state.trophies.length;
  document.getElementById('team-count').textContent = state.team.length;
}

/* ====== MAPA EXPLORÁVEL ====== */
const mapCanvas = document.getElementById('map-canvas'), mapCtx = mapCanvas.getContext('2d');
window.addEventListener('keydown', e => state.keys[e.key.toLowerCase()] = true);
window.addEventListener('keyup', e => state.keys[e.key.toLowerCase()] = false);
mapCanvas.addEventListener('click', e => {
  const r = mapCanvas.getBoundingClientRect();
  state.playerPos.x = e.clientX - r.left;
  state.playerPos.y = e.clientY - r.top;
  if (state.location === 'wakanda' && !state.wakandaRevealed) {
    state.wakandaRevealed = true;
    playTone(520, 0.25, 'sine');
    document.getElementById('loc-desc').textContent = 'Barreira holográfica desativada! Bem-vindo a Wakanda!';
  }
});

function setLocation(id) {
  state.location = id;
  showScreen('map');
  const loc = LOCATIONS[id];
  document.getElementById('loc-name').textContent = loc.name;
  document.getElementById('loc-desc').textContent = id === 'wakanda' && !state.wakandaRevealed
    ? 'Clique para desativar o holograma e revelar Wakanda!' : loc.desc;
  document.querySelectorAll('.loc-btn').forEach(b => b.classList.remove('current'));
  const act = document.getElementById('location-actions');
  act.innerHTML = '';
  loc.actions.forEach(a => {
    const btn = document.createElement('button');
    btn.className = 'nav-btn'; btn.style.background = '#2563eb'; btn.textContent = a.label;
    btn.onclick = a.fn; act.appendChild(btn);
  });
}

function loop(ts) {
  const t = ts / 1000;
  if (!document.getElementById('map-screen').classList.contains('hidden')) {
    mapCanvas.width = mapCanvas.clientWidth; mapCanvas.height = mapCanvas.clientHeight;
    const loc = LOCATIONS[state.location];
    if (state.keys['w'] || state.keys['arrowup']) state.playerPos.y -= 3.2;
    if (state.keys['s'] || state.keys['arrowdown']) state.playerPos.y += 3.2;
    if (state.keys['a'] || state.keys['arrowleft']) state.playerPos.x -= 3.2;
    if (state.keys['d'] || state.keys['arrowright']) state.playerPos.x += 3.2;
    state.playerPos.x = Math.max(40, Math.min(mapCanvas.width - 40, state.playerPos.x));
    state.playerPos.y = Math.max(120, Math.min(mapCanvas.height - 90, state.playerPos.y));

    mapCtx.fillStyle = loc.bg; mapCtx.fillRect(0, 0, mapCanvas.width, mapCanvas.height);
    mapCtx.fillStyle = loc.floor; mapCtx.fillRect(0, mapCanvas.height * 0.45, mapCanvas.width, mapCanvas.height);
    if (state.location === 'wakanda' && !state.wakandaRevealed) {
      mapCtx.fillStyle = 'rgba(56,189,248,0.18)';
      mapCtx.fillRect(0, 0, mapCanvas.width, mapCanvas.height);
      mapCtx.fillStyle = '#38bdf8'; mapCtx.font = 'bold 20px sans-serif';
      mapCtx.fillText('BARREIRA HOLOGRÁFICA ATIVA', mapCanvas.width/2 - 150, 90);
    }
    loc.npcs.forEach(n => drawMiniTitan(mapCtx, n.id, n.x, n.y, 1, 0, 'idle', t));
    const lead = state.team[0] || 'cap';
    drawMiniTitan(mapCtx, lead, state.playerPos.x, state.playerPos.y, 1.15, state.owned[lead]?.skinIdx || 0, 'idle', t);
  }
  if (state.battle && !document.getElementById('battle-screen').classList.contains('hidden')) {
    renderBattle(t);
  }
  requestAnimationFrame(loop);
}

/* ====== SISTEMA DE BATALHA ====== */
function startBattle(enemyIds, contextId, arenaName, onWin = null) {
  if (state.team.length === 0) state.team = [Object.keys(state.owned)[0]];
  state.battle = {
    contextId, arenaName, onWin,
    charge: 40, enemyTimer: 0, over: false,
    combo: null,
    playerUnits: state.team.map(id => {
      const s = getEffectiveStats(id);
      return { id, hp: s.hp, maxHp: s.hp, stats: s, skinIdx: state.owned[id].skinIdx, effects: {}, anim: 'idle', animT: 0 };
    }),
    enemyUnits: enemyIds.map(id => {
      const c = ROSTER[id];
      return { id, hp: c.hp, maxHp: c.hp, stats: { dmgMult:1, defMult:1, healMult:1 }, skinIdx: 0, effects: {}, anim: 'idle', animT: 0 };
    }),
    activeP: 0, activeE: 0, particles: []
  };
  showScreen('battle');
  renderBattleHud();
  logBattle(`Batalha em ${arenaName}!`);
}

function logBattle(msg) { document.getElementById('battle-log').textContent = msg; }
function spawnParticle(x, y, color) {
  if (!state.battle) return;
  for (let i = 0; i < 12; i++) {
    state.battle.particles.push({ x, y, vx:(Math.random()-0.5)*7, vy:(Math.random()-0.5)*7, life: 25, color });
  }
}

function renderBattleHud() {
  const b = state.battle; if (!b) return;
  const u = b.playerUnits[b.activeP];
  const own = state.owned[u.id];
  const movesRow = document.getElementById('moves-row');
  movesRow.innerHTML = '';
  own.movesOrder.forEach((origIdx) => {
    const m = ROSTER[u.id].moves[origIdx];
    const lv = own.moveLevels[origIdx] || 1;
    const btn = document.createElement('button');
    btn.className = 'move-btn' + (lv > 1 ? ' upgraded' : '') + (b.charge >= m.cost ? ' ready' : '');
    btn.disabled = b.over || b.charge < m.cost || u.hp <= 0 || u.effects.freeze > 0 || u.effects.popsicle > 0;
    btn.innerHTML = `<div style="font-size:13px;">${m.name} <span style="color:#facc15;">Lv.${lv}</span></div><div class="move-cost">⚡ ${m.cost} ${m.combo ? '• 3 cliques!' : ''}</div>`;
    btn.onclick = () => usePlayerMove(origIdx);
    movesRow.appendChild(btn);
  });
  const swapRow = document.getElementById('swap-row');
  swapRow.innerHTML = '';
  b.playerUnits.forEach((pu, i) => {
    const btn = document.createElement('button');
    btn.className = 'swap-btn' + (i === b.activeP ? ' active' : '') + (pu.hp <= 0 ? ' ko' : '');
    btn.textContent = ROSTER[pu.id].name.split(' ')[0];
    btn.disabled = pu.hp <= 0 || b.over;
    btn.onclick = () => { b.activeP = i; playTone(440, 0.08); renderBattleHud(); };
    swapRow.appendChild(btn);
  });
}

function usePlayerMove(origIdx) {
  const b = state.battle; if (!b || b.over) return;
  const u = b.playerUnits[b.activeP];
  const m = ROSTER[u.id].moves[origIdx];
  const lv = state.owned[u.id].moveLevels[origIdx] || 1;
  if (b.charge < m.cost) return;
  b.charge -= m.cost;
  if (m.combo) {
    b.combo = { m, lv, clicks: 0, max: 3 };
    const cb = document.getElementById('combo-banner');
    cb.classList.remove('hidden'); cb.textContent = `⚡ CLIQUE PARA COMBO (0/3)`;
    logBattle(`Acerte 3 cliques para potencializar ${m.name}!`);
  } else {
    executeMove(u, b.enemyUnits[b.activeE], m, lv, 1.0, true);
  }
  renderBattleHud();
}

function triggerComboClick() {
  const b = state.battle; if (!b || !b.combo) return;
  b.combo.clicks++;
  playTone(500 + b.combo.clicks * 120, 0.08);
  const cb = document.getElementById('combo-banner');
  cb.textContent = `⚡ CLIQUE PARA COMBO (${b.combo.clicks}/3)`;
  if (b.combo.clicks >= 3) {
    const { m, lv } = b.combo; b.combo = null; cb.classList.add('hidden');
    executeMove(b.playerUnits[b.activeP], b.enemyUnits[b.activeE], m, lv, 1.35, true);
  }
}

function executeMove(actor, target, m, lv, mult, isPlayer) {
  const b = state.battle;
  const power = m.power * (1 + (lv - 1) * 0.25) * mult * actor.stats.dmgMult;
  if (m.type === 'heal') {
    const amt = Math.round(power * actor.stats.healMult);
    actor.hp = Math.min(actor.maxHp, actor.hp + amt);
    spawnParticle(isPlayer ? 230 : 620, 260, '#4ade80');
    logBattle(`${ROSTER[actor.id].name} curou +${amt} HP!`);
  } else if (m.type === 'shield') {
    actor.effects.shield = 6;
    logBattle(`${ROSTER[actor.id].name} ativou escudo!`);
  } else if (m.type === 'snap') {
    logBattle(`💎 THANOS ESTALOU OS DEDOS!`);
    playTone(120, 0.5, 'sawtooth', 0.14);
    b.playerUnits.forEach(pu => { pu.hp = Math.max(0, pu.hp - Math.round(pu.maxHp * 0.7)); spawnParticle(230, 260, '#facc15'); });
  } else if (m.type === 'aoe') {
    const list = isPlayer ? b.enemyUnits : b.playerUnits;
    list.forEach(t => {
      if (t.hp <= 0) return;
      let dmg = Math.round(power * t.stats.defMult);
      if (t.effects.shield > 0) dmg = Math.round(dmg * 0.45);
      t.hp = Math.max(0, t.hp - dmg);
      t.anim = 'hurt'; t.animT = 0.35;
      if (m.effect) t.effects[m.effect] = 5;
    });
    spawnParticle(isPlayer ? 620 : 230, 260, '#f97316');
    logBattle(`${ROSTER[actor.id].name} usou ${m.name} em todos!`);
  } else {
    let dmg = Math.round(power * target.stats.defMult);
    if (target.effects.shield > 0) dmg = Math.round(dmg * 0.45);
    target.hp = Math.max(0, target.hp - dmg);
    target.anim = 'hurt'; target.animT = 0.35;
    if (m.effect) target.effects[m.effect] = 5;
    spawnParticle(isPlayer ? 620 : 230, 260, '#38bdf8');
    logBattle(`${ROSTER[actor.id].name} usou ${m.name} (${dmg} dano)!`);
  }
  playTone(isPlayer ? 420 : 200, 0.12);
  checkBattleEnd();
}

function checkBattleEnd() {
  const b = state.battle;
  if (b.enemyUnits[b.activeE].hp <= 0) {
    const nextE = b.enemyUnits.findIndex(u => u.hp > 0);
    if (nextE >= 0) b.activeE = nextE;
    else {
      b.over = true; b.playerUnits.forEach(u => u.anim = 'victory');
      state.coins += 120;
      logBattle('🎉 VITÓRIA! +120 moedas!');
      if (b.onWin) b.onWin();
      setTimeout(() => { alert('Vitória! +120 moedas!'); exitBattle(); }, 900);
    }
  }
  if (b.playerUnits[b.activeP].hp <= 0) {
    const nextP = b.playerUnits.findIndex(u => u.hp > 0);
    if (nextP >= 0) b.activeP = nextP;
    else {
      b.over = true; logBattle('Derrota... tente novamente!');
      setTimeout(() => { alert('Sua equipe foi derrotada.'); exitBattle(); }, 900);
    }
  }
}

function playerEmote(kind) {
  if (!state.battle) return;
  const u = state.battle.playerUnits[state.battle.activeP];
  u.anim = kind; u.animT = 1.6;
  playTone(kind === 'dance' ? 660 : 300, 0.15);
}
function exitBattle() { state.battle = null; document.getElementById('combo-banner').classList.add('hidden'); showScreen('map'); }

function renderBattle(t) {
  const b = state.battle, c = document.getElementById('battle-canvas'), ctx = c.getContext('2d');
  c.width = c.clientWidth; c.height = c.clientHeight;
  if (!b.over) {
    const p = b.playerUnits[b.activeP];
    b.charge = Math.min(100, b.charge + 0.22 * p.stats.chargeMult);
    document.getElementById('charge-fill').style.width = b.charge + '%';
    b.enemyTimer += 0.016;
    if (b.enemyTimer > 3.2) {
      b.enemyTimer = 0;
      const e = b.enemyUnits[b.activeE];
      if (e.hp > 0 && !e.effects.freeze && !e.effects.popsicle) {
        const moves = ROSTER[e.id].moves;
        const m = moves[Math.floor(Math.random() * moves.length)];
        executeMove(e, p, m, 1, 0.75, false);
      }
    }
    [...b.playerUnits, ...b.enemyUnits].forEach(u => {
      Object.keys(u.effects).forEach(k => { u.effects[k] -= 0.016; if (u.effects[k] <= 0) delete u.effects[k]; });
      if (u.animT > 0) { u.animT -= 0.016; if (u.animT <= 0) u.anim = 'idle'; }
    });
  }
  ctx.fillStyle = '#182442'; ctx.fillRect(0, 0, c.width, c.height);
  ctx.fillStyle = '#0f172a'; ctx.fillRect(0, c.height * 0.6, c.width, c.height);

  const px = c.width * 0.28, ex = c.width * 0.72, py = c.height * 0.56;
  const pu = b.playerUnits[b.activeP], eu = b.enemyUnits[b.activeE];
  drawMiniTitan(ctx, pu.id, px, py, 1.5, pu.skinIdx, pu.hp > 0 ? pu.anim : 'ko', t, pu.effects);
  drawMiniTitan(ctx, eu.id, ex, py, eu.id === 'thanos' ? 1.8 : 1.5, 0, eu.hp > 0 ? eu.anim : 'ko', t, eu.effects);

  const drawHp = (x, unit, name) => {
    ctx.fillStyle = '#000'; ctx.fillRect(x - 70, py - 115, 140, 14);
    ctx.fillStyle = '#22c55e'; ctx.fillRect(x - 68, py - 113, 136 * (unit.hp / unit.maxHp), 10);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(`${name} (${unit.hp}/${unit.maxHp})`, x, py - 122);
  };
  drawHp(px, pu, ROSTER[pu.id].name);
  drawHp(ex, eu, ROSTER[eu.id].name);

  b.particles.forEach(pt => {
    pt.x += pt.vx; pt.y += pt.vy; pt.life--;
    ctx.fillStyle = pt.color; ctx.beginPath(); ctx.arc(pt.x, pt.y, 4, 0, Math.PI*2); ctx.fill();
  });
  b.particles = b.particles.filter(pt => pt.life > 0);
}

/* ====== COLEÇÃO, SKINS, CHIPS, GOLPES ====== */
function renderCollection() {
  const grid = document.getElementById('collection-grid'); grid.innerHTML = '';
  Object.values(state.owned).forEach(own => {
    const c = ROSTER[own.id], inTeam = state.team.includes(own.id);
    const card = document.createElement('div');
    card.className = `card rarity-${c.rarity}`;
    card.innerHTML = `<div class="row" style="justify-content:space-between;"><strong>${c.name}</strong><span class="stars">${'★'.repeat(c.rarity)}</span></div>
      <div class="row"><span class="tag">${STYLES[c.style].icon} ${c.style}</span><span class="tag">Cópias: ${own.copies}</span></div>
      <div class="row"><button class="nav-btn" onclick="toggleTeam('${own.id}')">${inTeam ? 'Remover Equipe' : 'Colocar Equipe'}</button>
      <button class="nav-btn" style="background:#ca8a04;" onclick="openCharEditor('${own.id}')">Editar</button></div>`;
    grid.appendChild(card);
  });
}

function toggleTeam(id) {
  if (state.team.includes(id)) {
    if (state.team.length > 1) state.team = state.team.filter(x => x !== id);
  } else if (state.team.length < 3) state.team.push(id);
  renderCollection(); updateTopBar();
}

function openCharEditor(id) {
  const c = ROSTER[id], own = state.owned[id];
  const body = document.getElementById('modal-body');
  let movesHtml = own.movesOrder.map((origIdx, slot) => {
    const m = c.moves[origIdx], lv = own.moveLevels[origIdx] || 1;
    return `<div style="background:#0f172a;padding:10px;border-radius:10px;margin-bottom:8px;">
      <div class="row" style="justify-content:space-between;"><strong>Slot ${slot+1}: ${m.name} (Lv.${lv})</strong>
      <div class="row"><button class="nav-btn" style="background:#eab308;color:#111;" onclick="upgradeMove('${id}',${origIdx})">Melhorar (60🪙)</button>
      ${slot < 2 ? `<button class="nav-btn" onclick="swapMoveSlot('${id}',${slot})">⇄ Trocar</button>` : ''}</div></div>
      <div class="yellow-bar" style="margin-top:6px;"><div style="width:${Math.min(100, lv*25)}%;"></div></div>
    </div>`;
  }).join('');
  let chipsHtml = CHIPS.map(ch => `<button class="nav-btn ${own.chipId===ch.id?'active':''}" onclick="equipChip('${id}','${ch.id}')">${ch.name} (${ch.desc})</button>`).join('');
  let skinsHtml = c.skins.map((sk, idx) => `<button class="nav-btn ${own.skinIdx===idx?'active':''}" onclick="equipSkin('${id}',${idx})">${sk.name}</button>`).join('');
  body.innerHTML = `<h2 style="margin-top:0;">${c.name} — Editor</h2>
    <h3>Melhorar & Reordenar Golpes</h3>${movesHtml}
    <h3>Chips</h3><div class="row">${chipsHtml}</div>
    <h3>Skins</h3><div class="row">${skinsHtml}</div>`;
  document.getElementById('modal-backdrop').classList.remove('hidden');
}

function upgradeMove(id, origIdx) {
  if (state.coins < 60) return alert('Moedas insuficientes!');
  state.coins -= 60; state.owned[id].moveLevels[origIdx]++;
  playTone(720, 0.12); updateTopBar(); openCharEditor(id);
}
function swapMoveSlot(id, slot) {
  const arr = state.owned[id].movesOrder;
  [arr[slot], arr[slot+1]] = [arr[slot+1], arr[slot]];
  openCharEditor(id);
}
function equipChip(id, chipId) { state.owned[id].chipId = chipId; openCharEditor(id); }
function equipSkin(id, idx) { state.owned[id].skinIdx = idx; openCharEditor(id); }

/* ====== CAIXAS ====== */
function renderBoxes() {
  const grid = document.getElementById('boxes-grid'); grid.innerHTML = '';
  [
    { name:'Caixa Comum', stars:1, price:60, cls:'rarity-1' },
    { name:'Caixa Incomum', stars:2, price:100, cls:'rarity-2' },
    { name:'Caixa Rara', stars:3, price:150, cls:'rarity-3' },
    { name:'Caixa Épica', stars:4, price:220, cls:'rarity-4' },
    { name:'Caixa Lendária', stars:5, price:320, cls:'rarity-5' }
  ].forEach(bx => {
    const card = document.createElement('div');
    card.className = `card ${bx.cls}`;
    card.innerHTML = `<strong>${bx.name}</strong><div class="stars">${'★'.repeat(bx.stars)}</div>
      <button class="nav-btn" style="background:var(--accent);color:#111;" onclick="openBox(${bx.stars},${bx.price})">Abrir (${bx.price}🪙)</button>`;
    grid.appendChild(card);
  });
}

function openBox(maxStars, price) {
  if (state.coins < price) return alert('Moedas insuficientes!');
  state.coins -= price;
  const pool = Object.values(ROSTER).filter(c => !c.exclusive && !c.isBoss && c.rarity <= maxStars);
  const pick = pool[Math.floor(Math.random() * pool.length)] || ROSTER.spiderman;
  const isNew = addChar(pick.id);
  playTone(760, 0.25); updateTopBar();
  document.getElementById('modal-body').innerHTML = `<div class="box-reveal">
    <div style="font-size:14px;color:var(--accent);font-weight:800;">${isNew ? 'NOVO BONECO!' : 'CÓPIA REPETIDA (+8% HP)'}</div>
    <h2>${pick.name}</h2><div class="stars" style="font-size:22px;">${'★'.repeat(pick.rarity)}</div>
    <p>${STYLES[pick.style].icon} ${pick.style} • ${pick.team}</p></div>`;
  document.getElementById('modal-backdrop').classList.remove('hidden');
}

/* ====== TORNEIOS, MISSÕES, COMUNICADOR ====== */
function renderTournaments() {
  const grid = document.getElementById('tournaments-grid'); grid.innerHTML = '';
  TOURNAMENTS.forEach(tr => {
    const won = state.trophies.includes(tr.id);
    const card = document.createElement('div'); card.className = 'card rarity-5';
    card.innerHTML = `<strong>🏆 ${tr.name}</strong><div style="font-size:12px;color:#cbd5e1;">Prêmio final: ${ROSTER[tr.prizeChar].name} + ${tr.prizeCoins}🪙</div>
      <button class="nav-btn" style="background:${won?'#16a34a':'#2563eb'};" onclick="startTournament('${tr.id}')">${won ? 'Conquistado (Jogar novamente)' : 'Participar'}</button>`;
    grid.appendChild(card);
  });
}
function startTournament(id) {
  const tr = TOURNAMENTS.find(x => x.id === id);
  const finalEnemies = tr.rounds[tr.rounds.length - 1];
  startBattle(finalEnemies, id, tr.name, () => {
    if (!state.trophies.includes(id)) state.trophies.push(id);
    state.coins += tr.prizeCoins;
    addChar(tr.prizeChar);
  });
}

function renderMissions() {
  const grid = document.getElementById('missions-grid'); grid.innerHTML = '';
  MISSIONS.forEach(ms => {
    const done = state.completedMissions.includes(ms.id);
    const card = document.createElement('div'); card.className = 'card rarity-3';
    card.innerHTML = `<strong>${ms.title}</strong><div style="font-size:12px;color:#cbd5e1;">${ms.desc}</div>
      <div class="tag">${ms.rewardText}</div>
      <button class="nav-btn" style="background:${done?'#16a34a':'#2563eb'};" onclick="startMission('${ms.id}')">${done?'Completa':'Iniciar Missão'}</button>`;
    grid.appendChild(card);
  });
}
function startMission(id) {
  const ms = MISSIONS.find(x => x.id === id); if (!ms) return;
  startBattle(ms.enemies, id, ms.title, () => {
    if (!state.completedMissions.includes(ms.id)) state.completedMissions.push(ms.id);
    state.coins += ms.coins;
    if (ms.unlock) addChar(ms.unlock);
  });
}

function openCommunicator() {
  document.getElementById('comm-badge').classList.add('hidden');
  document.getElementById('modal-body').innerHTML = `<h2 style="margin-top:0;color:#38bdf8;">📡 Comunicador dos Vingadores</h2>` +
    MESSAGES.map((m,i) => `<div style="background:#0f172a;padding:12px;border-radius:10px;margin-bottom:8px;border-left:4px solid #38bdf8;">
      <strong>${m.from}</strong><p style="margin:6px 0;font-size:13px;">${m.text}</p>
      <button class="nav-btn" onclick="closeModal();MESSAGES[${i}].action()">Ir para o local</button></div>`).join('');
  document.getElementById('modal-backdrop').classList.remove('hidden');
}

function closeModal() { document.getElementById('modal-backdrop').classList.add('hidden'); }

renderStarters();
setLocation('wakanda');
requestAnimationFrame(loop);