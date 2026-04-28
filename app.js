const baseCards = [
  {id:'if-blank', type:'IF', name:'ブランクIFカード', category:'テンプレート', image:'image1.png', effect:'企業や学校の独自条件を登録するためのブランクカード。', rarity:'N'},
  {id:'then-blank', type:'THEN', name:'ブランクTHENカード', category:'テンプレート', image:'image2.png', effect:'企業や学校の独自アクションを登録するためのブランクカード。', rarity:'N'},
  {id:'if-beacon', type:'IF', name:'ビーコン', category:'位置検知', image:'image3.png', effect:'人や物が近づいたことを検知する。', rarity:'R'},
  {id:'if-alcohol', type:'IF', name:'アルコール検知器', category:'安全・健康', image:'image4.png', effect:'呼気中のアルコール濃度を測定する。', rarity:'R'},
  {id:'if-weight', type:'IF', name:'重さセンサー', category:'計量', image:'image5.png', effect:'重さの変化を検知する。', rarity:'R'},
  {id:'if-nfc', type:'IF', name:'NFC', category:'認証', image:'image6.png', effect:'カードやスマートフォンのタッチを検知する。', rarity:'R'},
  {id:'if-human', type:'IF', name:'人感センサー', category:'空間', image:'image7.png', effect:'人の存在や動きを検知する。', rarity:'R'},
  {id:'if-sound', type:'IF', name:'音量センサー', category:'環境', image:'image8.png', effect:'音の大きさや騒音を検知する。', rarity:'R'},
  {id:'if-wearable', type:'IF', name:'ウェアラブル生体センサー', category:'ヘルスケア', image:'image9.png', effect:'心拍などの身体データを取得する。', rarity:'SR'},
  {id:'if-brainwave', type:'IF', name:'脳波センサー', category:'ヘルスケア', image:'image10.png', effect:'集中・リラックスなどの状態変化を推定する。', rarity:'SR'},
  {id:'if-weather', type:'IF', name:'天気サービス', category:'Webサービス', image:'image11.png', effect:'天気情報を取得し条件に使う。', rarity:'R'},
  {id:'if-co2', type:'IF', name:'CO2センサー', category:'環境', image:'image12.png', effect:'CO2濃度を測定し換気状態を見える化する。', rarity:'SR'},
  {id:'if-temp', type:'IF', name:'温度・湿度センサー', category:'環境', image:'image13.png', effect:'温度と湿度の変化を検知する。', rarity:'R'},
  {id:'if-water', type:'IF', name:'水漏れセンサー', category:'防災', image:'image14.png', effect:'床や設備周辺の水漏れを検知する。', rarity:'R'},
  {id:'if-powerfloor', type:'IF', name:'発電床', category:'エネルギー', image:'image15.png', effect:'人が踏んだ動きから発電・通行を検知する。', rarity:'SR'},
  {id:'if-robot', type:'IF', name:'コミュニケーションロボット', category:'対話', image:'image16.png', effect:'対話・顔認識・案内などをきっかけにできる。', rarity:'SR'},
  {id:'if-aicamera', type:'IF', name:'AIカメラ', category:'画像AI', image:'image17.png', effect:'人・物・状況を画像から認識する。', rarity:'SSR'},
  {id:'if-accel', type:'IF', name:'加速度センサー', category:'スマートフォン', image:'image18.png', effect:'スマートフォンの動きや傾きを検知する。', rarity:'R'},
  {id:'if-light', type:'IF', name:'照度センサー', category:'スマートフォン', image:'image19.png', effect:'周囲の明るさを検知する。', rarity:'R'},
  {id:'if-proximity', type:'IF', name:'近接センサー', category:'スマートフォン', image:'image20.png', effect:'物体が近づいたことを検知する。', rarity:'R'},
  {id:'if-auxbeacon', type:'IF', name:'補助発電ビーコン', category:'位置検知', image:'image21.png', effect:'場所情報と省電力発信を組み合わせる。', rarity:'SR'},
  {id:'if-pressure', type:'IF', name:'気圧センサー', category:'スマートフォン', image:'image22.png', effect:'気圧や高度の変化を検知する。', rarity:'R'},
  {id:'if-gps', type:'IF', name:'GPS', category:'スマートフォン', image:'image23.png', effect:'位置情報を条件に使う。', rarity:'R'},
  {id:'if-time', type:'IF', name:'年月日時刻', category:'時刻', image:'image24.png', effect:'日時や曜日を条件に使う。', rarity:'N'},
  {id:'if-button', type:'IF', name:'バーチャルボタン', category:'スマートフォン', image:'image25.png', effect:'画面上のボタン操作をきっかけにする。', rarity:'N'},
  {id:'if-motion', type:'IF', name:'モーションセンサー', category:'空間', image:'image26.png', effect:'動きや通過を検知する。', rarity:'R'},
  {id:'if-openclose', type:'IF', name:'開閉センサー', category:'防犯・設備', image:'image27.png', effect:'ドアや窓の開閉を検知する。', rarity:'R'},

  {id:'then-remote', type:'THEN', name:'スマートリモコン', category:'家電制御', image:'image28.png', effect:'家電や設備を遠隔制御する。', rarity:'R'},
  {id:'then-robot', type:'THEN', name:'コミュニケーションロボット', category:'対話', image:'image29.png', effect:'話しかける、案内する、ライトを光らせる。', rarity:'SR'},
  {id:'then-plush', type:'THEN', name:'しゃべるぬいぐるみ', category:'対話', image:'image30.png', effect:'親しみやすい声で話しかける。', rarity:'R'},
  {id:'then-watch', type:'THEN', name:'スマートウォッチ', category:'通知', image:'image31.png', effect:'アラーム・メッセージ・情報表示を行う。', rarity:'R'},
  {id:'then-glass', type:'THEN', name:'スマートグラス', category:'現場支援', image:'image32.png', effect:'視界上に情報や手順を表示する。', rarity:'SR'},
  {id:'then-feeder', type:'THEN', name:'ペット給餌器', category:'自動化', image:'image33.png', effect:'餌を与える・状態を知らせる。', rarity:'N'},
  {id:'then-mail', type:'THEN', name:'メール', category:'通知', image:'image34.png', effect:'関係者にメールを送信する。', rarity:'N'},
  {id:'then-sns', type:'THEN', name:'SNS', category:'発信', image:'image35.png', effect:'SNSに情報を投稿・共有する。', rarity:'N'},
  {id:'then-aroma', type:'THEN', name:'アロマディフューザー', category:'空間演出', image:'image36.png', effect:'香りで空間体験を変える。', rarity:'R'},
  {id:'then-lightbar', type:'THEN', name:'回転灯', category:'警告', image:'image37.png', effect:'光で異常や注意を知らせる。', rarity:'R'},
  {id:'then-drone', type:'THEN', name:'ドローン', category:'移動体', image:'image38.png', effect:'撮影・運搬・巡回を行う。', rarity:'SSR'},
  {id:'then-lock', type:'THEN', name:'スマートロック', category:'防犯', image:'image39.png', effect:'鍵を施錠・解錠する。', rarity:'SR'},
  {id:'then-curtain', type:'THEN', name:'スマートカーテン', category:'環境制御', image:'image40.png', effect:'カーテンを開閉する。', rarity:'R'},
  {id:'then-beep', type:'THEN', name:'ビープ音', category:'スマートフォン', image:'image41.png', effect:'警告音や確認音を鳴らす。', rarity:'N'},
  {id:'then-message', type:'THEN', name:'メッセージ表示', category:'スマートフォン', image:'image42.png', effect:'画面にメッセージを表示する。', rarity:'N'},
  {id:'then-sfx', type:'THEN', name:'効果音再生', category:'スマートフォン', image:'image43.png', effect:'効果音を再生して体験を演出する。', rarity:'N'},
  {id:'then-url', type:'THEN', name:'URLを開く', category:'スマートフォン', image:'image44.png', effect:'指定URLや教材ページを開く。', rarity:'N'},
  {id:'then-notify', type:'THEN', name:'画面通知', category:'スマートフォン', image:'image45.png', effect:'プッシュ通知や画面通知を出す。', rarity:'N'},
  {id:'then-file', type:'THEN', name:'ファイルを開く', category:'スマートフォン', image:'image46.png', effect:'資料・マニュアル・教材を開く。', rarity:'N'},
  {id:'then-phone-light', type:'THEN', name:'ライト', category:'スマートフォン', image:'image47.png', effect:'スマートフォンのライトを点灯する。', rarity:'N'},
  {id:'then-tts', type:'THEN', name:'テキスト読み上げ', category:'スマートフォン', image:'image48.png', effect:'テキストを音声で読み上げる。', rarity:'N'},
  {id:'then-vibe', type:'THEN', name:'バイブレーション', category:'スマートフォン', image:'image49.png', effect:'振動で知らせる。', rarity:'N'},
  {id:'then-music', type:'THEN', name:'音楽再生', category:'スマートフォン', image:'image50.png', effect:'音楽を再生して状況を演出する。', rarity:'N'},
  {id:'then-fingerbot', type:'THEN', name:'指ロボット', category:'物理操作', image:'image51.png', effect:'物理スイッチを押す。', rarity:'SR'},
  {id:'then-plug', type:'THEN', name:'スマートプラグ', category:'電源制御', image:'image52.png', effect:'電源のON/OFFを制御する。', rarity:'R'}
];

