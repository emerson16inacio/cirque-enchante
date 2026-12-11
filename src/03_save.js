// ===== 03_save.js: SAVE: localStorage (run atual, coleção, banco do Lobby e configurações) =====
// (Faz parte de um único programa: os arquivos são carregados em ordem pelo index.html e compartilham variáveis globais.)
// [save] progresso permanente (doces, fase, compras). Estado de combate NUNCA é salvo.
// Run = da primeira fase até morrer (ou zerar o jogo). Ao fim da run: itens, doces e fase somem e a loja é re-sorteada.
// Permanecem: bank (doces do Lobby), unlocked (catálogo que o Doceiro pode vender) e owned (já comprados: alimenta a Esfera Mágica).
const SAVE={d:null,
 def(){const u={};for(const it of ITEMS)if(it.t===1)u[it.id]=1;u['w:'+STARTER_WEAPON]=1; // catálogo inicial: itens comuns + arma inicial
  return{candy:0,phase:0,best:0,kills:0,runs:0,bank:0,inv:{},wlv:{},unlocked:u,owned:{},pool:null,rr:0,set:{vol:.9,mute:false,shake:true,nums:true,flash:true,diff:1}}},
 load(){this.d=this.def();try{Object.assign(this.d,JSON.parse(localStorage.getItem(CFG.saveKey)||'{}'))}catch(e){}
  if(!this.d.unlocked||Array.isArray(this.d.unlocked))this.d.unlocked={};this.d.unlocked['w:'+STARTER_WEAPON]=1},
 save(){try{localStorage.setItem(CFG.saveKey,JSON.stringify(this.d))}catch(e){}},
 wipe(){const st=this.d?this.d.set:null;this.d=this.def();if(st)this.d.set=st;this.save()}, // reiniciar progresso mantém as configurações
 newRun(){const o=this.d;this.d=this.def();Object.assign(this.d,{set:o.set,unlocked:o.unlocked,owned:o.owned,bank:o.bank,best:o.best,kills:o.kills,runs:o.runs+1});this.save()},
 has(){const d=this.d;return d.phase>0||d.candy>0||d.runs>0||d.bank>0||Object.keys(d.inv).length>0||Object.keys(d.owned).length>0}};
addEventListener('pagehide',()=>SAVE.save());
