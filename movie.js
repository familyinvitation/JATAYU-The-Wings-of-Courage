(() => {
'use strict';
const $=id=>document.getElementById(id);
const canvas=$('film'), g=canvas.getContext('2d',{alpha:false});
const W=1280,H=720, PI=Math.PI, TAU=PI*2;
const st={chapter:0,line:0,playing:false,started:false,ended:false,musicOn:true,voiceOn:true,captionsOn:true,
  speed:1,chapterStart:performance.now(),lineStart:performance.now(),pausedAt:0,token:0,speechTimer:null,
  synth:('speechSynthesis' in window)?window.speechSynthesis:null,voices:[],voicePref:'auto',musicEngine:null,drawClock:0};
const fmt=s=>{s=Math.max(0,Math.floor(s));return `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;};
const wordCount=str=>str.trim().split(/\s+/).length;
const lineTime=(c,l)=>Math.max(2.7,wordCount(CHAPTERS[c].lines[l][1])/(2.47*st.speed)+.6);
const chapterTime=c=>CHAPTERS[c].lines.reduce((sum,_,i)=>sum+lineTime(c,i),0);
const movieTime=()=>CHAPTERS.reduce((acc,_,i)=>acc+chapterTime(i),0);
const elapsedTime=()=>{
  let n=0;for(let i=0;i<st.chapter;i++) n+=chapterTime(i);
  for(let i=0;i<st.line;i++)n+=lineTime(st.chapter,i);
  return n+(st.playing?Math.min(lineTime(st.chapter,st.line), (performance.now()-st.lineStart)/1000):0);
};
const grad=(a,b,c,d,top,bottom)=>{const z=g.createLinearGradient(a,b,c,d);z.addColorStop(0,top);z.addColorStop(1,bottom);return z;};
function poly(points,color,stroke=null,width=1){g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=color;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke();}}
function oval(x,y,rx,ry,col,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.beginPath();g.ellipse(0,0,Math.max(.1,rx),Math.max(.1,ry),0,0,TAU);g.fillStyle=col;g.fill();g.restore();}
function circ(x,y,r,col){g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=col;g.fill();}
function line(x1,y1,x2,y2,col,w=2){g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();}
function glow(x,y,r,color){const grd=g.createRadialGradient(x,y,0,x,y,r);grd.addColorStop(0,color);grd.addColorStop(1,'transparent');g.fillStyle=grd;g.fillRect(x-r,y-r,r*2,r*2);}
function terrain(points,color){g.fillStyle=color;g.beginPath();g.moveTo(0,H);g.lineTo(0,points[0]);points.forEach((y,i)=>g.lineTo(i*(W/(points.length-1)),y));g.lineTo(W,H);g.closePath();g.fill();}
function cloud(x,y,s,alpha){g.save();g.globalAlpha=alpha;oval(x,y,105*s,18*s,'#fff8e5');oval(x-60*s,y-11*s,62*s,25*s,'#fff8e5');oval(x+15*s,y-25*s,90*s,32*s,'#fff8e5');oval(x+95*s,y-7*s,56*s,19*s,'#fff8e5');g.restore();}
function tree(x,y,sc,seed,near=false){g.save();g.translate(x,y);g.scale(sc,sc);g.rotate(Math.sin(st.drawClock*.00026+seed)*.012);
  const dark=near?'#071b1d':'#1b3a31',trunk=near?'#102420':'#2c392c';
  poly([[-10,12],[-11,-203],[5,-225],[12,12]],trunk);
  const levels=[[-130,70],[-200,85],[-265,65]];
  for(let i=0;i<levels.length;i++){
    const [yy,r]=levels[i];
    for(let n=-2;n<=2;n++) oval(n*r*.53,yy-Math.cos(n)*17,r*.55,r*.59,dark,.12*n);
  }
  if(!near){for(let i=0;i<7;i++)circ((i-3)*26,-260+Math.sin(i*4+seed)*29,1.6,'#88a76a88');}
  g.restore();}
function mountainRidge(y,col,offset){g.fillStyle=col;g.beginPath();g.moveTo(0,H);g.lineTo(0,y);for(let x=0;x<=W+40;x+=40){const k=Math.sin(x*.011+offset)*36+Math.cos(x*.029+offset*2)*23+Math.sin(x*.005+offset)*30;g.lineTo(x,y+k);}g.lineTo(W,H);g.closePath();g.fill();}
function temple(x,y,scale,col){g.save();g.translate(x,y);g.scale(scale,scale);
  g.fillStyle=col;g.fillRect(-130,-175,260,175);g.fillRect(-105,-220,210,46);
  for(let i=-1;i<=1;i++){g.fillRect(i*73-21,-230,42,228);poly([[i*73-32,-232],[i*73,-308],[i*73+32,-232]],col);}
  poly([[-155,-174],[0,-270],[155,-174]],col);for(let i=-2;i<=2;i++)g.fillRect(i*50-8,-160,16,160);
  g.restore();}
function starfield(t,num=55){for(let i=0;i<num;i++){let x=(i*131.3+45)%W,y=(i*71.7+37)%440+20;const a=.24+Math.sin(t*.0018+i*17)*.16;circ(x,y,(i%4===0?2:1),`rgba(255,241,195,${Math.max(.07,a)})`);}}
function drawBackdrop(scene,t){
  let top='#162747',bottom='#af8357',sun=null,grass='#334a38',far='#334e5d',near='#16354a';
  switch(scene){
    case 'sunrise':top='#10203d';bottom='#e8a65c';sun=[1020,184,175,'#fff2ab'];break;
    case 'sun':top='#762f3a';bottom='#ffc45d';sun=[960,255,286,'#ffe5a0'];far='#a65531';near='#743a33';break;
    case 'palace':top='#21375d';bottom='#c89c66';sun=[1050,175,150,'#fce6aa'];far='#9d8766';near='#4b5468';break;
    case 'forest':case 'deer':top='#14334d';bottom='#a7ad69';sun=[990,150,130,'#f9e8a5'];far='#62847a';near='#335c54';grass='#233d35';break;
    case 'abduction':top='#1b274c';bottom='#87576a';sun=[1004,155,140,'#e9b7aa'];far='#4e4a66';near='#333c58';grass='#2d3a42';break;
    case 'confront':top='#222b56';bottom='#ac5f68';sun=[985,151,150,'#fdd3b4'];far='#48516b';near='#363956';break;
    case 'battle':top='#1a1d3b';bottom='#b94837';sun=[1035,140,130,'#fe9979'];far='#653848';near='#332b43';break;
    case 'fall':top='#121f3f';bottom='#ba7b70';sun=[1050,190,170,'#efbc98'];far='#4f425f';near='#202d45';grass='#252f39';break;
    case 'search':top='#101e3c';bottom='#8b6e71';far='#4d5069';near='#2a374c';grass='#29333b';break;
    case 'lastwords':top='#111d38';bottom='#87716c';sun=[1060,160,120,'#e7c1a5'];far='#3b4d59';near='#1b3541';grass='#243238';break;
    case 'funeral':top='#111c37';bottom='#a15a46';sun=[1040,190,155,'#e99e70'];far='#584053';near='#263340';grass='#292932';break;
    case 'cliff':top='#193053';bottom='#e4b77e';sun=[1100,165,166,'#fff3b7'];far='#8b7d78';near='#49506c';grass='#494c56';break;
    case 'ocean':top='#132b4f';bottom='#b77f83';sun=[1080,170,150,'#fbe7b5'];far='#666382';near='#305477';break;
    case 'victory':top='#192c50';bottom='#dca260';sun=[1010,150,200,'#fff1aa'];far='#87756a';near='#515c62';grass='#4c5144';break;
  }
  g.fillStyle=grad(0,0,0,H,top,bottom);g.fillRect(0,0,W,H);
  if(scene==='sunrise'||scene==='sun'||scene==='victory')starfield(t,24);
  if(sun){glow(sun[0],sun[1],sun[2]*2.15,'#ffc7665f');glow(sun[0],sun[1],sun[2]*1.15,'#fff0a18f');circ(sun[0],sun[1],sun[2]*.47,sun[3]);}
  if(scene==='battle'||scene==='abduction'||scene==='fall'){starfield(t,45);glow(940,480,420,'#ff71442b');}
  for(let i=0;i<4;i++){let x=((i*390+(t*.006*(i%2?1:-1)))%(W+600)+W+600)%(W+600)-200;cloud(x,90+i*53,.72+(i%2)*.45,scene==='sun'?.29:.10);}
  mountainRidge(432,far,0.25);mountainRidge(500,near,2.5);
  if(['forest','deer','abduction','confront','fall','search','lastwords','funeral'].includes(scene)){
    g.fillStyle=grad(0,450,0,H,grass,'#13262b');g.fillRect(0,545,W,H-545);
    for(let i=0;i<11;i++){let x=i*140-70+Math.sin(i*23)*28;tree(x,572+((i*17)%35),.67+(i%3)*.15,i,false);}
    if(scene==='forest'||scene==='deer'){g.fillStyle='#7ca9a07d';g.beginPath();g.moveTo(0,660);g.bezierCurveTo(320,590,450,740,760,630);g.bezierCurveTo(900,590,1015,682,1280,621);g.lineTo(W,H);g.lineTo(0,H);g.fill();}
    if(scene==='funeral'){glow(640,568,210,'#ff6a2870');drawFuneral(t);}
  }
  if(scene==='palace'){g.fillStyle='#716752';g.fillRect(0,565,W,155);temple(640,495,1.3,'#566077');temple(1210,560,.8,'#46516b');g.fillStyle='#7b6b5f';g.fillRect(0,600,W,120);}
  if(scene==='sunrise'||scene==='sun'){mountainRidge(615,'#526277aa',0.7);}
  if(scene==='cliff'){poly([[0,575],[240,520],[510,570],[650,682],[0,H]],'#4e4857');poly([[650,595],[970,550],[1280,600],[1280,H],[600,H]],'#494759');}
  if(scene==='ocean'){
    g.fillStyle=grad(0,440,0,H,'#295c85','#123351');g.fillRect(0,465,W,255);
    for(let y=480;y<700;y+=18)for(let x=0;x<W;x+=90){const xx=x+Math.sin(t*.0008+y+x)*24;line(xx,y,xx+29+((x+y)%32),y,'#b9cbd75a',1.5);}
    temple(1160,500,.72,'#3b4562');
  }
  if(scene==='victory'){g.fillStyle='#4d4c54';g.fillRect(0,592,W,128);temple(1040,540,1.12,'#6b5967');glow(585,280,210,'#ffdf9f4d');}
  if(scene==='battle'){for(let i=0;i<32;i++){const x=(i*79+t*.11)%(W+50)-25,y=130+(i*91+t*.08)%580;oval(x,y,2,7,'#ffbe6c7b',-.22);}}
  if(scene==='fall'||scene==='lastwords'||scene==='funeral'){for(let i=0;i<25;i++){const x=(i*91+t*.016)%(W+100)-50,y=(i*99+t*.035)%H;oval(x,y,2.2,4,'#f8cbac60',Math.sin(t*.001+i));}}
  if(scene==='sun'){for(let i=0;i<24;i++){let xx=(i*79+t*.025)%W,yy=(i*73-t*.036+H*40)%H;oval(xx,yy,2,8,'#ffd89c80',-.34);}}
  if(scene==='battle' && Math.sin(t*.006)> .98){g.fillStyle='#ffdbb51c';g.fillRect(0,0,W,H);}
}
function drawFuneral(t){
  const x=648,y=602;g.fillStyle='#3b2824';g.fillRect(x-120,y-16,242,28);for(let i=-3;i<=3;i++)line(x+i*32,y+10,x+i*26,y-38,'#684b38',14);
  for(let i=0;i<11;i++){
    const xx=x+(i-5)*18+Math.sin(t*.002+i)*12,yy=y-40-((t*.08+i*59)%120);
    oval(xx,yy,10+((i*3)%8),21+((i*5)%20),['#ffbc5eaa','#e77b3fbb','#f8e1a288'][i%3],-.2);
  }
  glow(x,y-70,145,'#fbc05c63');
}
function vignetteForeground(scene,t){
  if(['forest','deer','abduction','confront','fall','search','lastwords','funeral'].includes(scene)){
    tree(-70,690,1.68,34,true);tree(1320,712,1.49,5,true);
    g.fillStyle='#0c2629';g.fillRect(0,681,W,39);
  }
  if(scene==='sunrise'||scene==='sun'){glow(1050,640,410,'#f09a5830');}
  if(scene==='battle'||scene==='confront'){g.save();g.globalAlpha=.20;for(let i=0;i<12;i++){const x=((i*180-t*.24)%(W+300)+W+300)%(W+300)-100;line(x,120+(i*57)%470,x+80,95+(i*57)%470,'#fbe5b5',3);}g.restore();}
}
function wing(side,pose,tm,palette){
  const fly=['fly','attack','shield','chariot'].includes(pose),fall=pose==='fallen';
  const flap=Math.sin(tm*.0052)*(fly?22:4),s=side;
  g.save();g.translate(s*52,-141);g.scale(s,1);
  const tipX=fly?224:fall?160:137,tipY=fly?-95+flap:fall?-10:14+flap;
  g.fillStyle=palette.wing;g.strokeStyle=palette.stroke;g.lineWidth=2;
  g.beginPath();g.moveTo(0,3);g.quadraticCurveTo(tipX*.60,tipY-62,tipX,tipY);g.quadraticCurveTo(tipX*.75,tipY+39,tipX*.37,55);g.quadraticCurveTo(18,75,0,3);g.fill();g.stroke();
  for(let j=0;j<8;j++){
    let f=j/7;let fx=44+f*(tipX-62),fy=(tipY-10)*f+20;
    oval(fx,fy,10+f*7,35+f*26,j%3===0?palette.feather:palette.wing,.25+f*.8);
  }
  g.restore();
}
const birdColors={jatayu:{body:'#a46b42',wing:'#875038',light:'#db9d62',feather:'#b87c49',stroke:'#633b30',head:'#e4d0a7',beak:'#efbc5e'},sampati:{body:'#8e6044',wing:'#6e5347',light:'#c98d61',feather:'#aa7350',stroke:'#583d38',head:'#c8ad87',beak:'#eac06b'}};
function bird(who,pose,tm,spoken){
  const P=birdColors[who],active=spoken&&(who==='jatayu'||who==='sampati');
  g.save();if(pose==='fallen'){g.translate(-30,-55);g.rotate(-1.15);g.scale(.78,.88);} 
  wing(-1,pose,tm,P);wing(1,pose,tm,P);
  // tail feathers
  for(let i=-3;i<=3;i++)oval(i*17,-35,18,68,P.feather,i*.12);
  oval(0,-121,72,112,P.body);oval(-15,-137,39,73,P.light,.23);oval(23,-122,34,80,P.wing,-.25);
  oval(6,-215,55,57,P.head);oval(-10,-204,34,35,'#f1d7a5');
  // signature hooked beak and eye
  poly([[42,-218],[88,-204],[57,-174],[55,-193]],P.beak,'#8a5338',2);
  oval(18,-226,8,8,'#fff0cb');circ(20,-226,4.2,'#22232c');circ(21,-228,1.7,'#fff9da');
  g.strokeStyle=P.stroke;g.lineWidth=5;g.beginPath();g.moveTo(0,-246);g.quadraticCurveTo(22,-256,36,-245);g.stroke();
  for(let s of [-1,1]){g.strokeStyle='#b98d57';g.lineWidth=11;g.beginPath();g.moveTo(s*37,-60);g.lineTo(s*39,-6);g.stroke();for(let i=-1;i<=1;i++)line(s*39,-4,s*39+i*16,4,'#d1a15f',4);}
  if(active){glow(0,-205,65,'#ffe0a31a');}
  g.restore();
}
function human(who,pose,tm,spoken){
  const looks={
    rama:{skin:'#7c9ba4',robe:'#f5bc62',outer:'#d18d45',hair:'#172c38',sash:'#f1e4a2'},
    lakshmana:{skin:'#bd9474',robe:'#d9b77e',outer:'#9d6c4c',hair:'#1c292c',sash:'#d4d6b7'},
    sita:{skin:'#c89a7b',robe:'#de8e7c',outer:'#ad485b',hair:'#251f2e',sash:'#f7d7a1'},
    dasharatha:{skin:'#ba9979',robe:'#a9676a',outer:'#774b69',hair:'#d9d6d0',sash:'#d8c58f'},
    ravana:{skin:'#b18b9b',robe:'#422e62',outer:'#783a57',hair:'#171622',sash:'#d6b076'},
    hanuman:{skin:'#b9937b',robe:'#d47b51',outer:'#b65639',hair:'#4a312a',sash:'#e6bc7c'},
    angada:{skin:'#b38d71',robe:'#c9a36b',outer:'#776048',hair:'#4d332a',sash:'#e5bf84'}
  };
  const P=looks[who]||looks.rama,female=who==='sita',isR=who==='ravana',isMonkey=who==='hanuman'||who==='angada',king=who==='dasharatha'||isR;
  g.save();if(pose==='kneel'){g.translate(0,-4);g.scale(1,.73);}if(pose==='leap'){g.rotate(-.23);g.translate(0,Math.sin(tm*.006)*6);}
  if(isR){for(let j=-4;j<=5;j++){if(j===0)continue;let xx=j*27,yy=-248+(Math.abs(j)*11);oval(xx,yy,17,21,'#806078');poly([[xx-15,yy-18],[xx,yy-49],[xx+15,yy-18]],'#d0a766');}}
  // hair / cape behind
  if(female){oval(0,-154,55,103,P.hair);}
  if(isR){poly([[-52,-165],[-91,-24],[84,-24],[53,-163]],P.outer);}
  if(isMonkey){g.strokeStyle=P.skin;g.lineWidth=12;g.beginPath();g.moveTo(25,-38);g.bezierCurveTo(111,-34,103,-190,66,-135);g.stroke();}
  // legs + simple sandals
  poly([[-34,-85],[-10,-85],[-12,0],[-42,0]],'#6f4d47');poly([[10,-85],[34,-85],[42,0],[12,0]],'#70534b');
  oval(-25,0,29,10,'#4c3131');oval(26,0,29,10,'#4b3433');
  // torso robe
  poly([[-45,-157],[45,-157],[64,-72],[-67,-72]],P.outer);
  poly([[-42,-145],[43,-145],[40,-93],[-34,-93]],P.robe);
  poly([[-37,-96],[45,-97],[54,-12],[-49,-12]],P.robe);
  poly([[-20,-152],[-4,-150],[41,-100],[30,-94]],P.sash);
  if(female){poly([[-42,-147],[-75,-89],[-46,-77],[-19,-149]],P.outer);poly([[-50,-120],[25,-119],[52,-5],[-58,-5]],P.outer);poly([[0,-144],[10,-148],[45,-35],[28,-29]],P.sash);}
  // arms
  line(-44,-146,-67,-88,P.skin,17);line(44,-146,70,-95,P.skin,17);circ(-67,-87,9,P.skin);circ(70,-95,9,P.skin);
  // neck and face
  g.fillStyle=P.skin;g.fillRect(-13,-184,26,32);oval(0,-211,35,44,P.skin);
  oval(-5,-242,35,20,P.hair);if(female){oval(-27,-216,10,39,P.hair);oval(30,-216,10,39,P.hair);}
  if(king){poly([[-38,-246],[-30,-274],[-12,-261],[0,-291],[14,-262],[33,-276],[39,-246]],'#d1a55f','#f4d991',2);circ(0,-266,5,'#fae09d');}
  if(who==='rama'||who==='lakshmana'){g.strokeStyle=P.hair;g.lineWidth=8;g.beginPath();g.moveTo(-30,-237);g.quadraticCurveTo(0,-285,27,-248);g.stroke();}
  oval(-13,-214,3,3,'#292632');oval(13,-214,3,3,'#292632');
  if(isMonkey){oval(-25,-203,11,9,P.skin);oval(25,-203,11,9,P.skin);oval(0,-196,18,13,'#e6bd8e');}
  if(who==='dasharatha'){poly([[-24,-194],[0,-168],[25,-194],[13,-173],[0,-169],[-14,-173]],'#d8d0bb');}
  if(who==='rama'||who==='lakshmana'){
    // bow and string
    g.strokeStyle='#744e36';g.lineWidth=7;g.beginPath();g.moveTo(70,-187);g.quadraticCurveTo(108,-102,70,0);g.stroke();line(70,-186,70,0,'#d1c8a2',1.8);
  }
  if(isR){line(80,-117,117,-18,'#c2a67e',7);poly([[106,-25],[137,10],[120,-26]],'#c3c7d1');}
  if(spoken)glow(0,-211,75,'#f7d19c15');
  g.restore();
}
function goldenDeer(t){g.save();g.translate(0,-35+Math.sin(t*.004)*2);oval(0,-50,68,34,'#edbd61');oval(49,-88,24,22,'#f0ce75');poly([[62,-92],[94,-95],[70,-77]],'#d09b4a');
  for(let i=0;i<3;i++)circ(-22+i*20,-56-i%2*10,3.8,'#fff0b6');
  for(let x of [-42,28]){line(x,-25,x+8,16,'#ae773f',7);line(x+8,16,x+14,30,'#ae773f',5);}
  for(let side of [-1,1])line(47,-104,47+side*25,-144,'#e6cb82',4);
  circ(58,-94,3,'#171d25');g.restore();}
function actor(a,tm,speaker){
  const bob=st.playing?Math.sin(tm*.0028+a.x*.01)*3:0;
  g.save();g.translate(a.x,a.y+bob+(['fly','leap','attack','shield'].includes(a.pose)?Math.sin(tm*.003)*14:0));
  let scale=a.s||1;g.scale(scale,scale);
  if(a.ghost){g.globalAlpha=.48;g.globalCompositeOperation='screen';}
  if(a.who==='jatayu'||a.who==='sampati')bird(a.who,a.pose||'rest',tm,speaker.toLowerCase().includes(a.who));
  else if(a.who==='deer')goldenDeer(tm);
  else human(a.who,a.pose||'rest',tm,speaker.toLowerCase()===a.who||speaker.toLowerCase().includes(a.who));
  g.restore();
}
function draw(timestamp){
  st.drawClock=timestamp;let t=timestamp;const ch=CHAPTERS[st.chapter];
  g.save();g.fillStyle='#080f1d';g.fillRect(0,0,W,H);
  // slow cinematic dolly
  const panX=Math.sin(t*.00016+st.chapter)*9,panY=Math.cos(t*.00012+st.chapter)*5;
  g.translate(-11+panX*.25,-10+panY*.25);g.scale(1.018,1.028);
  drawBackdrop(ch.scene,t);
  const speaker=ch.lines[Math.min(st.line,ch.lines.length-1)][0];
  for(const a of ch.actors)actor(a,t,speaker);
  vignetteForeground(ch.scene,t);g.restore();
  if(st.started && st.playing && timestamp-st.chapterStart<1200){g.fillStyle=`rgba(4,8,18,${Math.max(0,1-(timestamp-st.chapterStart)/1200)})`;g.fillRect(0,0,W,H);}
  // subtle colored cinematic overlays
  const shade=g.createLinearGradient(0,0,W,H);shade.addColorStop(0,'#071a360b');shade.addColorStop(.45,'transparent');shade.addColorStop(1,'#09051e30');g.fillStyle=shade;g.fillRect(0,0,W,H);
  if(st.started){const el=timestamp-st.chapterStart;const alpha=el<1600?Math.min(1,el/450):el<4300?1:Math.max(0,1-(el-4300)/850);$('chapterCard').style.opacity=String(alpha);}
  if(st.started && st.playing && Math.floor(timestamp/250)%2===0)updateProgress();
  requestAnimationFrame(draw);
}

// Original generative instrumental music. All notes are authored here; no external audio or copyrighted compositions.
class OriginalScore {
  constructor(){this.ctx=null;this.master=null;this.interval=null;this.nextAt=0;this.beat=0;this.mood='wonder';}
  ensure(){
    if(this.ctx)return;
    const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
    this.ctx=new C();const eq=this.ctx.createBiquadFilter();eq.type='lowpass';eq.frequency.value=2100;
    this.master=this.ctx.createGain();this.master.gain.value=.48;
    eq.connect(this.master);this.master.connect(this.ctx.destination);this.mixer=eq;
    this.nextAt=this.ctx.currentTime+.10;
  }
  begin(){this.ensure();if(!this.ctx)return;this.ctx.resume().catch(()=>{});this.master.gain.setTargetAtTime(st.musicOn?.48:0,this.ctx.currentTime,.2);if(this.interval===null){this.interval=setInterval(()=>this.tick(),135);}this.tick();}
  pause(){if(this.ctx){this.ctx.suspend().catch(()=>{});}}
  setVolume(on){if(this.ctx)this.master.gain.setTargetAtTime(on?.48:0,this.ctx.currentTime,.2);}
  setMood(m){this.mood=m;}
  tone(freq,start,duration,volume,type='sine'){
    if(!this.ctx)return;const o=this.ctx.createOscillator(),gain=this.ctx.createGain();o.type=type;o.frequency.setValueAtTime(freq,start);
    const attack=Math.min(.25,duration*.24),end=start+duration;
    gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(Math.max(.0002,volume),start+attack);
    gain.gain.exponentialRampToValueAtTime(.0001,end);o.connect(gain);gain.connect(this.mixer);o.start(start);o.stop(end+.01);
  }
  tick(){if(!this.ctx||this.ctx.state!=='running')return;
    const scales={wonder:[0,2,4,7,9],warm:[0,4,5,7,11],danger:[0,1,3,7,8],suspense:[0,2,3,7,8],battle:[0,1,5,6,10],sorrow:[0,3,5,7,10],hope:[0,2,5,7,9],victory:[0,2,4,7,11]};
    const roots={wonder:146.83,warm:164.81,danger:130.81,suspense:123.47,battle:110,sorrow:146.83,hope:174.61,victory:196};
    const notes=scales[this.mood]||scales.wonder,root=roots[this.mood]||146.83;
    const beatLen=this.mood==='battle'?.42:.65;
    while(this.nextAt<this.ctx.currentTime+.40){const t=this.nextAt,i=this.beat;
      // Tanpura-like drone; delicate glass / flute-like pentatonic tones, original generated sequence
      if(i%8===0){this.tone(root/2,t,beatLen*8,.075,'sine');this.tone(root*1.5,t+.03,beatLen*7.5,.026,'triangle');}
      if(i%4===0)this.tone(root,t,beatLen*3.6,.042,'triangle');
      if(i%2===0){const step=[0,2,4,3,1,2,0,4,1,3,2,0,4,2,3,1][(Math.floor(i/2)+st.chapter*2)%16];
        const freq=root*Math.pow(2,notes[step]/12)*2;
        this.tone(freq,t+.05,beatLen*1.65,this.mood==='battle'?.025:.022,'sine');
      }
      if(this.mood==='battle'&&i%2===0)this.tone(65.41,t,.2,.056,'triangle');
      this.beat++;this.nextAt+=beatLen;
    }
  }
}
st.musicEngine=new OriginalScore();

function loadVoices(){if(!st.synth)return;st.voices=st.synth.getVoices();const select=$('voiceSelect');const old=select.value;select.innerHTML='<option value="auto">Auto-select English</option>';
  st.voices.filter(v=>/^en([_-]|$)/i.test(v.lang)).forEach(v=>{const idx=st.voices.indexOf(v);const opt=document.createElement('option');opt.value=String(idx);opt.textContent=`${v.name} (${v.lang})`;select.appendChild(opt);});
  if([...select.options].some(x=>x.value===old))select.value=old;
}
if(st.synth){loadVoices();st.synth.onvoiceschanged=loadVoices;}
const personality={
  'Narrator':{pitch:.88,rate:.92,gender:'neutral'},'Young Jatayu':{pitch:1.24,rate:1.04},'Jatayu':{pitch:.76,rate:.88},
  'Sampati':{pitch:.70,rate:.88},'Rama':{pitch:.90,rate:.94},'Lakshmana':{pitch:1.02,rate:1.03},
  'Sita':{pitch:1.27,rate:.98,gender:'female'},'Ravana':{pitch:.62,rate:.83},'Maricha':{pitch:1.15,rate:1.02},
  'Dasharatha':{pitch:.78,rate:.88},'Hanuman':{pitch:1.08,rate:1.05},'Angada':{pitch:1.04,rate:1.0}
};
function voiceFor(who){if(st.voicePref!=='auto'){return st.voices[Number(st.voicePref)]||null;}
  const choices=st.voices.filter(v=>/^en([_-]|$)/i.test(v.lang));if(!choices.length)return null;
  const p=personality[who]||{};if(p.gender==='female')return choices.find(v=>/female|samantha|zira|aria|jenny|serena|victoria|susan|sonia|ava/i.test(v.name))||choices[choices.length-1];
  if(who==='Narrator')return choices.find(v=>/google uk english male|david|guy|daniel|george|ryan/i.test(v.name))||choices[0];
  if(who==='Ravana'||who==='Sampati')return choices.find(v=>/male|david|george|ryan/i.test(v.name))||choices[0];
  return choices.find(v=>/male|daniel|david|guy|george|ryan/i.test(v.name))||choices[0];
}
function clearTimers(){clearTimeout(st.speechTimer);st.speechTimer=null;if(st.synth){try{st.synth.cancel()}catch(_){}}}
function textLine(){const [who,text]=CHAPTERS[st.chapter].lines[st.line];$('speaker').textContent=who;$('subtitle').textContent=text;$('subtitleBox').classList.toggle('hidden',!st.captionsOn);}
function pause(){if(!st.playing)return;st.playing=false;st.token++;clearTimeout(st.speechTimer);st.speechTimer=null;
  // cancel instead of pause avoids browser speech engines getting wedged after chapter skip
  if(st.synth){try{st.synth.cancel()}catch(_){}}
  st.musicEngine.pause();$('toggle').textContent='▶ Play';$('toggle').setAttribute('aria-label','Play movie');}
function play(){
  if(st.ended){st.chapter=0;st.line=0;st.ended=false;}
  if(st.playing)return;
  if(!st.started){st.started=true;st.chapter=0;st.line=0;}
  st.playing=true;st.chapterStart=performance.now();$('poster').classList.add('hidden');$('toggle').textContent='❚❚ Pause';$('toggle').setAttribute('aria-label','Pause movie');
  st.musicEngine.setMood(CHAPTERS[st.chapter].mood);st.musicEngine.begin();
  updateChapter(false);playLine();
}
function finishLine(token){if(token!==st.token||!st.playing)return;clearTimeout(st.speechTimer);st.speechTimer=null;
  st.line++;if(st.line>=CHAPTERS[st.chapter].lines.length){if(st.chapter===CHAPTERS.length-1){finishMovie();return;}
    st.chapter++;st.line=0;st.chapterStart=performance.now();updateChapter(true);}
  playLine();
}
function playLine(){if(!st.playing)return;st.token++;const tk=st.token;clearTimers();st.lineStart=performance.now();textLine();updateProgress();
  const [who,content]=CHAPTERS[st.chapter].lines[st.line],first=st.line===0;
  const delay=first?950:230;
  st.speechTimer=setTimeout(()=>{
    if(tk!==st.token||!st.playing)return;
    if(!st.voiceOn||!st.synth){st.speechTimer=setTimeout(()=>finishLine(tk),lineTime(st.chapter,st.line)*1000);return;}
    let finished=false;const done=()=>{if(finished)return;finished=true;finishLine(tk);};
    try{
      const u=new SpeechSynthesisUtterance(content);const P=personality[who]||personality.Narrator;
      u.voice=voiceFor(who);u.lang=u.voice?.lang||'en-US';u.pitch=Math.max(.5,Math.min(1.8,P.pitch));u.rate=Math.min(1.65,P.rate*st.speed);u.volume=1;
      u.onend=()=>{if(tk===st.token)st.speechTimer=setTimeout(done,280);};
      u.onerror=()=>{if(tk===st.token)st.speechTimer=setTimeout(done,Math.min(1700,lineTime(st.chapter,st.line)*700));};
      st.synth.speak(u);
      // Browser speech synth occasionally loses an onend callback (particularly on Android).
      const maxMs=Math.max(11000,wordCount(content)*1050/st.speed+8500);
      st.speechTimer=setTimeout(done,maxMs);
    }catch(_){st.speechTimer=setTimeout(done,lineTime(st.chapter,st.line)*1000);}
  },delay);
}
function updateChapter(animate){const ch=CHAPTERS[st.chapter];$('chapterNumber').textContent=`CHAPTER ${String(st.chapter+1).padStart(2,'0')} / ${CHAPTERS.length}`;
  $('chapterTitle').textContent=ch.title;$('chapterPlace').textContent=ch.place;$('screenChapter').textContent=`${String(st.chapter+1).padStart(2,'0')} · ${ch.title.toUpperCase()}`;
  st.musicEngine.setMood(ch.mood);document.querySelectorAll('.chapter').forEach((el,i)=>{el.classList.toggle('current',i===st.chapter);el.setAttribute('aria-current',i===st.chapter?'true':'false');});
  if(animate)st.chapterStart=performance.now();
}
function jumpToChapter(c,autoplay=true,line=0){c=Math.max(0,Math.min(CHAPTERS.length-1,c));const wasPlaying=st.playing;pause();st.chapter=c;st.line=Math.max(0,Math.min(line,CHAPTERS[c].lines.length-1));st.started=true;st.ended=false;st.chapterStart=performance.now();$('poster').classList.add('hidden');updateChapter(true);textLine();updateProgress();if(autoplay||wasPlaying)play();}
function finishMovie(){pause();st.ended=true;$('speaker').textContent='THE END';$('subtitle').textContent='JATAYU — THE WINGS OF COURAGE';$('chapterCard').style.opacity='1';$('toggle').textContent='↻ Replay';$('clock').textContent=`${fmt(movieTime())} / ${fmt(movieTime())}`;$('seek').value='1000';}
function updateProgress(){
  const p=st.ended?1:Math.min(.999,elapsedTime()/movieTime());$('seek').value=String(Math.round(p*1000));
  $('playingChapter').innerHTML=`<strong>${String(st.chapter+1).padStart(2,'0')} / ${CHAPTERS.length}</strong> &nbsp; ${CHAPTERS[st.chapter].title}`;
  $('clock').textContent=`${fmt(elapsedTime())} / ~${fmt(movieTime())}`;
}
function mountChapters(){const container=$('chapterGrid');CHAPTERS.forEach((item,i)=>{const b=document.createElement('button');b.className='chapter';b.type='button';b.innerHTML=`<span>CHAPTER ${String(i+1).padStart(2,'0')}</span><strong>${item.title}</strong>`;b.addEventListener('click',()=>jumpToChapter(i,true));container.appendChild(b);});}
mountChapters();updateChapter(false);updateProgress();
$('startBtn').addEventListener('click',play);
$('toggle').addEventListener('click',()=>{st.playing?pause():play();});
$('previous').addEventListener('click',()=>jumpToChapter(st.chapter-1,true));
$('next').addEventListener('click',()=>jumpToChapter(st.chapter+1,true));
$('captions').addEventListener('click',()=>{st.captionsOn=!st.captionsOn;$('captions').classList.toggle('active',st.captionsOn);$('captions').setAttribute('aria-pressed',String(st.captionsOn));$('subtitleBox').classList.toggle('hidden',!st.captionsOn);});
$('voices').addEventListener('click',()=>{st.voiceOn=!st.voiceOn;$('voices').classList.toggle('active',st.voiceOn);$('voices').setAttribute('aria-pressed',String(st.voiceOn));if(st.playing)jumpToChapter(st.chapter,true,st.line);});
$('music').addEventListener('click',()=>{st.musicOn=!st.musicOn;$('music').classList.toggle('active',st.musicOn);$('music').setAttribute('aria-pressed',String(st.musicOn));st.musicEngine.setVolume(st.musicOn);});
$('voiceSelect').addEventListener('change',e=>{st.voicePref=e.target.value;if(st.playing)jumpToChapter(st.chapter,true,st.line);});
$('speed').addEventListener('change',e=>{st.speed=Number(e.target.value)||1;if(st.playing)jumpToChapter(st.chapter,true,st.line);else updateProgress();});
$('seek').addEventListener('change',e=>{
  let sec=Number(e.target.value)/1000*movieTime(),idx=0;
  while(idx<CHAPTERS.length-1&&sec>=chapterTime(idx)){sec-=chapterTime(idx);idx++;}
  let lineNo=0;while(lineNo<CHAPTERS[idx].lines.length-1&&sec>=lineTime(idx,lineNo)){sec-=lineTime(idx,lineNo);lineNo++;}
  jumpToChapter(idx,true,lineNo);
});
$('fullscreen').addEventListener('click',async()=>{try{if(document.fullscreenElement){await document.exitFullscreen();}else if($('theater').requestFullscreen){await $('theater').requestFullscreen();}else if(canvas.webkitEnterFullscreen){canvas.webkitEnterFullscreen();}}catch(_){}});
document.addEventListener('keydown',e=>{if(['INPUT','SELECT','TEXTAREA','BUTTON'].includes(document.activeElement?.tagName))return;if(e.code==='Space'){e.preventDefault();st.playing?pause():play();}if(e.code==='ArrowRight')jumpToChapter(st.chapter+1,true);if(e.code==='ArrowLeft')jumpToChapter(st.chapter-1,true);});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&st.playing)pause();});
window.__jatayuDebug={getState:()=>({chapter:st.chapter,line:st.line,playing:st.playing,voiceOn:st.voiceOn,musicOn:st.musicOn}),jump:jumpToChapter};
requestAnimationFrame(draw);
})();
