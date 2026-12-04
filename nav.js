/* ===========================================================
   つくる手帖 — 全ページ共通のメニュー
   使いかた：ページの先頭（<body> の直後）に
     <header class="ttnav" id="ttnav">…予備のリンク…</header>
     <script src="nav.js"></script>        ← articles/ からは ../nav.js
   と書くだけ。メニューの中身を変えるときは、このファイルの MENU だけを直す。
   =========================================================== */
(function(){
  'use strict';
  /* ---- メニューの中身（冊子を増やすときはここに1行足す） ---- */
  var MENU = [
    {g:'くらし', items:[
      {t:'くらしの手帖', d:'家計簿・予定板・ひみつ文書', h:'kurashi.html', m:/^kurashi\.html$|^kakeibo-nenkin\//},
      {t:'手帖の余白',   d:'ピンボールなどのあそび',     h:'yohaku.html',  m:/^yohaku\.html$/}
    ]},
    {g:'福祉の現場', items:[
      {t:'放課後デイ応援帖',   d:'日報・送迎・療育プログラム', h:'ouen.html', m:/^(ouen|ouen-apps|otameshi|sample-renkei|ryoiku[\w-]*)\.html$|^demo\//},
      {t:'デイサービス応援帖', d:'記録・入浴・送迎',           h:'day.html',  m:/^day\.html$/}
    ]},
    {g:'しごと', items:[
      {t:'しごとの手帖', d:'Forguncy の道具と資料', h:'shigoto.html', m:/^shigoto\.html$/}
    ]},
    {g:'つくりかた', items:[
      {t:'記録の手帖', d:'開発記・紹介動画・AIとの付き合い方', h:'kiroku.html', m:/^kiroku\.html$|^articles\//}
    ]}
  ];
  /* 放課後デイ応援帖の中を行き来するための小さな目次 */
  var SUB = {
    when:/^(ouen|ouen-apps|otameshi|sample-renkei|ryoiku[\w-]*)\.html$/,
    items:[
      {t:'応援帖の表紙', h:'ouen.html', m:/^ouen\.html$/},
      {t:'業務応援アプリ', h:'ouen-apps.html', m:/^(ouen-apps|sample-renkei)\.html$/},
      {t:'個別支援計画のたね', h:'ryoiku.html', m:/^ryoiku[\w-]*\.html$/},
      {t:'お試し版', h:'otameshi.html', m:/^otameshi\.html$/}
    ]
  };

  /* ---- このファイルの置き場所 = サイトの一番上 ---- */
  var me = document.currentScript || (function(){var s=document.getElementsByTagName('script');return s[s.length-1];})();
  var root = new URL('.', me.src);
  var rel = decodeURIComponent(location.href.indexOf(root.href)===0 ? location.href.slice(root.href.length) : '').split(/[?#]/)[0] || 'index.html';
  if(/\/$/.test(rel)) rel += 'index.html';
  var url = function(h){ return new URL(h, root).href; };
  var esc = function(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); };

  /* ---- 見た目（ここだけで完結。各ページの古い header.site の指定とは名前が重ならない） ---- */
  var css = ''
  + '.ttnav{position:sticky;top:0;z-index:40;background:rgba(243,241,234,.94);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);border-bottom:1px solid #D8D3C4;font-family:-apple-system,"Hiragino Sans","Noto Sans JP",sans-serif;}'
  + '.ttnav *{box-sizing:border-box;}'
  + '.ttn-in{max-width:960px;margin:0 auto;padding:0 18px;height:58px;display:flex;align-items:center;gap:14px;}'
  + '.ttn-brand{font-family:"Hiragino Mincho ProN","Yu Mincho",serif;font-weight:700;font-size:21px;letter-spacing:.04em;color:#1B2A4A;text-decoration:none;white-space:nowrap;margin-right:auto;}'
  + '.ttn-brand span{color:#C2603A;}'
  + '.ttn-groups{display:flex;gap:4px;align-items:center;}'
  + '.ttn-g{position:relative;}'
  + '.ttn-gb{display:flex;align-items:center;gap:4px;font:inherit;font-size:14px;color:#3A4A66;background:none;border:0;border-radius:8px;padding:8px 11px;cursor:pointer;text-decoration:none;white-space:nowrap;letter-spacing:.03em;}'
  + '.ttn-gb:hover,.ttn-g.open .ttn-gb{background:#ECE9DF;color:#1B2A4A;}'
  + '.ttn-g.cur>.ttn-gb{color:#1B2A4A;font-weight:700;box-shadow:inset 0 -2px 0 #C2603A;border-radius:8px 8px 0 0;}'
  + '.ttn-gb .v{font-size:10px;opacity:.6;transition:transform .15s;}'
  + '.ttn-g.open .ttn-gb .v{transform:rotate(180deg);}'
  + '.ttn-drop{display:none;position:absolute;top:calc(100% + 6px);left:0;min-width:270px;background:#fff;border:1px solid #D8D3C4;border-radius:12px;box-shadow:0 10px 28px rgba(27,42,74,.14);padding:6px;}'
  + '.ttn-g.open .ttn-drop{display:block;}'
  + '.ttn-it{display:block;padding:10px 12px;border-radius:9px;text-decoration:none;color:#1B2A4A;}'
  + '.ttn-it:hover{background:#F3F1EA;}'
  + '.ttn-it b{display:block;font-size:15px;font-weight:700;}'
  + '.ttn-it small{display:block;font-size:12px;color:#7A7567;margin-top:1px;}'
  + '.ttn-it.cur{background:#F3F1EA;box-shadow:inset 3px 0 0 #C2603A;}'
  + '.ttn-burger{display:none;width:44px;height:44px;border:1px solid #D8D3C4;background:#fff;border-radius:10px;cursor:pointer;align-items:center;justify-content:center;flex-direction:column;gap:4px;}'
  + '.ttn-burger i{display:block;width:18px;height:2px;background:#1B2A4A;border-radius:2px;transition:transform .2s,opacity .2s;}'
  + '.ttnav.mopen .ttn-burger i:nth-child(1){transform:translateY(6px) rotate(45deg);}'
  + '.ttnav.mopen .ttn-burger i:nth-child(2){opacity:0;}'
  + '.ttnav.mopen .ttn-burger i:nth-child(3){transform:translateY(-6px) rotate(-45deg);}'
  + '.ttn-panel{display:none;border-top:1px solid #D8D3C4;background:#F3F1EA;max-height:calc(100vh - 58px);overflow:auto;padding:6px 16px 18px;}'
  + '.ttnav.mopen .ttn-panel{display:block;}'
  + '.ttn-ph{font-size:12px;font-weight:700;color:#C2603A;letter-spacing:.12em;margin:14px 4px 4px;}'
  + '.ttn-panel .ttn-it{background:#fff;border:1px solid #E3DFD3;margin-bottom:6px;padding:12px 14px;}'
  + '.ttn-panel .ttn-it.cur{border-color:#C2603A;}'
  + '.ttn-foot{display:flex;gap:16px;justify-content:center;margin-top:14px;font-size:13px;}'
  + '.ttn-foot a{color:#3A4A66;}'
  + '.ttn-sub{border-top:1px solid #E3DFD3;background:rgba(255,255,255,.55);}'
  + '.ttn-sub .ttn-in{height:auto;padding-top:6px;padding-bottom:6px;gap:6px;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;}'
  + '.ttn-sub .ttn-in::-webkit-scrollbar{display:none;}'
  + '.ttn-sub a{flex:none;font-size:12.5px;color:#3A4A66;text-decoration:none;border:1px solid #D8D3C4;background:#fff;border-radius:999px;padding:4px 12px;white-space:nowrap;}'
  + '.ttn-sub a.cur{background:#1B2A4A;border-color:#1B2A4A;color:#fff;}'
  + '.ttn-sub .lbl{flex:none;font-size:11.5px;color:#7A7567;margin-right:2px;}'
  + '@media(max-width:760px){.ttn-groups{display:none;}.ttn-burger{display:flex;}.ttn-in{height:56px;}.ttn-brand{font-size:19px;}.ttn-sub .lbl{display:none;}.ttn-sub .ttn-in{height:auto;}}'
  + '.ttfoot{border-top:1px solid #D8D3C4;background:#ECE9DF;clear:both;font-family:-apple-system,"Hiragino Sans","Noto Sans JP",sans-serif;margin-top:28px;}'
  + '.ttfoot .ttf-in{max-width:960px;margin:0 auto;padding:22px 18px 16px;display:grid;grid-template-columns:repeat(4,1fr);gap:14px 18px;}'
  + '.ttfoot h4{margin:0 0 6px;font-size:12px;font-weight:700;color:#C2603A;letter-spacing:.12em;}'
  + '.ttfoot a{display:block;font-size:13.5px;color:#1B2A4A;text-decoration:none;padding:3px 0;line-height:1.5;}'
  + '.ttfoot a:hover{color:#C2603A;}'
  + '.ttfoot a.cur{font-weight:700;}'
  + '.ttfoot .ttf-bot{max-width:960px;margin:0 auto;padding:10px 18px 22px;border-top:1px dashed #D8D3C4;display:flex;flex-wrap:wrap;gap:6px 18px;align-items:center;font-size:12px;color:#7A7567;}'
  + '.ttfoot .ttf-bot a{display:inline;font-size:12.5px;padding:0;}'
  + '.ttfoot .ttf-bot .c{margin-left:auto;}'
  + '@media(max-width:620px){.ttfoot .ttf-in{grid-template-columns:1fr 1fr;}.ttfoot .ttf-bot .c{margin-left:0;width:100%;}}'
  + '@media print{.ttnav,.ttfoot{display:none!important;}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---- 組み立て ---- */
  var curG = -1;
  MENU.forEach(function(g,gi){ g.items.forEach(function(it){ if(it.m.test(rel)) curG = gi; }); });
  function item(it){ var c = it.m.test(rel); return '<a class="ttn-it'+(c?' cur':'')+'" href="'+url(it.h)+'"'+(c?' aria-current="page"':'')+'><b>'+esc(it.t)+'</b><small>'+esc(it.d)+'</small></a>'; }
  var groups = MENU.map(function(g,gi){
    var cls = 'ttn-g'+(gi===curG?' cur':'');
    if(g.items.length===1){
      return '<div class="'+cls+'"><a class="ttn-gb" href="'+url(g.items[0].h)+'" title="'+esc(g.items[0].d)+'">'+esc(g.g)+'</a></div>';
    }
    return '<div class="'+cls+'"><button class="ttn-gb" type="button" aria-expanded="false">'+esc(g.g)+'<span class="v">▼</span></button>'
      + '<div class="ttn-drop">'+g.items.map(item).join('')+'</div></div>';
  }).join('');
  var panel = MENU.map(function(g){ return '<div class="ttn-ph">'+esc(g.g)+'</div>'+g.items.map(item).join(''); }).join('')
    + '<div class="ttn-foot"><a href="'+url('index.html')+'">表紙へ</a><a href="'+url('sitemap.html')+'">サイトマップ</a></div>';
  var sub = '';
  if(SUB.when.test(rel)){
    sub = '<div class="ttn-sub"><div class="ttn-in"><span class="lbl">放課後デイ応援帖</span>'
      + SUB.items.map(function(s){ var c=s.m.test(rel); return '<a href="'+url(s.h)+'"'+(c?' class="cur" aria-current="page"':'')+'>'+esc(s.t)+'</a>'; }).join('')
      + '</div></div>';
  }
  var hd = document.getElementById('ttnav');
  if(!hd){ hd = document.createElement('header'); hd.id='ttnav'; document.body.insertBefore(hd, document.body.firstChild); }
  hd.className = 'ttnav';
  hd.innerHTML = '<div class="ttn-in"><a class="ttn-brand" href="'+url('index.html')+'">つくる<span>手帖</span></a>'
    + '<nav class="ttn-groups" aria-label="サイト内">'+groups+'</nav>'
    + '<button class="ttn-burger" type="button" aria-label="メニューを開く" aria-expanded="false"><i></i><i></i><i></i></button></div>'
    + '<nav class="ttn-panel" aria-label="サイト内（スマホ）">'+panel+'</nav>' + sub;

  /* ---- ページ下のメニュー（上のメニューと同じ順番） ---- */
  var ft = document.createElement('nav');
  ft.className = 'ttfoot'; ft.setAttribute('aria-label','サイト内（ページ下）');
  ft.innerHTML = '<div class="ttf-in">' + MENU.map(function(g){
      return '<div><h4>'+esc(g.g)+'</h4>' + g.items.map(function(it){ var c=it.m.test(rel); return '<a href="'+url(it.h)+'"'+(c?' class="cur" aria-current="page"':'')+'>'+esc(it.t)+'</a>'; }).join('') + '</div>';
    }).join('') + '</div>'
    + '<div class="ttf-bot"><a href="'+url('index.html')+'">表紙</a><a href="'+url('sitemap.html')+'">サイトマップ</a><a href="'+url('characters.html')+'">なかまたち</a>'
    + '<span class="c">© 2026 つくる手帖 ／ GitHub Pages で公開 ／ 各アプリのデータは利用者の端末内にのみ保存されます</span></div>';
  function placeFoot(){
    var f = document.querySelector('body > footer, footer.site, footer.art-foot');
    if(f && f.parentNode) f.parentNode.insertBefore(ft, f); else document.body.appendChild(ft);
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', placeFoot); else placeFoot();

  /* ---- 動き ---- */
  function closeDrops(except){ hd.querySelectorAll('.ttn-g.open').forEach(function(g){ if(g!==except){ g.classList.remove('open'); var b=g.querySelector('button'); if(b) b.setAttribute('aria-expanded','false'); } }); }
  hd.querySelectorAll('.ttn-g > button').forEach(function(b){
    b.addEventListener('click', function(e){ e.stopPropagation(); var g=b.parentNode; var o=!g.classList.contains('open'); closeDrops(g); g.classList.toggle('open',o); b.setAttribute('aria-expanded',o?'true':'false'); });
  });
  var bg = hd.querySelector('.ttn-burger');
  bg.addEventListener('click', function(e){ e.stopPropagation(); var o=!hd.classList.contains('mopen'); hd.classList.toggle('mopen',o); bg.setAttribute('aria-expanded',o?'true':'false'); bg.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く'); });
  document.addEventListener('click', function(e){ if(!hd.contains(e.target)){ closeDrops(); hd.classList.remove('mopen'); bg.setAttribute('aria-expanded','false'); } });
  document.addEventListener('keydown', function(e){ if(e.key==='Escape'){ closeDrops(); hd.classList.remove('mopen'); bg.setAttribute('aria-expanded','false'); } });
  var cur = hd.querySelector('.ttn-sub a.cur'); if(cur && cur.scrollIntoView) cur.scrollIntoView({block:'nearest',inline:'center'});
})();
