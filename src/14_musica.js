// ===== 14_musica.js: Música de fundo por estado do jogo =====
// Música em faixas separadas para respeitar o estado e as preferências de áudio do jogador.
const GameMusic=(()=>{
 const tracks={
  stage:{src:'assets/audio/carnival-boss-stage.mp3',loop:true,volume:.55},
  boss:{src:'assets/audio/carnival-of-steel.mp3',loop:true,volume:.55},
  lobby:{src:'assets/audio/monkey-market-samba.mp3',loop:true,volume:.55},
  scare:{src:'assets/audio/vampire-scare.mp3',loop:false,volume:1}
 };
 const players={};
 let active=null,pending=null,muted=false,masterVolume=1;
 for(const [name,track] of Object.entries(tracks)){
  const audio=new Audio(track.src);
  audio.preload='none';
  audio.loop=track.loop;
  audio.addEventListener('ended',()=>{
   if(active===name&&!track.loop){audio.currentTime=0;active=null}
  });
  players[name]=audio;
 }
 function updateVolumes(){
  for(const [name,audio] of Object.entries(players)){
   audio.volume=muted?0:Math.min(1,tracks[name].volume*masterVolume);
  }
 }
 function play(name,restart=true){
  if(!players[name])throw new Error(`Faixa de música desconhecida: ${name}`);
  const audio=players[name];
  for(const [otherName,other] of Object.entries(players)){
   if(otherName===name)continue;
   other.pause();
   other.currentTime=0;
  }
  if(active!==name||restart)audio.currentTime=0;
  audio.loop=tracks[name].loop;
  active=name;
  pending=name;
  updateVolumes();
  try{
   const promise=audio.play();
   if(promise&&promise.then)promise.then(()=>{
    if(active===name)pending=null;
   }).catch(error=>{
    if(active!==name)return;
    if(error&&error.name==='NotAllowedError'){pending=name;return}
    console.error('Não foi possível reproduzir a faixa de áudio.',tracks[name].src,error);
   });
  }catch(error){
   if(error&&error.name==='NotAllowedError'){pending=name;return}
   console.error('Não foi possível reproduzir a faixa de áudio.',tracks[name].src,error);
  }
 }
 function resumePending(){
  if(!pending||active!==pending)return;
  const audio=players[pending],name=pending;
  try{
   const promise=audio.play();
   if(promise&&promise.then)promise.then(()=>{
    if(active===name)pending=null;
   }).catch(error=>{
    if(error&&error.name!=='NotAllowedError')console.error('Não foi possível retomar a faixa de áudio.',tracks[name].src,error);
   });
  }catch(error){
   if(!error||error.name!=='NotAllowedError')console.error('Não foi possível retomar a faixa de áudio.',tracks[name].src,error);
  }
 }
 function setMuted(value){muted=!!value;updateVolumes()}
 function setVolume(value){masterVolume=Math.max(0,Math.min(1,Number(value)||0));updateVolumes()}
 function currentTrack(){return active}
 return{play,resumePending,setMuted,setVolume,currentTrack,players};
})();
