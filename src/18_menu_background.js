// ===== 18_menu_background.js: fundo animado do menu principal =====
(function(){
 const canvas=document.getElementById('menu-vortex'),ctx=canvas.getContext('2d');
 const palettes=[
  {a:[5,10,68],b:[43,53,120],h:[8,12,36]},
  {a:[112,12,46],b:[212,145,42],h:[34,6,18]},
  {a:[58,12,115],b:[196,45,155],h:[20,5,42]},
  {a:[6,72,68],b:[32,185,165],h:[4,28,30]},
  {a:[88,24,112],b:[235,110,48],h:[28,8,38]}
 ];
 const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const state={active:false,visible:false,angle:0,palette:0,target:0,changeIn:0,last:0,raf:0,colors:palettes[0]};
 function resize(){const dpr=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.floor(innerWidth*dpr);canvas.height=Math.floor(innerHeight*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)}
 function rgb(color,alpha){return `rgba(${color.map(v=>Math.round(v)).join(',')},${alpha==null?1:alpha})`}
 function mixColors(from,to,t){return from.map((v,i)=>v+(to[i]-v)*t)}
 function polygon(points,color){ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(points[0][0],points[0][1]);for(let i=1;i<points.length;i++)ctx.lineTo(points[i][0],points[i][1]);ctx.closePath();ctx.fill()}
 function draw(now){
  if(!state.visible)return;
  const dt=Math.min((now-state.last)/1000,.05)||0;state.last=now;
  const w=innerWidth,h=innerHeight,cx=w/2,step=Math.PI/4;
  const blend=1-Math.exp(-2.2*dt),dest=palettes[state.target];
  state.colors={a:mixColors(state.colors.a,dest.a,blend),b:mixColors(state.colors.b,dest.b,blend),h:mixColors(state.colors.h,dest.h,blend)};
  if(!reduceMotion){state.angle+=dt*(state.active?1.05:.24)}
  if(state.active&&!reduceMotion){state.changeIn+=dt;if(state.changeIn>4){state.changeIn=0;state.target=(state.target+1+Math.floor(Math.random()*(palettes.length-1)))%palettes.length}}
  ctx.clearRect(0,0,w,h);
  const bg=ctx.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#02030a');bg.addColorStop(.31,rgb(state.colors.h,.98));bg.addColorStop(.5,'#03040c');bg.addColorStop(1,'#000');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
  const horizon=h*.34;
  ctx.fillStyle=rgb(state.colors.b,.16);ctx.beginPath();ctx.moveTo(0,horizon);ctx.quadraticCurveTo(w*.18,horizon-22,w*.36,horizon);ctx.quadraticCurveTo(w*.18,horizon+25,0,horizon+28);ctx.fill();
  ctx.beginPath();ctx.moveTo(w,horizon);ctx.quadraticCurveTo(w*.82,horizon-18,w*.64,horizon+2);ctx.quadraticCurveTo(w*.84,horizon+26,w,horizon+30);ctx.fill();
  const top={rx:Math.max(w*.62,380),ry:h*.23,cy:h*.02,apex:h*.35};
  const floor={rx:Math.max(w*.56,360),ry:h*.46,cy:h*.56,apex:h*.36};
  for(let i=0;i<8;i++){
   const a=state.angle+i*step,b=a+step;
   const p1=[cx+Math.cos(a)*top.rx,top.cy+Math.sin(a)*top.ry],p2=[cx+Math.cos(b)*top.rx,top.cy+Math.sin(b)*top.ry];
   polygon([[cx,top.apex],p1,p2],rgb(i%2?state.colors.b:state.colors.a));
   const f1=[cx+Math.cos(a)*floor.rx,floor.cy+Math.sin(a)*floor.ry],f2=[cx+Math.cos(b)*floor.rx,floor.cy+Math.sin(b)*floor.ry];
   const inner1=[cx+Math.cos(a)*floor.rx*.42,floor.apex+(f1[1]-floor.apex)*.42],inner2=[cx+Math.cos(b)*floor.rx*.42,floor.apex+(f2[1]-floor.apex)*.42];
   polygon([inner1,f1,f2,inner2],rgb(i%2?state.colors.a:state.colors.b));
   polygon([[cx,floor.apex],inner1,inner2],rgb(i%2?state.colors.a:state.colors.b));
  }
  const shade=ctx.createRadialGradient(cx,h*.42,Math.min(w,h)*.15,cx,h*.42,Math.max(w,h)*.72);shade.addColorStop(0,'rgba(2,3,12,0)');shade.addColorStop(1,'rgba(2,3,12,.68)');ctx.fillStyle=shade;ctx.fillRect(0,0,w,h);
  state.raf=requestAnimationFrame(draw);
 }
 function show(submenu){state.visible=true;canvas.style.display='block';setSubmenu(submenu);state.last=performance.now();if(!state.raf)state.raf=requestAnimationFrame(draw)}
 function hide(){state.visible=false;canvas.style.display='none';if(state.raf){cancelAnimationFrame(state.raf);state.raf=0}}
 function setSubmenu(active){const entered=active&&!state.active;state.active=active;if(entered){state.target=(state.target+1+Math.floor(Math.random()*(palettes.length-1)))%palettes.length;state.changeIn=0}if(!active){state.target=0;state.changeIn=0}}
 addEventListener('resize',resize);resize();
 window.MenuVortex={show,hide,setSubmenu};
})();
