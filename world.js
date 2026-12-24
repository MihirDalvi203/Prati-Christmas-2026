/* Original, dependency-free isometric 3D-coordinate scene renderer.
   All environment shapes are drawn from projected world coordinates. */
(() => {
  const canvas = document.getElementById('world'), ctx=canvas.getContext('2d');
  const G=window.GIFT, stops=[...G.stations,G.finale], ornaments=G.ornaments;
  const rand=(n)=>{let x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
  let W=0,H=0,D=1,scale=30,baseScale=30,zoom=1; let last=0; const camera={x:0,z:0};
  const state={x:0,z:0,tx:null,tz:null,started:false,dancing:false,walking:false,found:new Set(),heading:1,time:0,paused:false,goal:0,ornaments:new Set(),activities:new Set(),ornamentGoal:null,pose:0};
  const keys=new Set(); const decorations=[];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const p=(x,z,y=0)=>({x:W/2+(x-camera.x+(z-camera.z)*.24)*scale,y:H*.55-(z-camera.z)*scale*.59-y*scale});
  const point=(a)=>p(a[0],a[1],a[2]||0);
  function polygon(points,fill,stroke){ctx.beginPath();points.map(point).forEach((a,i)=>i?ctx.lineTo(a.x,a.y):ctx.moveTo(a.x,a.y));ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke()}}
  function ellipse(x,z,rx,rz,fill,y=0){let a=p(x,z,y);ctx.beginPath();ctx.ellipse(a.x,a.y,rx*scale,rz*scale*.59,0,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();}
  function disc(x,z,rx,rz,color,stroke){ellipse(x,z,rx,rz,color);if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.4;ctx.stroke()}}
  function circle(x,y,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();}
  function line(a,b,color,width=1){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();}
  function cube(x,z,w,d,h,colors,y=0){let a=x-w/2,b=x+w/2,c=z-d/2,e=z+d/2;polygon([[a,c,y],[b,c,y],[b,c,y+h],[a,c,y+h]],colors[0]);polygon([[b,c,y],[b,e,y],[b,e,y+h],[b,c,y+h]],colors[1]);polygon([[a,c,y+h],[b,c,y+h],[b,e,y+h],[a,e,y+h]],colors[2]);}
  function glow(x,y,r,c){let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)}
  function rounded(x,y,w,h,r,fill){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();}
  function glossy(x,y,rx,ry,light,mid,dark){const g=ctx.createRadialGradient(x-rx*.34,y-ry*.40,0,x,y,Math.max(rx,ry));g.addColorStop(0,light);g.addColorStop(.60,mid);g.addColorStop(1,dark);ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();}
  function shade(hex,f){const n=parseInt(hex.slice(1),16);return '#'+[n>>16&255,n>>8&255,n&255].map(v=>Math.round(Math.max(0,Math.min(255,v*f))).toString(16).padStart(2,'0')).join('')}
  // Lathed, shaded polygon meshes projected from real x/z/height vertices.
  function lathe(x,z,y,profile,color,segments=12,rotation=0){const faces=[];for(let j=0;j<profile.length-1;j++){const [r1,h1]=profile[j],[r2,h2]=profile[j+1];for(let i=0;i<segments;i++){let a=rotation+i*Math.PI*2/segments,b=rotation+(i+1)*Math.PI*2/segments,m=(a+b)/2;const verts=[[x+Math.cos(a)*r1,z+Math.sin(a)*r1,y+h1],[x+Math.cos(b)*r1,z+Math.sin(b)*r1,y+h1],[x+Math.cos(b)*r2,z+Math.sin(b)*r2,y+h2],[x+Math.cos(a)*r2,z+Math.sin(a)*r2,y+h2]];faces.push({verts,d:verts.reduce((v,q)=>v+q[1],0)/4,f:.74+.26*Math.cos(m+1.2)+.18*j/profile.length})}}faces.sort((a,b)=>b.d-a.d).forEach(f=>polygon(f.verts,shade(color,f.f)))}
  function conifer(x,z,size,seed){ellipse(x+.16*size,z-.15*size,.83*size,.51*size,'#17395938');ellipse(x,z,.55*size,.43*size,'#10263f45');cube(x,z,.18*size,.2*size,.65*size,['#6c4d48','#493938','#997a62']);
    [0,1,2].forEach(i=>{let r=size*(.79-i*.17),y=size*(.36+i*.53),h=size*(1.02-i*.06);
      const tip=[x,z,y+h], front=[x,z-r*.77,y],left=[x-r*.87,z-.20*r,y],right=[x+r*.87,z-.20*r,y],rear=[x,z+r*.63,y];
      polygon([left,front,tip],'#2b6765');polygon([front,right,tip],'#194a56');polygon([right,rear,tip],'#347c73');
      const ss=.80,sy=y+.17*size;polygon([[x-r*.87*ss,z-.20*r*ss,sy],[x,z-r*.77*ss,sy],tip],'#e0f0f2');polygon([[x,z-r*.77*ss,sy],[x+r*.87*ss,z-.20*r*ss,sy],tip],'#afceda');polygon([[x+r*.87*ss,z-.20*r*ss,sy],[x,z+r*.63*ss,sy],tip],'#c4e5e7');
      if(seed%3===0)for(let k=0;k<3;k++){let a=p(x+Math.cos(k*2.1)*r*.47,z-.47*r,y+.24*size);glow(a.x,a.y,scale*.17,'#ffd68c6b');circle(a.x,a.y,Math.max(1.4,scale*.04),['#ffe3a5','#f8a6a3','#b7f3dc'][k]);}
    });
  }
  function lantern(x,z,large=false){let h=large?1.6:.65;ellipse(x,z,.28,.22,'#0d29495c');cube(x,z,.12,.12,h,['#493b48','#282b3c','#b0a08c']);cube(x,z,.33,.30,.34,['#eec48b','#c19a61','#6b5d64'],h);cube(x,z,.43,.4,.09,['#a58c6f','#5c5360','#d3d7d6'],h+.34);let a=p(x,z,h+.17);glow(a.x,a.y,scale*(large?.68:.40),'#ffcf6aa0');circle(a.x,a.y,scale*.055,'#fff3c9');let cap=p(x,z,h+.48);lathe(x,z,h+.40,[[.23,0],[.13,.10],[0,.19]],'#bd985c',8);circle(cap.x,cap.y,scale*.035,'#fbe8b7');for(let v of [-.13,.13])line(p(x+v,z-.17,h),p(x+v,z-.17,h+.34),'#51464c',Math.max(1,scale*.035));}
  function rock(x,z,s){ellipse(x,z,s*.8,s*.52,'#17304c40');cube(x,z,s,s*.78,s*.24,['#a3c4d6','#769ab1','#def0f3'])}
  function cabin(x,z){ellipse(x,z,2.5,1.7,'#14293e45');cube(x,z,3.3,2.25,1.5,['#8b5949','#623d41','#aa7260']);let a=x-1.95,b=x+1.95,c=z-1.38,e=z+1.38,top=1.55,peak=2.8;polygon([[a,c,top],[b,c,top],[x,c,peak]],'#976855');polygon([[a,c,top],[x,c,peak],[x,e,peak],[a,e,top]],'#e2eef0');polygon([[x,c,peak],[b,c,top],[b,e,top],[x,e,peak]],'#adcdda');cube(x+.72,z+.44,.35,.38,1.15,['#bda19a','#806d74','#e7f7f7'],2);
    const win=(u)=>{polygon([[u-.35,z-1.14,.41],[u+.35,z-1.14,.41],[u+.35,z-1.14,1.06],[u-.35,z-1.14,1.06]],'#fdd496');let a=p(u,z-1.17,.73);glow(a.x,a.y,scale*.85,'#ffbb6470');line(p(u-.33,z-1.18,.73),p(u+.33,z-1.18,.73),'#754f50',2);line(p(u,z-1.18,.42),p(u,z-1.18,1.07),'#754f50',2)};win(x-1.00);win(x+1.00);polygon([[x-.32,z-1.14,0],[x+.32,z-1.14,0],[x+.32,z-1.14,.91],[x-.32,z-1.14,.91]],'#4c3c43');
    for(let j=0;j<6;j++)line(p(x-1.64,z-1.13,.18+j*.22),p(x+1.64,z-1.13,.18+j*.22),'#754c45',Math.max(1,scale*.025));
    for(let j=0;j<11;j++){let q=p(x-1.8+j*.36,z-1.4,1.48+.045*Math.sin(j));glow(q.x,q.y,scale*.16,'#ffc66575');circle(q.x,q.y,scale*.046,['#fbcf85','#c4f4cf','#f4a4a8'][j%3])}
    let wreath=p(x,z-1.17,1.1);ctx.beginPath();ctx.arc(wreath.x,wreath.y,scale*.22,0,Math.PI*2);ctx.strokeStyle='#437f60';ctx.lineWidth=scale*.10;ctx.stroke();circle(wreath.x,wreath.y+scale*.20,scale*.075,'#ca565a');for(let k=0;k<5;k++){let a=p(x+.7+.2*Math.sin(state.time*1.2+k),z+.44,3.4+k*.24+(state.time*.2% .2));circle(a.x,a.y,scale*(.07+k*.026),'rgba(235,242,240,'+(.18-k*.028)+')')}
  }
  function telescope(x,z){disc(x,z,1.65,1.35,'#5c768b','#becadc');cube(x,z,2.3,1.9,.25,['#526880','#405269','#b7d1da']);cube(x,z,1.75,1.4,1.26,['#7292a5','#577185','#d2e7e9'],.25);let a=p(x,z,1.45);ctx.beginPath();ctx.ellipse(a.x,a.y,scale*.94,scale*.72,0,Math.PI,0);ctx.fillStyle='#d3eef2';ctx.fill();line({x:a.x-scale*.80,y:a.y-.19*scale},{x:a.x+scale*.56,y:a.y-.66*scale},'#718daa',scale*.11);line(p(x,z,2.05),p(x+.65,z,2.75),'#d5c6e9',scale*.24);circle(p(x+.66,z,2.75).x,p(x+.66,z,2.75).y,scale*.13,'#f8df8e');let door=p(x,z-.75,.92);rounded(door.x-scale*.25,door.y-scale*.4,scale*.5,scale*.78,scale*.12,'#f1c884');glow(door.x,door.y,scale*.65,'#f3cf8560')}
  function lake(x,z){disc(x,z,2.9,2.05,'#92cadc','#f0f8fa');disc(x,z,2.55,1.72,'#4c9bbf','#bdf3f4');let a=p(x,z);let g=ctx.createLinearGradient(a.x-scale*2,a.y,a.x+scale*2,a.y+scale);g.addColorStop(0,'#2b6b94');g.addColorStop(.45,'#70b9d3');g.addColorStop(1,'#a6d9dd');ellipse(x,z,2.43,1.58,g);
    for(let i=0;i<8;i++){let xx=x-1.9+rand(i+66)*3.8,zz=z-.9+rand(i+222)*1.8;line(p(xx,zz,.012),p(xx+.55+rand(i)*.5,zz+.025,.012),'#e6f9fc60',1.5)}for(let i=0;i<4;i++)lantern(x-2.5+i*1.55,z-1.5);
    for(let i=0;i<3;i++){let xx=x-1.2+i*1.18,zz=z+.44;lathe(xx,zz,0,[[.31,0],[.3,.24],[0,.85]],['#81dbe6','#a3d9ec','#c0f0f0'][i],6,.5);glow(p(xx,zz,.2).x,p(xx,zz,.2).y,scale*.45,'#a5eff044')}
  }
  function wishTree(x,z){conifer(x,z,1.65,9);for(let i=0;i<15;i++){let yy=.75+rand(i+1)*2.25,xx=(rand(i+88)-.5)*1.55*(1-yy/5),a=p(x+xx,z-.4,yy);glow(a.x,a.y,scale*.19,'#ffdb7270');circle(a.x,a.y,scale*.061,['#ffdda1','#f6a4aa','#a1ffdc'][i%3])}let a=p(x,z,3.95);star(a.x,a.y,scale*.23,scale*.10,'#ffe8ac');glow(a.x,a.y,scale*.85,'#ffc96780')}
  function star(x,y,r,r2,c){ctx.beginPath();for(let i=0;i<10;i++){let a=-Math.PI/2+i*Math.PI/5,rr=i%2?r2:r; if(i===0)ctx.moveTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);else ctx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}ctx.closePath();ctx.fillStyle=c;ctx.fill()}
  function arch(x,z){disc(x,z,2.4,1.58,'#96b9cde0','#e8f4f5');for(const v of [-1.45,1.45]){cube(x+v,z,.45,.6,2.1,['#a9c4ca','#7495a6','#d7edef']);cube(x+v,z,.68,.75,.22,['#bbd3da','#91adb8','#eff8f6'],2.1)}let a=p(x,z,2.1);ctx.beginPath();ctx.ellipse(a.x,a.y,scale*1.47,scale*1.0,0,Math.PI,0);ctx.lineWidth=scale*.28;ctx.strokeStyle='#c1dce2';ctx.stroke();ctx.lineWidth=scale*.075;ctx.strokeStyle='#ffe3a9';ctx.stroke();for(const j of [-1,1]){for(let k=0;k<5;k++){let q=p(x+j*1.44,z-.32,.35+k*.37);glow(q.x,q.y,scale*.19,'#ffd78475');circle(q.x,q.y,scale*.045,'#ffdf9e');}present(x+j*1.85,z-.6,.51,.46,j>0?'#ad536b':'#5e9d8c')}const s=p(x,z,3.3);glow(s.x,s.y,scale*.9,'#ffe0a680');star(s.x,s.y,scale*.19,scale*.08,'#fff6d1')}
  function grove(x,z){disc(x,z,2.1,1.53,'#9cb8cd','#e8f3f5');for(let j=0;j<3;j++){let xx=x-1.30+j*1.3,zz=z+.90;conifer(xx,zz,.73,j*3);for(let k=0;k<3;k++){let q=p(xx-.28+.28*k,zz-.22,.80+.16*(k%2));glow(q.x,q.y,scale*.18,'#ffd58970');circle(q.x,q.y,scale*.048,['#f3ce83','#e9919a','#b5e6dc'][k])}}for(let i=0;i<6;i++){let a=i*Math.PI/3;lantern(x+Math.cos(a)*1.55,z+Math.sin(a)*1.3,true)}let a=p(x,z,1.65);glow(a.x,a.y,scale*1.5,'#f5cf6d42');star(a.x,a.y,scale*.31,scale*.12,'#ffdf95')}
  function present(x,z,w,h,c){cube(x,z,w,w*.8,h,[c,'#715663','#f5cfa6']);cube(x,z,w+.02,.11,h+.025,['#f7db9a','#f7db9a','#fff1bd']);cube(x,z,.11,w*.82,h+.025,['#f7db9a','#f7db9a','#fff1bd']);let a=p(x,z,h+.07);ctx.fillStyle='#ffe9b6';ctx.beginPath();ctx.ellipse(a.x-scale*.12,a.y,scale*.14,scale*.06,-.4,0,Math.PI*2);ctx.ellipse(a.x+scale*.12,a.y,scale*.14,scale*.06,.4,0,Math.PI*2);ctx.fill()}
  function workshop(x,z){cabin(x,z);for(let i=0;i<5;i++)present(x-1.7+i*.77,z-1.6+(i%2)*.3,.42+(i%2)*.15,.36+(i%3)*.12,['#b55764','#689c8a','#c99565'][i%3]);let a=p(x,z-1.4,1.75);rounded(a.x-scale*.57,a.y-scale*.17,scale*1.14,scale*.34,5,'#e6c891');ctx.font='bold '+Math.max(9,scale*.25)+'px system-ui';ctx.fillStyle='#754e52';ctx.textAlign='center';ctx.fillText('GIFT SHOP',a.x,a.y+scale*.08);}
  function snowman(x,z){ellipse(x,z,.63,.42,'#1b445f3c');for(let [y,r] of [[.46,.56],[1.08,.43],[1.65,.32]]){let a=p(x,z,y),g=ctx.createRadialGradient(a.x-r*scale*.25,a.y-r*scale*.3,0,a.x,a.y,r*scale);g.addColorStop(0,'#fffdf5');g.addColorStop(1,'#b3d2e3');circle(a.x,a.y,r*scale,g)}let a=p(x,z,1.65);circle(a.x-scale*.11,a.y-scale*.035,scale*.035,'#243548');circle(a.x+scale*.11,a.y-scale*.035,scale*.035,'#243548');ctx.fillStyle='#ef905b';ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(a.x+scale*.18,a.y+scale*.06);ctx.lineTo(a.x,a.y+scale*.08);ctx.fill();rounded(a.x-scale*.33,a.y-scale*.32,scale*.66,scale*.09,3,'#24364a');rounded(a.x-scale*.23,a.y-scale*.59,scale*.46,scale*.29,3,'#24364a');let b=p(x,z,1.38);rounded(b.x-scale*.32,b.y-scale*.05,scale*.64,scale*.13,3,'#b95061');rounded(b.x+scale*.13,b.y,scale*.15,scale*.35,3,'#b95061');}
  function frostFriends(x,z){disc(x,z,2.25,1.35,'#b5d4e1','#f1f7f8');snowman(x-.85,z+.35);snowman(x+.85,z+.48);for(let i=0;i<3;i++)present(x-1+i,z-1.1,.47,.39,['#6d9c95','#bd6772','#b68b5d'][i]);}
  function plaza(x,z){disc(x,z,2,1.4,'#739aae','#dfedf1');for(let i=0;i<8;i++){let a=i*Math.PI/4,xx=x+Math.cos(a)*1.55,zz=z+Math.sin(a)*1.15;lantern(xx,zz,true);let q=p(xx,zz,2.1+Math.sin(state.time+i)*.10);star(q.x,q.y,scale*.13,scale*.055,['#ffe2a4','#e5b9d5','#b9ecf0'][i%3]);}let a=p(x,z,1.35);glow(a.x,a.y,scale*1.45,'#f4cf9675');star(a.x,a.y,scale*.65,scale*.27,'#ffd994');star(a.x,a.y,scale*.38,scale*.15,'#fff1bc');}
  const sceneDraw={grove,cabin,lake,observatory:telescope,tree:wishTree,workshop,friends:frostFriends,plaza,lookout:arch};
  const maxZ=Math.max(...stops.map(s=>s.pos[1]))+5;
  // Sculpted chibi figures: shaded round volumes, layered hair, glasses,
  // beard and expressive faces based on the supplied photographs.
  function drawAvatar(x,z,kind,step){
    const a=p(x,z),s=scale*1.19,dy=state.walking?Math.sin(step)*s*.045:0,prati=kind===0;
    const coat=prati?'#a83250':'#263a50',coatLight=prati?'#de6e81':'#64839b',coatDark=prati?'#632739':'#152a3a';
    ctx.save();ctx.translate(a.x,a.y+dy);if(state.dancing)ctx.rotate(Math.sin(state.time*5+kind)*.14);ctx.scale(s,s);
    glossy(.05,.005,.43,.13,'#435a7470','#31516a66','#173a4b20');
    // Legs, soft knit boots and a dimensional coat.
    for(const i of [-1,1]){let lift=state.walking?Math.sin(step+i*2)*.10:0;glossy(i*.14,-.29+lift,.117,.25,'#677585','#39434f','#1b2636');glossy(i*.14+.025,-.067+lift,.15,.085,'#526773','#273643','#111d2b');}
    if(prati){glossy(-.27,-1.20,.19,.53,'#423436','#251e24','#14171c');glossy(.27,-1.19,.17,.53,'#4d3a3d','#292029','#121820');}
    glossy(0,-.88,.34,.44,coatLight,coat,coatDark);glossy(-.34,-.86,.10,.32,coatLight,coat,coatDark);glossy(.34,-.86,.10,.32,coatLight,coat,coatDark);
    for(const i of [-1,1])glossy(i*.35,-.60,.085,.10,'#efbd96','#bf825f','#8c583f');
    if(prati){for(let i=0;i<3;i++)circle(.01,-1.00+i*.13,.025,'#f3c6a2');}else{line({x:-.13,y:-1.20},{x:0,y:-1.09},'#182e40',.035);line({x:.13,y:-1.20},{x:0,y:-1.09},'#182e40',.035);circle(0,-1.04,.023,'#b5bdc0')}
    // Scarf collar, round neck and face with warm cheek highlights.
    glossy(0,-1.20,.25,.09,prati?'#f2cba1':'#d6b887',prati?'#e2a578':'#b78d65','#795448');
    glossy(0,-1.50,.33,.35,'#3b2d2a','#231f25','#11151b');
    for(const i of [-1,1])glossy(i*.32,-1.48,.079,.112,'#eabd91','#bc805a','#86573d');
    glossy(0,-1.49,.286,.30,'#f5cda9','#d8a17b','#a96b52');
    // Hair silhouettes and individually highlighted locks.
    if(prati){for(let i=0;i<5;i++){let q=i/4;glossy(-.28+q*.56,-1.72+Math.abs(q-.5)*.10,.095,.115,'#594346','#322930','#16191f');}
      glossy(-.27,-1.42,.092,.31,'#564046','#31262c','#19171c');glossy(.27,-1.38,.088,.36,'#564046','#31262c','#19171c');
      line({x:-.02,y:-1.80},{x:-.01,y:-1.67},'#b37f69',.019);
    }else{for(let i=0;i<7;i++){let q=i/6;glossy(-.25+q*.50,-1.70-.07*Math.sin(q*3.14),.115,.115,'#574342','#32282b','#16191e');}
      glossy(-.23,-1.66,.16,.115,'#4c3939','#2c252b','#17191c');ctx.beginPath();ctx.moveTo(-.29,-1.64);ctx.quadraticCurveTo(-.34,-1.85,-.04,-1.84);ctx.quadraticCurveTo(.20,-1.86,.30,-1.68);ctx.quadraticCurveTo(.10,-1.75,-.06,-1.68);ctx.quadraticCurveTo(-.18,-1.61,-.29,-1.64);ctx.fillStyle='#30252a';ctx.fill();
      ctx.beginPath();ctx.moveTo(-.245,-1.48);ctx.quadraticCurveTo(-.25,-1.20,0,-1.185);ctx.quadraticCurveTo(.25,-1.20,.245,-1.48);ctx.quadraticCurveTo(.17,-1.32,0,-1.34);ctx.quadraticCurveTo(-.17,-1.32,-.245,-1.48);ctx.fillStyle='#443035';ctx.fill();glossy(0,-1.365,.105,.037,'#69423e','#442b2c','#2b2228');}
    // Brows, eyes, nose, smile; frames on Prati.
    for(const i of [-1,1]){line({x:i*.125-.05,y:-1.59},{x:i*.125+.05,y:-1.60},'#3b2b29',.032);glossy(i*.125,-1.53,.042,.035,'#fff5e7','#6b4434','#241d24');circle(i*.125+.012,-1.537,.009,'#fff9eb');}
    glossy(0,-1.44,.041,.047,'#edb28b','#cf946e','#af7258');
    if(prati){for(const i of [-1,1]){ctx.beginPath();ctx.roundRect(i*.135-.112,-1.587,.224,.147,.055);ctx.strokeStyle='#202128';ctx.lineWidth=.036;ctx.stroke();line({x:i*.135-.07,y:-1.56},{x:i*.135+.035,y:-1.58},'#f7f8ef80',.016)}line({x:-.027,y:-1.53},{x:.027,y:-1.53},'#242329',.027);}
    ctx.beginPath();ctx.moveTo(-.105,-1.37);ctx.quadraticCurveTo(0,-1.30,.105,-1.37);ctx.strokeStyle=prati?'#914d57':'#e7bb99';ctx.lineWidth=.025;ctx.stroke();if(!prati)line({x:-.058,y:-1.357},{x:.058,y:-1.357},'#f5e7d7',.019);
    if(prati){glossy(-.205,-1.43,.035,.021,'#f7b2a1','#e3a190','#c88c76');glossy(.205,-1.43,.035,.021,'#f7b2a1','#e3a190','#c88c76');}
    ctx.restore();
  }
  function couple(){let step=state.time*10;drawAvatar(state.x-.52,state.z,0,step);drawAvatar(state.x+.52,state.z,1,step+.5);
    line(p(state.x-.10,state.z,.72),p(state.x+.10,state.z,.72),'#d6a17b',Math.max(2,scale*.09));let a=p(state.x,state.z,2.28);ctx.textAlign='center';ctx.font='600 '+Math.max(11,scale*.34)+'px system-ui';ctx.fillStyle='#fff7e6';ctx.shadowBlur=5;ctx.shadowColor='#07151f';ctx.fillText(G.recipient+' ♡ '+G.sender,a.x,a.y);ctx.shadowBlur=0;
    if(state.dancing||state.pose>0){for(let i=0;i<5;i++){let b=p(state.x+Math.sin(state.time*3+i)*.85,state.z,2.15+(i*.25+state.time*.56)%1);ctx.font='20px Georgia';ctx.fillStyle='#f8b4bd';ctx.fillText('♥',b.x,b.y)}}
  }
  function ornamentDraw(o){let [x,z]=o.pos;let done=state.ornaments.has(o.id),h=.94+(reduced?0:Math.sin(state.time*2.2+o.id)*.09);ellipse(x,z,.57,.39,'#17394d42');lathe(x,z,0,[[.48,0],[.51,.13],[.37,.23]],'#8ea9b6',10);let a=p(x,z,h);if(!done)glow(a.x,a.y,scale*.67,o.color+'75');
    if(done){circle(a.x,a.y,scale*.17,'#91dbb0');ctx.font='bold '+Math.max(12,scale*.24)+'px system-ui';ctx.textAlign='center';ctx.fillStyle='#24483d';ctx.fillText('✓',a.x,a.y+scale*.09);return}
    if(o.type==='bell'){lathe(x,z,h-.30,[[.31,0],[.28,.07],[.19,.15],[.14,.43],[.07,.52]],'#ecc36d',12,state.time*.35);glossy(a.x,a.y+scale*.31,scale*.08,scale*.08,'#fff0be','#d4a353','#8b6336');}
    else if(o.type==='bauble'){glossy(a.x,a.y,scale*.28,scale*.28,'#ffe1d2',o.color,'#6b314c');cube(x,z,.16,.15,.11,['#cda66c','#9b7951','#fff0b2'],h+.28);}
    else if(o.type==='gift'){cube(x,z,.62,.49,.42,[o.color,shade(o.color,.72),'#f7d3a1'],h-.25);cube(x,z,.09,.51,.44,['#f9dfa0','#bda46c','#fff0b9'],h-.25);glossy(a.x,a.y-scale*.20,scale*.16,scale*.055,'#fff1ba','#d3ad68','#9b793d');}
    else if(o.type==='star'){star(a.x+scale*.025,a.y+scale*.025,scale*.31,scale*.14,'#ad753e');star(a.x,a.y,scale*.31,scale*.14,'#ffdf88');}
    else if(o.type==='cane'){ctx.save();ctx.translate(a.x,a.y);ctx.rotate(-.31);ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-scale*.08,scale*.30);ctx.lineTo(-scale*.08,-scale*.12);ctx.arc(scale*.06,-scale*.12,scale*.14,Math.PI,0);ctx.lineTo(scale*.20,-scale*.02);ctx.strokeStyle='#f9e9d7';ctx.lineWidth=scale*.13;ctx.stroke();ctx.strokeStyle='#c75a60';ctx.lineWidth=scale*.08;for(let i=0;i<3;i++)line({x:-scale*.13,y:scale*(.25-i*.15)},{x:-scale*.03,y:scale*(.19-i*.15)},'#c75a60',scale*.065);ctx.restore();}
    else if(o.type==='flake'){for(let k=0;k<6;k++){let th=k*Math.PI/3,ux=Math.cos(th),uy=Math.sin(th);line(a,{x:a.x+ux*scale*.32,y:a.y+uy*scale*.32},'#e1fbff',scale*.055);for(const v of [-.7,.7]){let ex=a.x+ux*scale*.23,ey=a.y+uy*scale*.23;line({x:ex,y:ey},{x:ex-Math.cos(th+v)*scale*.12,y:ey-Math.sin(th+v)*scale*.12},'#c4eff9',scale*.04)}}circle(a.x,a.y,scale*.07,'#ffffff');}
    else if(o.type==='cookie'){glossy(a.x,a.y,scale*.29,scale*.29,'#ffe0b0','#ce975f','#8d5636');for(let k=0;k<6;k++){let th=k*2.3,rad=scale*(.1+.10*rand(k+o.id));circle(a.x+Math.cos(th)*rad,a.y+Math.sin(th)*rad,scale*.034,'#674033');}}
    else if(o.type==='heart'){ctx.save();ctx.translate(a.x,a.y);ctx.scale(scale*.58,scale*.58);ctx.beginPath();ctx.moveTo(0,.43);ctx.bezierCurveTo(-.85,-.13,-.48,-.72,0,-.30);ctx.bezierCurveTo(.48,-.72,.85,-.13,0,.43);let g=ctx.createLinearGradient(-.35,-.4,.35,.4);g.addColorStop(0,'#ffe0df');g.addColorStop(.43,'#e87891');g.addColorStop(1,'#a73b66');ctx.fillStyle=g;ctx.fill();ctx.restore();}
    let q=p(x,z,.15);ctx.font='600 '+Math.max(9,scale*.22)+'px system-ui';ctx.textAlign='center';ctx.fillStyle='#fff6de';ctx.fillText('✦',q.x,q.y+scale*.11);
  }
  function label(s,index){let a=p(s.pos[0],s.pos[1],.05),center=p(s.pos[0],s.pos[1],.2);const seen=state.found.has(index);let active=state.goal===index;
    ctx.save();ctx.globalAlpha=active?1:.75;ctx.beginPath();ctx.ellipse(a.x,a.y,scale*.67,scale*.36,0,0,Math.PI*2);ctx.lineWidth=active?2.5:1;ctx.strokeStyle=seen?'#83ebbf':s.color;ctx.stroke();ctx.restore();if(active){let pulse=.82+Math.sin(state.time*2.6)*.10;ctx.beginPath();ctx.ellipse(a.x,a.y,scale*pulse,scale*pulse*.54,0,0,Math.PI*2);ctx.lineWidth=1;ctx.strokeStyle='#fff1be9c';ctx.stroke();}
    const y=center.y+scale*.49,font=Math.max(10,Math.min(14,scale*.38));ctx.font='600 '+font+'px system-ui';ctx.textAlign='center';const tw=ctx.measureText(s.name).width+22;rounded(center.x-tw/2,y-14,tw,23,7,active?'#f5d391':'#112d3ce6');ctx.fillStyle=active?'#25323a':'#e7f0ee';ctx.fillText((seen?'✓ ':'')+s.name,center.x,y+1);
  }
  const trail=[[0,-3],...stops.map(s=>s.pos)];
  function generate(){for(let i=0;i<440;i++){let x=(rand(i+17)-.5)*67,z=rand(i+119)*(maxZ+32)-24;if(Math.abs(x)<3.2&&z>-9&&z<maxZ)continue;if(trail.some(q=>Math.hypot(q[0]-x,q[1]-z)<3.4)||ornaments.some(o=>Math.hypot(o.pos[0]-x,o.pos[1]-z)<1.7))continue;let tooNear=false;for(let k=0;k<trail.length-1;k++){let [a,b]=[trail[k],trail[k+1]],dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz)));if(Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz)<1.5){tooNear=true;break;}}if(!tooNear)decorations.push({x,z,size:.58+rand(i+3)*.66,type:i%8===0?'rock':'tree',i})}}
  generate();
  const laneProps=[];
  for(let i=0;i<trail.length-1;i++){let a=trail[i],b=trail[i+1],dx=b[0]-a[0],dz=b[1]-a[1],dist=Math.hypot(dx,dz);for(let l=3.3;l<dist-2.6;l+=5){let side=(Math.floor(l/5)+i)%2?1:-1,xx=a[0]+dx*l/dist-dz/dist*1.35*side,zz=a[1]+dz*l/dist+dx/dist*1.35*side;if(!ornaments.some(o=>Math.hypot(o.pos[0]-xx,o.pos[1]-zz)<1.2))laneProps.push({x:xx,z:zz});}}
  function laneLight(x,z){ellipse(x,z,.31,.22,'#183b4a33');cube(x,z,.095,.095,.73,['#544344','#343449','#96816e']);let a=p(x,z,.80);glow(a.x,a.y,scale*.40,'#ffc46b70');glossy(a.x,a.y,scale*.12,scale*.13,'#fff9d9','#f7c77f','#c47e4c');lathe(x,z,.90,[[.16,0],[.08,.11],[0,.16]],'#bc995d',7)}
  function stationReward(i,x,z){if(!state.activities.has(i)&&!state.found.has(i))return;let a=p(x,z,2.8+(reduced?0:Math.sin(state.time*2+i)*.07));if(state.activities.has(i)){glow(a.x,a.y,scale*.65,'#ffc67b55');star(a.x,a.y,scale*.20,scale*.08,'#ffefaa');}if(state.found.has(i)){let q=p(x,z,.22);glow(q.x,q.y,scale*.68,'#ffe19a50');}}

  const snow=Array.from({length:105},(_,i)=>({x:rand(i+1424),y:rand(i+880),r:1+rand(i+1004)*2,s:5+rand(i+427)*21}));
  function sky(){let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0a182b');g.addColorStop(.35,'#274d64');g.addColorStop(1,'#79adc2');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    for(let i=0;i<75;i++){let x=rand(i+33)*W,y=rand(i+100)*H*.44;circle(x,y,.5+rand(i+3)*1.2,'#f4ecca'+(i%3===0?'c4':'75'))}
    const mx=W*.79,my=H*.14,mr=Math.max(21,Math.min(W,H)*.052);glow(mx,my,mr*3,'#e5f4c66a');ctx.save();ctx.beginPath();ctx.arc(mx,my,mr,0,Math.PI*2);ctx.clip();ctx.beginPath();ctx.arc(mx,my,mr,0,Math.PI*2);ctx.arc(mx+mr*.36,my-mr*.13,mr*.89,0,Math.PI*2,true);ctx.fillStyle='#f7efcf';ctx.fill('evenodd');ctx.restore();
    for(let k=0;k<3;k++){ctx.beginPath();ctx.moveTo(-50,H*.18);for(let i=0;i<=12;i++){let xx=W*i/12,yy=H*(.14+k*.065)+Math.sin(i*.72+k*1.3+state.time*.12)*H*.038;ctx.lineTo(xx,yy)}ctx.lineTo(W+50,H*(.28+k*.07));for(let i=12;i>=0;i--){ctx.lineTo(W*i/12,H*(.18+k*.065)+Math.sin(i*.74+k*1.3+state.time*.12)*H*.038)}ctx.closePath();let ag=ctx.createLinearGradient(0,H*.10,0,H*.38);ag.addColorStop(0,'#50d3ae00');ag.addColorStop(.5,k===1?'#a6a0e02b':'#65e4b73a');ag.addColorStop(1,'#82c9c800');ctx.fillStyle=ag;ctx.fill()}
    for(let k=0;k<3;k++){ctx.beginPath();ctx.moveTo(0,H);ctx.lineTo(0,H*(.43+k*.07));for(let i=0;i<=18;i++)ctx.lineTo(W*i/18,H*(.42+k*.07)-rand(i*10+k*77)*H*.14);ctx.lineTo(W,H);ctx.closePath();ctx.fillStyle=['#35566d','#4c7289','#83acba'][k];ctx.fill()}
  }
  function ground(){ctx.save();ctx.beginPath();ctx.rect(0,H*.31,W,H*.69);ctx.clip();let gg=ctx.createLinearGradient(0,H*.31,0,H);gg.addColorStop(0,'#83a9b9');gg.addColorStop(.42,'#c7dce3');gg.addColorStop(1,'#8faec2');ctx.fillStyle=gg;ctx.fillRect(0,H*.31,W,H*.69);
    for(let i=0;i<110;i++){let x=(rand(i+45)-.5)*70,z=rand(i+245)*(maxZ+50)-31;let a=p(x,z);if(a.x>0&&a.x<W&&a.y>0&&a.y<H){ellipse(x+.18,z-.06,.34+rand(i+52)*.8,.13,'#557b9136');ellipse(x,z,.28+rand(i+52)*.8,.12,'#e4f1f075')}}
    ctx.lineCap='round';ctx.lineJoin='round';
    for(let k=0;k<2;k++){ctx.beginPath();trail.forEach((q,i)=>{let a=point(q);i?ctx.lineTo(a.x,a.y):ctx.moveTo(a.x,a.y)});ctx.strokeStyle=k?'#efe9d5':'#7d9db0';ctx.lineWidth=scale*(k?1.08:1.54);ctx.stroke()}
    for(let i=0;i<trail.length-1;i++){let [a,b]=[trail[i],trail[i+1]],d=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let l=2;l<d-1;l+=2.6){let f=l/d,xx=a[0]+(b[0]-a[0])*f,zz=a[1]+(b[1]-a[1])*f;let q=p(xx,zz);circle(q.x,q.y,Math.max(1.3,scale*.035),'#d0a871')}}ctx.restore();
  }
  function render(){sky();ground();let things=[];
    for(const t of decorations){let a=p(t.x,t.z);if(a.x< -125||a.x>W+125||a.y<H*.31||a.y>H+130)continue;things.push({z:t.z,draw:()=>t.type==='tree'?conifer(t.x,t.z,t.size,t.i):rock(t.x,t.z,t.size*.7)})}
    stops.forEach((s,i)=>{let [x,z]=s.pos;let q=p(x,z);if(q.y<H*.31||q.y>H+160||q.x<-200||q.x>W+200)return;things.push({z:z+.5,draw:()=>{disc(x,z,2.2,1.62,'#dcebf0','#f3f9fb');const draw=sceneDraw[s.scene];if(draw)draw(x,z+(s.scene==='grove'?.65:1.45));stationReward(i,x,z)}})});
    for(const t of laneProps){let q=p(t.x,t.z);if(q.y>=H*.31&&q.y<H+100&&q.x>=-50&&q.x<W+50)things.push({z:t.z,draw:()=>laneLight(t.x,t.z)});}
    for(const o of ornaments){let a=p(...o.pos);if(a.y>=H*.31&&a.y<=H+120&&a.x>=-80&&a.x<=W+80)things.push({z:o.pos[1],draw:()=>ornamentDraw(o)});}
    things.push({z:state.z,draw:couple});things.sort((a,b)=>b.z-a.z).forEach(o=>o.draw());
    stops.forEach((s,i)=>{if(p(s.pos[0],s.pos[1]).y>=H*.31)label(s,i)});if(!reduced){for(const s of snow){let x=(s.x*W+Math.sin(state.time*.5+s.x*10)*14+W)%W,y=(s.y*H+state.time*s.s)%H;circle(x,y,s.r*.65,'#f0fcff99')}}
  }
  function resize(){W=canvas.clientWidth;H=canvas.clientHeight;D=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(W*D);canvas.height=Math.round(H*D);ctx.setTransform(D,0,0,D,0,0);baseScale=Math.max(23,Math.min(45,W/16,H/17));scale=baseScale*zoom;}
  function tick(now){let dt=Math.min(.04,(now-last)/1000||0);last=now;state.time+=dt;state.pose=Math.max(0,state.pose-dt);
    if(state.started&&!state.paused){let a=0,b=0;if(keys.has('left'))a--;if(keys.has('right'))a++;if(keys.has('up'))b++;if(keys.has('down'))b--;if(a||b){state.tx=null;state.tz=null;window.onManualMove?.()}
      else if(state.tx!==null){a=state.tx-state.x;b=state.tz-state.z;if(Math.hypot(a,b)<.21){state.x=state.tx;state.z=state.tz;state.tx=null;state.tz=null;a=b=0;window.onArrive?.()}}
      let l=Math.hypot(a,b);state.walking=l>.01;if(l>.01){state.x=Math.max(-19,Math.min(19,state.x+a/l*dt*5.9));state.z=Math.max(-10,Math.min(maxZ,state.z+b/l*dt*5.9));}
      window.onWorldUpdate?.();
    }else state.walking=false;
    scale+=(baseScale*zoom-scale)*(reduced?1:Math.min(1,dt*6));let cf=reduced?1:Math.min(1,dt*4);let cx=state.started?state.x:0,cz=state.started?state.z:3;camera.x+=(cx-camera.x)*cf;camera.z+=(cz-camera.z)*cf;
    render();requestAnimationFrame(tick)
  }
  function go(x,z){keys.clear();state.tx=x;state.tz=z;state.dancing=false}
  function halt(){keys.clear();state.tx=state.tz=null;state.walking=false}
  function nearestOrnament(){let i=-1,d=Infinity;ornaments.forEach((o,j)=>{if(state.ornaments.has(o.id))return;let n=Math.hypot(o.pos[0]-state.x,o.pos[1]-state.z);if(n<d){d=n;i=j}});return {i,d}}
  function nearest(){let i=-1,d=Infinity;stops.forEach((s,j)=>{let n=Math.hypot(s.pos[0]-state.x,s.pos[1]-state.z);if(n<d){d=n;i=j}});return {i,d}}
  canvas.addEventListener('pointerdown',e=>{if(!state.started||state.paused)return;let r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let oh=ornaments.filter(o=>!state.ornaments.has(o.id)).map(o=>({o,q:p(o.pos[0],o.pos[1],.9)})).filter(v=>Math.hypot(x-v.q.x,y-v.q.y)<Math.max(23,scale*.55)).sort((a,b)=>Math.hypot(x-a.q.x,y-a.q.y)-Math.hypot(x-b.q.x,y-b.q.y));if(oh.length){window.onSelectOrnament?.(oh[0].o.id);return;}let hits=stops.map((s,i)=>({i,q:p(s.pos[0],s.pos[1])})).filter(s=>Math.hypot(x-s.q.x,y-s.q.y)<75).sort((a,b)=>Math.hypot(x-a.q.x,y-a.q.y)-Math.hypot(x-b.q.x,y-b.q.y));if(hits.length)window.onSelectStation?.(hits[0].i);else{let z=(H*.55-y)/(scale*.59)+camera.z;let xx=(x-W/2)/scale+camera.x-(z-camera.z)*.24;go(Math.max(-19,Math.min(19,xx)),Math.max(-10,Math.min(maxZ,z)));window.onManualMove?.();}});
  addEventListener('resize',resize);resize();requestAnimationFrame(tick);
  window.WORLD={state,keys,go,halt,nearest,nearestOrnament,canvas,scale:()=>scale,setZoom:n=>{zoom=Math.max(.85,Math.min(1.9,n))},project:p,capture:()=>canvas.toDataURL('image/png')};
})();
