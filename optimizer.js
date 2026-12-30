(function(root){
'use strict';
const ENCHANTS = {
 efficiency:['Eficiência',5,1,'Quebra blocos mais rapidamente.'],
 unbreaking:['Inquebrável',3,1,'Reduz o desgaste da ferramenta.'],
 mending:['Remendo',1,2,'Repara a durabilidade usando XP coletado.'],
 fortune:['Fortuna',3,2,'Aumenta os recursos de determinados blocos.','harvest'],
 silk:['Toque Suave',1,4,'Coleta blocos na forma original.','harvest'],
 sharpness:['Afiação',5,1,'Aumenta o dano de ataques.','damage'],
 smite:['Julgamento',5,1,'Aumenta o dano contra mortos-vivos.','damage'],
 bane:['Ruína dos Artrópodes',5,1,'Aumenta o dano contra artrópodes.','damage'],
 protection:['Proteção',4,1,'Reduz a maior parte dos danos.','protection'],
 fireprot:['Proteção contra Fogo',4,1,'Reduz dano de fogo.','protection'],
 blastprot:['Proteção contra Explosões',4,2,'Reduz dano de explosões.','protection'],
 projectileprot:['Proteção contra Projéteis',4,1,'Reduz dano de projéteis.','protection'],
 thorns:['Espinhos',3,4,'Pode devolver dano a quem atacar.'],
 respiration:['Respiração',3,2,'Aumenta o tempo debaixo da água.'],
 aqua:['Afinidade Aquática',1,2,'Melhora a mineração subaquática.'],
 feather:['Peso Pena',4,1,'Reduz dano de queda.'],
 depth:['Passos Profundos',3,2,'Aumenta a velocidade na água.','foot'],
 frost:['Passos Gelados',2,2,'Congela a água ao caminhar.','foot'],
 soul:['Velocidade das Almas',3,4,'Movimenta mais rápido em areia e terra das almas.',null,'Não vendido por aldeões.'],
 swift:['Passos Furtivos',3,4,'Aumenta a velocidade ao agachar.',null,'Não vendido por aldeões.'],
 knockback:['Repulsão',2,1,'Afasta os alvos.'],
 fireaspect:['Aspecto Flamejante',2,2,'Incendeia alvos.'],
 looting:['Pilhagem',3,2,'Aumenta os drops de criaturas.'],
 sweeping:['Alcance',3,2,'Aumenta o dano do ataque de varredura.'],
 power:['Força',5,1,'Aumenta o dano das flechas.'],
 punch:['Impacto',2,2,'Aumenta a repulsão das flechas.'],
 flame:['Chama',1,2,'Incendeia flechas.'],
 infinity:['Infinidade',1,4,'Permite disparos com uma flecha comum.','bowrepair'],
 quick:['Carga Rápida',3,1,'Reduz o tempo de recarga.'],
 piercing:['Perfuração',4,1,'Projéteis atravessam múltiplos alvos.','crossbow'],
 multishot:['Tiro Múltiplo',1,2,'Dispara três projéteis.','crossbow'],
 lure:['Isca',3,2,'Reduz o tempo de espera da pesca.'],
 luck:['Sorte do Mar',3,2,'Melhora as recompensas da pesca.'],
 loyalty:['Lealdade',3,1,'O tridente retorna após ser lançado.'],
 riptide:['Correnteza',3,2,'Impulsiona o jogador na água ou chuva.'],
 impaling:['Penetração',5,2,'Aumenta dano contra criaturas aquáticas.'],
 channeling:['Canalização',1,4,'Invoca raios em condições adequadas.'],
 density:['Densidade',5,1,'Aumenta o dano de esmagamento.','mace'],
 breach:['Violação',4,2,'Reduz a eficácia da armadura do alvo.','mace'],
 windburst:['Rajada de Vento',3,2,'Impulsiona após ataques de esmagamento.',null,'Não vendido por aldeões.'],
};
const universal=['unbreaking','mending'];
const tools=['efficiency',...universal,'fortune','silk'];
const armor=['protection','fireprot','blastprot','projectileprot',...universal,'thorns'];
const ITEM = {
 pickaxe:{name:'Picareta',icon:'⛏',category:'Ferramentas',available:tools,preset:['efficiency','unbreaking','mending','fortune']},
 shovel:{name:'Pá',icon:'▰',category:'Ferramentas',available:tools,preset:['efficiency','unbreaking','mending','silk']},
 axe:{name:'Machado',icon:'◢',category:'Ferramentas',available:[...tools,'sharpness','smite','bane'],preset:['efficiency','unbreaking','mending','silk']},
 hoe:{name:'Enxada',icon:'⌐',category:'Ferramentas',available:tools,preset:['efficiency','unbreaking','mending','fortune']},
 helmet:{name:'Capacete',icon:'∩',category:'Armaduras',available:[...armor,'respiration','aqua'],preset:['protection',...universal,'respiration','aqua','thorns']},
 chest:{name:'Peitoral',icon:'◆',category:'Armaduras',available:armor,preset:['protection',...universal,'thorns']},
 legs:{name:'Calça',icon:'Π',category:'Armaduras',available:[...armor,'swift'],preset:['protection',...universal,'swift','thorns']},
 boots:{name:'Botas',icon:'▟',category:'Armaduras',available:[...armor,'feather','depth','frost','soul'],preset:['protection',...universal,'feather','depth','soul','thorns']},
 sword:{name:'Espada',icon:'†',category:'Combate',available:['sharpness','smite','bane',...universal,'looting','sweeping','fireaspect','knockback'],preset:['sharpness',...universal,'looting','sweeping','fireaspect','knockback']},
 bow:{name:'Arco',icon:'◔',category:'Combate',available:['power','unbreaking','mending','infinity','punch','flame'],preset:['power','unbreaking','mending','punch','flame']},
 crossbow:{name:'Besta',icon:'✛',category:'Combate',available:['quick',...universal,'piercing','multishot'],preset:['quick',...universal,'multishot']},
 trident:{name:'Tridente',icon:'Ψ',category:'Combate',available:['impaling',...universal,'loyalty','channeling','riptide'],preset:['impaling',...universal,'loyalty','channeling']},
 mace:{name:'Maça',icon:'▣',category:'Combate',available:['density','breach','smite','bane',...universal,'fireaspect','windburst'],preset:['density',...universal,'fireaspect','windburst']},
 rod:{name:'Vara de pesca',icon:'⤴',category:'Outros',available:['luck','lure',...universal],preset:['luck','lure',...universal]},
 elytra:{name:'Élitros',icon:'⋈',category:'Outros',available:universal,preset:universal},
 shears:{name:'Tesoura',icon:'✂',category:'Outros',available:['efficiency',...universal],preset:['efficiency',...universal]},
 shield:{name:'Escudo',icon:'⬟',category:'Outros',available:universal,preset:universal},
};
function conflicts(a,b,item){
 if(a===b) return false;
 if(ENCHANTS[a][4] && ENCHANTS[a][4]===ENCHANTS[b][4])return true;
 if((a==='mending'&&b==='infinity')||(a==='infinity'&&b==='mending'))return true;
 if([a,b].includes('riptide')&&[a,b].some(e=>['loyalty','channeling'].includes(e)))return true;
 if(item==='mace'&&[a,b].every(e=>['density','breach','smite','bane'].includes(e)))return true;
 return false;
}
const roman=['','I','II','III','IV','V'];
function label(id,level){const x=ENCHANTS[id];return x[1]===1?x[0]:x[0]+' '+roman[Number.isInteger(level)?level:x[1]]}
function levels(raw,allowed=Object.keys(ENCHANTS)){
 const out={};
 if(Array.isArray(raw)){for(const id of raw)if(allowed.includes(id)&&ENCHANTS[id])out[id]=ENCHANTS[id][1];}
 else if(raw&&typeof raw==='object')for(const id of allowed)if(ENCHANTS[id]&&Number.isInteger(raw[id])&&raw[id]>=1&&raw[id]<=ENCHANTS[id][1])out[id]=raw[id];
 return out;
}
function descriptions(map){return Object.entries(map).map(([id,level])=>label(id,level))}
function upgradeBooks(target,current={},finalBooks=false){
 const incoming=levels(target),owned=levels(current),books={},result={};
 for(const [id,level] of Object.entries(incoming)){
  if(level<=(owned[id]||0))continue;
  result[id]=level;
  // Equal-level enchantments increase by one. A cheaper book cannot cost more
  // to combine, and costs exactly the same when the resulting level is applied.
  books[id]=!finalBooks&&owned[id]===level-1&&owned[id]>0?owned[id]:level;
 }
 return {books,result};
}
function xp(level){return level<=16?level*level+6*level:level<=31?Math.floor(2.5*level*level-40.5*level+360):Math.floor(4.5*level*level-162.5*level+2220)}
function penalty(n){return 2**n-1}
function cmp(a,b,metric){return metric==='points'?(a.points-b.points||a.total-b.total||a.peak-b.peak):(a.total-b.total||a.points-b.points||a.peak-b.peak)}
function merge(left,right,weights){
 const cost=penalty(left.h)+penalty(right.h)+weights[right.mask];
 if(cost>=40)return null;
 return {mask:left.mask|right.mask,h:Math.max(left.h,right.h)+1,total:left.total+right.total+cost,points:left.points+right.points+xp(cost),peak:Math.max(left.peak,right.peak,cost),left,right,cost,item:left.item};
}
function solve(target,prior=0,metric='levels',current={},finalBooks=false){
 const {books:bookLevels,result:targetLevels}=upgradeBooks(target,current,finalBooks);
 const ids=Object.keys(bookLevels),n=ids.length,N=1<<n; if(n>15)throw new Error('Too many enchantments');
 const weights=new Array(N).fill(0),appliedWeights=new Array(N).fill(0);
 for(let s=1;s<N;s++){const bit=s&-s, id=ids[31-Math.clz32(bit)],m=ENCHANTS[id][2]; weights[s]=weights[s^bit]+bookLevels[id]*m; appliedWeights[s]=appliedWeights[s^bit]+targetLevels[id]*m;}
 const books=Array.from({length:N},()=>new Map()),items=Array.from({length:N},()=>new Map());
 function save(m,x){if(!x)return;const prev=m.get(x.h);if(!prev||cmp(x,prev,metric)<0)m.set(x.h,x)}
 for(let i=0;i<n;i++){const mask=1<<i;books[mask].set(0,{mask,h:0,total:0,points:0,peak:0,item:false,id:ids[i]})}
 items[0].set(prior,{mask:0,h:prior,total:0,points:0,peak:0,item:true});
 for(let s=1;s<N;s++){
   // All oriented partitions. Both children are smaller than s.
   for(let r=(s-1)&s;r;r=(r-1)&s){
     const l=s^r;if(!l)continue;
     for(const a of books[l].values())for(const b of books[r].values())save(books[s],merge(a,b,weights));
   }
   // Every valid plan puts the item (possibly already worked) on the left.
   for(let r=s;r;r=(r-1)&s){
     const l=s^r;
     for(const a of items[l].values())for(const b of books[r].values())save(items[s],merge(a,b,appliedWeights));
   }
 }
 let best=null;for(const x of items[N-1].values()){const ordering=best?(metric==='work'?(x.h-best.h||cmp(x,best,'levels')):(cmp(x,best,metric)||x.h-best.h)):-1;if(ordering<0)best=x;}
 if(!best)return null;
 let steps=[];function walk(node){if(!node.left)return node.item?'item':node.id;const left=walk(node.left),right=walk(node.right);const ref='step'+(steps.length+1);steps.push({number:steps.length+1,left,right,ref,cost:node.cost,mask:node.mask,h:node.h,item:node.item});return ref}
 walk(best);
 return {total:best.total,points:best.points,peak:best.peak,h:best.h,steps,ids,bookLevels,targetLevels};
}
// Replay the actual recorded enchantment levels, including multiple books of the same type.
function normalizeHistory(raw,existing=Object.keys(ENCHANTS)){
 const h=raw&&typeof raw==='object'?raw:{};
 const owned=levels(existing),allowed=Object.keys(owned);
 const base=levels(h.base,allowed);
 const work=Number.isInteger(h.work)?Math.max(0,Math.min(6,h.work)):0;
 const validRef=id=>typeof id==='string'&&(/^(item|h[1-9][0-9]*|b-[a-z]+(?:-[1-9][0-9]*)?)$/.test(id));
 const ops=Array.isArray(h.ops)?h.ops.filter(o=>o&&validRef(o.left)&&validRef(o.right)).map(o=>({left:o.left,right:o.right})).slice(0,32):[];
 const bookLevels=levels(h.bookLevels,allowed);
 const extra=Array.isArray(h.extra)?h.extra.filter(b=>b&&allowed.includes(b.id)&&Number.isInteger(b.level)&&b.level>=1&&b.level<=ENCHANTS[b.id][1]).slice(0,20).map(b=>({id:b.id,level:b.level})):[];
 return {base,work,ops,bookLevels,extra};
}
function combineHistory(left,right,number,itemType){
 if(!left||!right||left.id===right.id||right.kind!=='book')return {error:'Escolha dois resultados diferentes, com um livro na direita.'};
 const merged={...left.enchants};let transfer=0;
 for(const [id,level] of Object.entries(right.enchants)){
  if(Object.keys(merged).some(x=>conflicts(x,id,itemType)))return {error:'Os encantamentos são incompatíveis.'};
  const old=merged[id]||0,final=old===level?Math.min(level+1,ENCHANTS[id][1]):Math.max(old,level);
  merged[id]=final;transfer+=final*ENCHANTS[id][2];
 }
 const cost=penalty(left.h)+penalty(right.h)+transfer;
 if(cost>=40)return {error:'Esta combinação custa '+cost+' níveis e ultrapassa o limite de 39 no Survival.',cost};
 const result={id:'h'+number,kind:left.kind,enchants:merged,h:Math.max(left.h,right.h)+1,number};
 return {left,right,result,cost,number};
}
function replayHistory(existing,raw,itemType){
 const owned=levels(existing),history=normalizeHistory(raw,owned);
 const pool=[{id:'item',kind:'item',enchants:history.base,h:history.work},...Object.keys(owned).filter(id=>(history.base[id]||0)<owned[id]).map(id=>({id:'b-'+id,kind:'book',enchants:{[id]:history.bookLevels[id]||owned[id]},h:0})),...history.extra.map((b,i)=>({id:'b-'+b.id+'-'+(i+1),kind:'book',enchants:{[b.id]:b.level},h:0}))];
 const steps=[];let error=null,total=0;
 for(const [i,op] of history.ops.entries()){
  const left=pool.find(n=>n.id===op.left),right=pool.find(n=>n.id===op.right),step=combineHistory(left,right,i+1,itemType);
  if(step.error){error='Etapa '+(i+1)+': '+step.error;break}
  pool.splice(pool.indexOf(left),1);pool.splice(pool.indexOf(right),1);pool.push(step.result);steps.push(step);total+=step.cost;
 }
 const item=pool.find(n=>n.kind==='item');
 const missing=Object.keys(owned).filter(id=>(item.enchants[id]||0)<owned[id]);
 if(!error&&Object.keys(item.enchants).some(id=>item.enchants[id]>owned[id]))error='O histórico produziu um nível maior que o informado em “Já tenho”.';
 return {pool,steps,item,missing,error,total,complete:!error&&missing.length===0};
}
// Enchantments do not uniquely determine RepairCost. Estimate plausible histories only.
function estimatePrior(existing,mode='separate',history,itemType){
 const owned=levels(existing);
 if(mode==='history'){const replay=replayHistory(owned,history,itemType);return replay.complete?replay.item.h:null}
 if(mode==='separate')return Object.keys(owned).length;
 if(mode==='combined'){const plan=solve(owned,0,'work');return plan?plan.h:null}
 if(/^[0-6]$/.test(String(mode)))return Number(mode);
 return Object.keys(owned).length;
}
const api={ENCHANTS,ITEM,conflicts,label,levels,descriptions,upgradeBooks,xp,penalty,solve,estimatePrior,normalizeHistory,replayHistory,combineHistory};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Forge=api;
})(typeof window!=='undefined'?window:globalThis);
