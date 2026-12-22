/* C.R.I.S. — organização integrada do Homebrew */
(function () {
  'use strict';
  if (window.__crisHomebrewInline) return;
  window.__crisHomebrewInline = true;
  var categories = [
    ['all', 'Todos'], ['origem', 'Poderes de Origem'],
    ['classe', 'Poderes de Classe'], ['trilha', 'Poderes de Trilha'],
    ['geral', 'Poderes Gerais']
  ];
  var state = { uid: '', powers: [], folders: [], category: 'all', folder: '', ready: false, busy: false };
  var style = document.createElement('style');
  style.id = 'cris-homebrew-inline-style';
  style.textContent = [
    '.cris-hb-tools{margin:1rem 0;padding:1rem;background:var(--color-smoky-black,#171717);border:1px solid rgba(164,76,255,.22);border-radius:5px}',
    '.cris-hb-top{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:12px}',
    '.cris-hb-caption{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#a5a5a5}',
    '.cris-hb-count{font-size:12px;color:#aaa}',
    '.cris-hb-cats{display:flex;gap:7px;flex-wrap:wrap}',
    '.cris-hb-chip{border:1px solid #38313f!important;background:#202020!important;color:#c8c2ce!important;border-radius:3px!important;padding:7px 11px!important;font-size:12px!important;transition:.15s}',
    '.cris-hb-chip:hover{border-color:#a64cff!important;color:#fff!important}',
    '.cris-hb-chip.active{background:linear-gradient(110deg,#6f2bbd,#a13bea)!important;border-color:#a64cff!important;color:#fff!important}',
    '.cris-hb-bottom{display:flex;gap:9px;align-items:center;flex-wrap:wrap;margin-top:12px}',
    '.cris-hb-select{min-width:190px;max-width:100%;background:#111!important;color:#eee!important;border:1px solid #39313f!important;border-radius:3px;padding:8px 10px}',
    '.cris-hb-action{background:transparent!important;border:1px solid #70409a!important;color:#d7b5f4!important;border-radius:3px;padding:8px 11px;font-size:12px}',
    '.cris-hb-action:hover{background:#38234b!important}',
    '.cris-hb-card-tools{display:flex;gap:8px;flex-wrap:wrap;padding:9px 10px;margin-top:7px;background:#17151b;border-left:2px solid #8740c5;border-radius:2px}',
    '.cris-hb-card-tools label{font-size:11px;color:#aaa;display:flex;align-items:center;gap:6px}',
    '.cris-hb-card-tools select{max-width:220px;background:#101010;color:#eee;border:1px solid #39313f;border-radius:3px;padding:5px;font-size:11px}',
    '.cris-hb-empty{color:#999;font-size:12px;margin-left:auto}',
    '@media(max-width:600px){.cris-hb-tools{padding:.75rem}.cris-hb-bottom>*{flex:1}.cris-hb-select{width:100%}}'
  ].join('');
  document.head.appendChild(style);

  function api(path, body) {
    return fetch(path, { method: body ? 'POST' : 'GET', credentials: 'same-origin',
      headers: body ? { 'Content-Type': 'application/json' } : {},
      body: body ? JSON.stringify(body) : undefined }).then(function (r) {
        if (!r.ok) throw new Error('Falha ao acessar os dados (' + r.status + ').');
        return r.json();
      });
  }
  function esc(s) { return String(s || '').replace(/[&<>"']/g, function (c) {
    return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c];
  }); }
  function category(p) { return categories.some(function(c){return c[0]===p.homebrewCategory;}) ? p.homebrewCategory : 'geral'; }
  function folderPath(f) {
    var names=[f.name], p=f, seen={}; seen[f.id]=true;
    while(p.parentId && !seen[p.parentId]) {
      p=state.folders.find(function(x){return x.id===p.parentId;});
      if(!p) break; seen[p.id]=true; names.unshift(p.name);
    }
    return names.join(' / ');
  }
  function cardId(card) { return card.getAttribute('id') || card.getAttribute('data-id'); }
  function applyFilter() {
    var cards=document.querySelectorAll('.class-abilitie-card');
    var visible=0;
    Array.prototype.forEach.call(cards,function(card){
      var id=cardId(card), p=state.powers.find(function(x){return x.id===id;});
      var show=!!p && (state.category==='all'||category(p)===state.category) &&
        (!state.folder || (p.folderId||'')===state.folder);
      card.style.display=show?'':'none'; if(show) visible++;
    });
    var count=document.getElementById('cris-hb-count');
    if(count) count.textContent=visible+' habilidade(s) exibida(s)';
  }
  function renderCardTools() {
    Array.prototype.forEach.call(document.querySelectorAll('.class-abilitie-card'),function(card){
      var id=cardId(card), p=state.powers.find(function(x){return x.id===id;}); if(!p || card.querySelector('.cris-hb-card-tools')) return;
      var tools=document.createElement('div'); tools.className='cris-hb-card-tools';
      tools.innerHTML='<label>Categoria <select data-cris-power-category><option value="origem">Origem</option><option value="classe">Classe</option><option value="trilha">Trilha</option><option value="geral">Geral</option></select></label><label>Pasta <select data-cris-power-folder><option value="">Sem pasta</option>'+state.folders.map(function(f){return '<option value="'+esc(f.id)+'">'+esc(folderPath(f))+'</option>';}).join('')+'</select></label>';
      var cat=tools.querySelector('[data-cris-power-category]'), folder=tools.querySelector('[data-cris-power-folder]'); cat.value=category(p); folder.value=p.folderId||'';
      async function save(changes,select){select.disabled=true;try{await api('/api/fs/update',{path:p.path,data:changes});Object.assign(p,changes);applyFilter();}catch(e){window.alert(e.message);select.value=select.dataset.previous||'';}finally{select.disabled=false;}}
      cat.addEventListener('focus',function(){cat.dataset.previous=cat.value;}); folder.addEventListener('focus',function(){folder.dataset.previous=folder.value;});
      cat.addEventListener('change',function(){save({homebrewCategory:cat.value},cat);}); folder.addEventListener('change',function(){save({folderId:folder.value||null},folder);});
      card.appendChild(tools);
    });
  }
  function renderTools(host, header) {
    if(host.querySelector('.cris-hb-tools')) return;
    var box=document.createElement('section'); box.className='cris-hb-tools';
    box.innerHTML='<div class="cris-hb-top"><span class="cris-hb-caption">Organização da biblioteca</span><span class="cris-hb-count" id="cris-hb-count"></span></div><div class="cris-hb-cats">'+
      categories.map(function(c){return '<button type="button" class="cris-hb-chip '+(state.category===c[0]?'active':'')+'" data-cris-cat="'+c[0]+'">'+c[1]+'</button>';}).join('')+
      '</div><div class="cris-hb-bottom"><select class="cris-hb-select" id="cris-hb-folder"><option value="">Todas as pastas</option>'+
      state.folders.map(function(f){return '<option value="'+esc(f.id)+'">'+esc(folderPath(f))+'</option>';}).join('')+
      '</select><button type="button" class="cris-hb-action" id="cris-hb-newfolder">＋ Nova pasta</button><span class="cris-hb-empty">Categoria e pasta são independentes.</span></div>';
    if(header && header.parentElement===host) header.insertAdjacentElement('afterend',box); else host.appendChild(box);
    box.querySelectorAll('[data-cris-cat]').forEach(function(b){b.addEventListener('click',function(){
      state.category=b.getAttribute('data-cris-cat');
      box.querySelectorAll('[data-cris-cat]').forEach(function(x){x.classList.toggle('active',x===b);});
      applyFilter();
    });});
    box.querySelector('#cris-hb-folder').value=state.folder;
    box.querySelector('#cris-hb-folder').addEventListener('change',function(){state.folder=this.value;applyFilter();});
    box.querySelector('#cris-hb-newfolder').addEventListener('click',async function(){
      var name=window.prompt('Nome da nova pasta:'); if(!name||!name.trim()) return;
      try {
        var r=await api('/api/fs/add',{collection:'homebrewFolders',data:{uid:state.uid,name:name.trim(),parentId:state.folder||null,createdAt:Date.now()}});
        state.folders.push(Object.assign({},r.doc.data,{id:r.doc.id,path:r.doc.path}));
        var sel=host.querySelector('#cris-hb-folder');
        if(sel){var opt=document.createElement('option');opt.value=r.doc.id;opt.textContent=folderPath(state.folders[state.folders.length-1]);sel.appendChild(opt);}
        document.querySelectorAll('.cris-hb-card-tools [data-cris-power-folder]').forEach(function(select){var current=select.value;select.innerHTML='<option value="">Sem pasta</option>'+state.folders.map(function(f){return '<option value="'+esc(f.id)+'">'+esc(folderPath(f))+'</option>';}).join('');select.value=current;});
        renderCardTools();
        window.alert('Pasta criada. Ela já está disponível nos filtros e nas habilidades.');
      } catch(e){window.alert(e.message);}
    });
  }
  async function load() {
    if(state.busy) return; state.busy=true;
    try {
      var session=await api('/api/auth/session');
      if(!session.user) return;
      state.uid=session.user.uid;
      var results=await Promise.all([
        api('/api/fs/query',{collection:'homebrewPowers',filters:[{field:'uid',op:'==',value:state.uid}]}),
        api('/api/fs/query',{collection:'homebrewFolders',filters:[{field:'uid',op:'==',value:state.uid}]})
      ]);
      state.powers=(results[0].docs||[]).map(function(d){return Object.assign({},d.data,{id:d.id,path:d.path});});
      state.folders=(results[1].docs||[]).map(function(d){return Object.assign({},d.data,{id:d.id,path:d.path});});
      state.ready=true;
    } catch(e) { console.warn('[C.R.I.S.] Homebrew: não foi possível carregar categorias e pastas.',e); }
    finally { state.busy=false; }
  }
  function enhance() {
    var header=document.querySelector('.header-container');
    if(!header) return;
    // A navegação de subabas é renderizada como elementos Vue, não necessariamente button/a.
    // O cabeçalho da lista é o ponto estável para ancorar os controles.
    var host=header.parentElement;
    if(!host) return;
    if(!state.ready) { if(!state.busy) load().then(enhance); return; }
    renderTools(host,header); renderCardTools(); applyFilter();
  }
  var timer;
  function schedule(){clearTimeout(timer);timer=setTimeout(enhance,180);}
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',function(){load().then(enhance);});
  else load().then(enhance);
  if(window.MutationObserver) new MutationObserver(schedule).observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('click',function(e){
    if(e.target.closest('button') && /habilidades/i.test(e.target.closest('button').textContent.trim())) setTimeout(enhance,250);
  });
})();