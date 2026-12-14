const NS='http://www.w3.org/2000/svg',$=i=>document.getElementById(i),art=$('art');
const B=(x,y,w,h,f,o=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" opacity="${o}"/>`;
const R=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="#4a2418" stroke-width="6"/>`+B(x+4,y+4,w-8,6,'#fff',.35)+B(x+w-10,y+4,6,h-8,'#000',.15)+B(x+4,y+h-12,w-8,8,'#000',.25);
function add(html,label,fn){const g=document.createElementNS(NS,'g');g.innerHTML=html;art.append(g);
 if(fn){g.classList.add('hit');g.tabIndex=0;g.setAttribute('role','button');g.setAttribute('aria-label',label);
 g.onclick=()=>{start();fn(g)};g.onkeydown=e=>{if(e.key=='Enter')g.onclick()}}return g}
// pixel sprites from letter maps
function sprite(map,pal,s){const m=map.split('/'),on=(x,y)=>pal[m[y]?.[x]];let o='',f='';
 for(let y=-1;y<=m.length;y++)for(let x=-1;x<=m[0].length;x++){if(on(x,y))f+=B(x*s,y*s,s,s,on(x,y));else if(on(x-1,y)||on(x+1,y)||on(x,y-1)||on(x,y+1))o+=B(x*s,y*s,s,s,'#3a1c22')}return o+f}

/* sound */
let ac,muted=false,started=false;
function audio(src,loop){const a=new Audio(src);a.loop=loop;return a}
const bg=audio('audio/bg.mp3',true),vinyl=audio('audio/vinyl.mp3'),piano=audio('audio/piano.mp3');
function start(){ac=ac||new AudioContext();ac.resume();if(!started){started=true;if(!muted)bg.play().catch(()=>{})}}
function tone(f,d,type='triangle',when=0,end=f,vol=.15){if(muted)return;const t=ac.currentTime+when,o=ac.createOscillator(),g=ac.createGain();
 o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.linearRampToValueAtTime(end,t+d);
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}
function song(a,fallback){if(muted)return;if(!a.paused){a.pause();bg.play().catch(()=>{});return false}
 bg.pause();for(const o of[vinyl,piano])if(o!=a)o.pause();$('disc').classList.remove('spin');a.currentTime=0;a.onended=()=>{$('disc').classList.remove('spin');if(!muted)bg.play().catch(()=>{})};
 a.play().catch(()=>{fallback.forEach((f,i)=>tone(f,.5,'triangle',i*.25));setTimeout(a.onended,fallback.length*250)});return true}

function scribble(){if(muted)return;const n=ac.sampleRate*1.6,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);
 for(let i=0;i<n;i++){const t=i/ac.sampleRate;d[i]=(Math.random()*2-1)*Math.abs(Math.sin(t*23))*(t%.55<.42?.25:0)}
 const src=ac.createBufferSource(),f=ac.createBiquadFilter();src.buffer=b;f.type='bandpass';f.frequency.value=3200;src.connect(f).connect(ac.destination);src.start()}
function popup(text,pic=''){$('card').innerHTML=pic+'<div>'+text+'</div>';$('pop').style.display='grid'}
$('pop').onclick=()=>$('pop').style.display='none';
onkeydown=e=>{if(e.key=='Escape')$('pop').onclick()};

/* scenery */
const wall=(x,y,w,c,d)=>B(x,y,w,84,c)+Array.from({length:Math.floor(w/48)},(_,i)=>B(x+20+i*48,y,14,84,d)).join('')+B(x,y+72,w,14,'#8a4a2a');
add(wall(74,105,880,'#f2d58a','#eac56c')+wall(1192,105,662,'#8cc6e0','#7ab7d5')+wall(1192,578,662,'#f0a9bb','#e897ac'),'');
const rug=(x,y,w,h,c,d)=>R(x,y,w,h,c)+`<rect x="${x+18}" y="${y+18}" width="${w-36}" height="${h-36}" fill="none" stroke="${d}" stroke-width="10" stroke-dasharray="20 10"/>`;
add(rug(250,330,420,250,'#d9584a','#f7d774')+rug(1010,380,330,150,'#4f9fd1','#e8f6ff')+rug(1030,650,330,160,'#e77f9d','#fff0d8'),'');
const plant=(x,y)=>`<g transform="translate(${x} ${y})">${sprite('...gg.../.g.gGg.g/.gGgggGg/..ggGgg./...gg.../..tttt../..tttt../...tt...',{g:'#5cae45',G:'#9ad65a',t:'#c8643c'},10)}</g>`;
add(plant(670,230)+plant(860,930)+plant(1470,455)+plant(1190,930),'');

/* shared room */
add(R(68,948,404,92,'#8c6a55')+R(98,952,98,84,'#3a3440')+R(336,958,78,70,'#b9c4cc'),'');
add(R(110,216,118,352,'#3f8f7a')+[232,340,448].map(y=>R(134,y,88,102,'#62b89a')).join(''),'Couch',()=>popup('us, one day soon ♡',
 `<svg viewBox="0 0 24 14" shape-rendering="crispEdges">${sprite('......kkk..bbb....../.....kkkkkbbbbb...../.....kssskbsssb...../.....ksesssseskk..../..cccppppprrrrrccc../..cccppppprrrrrccc../..cccccccccccccccc../..cc............cc..',{k:'#17121c',b:'#6b4126',s:'#f0c29a',e:'#222',p:'#e08aa8',r:'#2b2a30',c:'#4d5d80'},1)}</svg>`));
add(R(456,256,48,282,'#a8682f')+R(466,300,28,190,'#27324a'),'');
add(R(555,140,222,75,'#1d1420')+R(566,168,200,38,'#f8f1e0')+Array.from({length:14},(_,i)=>R(576+i*14,168,6,22,'#000')).join(''),'Piano',()=>song(piano,[262,330,392,523]));
const guitar=(x,body,neck,el)=>R(x+28,110,14,110,neck)+R(x+22,104,26,24,neck)+(el?`<path d="M${x} 190l20 22h30l20-22v60l-12 35H${x+12}L${x} 250Z" fill="${body}" stroke="#1d1420" stroke-width="5"/>`+R(x+20,240,30,10,'#333')
 :`<ellipse cx="${x+35}" cy="248" rx="35" ry="42" fill="#a5491f" stroke="#1d1420" stroke-width="5"/><ellipse cx="${x+35}" cy="250" rx="23" ry="28" fill="#e3a23c"/><circle cx="${x+35}" cy="240" r="10" fill="#2b1a14"/>`);
let resume;const strum=(fs,type)=>{if(muted)return;if(vinyl.paused&&piano.paused){bg.pause();clearTimeout(resume);resume=setTimeout(()=>{if(!muted&&vinyl.paused&&piano.paused)bg.play().catch(()=>{})},1700)}fs.forEach((f,i)=>tone(f,1.4,type,i*.04,f,.08))};
add(guitar(780,'#f4f4f0','#c9a06a',true),'Electric guitar',()=>strum([82,123,165,247,330],'sawtooth'));
add(guitar(864,'','#6a3d22'),'Acoustic guitar',()=>strum([98,123,147,196,247,392],'triangle'));
add(`<g id="disc"><circle cx="815" cy="780" r="86" fill="#17121c"/><circle cx="815" cy="780" r="62" fill="none" stroke="#554a5c" stroke-width="4"/><circle cx="815" cy="780" r="30" fill="#8c2f39"/><rect x="809" y="755" width="12" height="12" fill="#f3e3c3"/></g>`,'Play our song',()=>{const on=song(vinyl,[330,294,262,294,330,392]);$('disc').classList.toggle('spin',!!on)});
add(R(196,692,40,40,'#8c6a55')+R(300,692,40,40,'#8c6a55')+R(180,736,200,92,'#e0a052')+R(250,752,56,40,'#fff4dc'),'Eat together',()=>eat());

const catMap='a....a..../aa..aa..../abaaba..../aeaaea....b/abbbba....a/.bbbb.....a/.abbbaaaaaa/.abbaaaaaa./.a.a..a.a..';
function cat(x,y,a,b,pitch){const c=add(sprite(catMap,{a,b,e:'#7bc043'},9),'Cat',()=>{tone(pitch,.18,'sawtooth',0,pitch*1.5);tone(pitch*1.5,.4,'sawtooth',.18,pitch*.8)});
 c.classList.add('move');const go=(px,py)=>c.style.transform=`translate(${px}px,${py}px)`;go(x,y);
 setInterval(()=>go(250+Math.random()*560,310+Math.random()*540),3500+Math.random()*2000)}

add(`<rect x="486" y="590" width="170" height="40" fill="#6d2f3a"/><g id="tail">${R(590,552,42,16,'#c98a2e')}</g>`+
 `<g transform="translate(496 520)">${sprite('..gggg....../.ddggdd...../dddggddd..../ddgggggddggg./ddnngggdggggg/.ggngggggggggg/..gggggggggggg',{g:'#e0a840',d:'#b97c24',n:'#2b1a14'},9)}</g><g id="ball"><circle cx="478" cy="610" r="18" fill="#4f86c6" stroke="#1d1420" stroke-width="4"/></g>`,'Dog',()=>{
 const t=$('tail'),b=$('ball');t.classList.remove('wag');void t.getBBox();t.classList.add('wag');b.style.transform='translate(-60px,30px)';setTimeout(()=>b.style.transform='',900);tone(300,.1,'square',0,450)});
cat(280,210,'#1d1420','#f8f4ea',550);cat(390,790,'#d9822b','#f8f4ea',660);

/* doors and windows, placed as in the floor plan */
const door=(x,y,dx,dy,r=92)=>`<path d="M${x} ${y}h${dx*r}A${r} ${r} 0 0 ${dx*dy>0?1:0} ${x} ${y+dy*r}Z" fill="#a8602c" stroke="#4a2418" stroke-width="7"/><circle cx="${x+dx*52}" cy="${y+dy*38}" r="8" fill="#f7d774" stroke="#4a2418" stroke-width="3"/>`;
add(door(962,551,1,-1)+door(962,586,1,1)+door(572,1040,1,-1)+door(760,1040,-1,-1),'');
const pane=(x,y,h)=>R(x,y,26,h,'#fff4dc')+B(x+7,y+10,12,h-20,'#8fdcf5');
const win=(x,y)=>pane(x,y,170)+pane(x+14,y+140,170);
add(win(62,605)+win(1818,230)+win(1818,592),'');

/* bedrooms */
for(const y of [96,842])add(R(962,y,228,197,'#b8733f')+`<text class="px" x="1076" y="${y+110}" text-anchor="middle">;3</text>`,'');
function bed(y,col,flip,msg){add(R(1554,y,222,324,col)+[1566,1667].map(x=>R(x,flip?y+240:y+14,96,66,'#f8f1e0')).join('')+R(1554,flip?y:y+110,222,214,col),'Bed',()=>popup(msg))}
bed(98,'#4d9be6',false,'wish i was with her');bed(716,'#f27fa5',true,'wish i was with him');
add(R(1230,313,170,112,'#8fd0e8')+R(1296,425,38,28,'#333')+R(1414,313,62,146,'#5b5670')+B(1426,330,38,8,'#7df0c0'),'PC',()=>{for(let i=0;i<24;i++)tone(900+Math.random()*900,.03,'square',i*.09+Math.random()*.05,200,.07)});
add(R(1288,668,164,210,'#f8f1e0')+[710,745,770,795,820].map(y=>`<path d="M1310 ${y}h120" stroke="#5a3522" stroke-width="5"/>`).join('')+R(1360,646,20,40,'#1d1420'),'Document',()=>scribble());

/* us */
const body='....hhhhhh..../..hhHHhhhhhh../.hhHHhhhhhhhh./.hhhhhhhhhhhh./.hhssshhsshhh./.hsssssssssth./.hsweesseewsh./.hsweesseewsh./..bsssssssb.../....ssmms...../...ttcccctt.../..tttttttttt../.sTtttttttTts./.sTtttttttTts./...llllllll.../...lll..lll.../...kkk..kkk...'.replace('th./','hh./');
const hairLong=body.replace(/\.hs/g,'hhs').replace(/sh\.\//g,'shh/').replace('..bsssssssb...','hhbsssssssbhh.').replace('....ssmms.....','hhh.ssmms.hhh.').replace('...ttcccctt...','hh.ttcccctt.hh');
const pal=(h,t,l,p,k,c='#fff0d8')=>({h,t,l,m:p,H:h=='#17121c'?'#4a3d5c':'#a96f3f',T:t,c,w:'#fff',b:'#f29a8a',s:'#ffd2a8',e:'#3b2a4a',k});
function person(map,p,home,label){const me={home,state:'home',timer:0};
 me.g=add(sprite(map,p,8),label,()=>visit(me));me.g.classList.add('move');me.go=(x,y)=>me.g.style.transform=`translate(${x}px,${y}px)`;me.go(...home);return me}
const dress=hairLong.replace('...llllllll...','..llllllllll..').replace('...lll..lll...','.llllllllllll.').replace('...kkk..kkk...','....ss..ss..../...kkk..kkk...');
const him=person(body,{...pal('#6b4126','#2b2a30','#c3ab76','#b9765a','#d9d9d6','#2b2a30'),e:'#2f6fd6'},[1100,355],'Christian');const her=person(dress,pal('#17121c','#f06c9b','#f06c9b','#c8566b','#ffffff'),[1120,625],'Belle');
function visit(p){if(p.state!='home')return;p.state='out';const o=p==him?her:him;
 if(o.state=='out'){clearTimeout(o.timer);p.go(640,440);o.go(560,440);hearts(650,440);p.timer=o.timer=setTimeout(()=>{back(p);back(o)},8000)}
 else{p.go(p==him?680:520,440);p.timer=setTimeout(()=>back(p),20000)}}
function back(p){p.state='home';p.go(...p.home)}
function eat(){if(him.state=='eat')return;for(const p of[him,her]){clearTimeout(p.timer);p.state='eat'}
 him.go(266,610);her.go(162,610);
 setTimeout(()=>{const h=setInterval(()=>{hearts(270,610);tone(180,.08,'square')},900);
 setTimeout(()=>{clearInterval(h);back(him);back(her)},10000)},1500)}
function hearts(x,y){for(let i=0;i<4;i++){const h=document.createElementNS(NS,'text');h.textContent='♥';h.setAttribute('class','heart');h.setAttribute('font-size',36);
 h.setAttribute('x',x-60+Math.random()*120);h.setAttribute('y',y+Math.random()*40);art.append(h);setTimeout(()=>h.remove(),1900)}}

/* her Canva lettering, used when the PNGs exist */
function trim(i){try{const c=document.createElement('canvas'),W=c.width=i.width,H=c.height=i.height,x=c.getContext('2d');x.drawImage(i,0,0);
 const d=x.getImageData(0,0,W,H).data;let l=W,t=H,r=0,b=0;for(let n=3;n<d.length;n+=4)if(d[n]>20){const p=n>>2,u=p%W,v=p/W|0;l=Math.min(l,u);r=Math.max(r,u);t=Math.min(t,v);b=Math.max(b,v)}
 const o=document.createElement('canvas');o.width=r-l+1;o.height=b-t+1;o.getContext('2d').drawImage(c,-l,-t);return o.toDataURL()}catch(e){return i.src}}
for(const[id,file,x,y,w,h,al]of[['tt','title.png',80,8,720,150,'xMinYMid'],['dt','date.png',1452,1026,460,54,'xMaxYMid']]){
 const i=new Image();i.onload=()=>{$(id).remove();$('s').insertAdjacentHTML('beforeend',`<image href="${trim(i)}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${al} meet"/>`)};i.src=file}

/* toggles */
add(`<circle cx="1748" cy="58" r="30" fill="#f3e3c3" stroke="#1d1420" stroke-width="5"/><path d="M1748 28a30 30 0 010 60Z" fill="#1d1420"/>`,'Day or night',()=>document.body.classList.toggle('night'));
add(R(1788,28,70,60,'#f3e3c3')+'<path d="M1798 48h12l18-14v48l-18-14h-12Z" fill="#1d1420"/><path id="w" d="M1836 44q12 14 0 28" fill="none" stroke="#1d1420" stroke-width="5"/>','Mute or unmute',()=>{
 muted=!muted;$('w').style.display=muted?'none':'';if(muted){bg.pause();vinyl.pause();piano.pause();$('disc').classList.remove('spin')}else bg.play().catch(()=>{})});