const quests = [
  {id:'q-school-air', icon:'🏫', title:'教室の集中力を守れ', field:'教育', difficulty:'★☆☆', reward:120, story:'授業中、教室の空気が悪くなると集中力が落ちる。生徒が自分で環境を考えられる仕組みを作ろう。', goal:'CO2・温湿度・通知を使い、換気行動を促す。'},
  {id:'q-town-energy', icon:'🏙️', title:'夜の商店街を省エネ化せよ', field:'地域DX', difficulty:'★★☆', reward:150, story:'商店街の共有部で無駄な照明電力が発生している。安全性を落とさず省エネする仕組みを作ろう。', goal:'人感・照度・時刻を使い、照明や通知を制御する。'},
  {id:'q-care-safety', icon:'👵', title:'高齢者施設の見守りクエスト', field:'介護・福祉', difficulty:'★★☆', reward:180, story:'夜間の巡回負担が大きい。異常の兆候を早く見つけ、スタッフへ自然に知らせたい。', goal:'人感・開閉・ロボット・通知を組み合わせる。'},
  {id:'q-factory', icon:'🏭', title:'新人でも現場判断できる工場', field:'企業研修', difficulty:'★★★', reward:220, story:'新人が設備点検で迷ってしまう。現場で状況を検知し、マニュアルをすぐ出す仕組みを考えよう。', goal:'AIカメラ・スマートグラス・ファイル表示を組み合わせる。'},
  {id:'q-disaster', icon:'🌧️', title:'豪雨時の避難サポート', field:'防災', difficulty:'★★★', reward:240, story:'急な雨や水漏れ・増水の兆候を検知し、地域や学校に早く知らせる。', goal:'天気・水漏れ・通知・SNSを組み合わせる。'},
  {id:'q-tourism', icon:'🚌', title:'修学旅行を探究ゲームに変えろ', field:'観光・探究', difficulty:'★★☆', reward:160, story:'生徒が訪問先で受け身になりがち。場所に応じたミッションを出し、学びを記録したい。', goal:'GPS・NFC・URL・メッセージ表示を組み合わせる。'}
];

