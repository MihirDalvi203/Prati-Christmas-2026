const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),{createCanvas,Image,loadImage}=require('@napi-rs/canvas');
const root=require('path').join(__dirname,'..')+'/';
const run=async(width,height,initialStore={},restoreOnly=false)=>{
 const nodes=new Map();let callback,now=0,frame=0,urlBlob=null,downloads=[],copied=[],shared=[],played=0,paused=0;const audioLog=[],timers=new Map();let timerId=0;const globalEvents={};const delayed=[];const cv=createCanvas(width,height);
 class E{
  constructor(id='',attrs={}){this.id=id;this.attrs=attrs;this.dataset={};this.children=[];this.events={};this.classList={add(){},remove(){}};this.hidden=false;this.isConnected=true;this.style={};for(const [k,v] of Object.entries(attrs))if(k.startsWith('data-'))this.dataset[k.slice(5).replace(/-([a-z])/g,(a,b)=>b.toUpperCase())]=v}
  set innerHTML(x){this.html=x;this.children=[];for(const m of x.matchAll(/<(\w+)([^>]*?)>/g)){const attr={};for(const n of m[2].matchAll(/([\w-]+)="([^"]*)"/g))attr[n[1]]=n[2];if(attr.id||Object.keys(attr).some(k=>k.startsWith('data-'))||m[1]==='img'){const e=new E(attr.id,attr);e.tagName=m[1];this.children.push(e);if(attr.id)nodes.set(attr.id,e)} } }
  get innerHTML(){return this.html||''}
  querySelectorAll(sel){return this.children.filter(e=>sel.startsWith('[data-')?Object.keys(e.attrs).includes(sel.slice(1,-1)):sel==='img'?e.tagName==='img':false)}
  addEventListener(k,fn){(this.events[k]??=[]).push(fn)}
  dispatch(k,e={}){for(const f of this.events[k]||[])f(e)}
  focus(){doc.activeElement=this}
  click(){if(this.tagName==='a')downloads.push(this.download);if(this.onclick)this.onclick({target:this});this.dispatch('click',{target:this})}
  appendChild(e){this.children.push(e)}
  showModal(){this.open=true}
  close(){this.open=false;delayed.push(()=>this.dispatch('close'))}
 }
 let index=fs.readFileSync(root+'index.html','utf8');
 for(const m of index.matchAll(/<\w+[^>]*id="([^"]+)"[^>]*>/g)){const e=new E(m[1]);e.hidden=/\bhidden\b/.test(m[0]);nodes.set(m[1],e)}
 let world=nodes.get('world');world.clientWidth=width;world.clientHeight=height;Object.defineProperty(world,'width',{get:()=>cv.width,set:v=>cv.width=v});Object.defineProperty(world,'height',{get:()=>cv.height,set:v=>cv.height=v});world.getContext=()=>new Proxy({}, {get:(o,k)=>k==='measureText'?()=>({width:50}):k==='createRadialGradient'||k==='createLinearGradient'?()=>({addColorStop(){}}):()=>{},set(){return true}});world.getBoundingClientRect=()=>({left:0,top:0});
 let progress=new E('progress');let dir=['up','down','left','right'].map(x=>new E('',{'data-dir':x}));
 const doc={body:new E('body'),activeElement:null,getElementById:id=>nodes.get(id)||null,querySelector:sel=>sel==='.progress'?progress:null,querySelectorAll:sel=>sel==='[data-dir]'?dir:[],createElement:tag=>{if(tag==='canvas'){const clone=createCanvas(1200,1500);clone.toBlob=(fn)=>fn(new Blob([clone.toBuffer('image/png')]));return clone}let el=new E();el.tagName=tag;return el},addEventListener(){}};
 const sand={document:doc,console,Math,Date,Set,devicePixelRatio:1,matchMedia:()=>({matches:false}),requestAnimationFrame:fn=>callback=fn,addEventListener:(k,f)=>{const prior=globalEvents[k];globalEvents[k]=prior?e=>{prior(e);f(e)}:f},setTimeout:(fn,ms)=>{let id=++timerId;timers.set(id,{fn,ms});return id},clearTimeout:id=>timers.delete(id),Audio:class{constructor(src){assert.ok(fs.existsSync(root+src));this.src=src}play(){played++;audioLog.push(['play',this.src]);return Promise.resolve()}pause(){paused++;audioLog.push(['pause',this.src])}},navigator:{clipboard:{writeText:async t=>copied.push(t)}},localStorage:{getItem:k=>initialStore[k]||null,setItem:(k,v)=>{initialStore[k]=v}},URL:{createObjectURL:b=>{urlBlob=b;return 'blob:fake'},revokeObjectURL(){}},Image:class extends Image{set src(x){super.src=fs.readFileSync(root+x)} async decode(){if(!this.width)throw Error('image missing')}},Blob};sand.window=sand;vm.createContext(sand);
 for(const file of ['gift-config.js','world.js','world3d.js','game.js'])vm.runInContext(fs.readFileSync(root+file,'utf8'),sand,{filename:file});
 function tick(count=1){for(let i=0;i<count;i++){while(delayed.length)delayed.shift()();now+=1000/30;callback(now);frame++}}
 function until(cond,max=1200){for(let i=0;i<max;i++){tick();if(cond())return;}throw Error('not reached')}
 function click(id){assert.ok(nodes.has(id),'missing '+id);nodes.get(id).click();while(delayed.length)delayed.shift()()}

 const W=sand.WORLD,G=sand.GIFT; const modal=nodes.get('modal'),mc=nodes.get('modal-content');
 const match=x=>assert.match(mc.innerHTML,x), buttons=sel=>mc.querySelectorAll(sel), choose=(sel,v)=>{let b=buttons(sel).find(b=>Object.values(b.dataset).includes(String(v)));assert.ok(b,'missing choice '+sel+' '+v);b.click();while(delayed.length)delayed.shift()()};
 const arrived=()=>W.state.tx===null, flush=()=>{while(delayed.length)delayed.shift()()};
 tick(5);if(restoreOnly){assert.equal(W.state.found.size,8);assert.equal(W.state.ornaments.size,16);assert.equal(W.state.activities.size,8);assert.match(nodes.get('start').innerHTML,/Resume/);click('start');assert.equal(nodes.get('destination-name').textContent,'Aurora Lookout');console.log('Progress restored from new runtime (8 lanterns, 16 ornaments, 8 charms) PASS');return}
 assert.equal(G.stations.length,8);assert.equal(G.ornaments.length,16);
 // Free walk, map, locked final and pause/cancel routes.
 click('start');click('map-toggle');assert.equal(nodes.get('trail-map').hidden,false);
 assert.match(nodes.get('station-list').innerHTML,/Locked/);click('map-close');assert.equal(nodes.get('trail-map').hidden,true);click('map-toggle');nodes.get('station-list').querySelectorAll('[data-station]')[1].click();assert.equal(nodes.get('trail-map').hidden,true);assert.equal(W.state.tx,G.stations[1].pos[0]);click('route');
 sand.onSelectStation(8);assert.equal(W.state.tx,null);sand.onSelectStation(0);click('route');
 click('route');assert.notEqual(W.state.tx,null);click('route');assert.equal(W.state.tx,null);
 assert.ok(audioLog.some(a=>a[0]==='play'&&a[1].includes('romantic-christmas')));assert.ok(audioLog.some(a=>a[0]==='play'&&a[1].includes('winter-ambience')));click('music-toggle');assert.ok(audioLog.some(a=>a[0]==='pause'&&a[1].includes('romantic-christmas')));click('music-toggle');let p0=paused;click('sound-toggle');assert.ok(paused>p0);click('sound-toggle');assert.ok(audioLog.some(a=>a[0]==='play'&&a[1].includes('bell')));click('zoom-toggle');tick(12);assert.equal(nodes.get('zoom-toggle').textContent,'−');click('zoom-toggle');
 let x=W.state.x;globalEvents.keydown({key:'ArrowRight',target:doc.body,preventDefault(){}});tick(5);globalEvents.keyup({key:'ArrowRight'});assert.ok(W.state.x>x);
 let z=W.state.z;dir[0].dispatch('pointerdown',{pointerId:1,preventDefault(){}});tick(5);dir[0].dispatch('pointercancel');assert.ok(W.state.z>z);assert.equal(W.keys.size,0);
 click('camera');click('camera');click('santa-game');click('arcade-delivery');match(/Santa’s gift delivery/);click('delivery-start');for(let i=0;i<12;i++){const target=buttons('[data-delivery]').find(b=>b.attrs.class==='target');assert.ok(target);target.click()}match(/12 of 12/);assert.equal(initialStore['winter-delivery-best'],'12');click('delivery-start');let timer=[...timers.values()].find(t=>t.ms===3290);assert.ok(timer);timer.fn();match(/Gift 2/);click('delivery-exit');assert.equal(modal.open,false);console.log('Santa delivery: 12 correct, replay, timeout, exit PASS');click('santa-game');click('arcade-snow');click('snow-start');for(let i=0;i<9;i++){const target=buttons('[data-snow]').find(b=>b.attrs.class==='target');assert.ok(target);target.click()}match(/9 \/ 9/);click('snow-back');click('arcade-pairs');click('pairs-start');let known={};for(let i=0;i<12;i+=2){choose('[data-pair]',i);let a=buttons('[data-pair]').find(b=>b.dataset.pair===String(i));known[i]=a.attrs['aria-label'].split(' ').slice(2).join(' ');choose('[data-pair]',i+1);let b=buttons('[data-pair]').find(b=>b.dataset.pair===String(i+1));if(b){known[i+1]=b.attrs['aria-label'].split(' ').slice(2).join(' ');if(b.attrs.class==='flipped'){let t=[...timers.values()].find(t=>t.ms===700);assert.ok(t);t.fn()}}}for(let n=0;n<6&&!/All six pairs found/.test(mc.innerHTML);n++){let remain=buttons('[data-pair]').filter(b=>b.attrs.class!=='matched').map(b=>Number(b.dataset.pair));let first=remain[0],second=remain.find(j=>j!==first&&known[j]===known[first]);assert.ok(second!==undefined,'pair not learned '+JSON.stringify(known));choose('[data-pair]',first);choose('[data-pair]',second)}match(/All six pairs found/);click('pairs-back');click('modal-close');console.log('Snowball dash 9/9 and Christmas cards full match PASS');click('dance');assert.equal(W.state.dancing,true);click('dance');assert.equal(W.state.dancing,false);
 click('album');match(/waiting for you/);click('album-travel');until(arrived);tick(2);click('interact');match(/Lantern Grove/);click('modal-close');
 click('help');match(/Start guided tour/);click('resume-tour');
 for(let i=0;i<8;i++){
   until(()=>modal.open);match(new RegExp(G.stations[i].name));assert.equal(buttons('img').length,5);
   // Every photo, forward and backward, and back to station.
   buttons('[data-photo]')[0].click();for(let j=0;j<5;j++){match(new RegExp((j+1)+' / 5'));if(j<4)click('next-photo')}
   for(let j=4;j>=0;j--){match(new RegExp((j+1)+' / 5'));if(j>0)click('prev-photo')}click('back-photo');
   // Each activity wrong choice, full correct sequence, replay and back.
   click('station-activity');const a=G.activities[i];choose('[data-choice]',(a.sequence[0]+1)%a.items.length);match(/Not quite/);
   for(const choice of a.sequence)choose('[data-choice]',choice);
   match(/You earned/);assert.ok(W.state.activities.has(i));click('activity-replay');match(new RegExp(a.name));click('activity-back');match(new RegExp(G.stations[i].name));
   click('collect');assert.equal(W.state.found.size,i+1);assert.equal(nodes.get('progress-count').textContent,(i+1)+' / 8');console.log(width+' station '+(i+1)+' gallery, challenge and lantern PASS');
 }
 until(()=>modal.open);match(/A letter for Prati/);assert.equal(W.state.found.size,8);assert.equal(W.state.activities.size,8);
 click('final-hug');match(/One warm Christmas hug/);click('share-hug');await new Promise(r=>setImmediate(r));assert.equal(copied.length,1);assert.match(copied[0],/Mihir/);
 sand.navigator.share=async v=>{shared.push(v)};click('share-hug');await new Promise(r=>setImmediate(r));assert.equal(shared.length,1);sand.navigator.share=async()=>{throw Object.assign(new Error('cancelled'),{name:'AbortError'})};click('share-hug');await new Promise(r=>setImmediate(r));sand.navigator.share=async()=>{throw Error('denied')};click('share-hug');await new Promise(r=>setImmediate(r));assert.match(nodes.get('share-status').textContent,/Mihir/);
 click('hug-back');click('postcard');for(let i=0;i<20&&!downloads.length;i++)await new Promise(r=>setImmediate(r));assert.ok(downloads.includes('Prati-Mihir-Christmas.png'),'postcard download');assert.ok(urlBlob&&urlBlob.size>1000);
 click('final-treasures');match(/Christmas treasure box/);click('modal-close');
 // Every ornament including skip + retry, via journal navigation.
 for(let i=0;i<16;i++){click('journal');choose('[data-ornament]',i);until(()=>modal.open);match(/A hidden Christmas treasure/);
   if(i===0){click('skip-ornament');assert.equal(W.state.ornaments.size,0);let q=W.project(G.ornaments[i].pos[0],G.ornaments[i].pos[1],.9);W.canvas.dispatch('pointerdown',{clientX:q.x,clientY:q.y});match(/A hidden Christmas treasure/)}
   click('collect-ornament');assert.equal(W.state.ornaments.size,i+1);console.log(width+' ornament '+(i+1)+' PASS');
 }
 click('journal');match(/16 of 16 ornaments/);match(/8 of 8 activity charms/);choose('[data-activity]',0);match(/Jingle-bell challenge/);click('activity-back');click('modal-close');
 click('album');for(let i=0;i<8;i++){choose('[data-album]',i);assert.equal(buttons('img').length,5)}click('modal-close');
 // Reload persistence via a fresh game VM with retained serialized state.
 let saved=JSON.parse(initialStore['prati-mihir-winter-deluxe-v3']);assert.equal(saved.found.length,8);assert.equal(saved.ornaments.length,16);assert.equal(saved.activities.length,8);
 click('help');click('reset-game');click('reset-cancel');match(/Let’s walk together/);click('reset-game');click('reset-confirm');assert.equal(W.state.found.size,0);assert.equal(W.state.ornaments.size,0);assert.equal(W.state.activities.size,0);assert.equal(nodes.get('intro').hidden,false);
 console.log(width+' controls, map, zoom, touch, keyboard, guided, 40 photo views, 8 activities, 16 ornaments, share/copy, postcard, progress save and reset PASS');
 assert.ok(played>50);assert.ok(audioLog.some(a=>a[0]==='play'&&a[1].includes('sparkle')));assert.ok(audioLog.some(a=>a[0]==='play'&&a[1].includes('finale')));console.log('Music, ambience, sparkle, finale, bell and separate mute controls PASS');return saved;
};
(async()=>{const saved=await run(390,844);await run(1365,864);await run(390,844,{'prati-mihir-winter-deluxe-v3':JSON.stringify(saved)},true);console.log('END-TO-END PASS')})().catch(e=>{console.error(e);process.exit(1)});
