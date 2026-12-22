/* C.R.I.S. — Homebrew integrado: biblioteca e conteúdo personalizado */
(function(){
'use strict';
if(window.__crisHomebrewV2)return;window.__crisHomebrewV2=true;
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const api=(p,b)=>fetch(p,{method:b?'POST':'GET',credentials:'same-origin',headers:b?{'Content-Type':'application/json'}:{},body:b?JSON.stringify(b):undefined}).then(async r=>{if(!r.ok)throw Error('Erro '+r.status);return r.json()});
const types=[
{id:'homebrewClasses',label:'Classes',hint:'Classes completas com atributos, habilidades, poderes e trilhas.',sample:{name:'Nome da classe',shortDescription:'Resumo',description:'<p>Descrição</p>',initialPv:20,levelPv:4,initialPe:2,levelPe:2,initialSan:12,levelSan:3,initialPd:6,levelPd:3,trainedSkills:{skills:[],optionSkils:[],quantity:1},proficiencies:'Armas simples',abilities:[{name:'Habilidade inicial',description:'Descrição',hasAutomation:false}],powers:[],paths:[{name:'Nome da trilha',className:'Nome exato da classe',description:'Descrição',abilities:[{name:'NEX 10% - Habilidade',nex:'10%',level:2,description:'Descrição',hasAutomation:false},{name:'NEX 40% - Habilidade',nex:'40%',level:8,description:'Descrição',hasAutomation:false},{name:'NEX 65% - Habilidade',nex:'65%',level:13,description:'Descrição',hasAutomation:false},{name:'NEX 99% - Habilidade',nex:'99%',level:20,description:'Descrição',hasAutomation:false}]}],table:[]}},
{id:'homebrewOrigins',label:'Origens',hint:'Duas perícias e um poder concedido.',sample:{name:'Nome da origem',description:'<p>Descrição</p>',skills:['Perícia 1','Perícia 2'],power:{name:'Poder da origem',description:'Descrição',hasAutomation:false}}},
{id:'homebrewTrails',label:'Trilhas',hint:'Vincule a trilha a uma classe. Os quatro marcos são liberados automaticamente.',sample:{name:'Nome da trilha',className:'Nome exato da classe',description:'<p>Descrição</p>',specialAbility:{name:'',description:''},abilities:[{name:'NEX 10% - Habilidade',nex:'10%',level:2,description:'Descrição',hasAutomation:false},{name:'NEX 40% - Habilidade',nex:'40%',level:8,description:'Descrição',hasAutomation:false},{name:'NEX 65% - Habilidade',nex:'65%',level:13,description:'Descrição',hasAutomation:false},{name:'NEX 99% - Habilidade',nex:'99%',level:20,description:'Descrição',hasAutomation:false}]} },
{id:'homebrewPowers',label:'Poderes',hint:'Poderes gerais ou de uma classe. A origem é exibida no card.',sample:{name:'Nome do poder',description:'Descrição',homebrewCategory:'geral',source:'Geral',className:'',hasAutomation:false}}
];
let uid='',tier=0,items={},active=types[0].id,editing=null,mounting=false;
const style=document.createElement('style');style.textContent=`
.cris-hb-tools{margin:18px 0;padding:16px;background:#17151b;border:1px solid #51356a;border-radius:7px;color:#eee}
.cris-hb-tools *{box-sizing:border-box}.cris-hb-top{display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap}
.cris-hb-tools h3{margin:0 0 5px;font-size:17px}.cris-hb-muted{color:#aaa;font-size:12px}
.cris-hb-tabs{display:flex;gap:7px;flex-wrap:wrap;margin:14px 0}
.cris-hb-tools button,.cris-hb-tools select{cursor:pointer;border:1px solid #574064;background:#211c27;color:#eee;border-radius:4px;padding:8px 11px}
.cris-hb-tools button.active,.cris-hb-tools button.primary{background:#7135a5;border-color:#9855ce;color:white}
.cris-hb-tools button.danger{border-color:#7e3434;color:#ffb8b8}
.cris-hb-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:9px;margin-top:12px}
.cris-hb-item{background:#201d24;border:1px solid #39313f;padding:12px;border-radius:5px;min-width:0}
.cris-hb-item strong{display:block;margin-bottom:6px}.cris-hb-item p{font-size:12px;color:#aaa;margin:0 0 10px}
.cris-hb-actions{display:flex;gap:6px;flex-wrap:wrap}
.cris-hb-editor{margin-top:14px;padding:14px;background:#111;border:1px solid #493653;border-radius:5px}
.cris-hb-editor textarea{width:100%;min-height:260px;resize:vertical;background:#09090b;color:#eee;border:1px solid #4b4053;border-radius:4px;padding:10px;font:12px/1.5 ui-monospace,monospace}
.cris-hb-editor label{display:block;margin:8px 0;color:#cdb8df;font-size:12px}
.cris-hb-toolbar{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.cris-hb-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:12px 0}.cris-hb-field{display:flex;flex-direction:column;gap:5px;color:#cdb8df;font-size:12px}.cris-hb-fields input,.cris-hb-fields textarea,.cris-hb-fields select{width:100%;min-width:0;background:#09090b;color:#eee;border:1px solid #4b4053;border-radius:4px;padding:9px;font-size:13px;font-family:inherit}.cris-hb-fields textarea{min-height:74px}.cris-hb-advanced{margin:14px 0;color:#cdb8df;font-size:12px}.cris-hb-advanced summary{cursor:pointer;padding:8px;background:#1d1922;border:1px solid #493653;border-radius:4px}.cris-hb-advanced textarea{margin-top:8px}
.cris-hb-chip{font-size:11px;color:#cdb8df;border:1px solid #493653;padding:3px 6px;border-radius:3px}
.cris-hb-empty{padding:18px;color:#aaa;text-align:center;border:1px dashed #49404d}
`;document.head.appendChild(style);
function type(){return types.find(x=>x.id===active)}
const fieldSchemas={
homebrewClasses:[
['name','Nome','text'],['shortDescription','Resumo','text'],['description','Descrição','textarea'],
['initialPv','PV inicial','number'],['levelPv','PV por nível','number'],['initialPe','PE inicial','number'],['levelPe','PE por nível','number'],['initialSan','Sanidade inicial','number'],['levelSan','Sanidade por nível','number'],['initialPd','PD inicial','number'],['levelPd','PD por nível','number'],['proficiencies','Proficiências','text'],
['trainedSkills','Perícias e escolhas (JSON)','json'],['abilities','Habilidades iniciais (JSON)','json'],['powers','Poderes da classe (JSON)','json'],['paths','Trilhas embutidas (JSON)','json'],['table','Tabela de progressão (JSON)','json']
],
homebrewOrigins:[
['name','Nome','text'],['description','Descrição','textarea'],['skills','Perícias treinadas (separe por vírgula)','list'],['power.name','Poder da origem','text'],['power.description','Descrição do poder','textarea'],['power.hasAutomation','Automação do poder','bool']
],
homebrewTrails:[
['name','Nome da trilha','text'],['className','Classe associada (nome exato)','text'],['description','Descrição','textarea'],['specialAbility.name','Habilidade especial · Nome (opcional)','text'],['specialAbility.description','Habilidade especial · Descrição','textarea'],
['abilities.0.name','NEX 10% · Nome','text'],['abilities.0.nex','Marco de NEX','text'],['abilities.0.level','Nível','number'],['abilities.0.description','NEX 10% · Descrição','textarea'],
['abilities.1.name','NEX 40% · Nome','text'],['abilities.1.nex','Marco de NEX','text'],['abilities.1.level','Nível','number'],['abilities.1.description','NEX 40% · Descrição','textarea'],
['abilities.2.name','NEX 65% · Nome','text'],['abilities.2.nex','Marco de NEX','text'],['abilities.2.level','Nível','number'],['abilities.2.description','NEX 65% · Descrição','textarea'],
['abilities.3.name','NEX 99% · Nome','text'],['abilities.3.nex','Marco de NEX','text'],['abilities.3.level','Nível','number'],['abilities.3.description','NEX 99% · Descrição','textarea']
],
homebrewPowers:[
['name','Nome do poder','text'],['description','Descrição','textarea'],['homebrewCategory','Categoria','select',['geral','classe']],['source','Origem exibida no card','text'],['className','Classe associada (se for poder de classe)','text']
]};
function readPath(obj,path){return path.split('.').reduce((value,key)=>value==null?undefined:value[key],obj)}
function writePath(obj,path,value){const keys=path.split('.');let target=obj;for(let i=0;i<keys.length-1;i++){const key=keys[i];if(target[key]==null)target[key]=/^[0-9]+$/.test(keys[i+1])?[]:{};target=target[key]}target[keys[keys.length-1]]=value}
function paintFields(){
const host=$('.cris-hb-fields');if(!host||!editing)return;
host.innerHTML=(fieldSchemas[active]||[]).map(([key,label,kind,options])=>{
const raw=readPath(editing.data,key),value=kind==='json'?JSON.stringify(raw??[],null,2):kind==='list'?Array.isArray(raw)?raw.join(', '):String(raw??''):String(raw??'');
const id='hb-'+key.replace(/[^a-z0-9]+/gi,'-');
if(kind==='textarea'||kind==='json')return '<label class="cris-hb-field" for="'+id+'">'+esc(label)+'<textarea id="'+id+'" data-field="'+esc(key)+'" data-kind="'+kind+'">'+esc(value)+'</textarea></label>';
if(kind==='select'||kind==='bool'){const opts=kind==='bool'?['false','true']:options;return '<label class="cris-hb-field" for="'+id+'">'+esc(label)+'<select id="'+id+'" data-field="'+esc(key)+'" data-kind="'+kind+'">'+opts.map(opt=>'<option value="'+esc(opt)+'" '+(String(raw??(kind==='bool'?'false':'geral'))===opt?'selected':'')+'>'+esc(kind==='bool'?(opt==='true'?'Sim':'Não'):opt==='geral'?'Geral':'Classe')+'</option>').join('')+'</select></label>'}
return '<label class="cris-hb-field" for="'+id+'">'+esc(label)+'<input id="'+id+'" type="'+(kind==='number'?'number':'text')+'" data-field="'+esc(key)+'" data-kind="'+kind+'" value="'+esc(value)+'"></label>';
}).join('');
}
function applyFields(data){
const host=$('.cris-hb-fields');if(!host)return data;
host.querySelectorAll('[data-field]').forEach(el=>{
const kind=el.dataset.kind;let value=el.value;
if(kind==='number')value=value===''?0:Number(value);
if(kind==='list')value=value.split(',').map(x=>x.trim()).filter(Boolean);
if(kind==='bool')value=value==='true';
if(kind==='json'){try{value=JSON.parse(value)}catch(e){throw Error('JSON inválido no campo '+el.dataset.field)}}
writePath(data,el.dataset.field,value);
});return data;
}
function render(){
const host=$('.cris-hb-tools');if(!host)return;
host.querySelector('.cris-hb-tabs').innerHTML=types.map(t=>'<button data-type="'+t.id+'" class="'+(active===t.id?'active':'')+'">'+t.label+'</button>').join('');
host.querySelectorAll('[data-type]').forEach(b=>b.onclick=()=>{active=b.dataset.type;editing=null;render()});
const t=type(),list=items[active]||[];
host.querySelector('.cris-hb-hint').textContent=t.hint;
host.querySelector('.cris-hb-list').innerHTML=list.length?list.map(x=>'<article class="cris-hb-item"><strong>'+esc(x.name||'Sem nome')+'</strong><p>'+esc(String(x.description||x.shortDescription||'').replace(/<[^>]*>/g,' ').slice(0,130))+'</p>'+(x.source?'<span class="cris-hb-chip">Origem: '+esc(x.source)+'</span>':'')+'<div class="cris-hb-actions">'+(tier>=7?'<button data-edit="'+esc(x.id)+'">Editar</button><button class="danger" data-del="'+esc(x.id)+'">Excluir</button>':'<span class="cris-hb-chip">Conteúdo publicado</span>')+'</div></article>').join(''):'<div class="cris-hb-empty">Nenhum conteúdo cadastrado nesta seção.</div>';
host.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>openEditor(list.find(x=>x.id===b.dataset.edit)));
host.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>removeItem(list.find(x=>x.id===b.dataset.del)));
const ed=host.querySelector('.cris-hb-editor');ed.hidden=!editing;
if(editing){ed.querySelector('.cris-hb-json').value=JSON.stringify(editing.data,null,2);ed.querySelector('.cris-hb-editor-title').textContent=editing.id?'Editar '+t.label.slice(0,-1):'Novo '+t.label.slice(0,-1);paintFields()}
}
function openEditor(item){editing=item?{id:item.id,path:item.path,data:Object.fromEntries(Object.entries(item).filter(([k])=>!['id','path','uid','createdAt','updatedAt'].includes(k)))}:{id:null,path:null,data:JSON.parse(JSON.stringify(type().sample))};const ed=$('.cris-hb-editor');ed.hidden=false;ed.querySelector('.cris-hb-json').value=JSON.stringify(editing.data,null,2);ed.querySelector('.cris-hb-editor-title').textContent=editing.id?'Editar '+type().label.slice(0,-1):'Novo '+type().label.slice(0,-1);paintFields()}
async function save(){if(tier<7){alert('Apenas o administrador pode editar o Homebrew.');return}try{const data=applyFields(JSON.parse($('.cris-hb-json').value));if(!data.name||!String(data.name).trim())throw Error('O campo name é obrigatório.');if(active==='homebrewTrails'){if(!data.className||!String(data.className).trim())throw Error('Informe o nome exato da classe associada à trilha.');if(!Array.isArray(data.abilities)||data.abilities.length!==4)throw Error('Uma trilha precisa ter exatamente quatro habilidades: NEX 10%, 40%, 65% e 99%.');const marks=[['10%',2],['40%',8],['65%',13],['99%',20]];data.abilities=data.abilities.map((a,i)=>({...a,nex:a.nex||marks[i][0],level:Number(a.level)||marks[i][1],hasAutomation:!!a.hasAutomation}))}if(active==='homebrewOrigins'&&(!data.power||!Array.isArray(data.skills)))throw Error('Origem precisa ter skills e power.');if(active==='homebrewPowers'){const cat=String(data.homebrewCategory||'geral').toLowerCase();data.homebrewCategory=cat;if((cat==='classe'||cat==='class')&&!String(data.className||'').trim())throw Error('Informe a classe que pode usar este poder.');if(!data.source)data.source=cat==='geral'?'Geral':'Classe: '+data.className}if(editing.id)await api('/api/fs/update',{path:editing.path,data});else await api('/api/fs/add',{collection:active,data:{...data,uid,createdAt:Date.now(),homebrewType:active}});editing=null;await loadData();render();alert('Conteúdo salvo.')}catch(e){alert('Não foi possível salvar: '+e.message)}}
async function removeItem(item){if(tier<7){alert('Apenas o administrador pode editar o Homebrew.');return}if(!item||!confirm('Excluir "'+item.name+'"?'))return;try{await api('/api/fs/delete',{path:item.path});await loadData();render()}catch(e){alert(e.message)}}
async function loadData(){for(const t of types){const r=await api('/api/fs/query',{collection:t.id,filters:[]});items[t.id]=(r.docs||[]).map(d=>({...d.data,id:d.id,path:d.path}));}}
async function mount(){
const current=$('.cris-hb-tools');if(window.location.pathname!=='/homebrews'&&window.location.pathname!=='/homebrews/'){if(current)current.remove();return}const page=$('.homebrew-page');if(!page||current||mounting)return;mounting=true;
const session=await api('/api/auth/session');if(!session.user){mounting=false;return}uid=session.user.uid;
try{const me=await api('/api/fs/get',{path:'users/'+uid});tier=Number(me.doc?.data?.tier||0)}catch(_){}
const box=document.createElement('section');box.className='cris-hb-tools';box.innerHTML='<div class="cris-hb-top"><div><h3>Biblioteca Homebrew</h3><div class="cris-hb-muted">Organize poderes e crie conteúdo personalizado para suas campanhas.</div></div><span class="cris-hb-chip">C.R.I.S. · HOMEBREW</span></div><div class="cris-hb-tabs"></div><p class="cris-hb-hint cris-hb-muted"></p><div class="cris-hb-toolbar"><button class="primary" data-new>＋ Novo conteúdo</button><span class="cris-hb-muted">Formulários por tipo, com editor avançado para campos complexos.</span></div><div class="cris-hb-list"></div><div class="cris-hb-editor" hidden><h3 class="cris-hb-editor-title">Novo conteúdo</h3><div class="cris-hb-fields"></div><details class="cris-hb-advanced"><summary>Editor avançado (JSON)</summary><textarea class="cris-hb-json" spellcheck="false"></textarea><div class="cris-hb-toolbar"><button type="button" data-refresh-fields>Recarregar formulário a partir do JSON</button></div></details><div class="cris-hb-toolbar"><button class="primary" data-save>Salvar</button><button data-cancel>Cancelar</button></div></div>';
const tabs=page.querySelector('.tab-nav-container');page.insertBefore(box,tabs||page.firstChild);
box.querySelector('[data-new]').onclick=()=>openEditor(null);box.querySelector('[data-save]').onclick=save;box.querySelector('[data-refresh-fields]').onclick=()=>{try{editing.data=JSON.parse(box.querySelector('.cris-hb-json').value);paintFields()}catch(e){alert('JSON inválido: '+e.message)}};box.querySelector('[data-cancel]').onclick=()=>{editing=null;render()};
await loadData();if(tier<7)box.querySelector('[data-new]').hidden=true;render();mounting=false;
}
function boot(){mount().catch(e=>{mounting=false;console.warn('[C.R.I.S.] Homebrew:',e)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
new MutationObserver(()=>boot()).observe(document.documentElement,{childList:true,subtree:true});
window.addEventListener('popstate',boot);
})();