const initialState = {
  ex: 300,
  owned: ['if-beacon','if-human','if-co2','if-temp','if-gps','if-time','if-button','if-openclose','then-remote','then-robot','then-mail','then-message','then-url','then-notify','then-file','then-tts','then-plug'],
  ifSlots: [],
  thenSlots: [],
  currentQuest: null,
  logs: [],
  customCards: []
};
let state = loadState();
let activeFilter = 'all';

function loadState(){
  const saved = localStorage.getItem('iflink-ex-quest-state');
  if(saved){
    try { return {...initialState, ...JSON.parse(saved)}; } catch(e) {}
  }
  return structuredClone(initialState);
}
function save(){ localStorage.setItem('iflink-ex-quest-state', JSON.stringify(state)); }
function allCards(){ return [...baseCards, ...(state.customCards || [])]; }
function byId(id){ return allCards().find(c => c.id === id); }
function ownedCards(){ return allCards().filter(c => state.owned.includes(c.id)); }

function init(){
  bindNav(); bindActions(); renderAll();
}
function bindNav(){
  document.querySelectorAll('.nav-btn').forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));
  document.querySelectorAll('[data-jump]').forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.jump)));
}
function switchTab(tab){
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === tab));
  window.scrollTo({top:0, behavior:'smooth'});
}
function bindActions(){
  document.getElementById('startRandomQuest').addEventListener('click', () => selectQuest(quests[Math.floor(Math.random()*quests.length)].id));
  document.getElementById('generateSolution').addEventListener('click', generateSolution);
  document.getElementById('clearSlots').addEventListener('click', () => { state.ifSlots=[]; state.thenSlots=[]; save(); renderAll(); });
  document.getElementById('openPack').addEventListener('click', openPack);
  document.getElementById('resetDemo').addEventListener('click', () => { if(confirm('デモ状態を初期化しますか？')){ localStorage.removeItem('iflink-ex-quest-state'); state=structuredClone(initialState); renderAll(); toast('初期化しました'); } });
  document.querySelectorAll('.filter').forEach(btn => btn.addEventListener('click', e => { activeFilter = e.currentTarget.dataset.filter; document.querySelectorAll('.filter').forEach(f => f.classList.toggle('active', f.dataset.filter === activeFilter)); renderCards(); }));
  document.getElementById('closeDialog').addEventListener('click', () => document.getElementById('cardDialog').close());
  document.getElementById('assetForm').addEventListener('submit', createCustomCard);
}

function renderAll(){
  const total = allCards().length;
  const owned = state.owned.length;
  document.getElementById('exPoints').textContent = state.ex;
  document.getElementById('level').textContent = Math.max(1, Math.floor(state.ex/500)+1);
  document.getElementById('ownedCount').textContent = owned;
  document.getElementById('totalCount').textContent = total;
  document.getElementById('ifOwnedCount').textContent = ownedCards().filter(c=>c.type==='IF').length;
  document.getElementById('thenOwnedCount').textContent = ownedCards().filter(c=>c.type==='THEN').length;
  document.getElementById('customCount').textContent = (state.customCards || []).length;
  renderQuests(); renderSlots(); renderCards(); renderLog(); renderCurrentQuest();
}
function renderQuests(){
  const grid = document.getElementById('questGrid');
  grid.innerHTML = quests.map(q => `
    <article class="quest-card">
      <div class="quest-icon" style="font-size:34px">${q.icon}</div>
      <h4>${q.title}</h4>
      <p>${q.story}</p>
      <div class="quest-meta"><span class="pill">${q.field}</span><span class="pill">${q.difficulty}</span><span class="pill">+${q.reward}EX</span></div>
      <button class="primary" onclick="selectQuest('${q.id}')">このクエストを選択</button>
    </article>`).join('');
}
window.selectQuest = function(id){
  state.currentQuest = id; save(); renderCurrentQuest(); switchTab('builder'); toast('クエストを選択しました');
}
function renderCurrentQuest(){
  const box = document.getElementById('currentQuestBox');
  const q = quests.find(x => x.id === state.currentQuest);
  if(!q){ box.innerHTML = '<span>現在のテーマ</span><strong>未選択：クエストから選択してください</strong>'; return; }
  box.innerHTML = `<span>${q.field} / ${q.difficulty} / クリア報酬 +${q.reward}EX</span><strong>${q.icon} ${q.title}</strong><p style="margin:8px 0 0;color:#cfe2ef">GOAL：${q.goal}</p>`;
}
function renderSlots(){
  const render = (ids, elId, max, type) => {
    const el = document.getElementById(elId); const items = [];
    ids.forEach(id => { const c=byId(id); if(c) items.push(`<div class="slot"><img src="${imgPath(c)}" alt="${c.name}"><span>${c.name}</span><button aria-label="外す" onclick="removeFromSlot('${type}','${c.id}')">×</button></div>`); });
    for(let i=ids.length;i<max;i++) items.push(`<div class="slot"><span>カードを選択</span></div>`);
    el.innerHTML = items.join('');
  };
  render(state.ifSlots,'ifSlots',2,'IF');
  render(state.thenSlots,'thenSlots',2,'THEN');
}
window.removeFromSlot = function(type,id){
  if(type==='IF') state.ifSlots = state.ifSlots.filter(x=>x!==id);
  else state.thenSlots = state.thenSlots.filter(x=>x!==id);
  save(); renderAll();
}
function renderCards(){
  renderCardGrid('collectionGrid', false);
  renderCardGrid('builderCards', true);
}
function renderCardGrid(elId, forBuilder){
  const el = document.getElementById(elId); if(!el) return;
  let cards = allCards();
  const filter = activeFilter;
  if(filter === 'IF') cards = cards.filter(c=>c.type==='IF');
  if(filter === 'THEN') cards = cards.filter(c=>c.type==='THEN');
  if(filter === 'owned') cards = cards.filter(c=>state.owned.includes(c.id));
  if(filter === 'locked') cards = cards.filter(c=>!state.owned.includes(c.id));
  if(forBuilder) cards = cards.filter(c => state.owned.includes(c.id));
  el.innerHTML = cards.map(c => cardHTML(c, forBuilder)).join('');
}
function imgPath(c){ return c.image?.startsWith('image') ? `assets/cards/${c.image}` : c.image; }
function cardHTML(c, forBuilder=false){
  const owned = state.owned.includes(c.id);
  const art = c.image?.startsWith('custom:') ? `<div class="custom-card-art"><div><span>${c.type==='IF'?'🔍':'⚙️'}</span>${escapeHTML(c.name)}</div></div>` : `<img src="${imgPath(c)}" alt="${escapeHTML(c.name)}">`;
  return `<article class="game-card ${owned?'':'locked'}" onclick="${forBuilder ? `chooseCard('${c.id}')` : `openCard('${c.id}')`}">
    <div class="card-media">${art}</div>
    <div class="card-info">
      <span class="type-chip ${c.type==='IF'?'if':'then'}">${c.type} / ${c.rarity}</span>
      <h4>${escapeHTML(c.name)}</h4>
      <p>${escapeHTML(c.category)}｜${escapeHTML(c.effect)}</p>
    </div>
  </article>`;
}
window.chooseCard = function(id){
  const c = byId(id); if(!c) return;
  if(!state.owned.includes(id)){ toast('未獲得カードです'); return; }
  if(c.type === 'IF'){
    if(state.ifSlots.includes(id)) return;
    if(state.ifSlots.length >= 2){ toast('IFカードは2枚までです'); return; }
    state.ifSlots.push(id);
  } else {
    if(state.thenSlots.includes(id)) return;
    if(state.thenSlots.length >= 2){ toast('THENカードは2枚までです'); return; }
    state.thenSlots.push(id);
  }
  save(); renderSlots(); toast(`${c.name}をセット`);
}
window.openCard = function(id){
  const c = byId(id); const owned = state.owned.includes(id);
  const body = document.getElementById('dialogBody');
  const art = c.image?.startsWith('custom:') ? `<div class="custom-card-art"><div><span>${c.type==='IF'?'🔍':'⚙️'}</span>${escapeHTML(c.name)}</div></div>` : `<img src="${imgPath(c)}" alt="${escapeHTML(c.name)}">`;
  body.innerHTML = `<div class="dialog-content">
    <div class="dialog-image">${art}</div>
    <div>
      <span class="type-chip ${c.type==='IF'?'if':'then'}">${c.type} / ${c.rarity}</span>
      <h3>${escapeHTML(c.name)}</h3>
      <p style="color:#cfe2ef;line-height:1.7">${escapeHTML(c.effect)}</p>
      <div class="detail-list">
        <div><strong>カテゴリ：</strong>${escapeHTML(c.category)}</div>
        <div><strong>状態：</strong>${owned?'所持中':'未獲得'}</div>
        <div><strong>使い方：</strong>${c.type==='IF'?'課題の兆候・条件・入力として使います。':'通知・制御・表示・移動などの実行手段として使います。'}</div>
      </div>
      ${owned ? `<button class="primary" style="margin-top:18px" onclick="chooseCard('${c.id}');document.getElementById('cardDialog').close();switchTab('builder')">ビルダーにセット</button>`:''}
    </div>
  </div>`;
  document.getElementById('cardDialog').showModal();
}
function generateSolution(){
  const ifs = state.ifSlots.map(byId).filter(Boolean);
  const thens = state.thenSlots.map(byId).filter(Boolean);
  const q = quests.find(x => x.id === state.currentQuest);
  if(ifs.length === 0 || thens.length === 0){ toast('IFとTHENを最低1枚ずつ選択してください'); return; }
  const reward = (q?.reward || 80) + (ifs.length + thens.length) * 20;
  const title = createSolutionTitle(q, ifs, thens);
  const text = createSolutionText(q, ifs, thens);
  state.ex += reward;
  const log = { date:new Date().toLocaleString('ja-JP'), title, text, reward, quest:q?.title || '自由テーマ', cards:[...ifs,...thens].map(c=>c.name) };
  state.logs.unshift(log);
  save();
  document.getElementById('solutionTitle').textContent = title;
  document.getElementById('solutionText').textContent = text;
  document.getElementById('scoreRow').innerHTML = `<span class="pill">+${reward}EX</span><span class="pill">実現性 ${score(ifs,thens,'reality')}%</span><span class="pill">学習効果 ${score(ifs,thens,'learn')}%</span><span class="pill">共創度 ${score(ifs,thens,'co')}%</span>`;
  document.getElementById('solutionCard').classList.remove('hidden');
  const stage = document.getElementById('solutionStage');
  stage.classList.add('run');
  document.getElementById('stageCaption').textContent = `${ifs.map(c=>c.name).join('＋')} が条件を検知 → ${thens.map(c=>c.name).join('＋')} がアクションを実行。`;
  setTimeout(()=>stage.classList.remove('run'), 5200);
  renderAll(); confetti(); toast(`ソリューション発動！ +${reward}EX`);
}
function createSolutionTitle(q, ifs, thens){
  const theme = q ? q.title.replace('クエスト','').replace('せよ','') : '共創アイデア';
  return `${theme}：${ifs[0].name} × ${thens[0].name} レシピ`;
}
function createSolutionText(q, ifs, thens){
  const context = q ? `「${q.title}」に対して、` : '';
  return `${context}${ifs.map(c=>c.name).join('・')}で現場の変化を捉え、${thens.map(c=>c.name).join('・')}で関係者に伝える／設備を動かす仕組みです。生徒は「何を条件にし、何を自動化すべきか」をIF THENで整理でき、企業側は自社アセットを教育・研修・PoCテーマへ転換できます。`;
}
function score(ifs, thens, type){
  const seed = ifs.join?.('') || '';
  return Math.min(98, 62 + ifs.length*9 + thens.length*8 + (type==='co'?7:type==='learn'?4:0));
}
function openPack(){
  const pool = allCards().filter(c => !state.owned.includes(c.id));
  if(pool.length === 0){ toast('全カード獲得済みです'); return; }
  const got = [];
  for(let i=0;i<3 && pool.length;i++){
    const idx = Math.floor(Math.random()*pool.length);
    got.push(pool.splice(idx,1)[0]);
  }
  got.forEach(c => state.owned.push(c.id));
  state.ex += 60;
  save();
  document.getElementById('packResults').innerHTML = got.map(c => cardHTML(c,false)).join('');
  renderAll(); confetti(); toast(`新カード${got.length}枚獲得！ +60EX`);
}
function createCustomCard(e){
  e.preventDefault();
  const fd = new FormData(e.currentTarget);
  const type = fd.get('type');
  const id = `custom-${Date.now()}`;
  const card = { id, type, name:fd.get('name'), company:fd.get('company'), category:fd.get('category') || '企業アセット', effect:fd.get('description') || '企業アセットを使った共創カード。', rarity:'EX', image:'custom:' };
  state.customCards.push(card); state.owned.push(id); state.ex += 100; save(); e.currentTarget.reset(); renderAll(); toast('企業アセットカードを作成しました +100EX'); switchTab('collection');
}
function renderLog(){
  const el = document.getElementById('logList');
  if(!state.logs.length){ el.innerHTML = '<div class="empty-pack">まだ成果ログはありません。ビルダーでソリューションを発動してください。</div>'; return; }
  el.innerHTML = state.logs.map(log => `<article class="log-item"><h4>${escapeHTML(log.title)}</h4><p>${escapeHTML(log.text)}</p><div class="log-cards">${log.cards.map(c=>`<span>${escapeHTML(c)}</span>`).join('')}</div><p style="font-size:12px;color:#9bb3c5;margin-top:10px">${escapeHTML(log.date)}｜${escapeHTML(log.quest)}｜+${log.reward}EX</p></article>`).join('');
}
function toast(msg){
  const t = document.createElement('div'); t.className='toast'; t.textContent=msg; document.body.appendChild(t);
  setTimeout(()=>t.classList.add('out'),1700); setTimeout(()=>t.remove(),2050);
}
function confetti(){
  for(let i=0;i<42;i++){
    const c=document.createElement('div'); c.className='confetti';
    c.style.left = Math.random()*100+'vw'; c.style.top = '-14px'; c.style.background = ['#2bd6e8','#ff3b86','#ffbe4d','#53e6a1'][i%4]; c.style.setProperty('--dx', (Math.random()*220-110)+'px'); c.style.animationDelay = (Math.random()*0.25)+'s';
    document.body.appendChild(c); setTimeout(()=>c.remove(),1250);
  }
}
function escapeHTML(s){ return String(s ?? '').replace(/[&<>'"]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#039;','"':'&quot;'}[m])); }

init();
