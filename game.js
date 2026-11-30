import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const $ = (id) => document.getElementById(id);
const sceneRoot = $('scene');
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x28243f, 9, 24);
const camera = new THREE.PerspectiveCamera(35, innerWidth / innerHeight, .1, 100);
camera.position.set(0, 2.55, 8.8);
const renderer = new THREE.WebGLRenderer({antialias:true, alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
sceneRoot.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xc9c5ff, 0x493c5b, 2.0));
const key = new THREE.DirectionalLight(0xffd6e8, 3.1); key.position.set(-3,7,5); key.castShadow=true; scene.add(key);
const rim = new THREE.PointLight(0xa99aff, 28, 12); rim.position.set(3,3,-2); scene.add(rim);
const warm = new THREE.PointLight(0xffc5a5, 16, 10); warm.position.set(-4,2,2); scene.add(warm);

const mat = (color, roughness=.72, metalness=0) => new THREE.MeshStandardMaterial({color,roughness,metalness});
const floorMat=mat(0x51465f), wallMat=mat(0x39344f), trimMat=mat(0x9886a8), skinMat=mat(0xffd5c5), hairMat=mat(0x30243f,.38), eyeMat=mat(0x382947,.25), whiteMat=mat(0xfff5f4), pinkMat=mat(0xd989ad);
function box(w,h,d,material,x,y,z){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);return m}
function sphere(x,y,z,sx,sy,sz,material,parent=scene){const m=new THREE.Mesh(new THREE.SphereGeometry(1,32,24),material);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;parent.add(m);return m}
function cylinder(rt,rb,h,material,x,y,z,parent=scene){const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,32),material);m.position.set(x,y,z);m.castShadow=true;parent.add(m);return m}

// Cozy cafe interior
box(18,.2,15,floorMat,0,-.12,-2);
box(18,7,.25,wallMat,0,3.35,-5.4);
box(.18,7,15,wallMat,-8.9,3.35,-2);
box(.18,7,15,wallMat,8.9,3.35,-2);
for(let i=-1;i<=1;i++){box(2.25,2.6,.12,mat(0x9b9bc1,.25),i*2.65,3.15,-5.22);box(2.05,2.4,.05,mat(0x34425f,.2),i*2.65,3.15,-5.12);box(2.35,.12,.18,trimMat,i*2.65,1.82,-5.05);box(.12,2.65,.18,trimMat,i*2.65,3.15,-5.04)}
// Window glow + stars
const starMat=new THREE.MeshBasicMaterial({color:0xffe8f1});
for(let i=0;i<55;i++){const x=(Math.random()-.5)*14,y=2+Math.random()*4,z=-5.0;const s=new THREE.Mesh(new THREE.SphereGeometry(.018+Math.random()*.025,8,8),starMat);s.position.set(x,y,z);scene.add(s)}
// Side counter and small lamp
box(3,.9,1.1,mat(0x6b5368),-6,.45,-1.7);box(3,.12,1.1,trimMat,-6,.96,-1.7);
cylinder(.06,.08,.8,mat(0x302a3f),-5.1,1.42,-1.7);sphere(-5.1,1.88,-1.7,.34,.28,.3,mat(0xffd5a3,.3)); 
// Table, cup, plant
cylinder(.75,.75,.12,trimMat,1.45,.95,1.1);cylinder(.09,.12,.9,mat(0x5a465f),1.45,.48,1.1);cylinder(.55,.6,.12,mat(0x4b3c56),1.45,.08,1.1);
cylinder(.13,.16,.24,whiteMat,1.2,1.13,1.05);cylinder(.14,.14,.03,pinkMat,1.2,1.27,1.05);
const plant=mat(0x6c9b83);cylinder(.17,.22,.27,mat(0xb98c9d),2.1,1.15,1.1);for(let i=0;i<5;i++){const leaf=sphere(2.1+(Math.random()-.5)*.28,1.45+Math.random()*.25,1.1+(Math.random()-.5)*.2,.07,.23,.06,plant);leaf.rotation.z=(Math.random()-.5)*.8}

// Character group, centered and full-body
const rin = new THREE.Group(); scene.add(rin); rin.position.set(-.65,0,.3);
const outfitMaterials = {
 casual: mat(0x9b83bd), date: mat(0xd88eae), formal: mat(0x39415f)
};
let currentOutfit='casual';
const torsoMat=outfitMaterials.casual;
const torso=sphere(0,1.65,0,.48,.62,.28,torsoMat,rin);
const skirt=sphere(0,1.05,0,.49,.32,.32,torsoMat,rin); skirt.scale.y=.72;
const neck=cylinder(.12,.13,.25,skinMat,0,2.22,0,rin);
const head=sphere(0,2.68,0,.48,.58,.43,skinMat,rin);
const hairCap=sphere(0,2.91,-.08,.51,.45,.46,hairMat,rin);
const fringe=sphere(0,2.75,.31,.49,.22,.17,hairMat,rin);fringe.rotation.x=-.12;
for(let side of [-1,1]){
 const lock=sphere(side*.42,2.47,.02,.14,.55,.17,hairMat,rin);lock.rotation.z=side*-.12;
 // eyes and highlights
 sphere(side*.19,2.72,.394,.065,.09,.028,eyeMat,rin);
 sphere(side*.19-.018,2.75,.419,.019,.025,.012,whiteMat,rin);
 sphere(side*.19,2.60,.408,.045,.012,.012,pinkMat,rin);
 // ears
 sphere(side*.47,2.63,.02,.09,.13,.08,skinMat,rin);
 // arms
 const arm=sphere(side*.57,1.72,.01,.15,.48,.16,skinMat,rin);arm.rotation.z=side*.15;
 sphere(side*.61,1.29,.08,.14,.16,.13,skinMat,rin);
 // legs
 cylinder(.14,.12,.82,skinMat,side*.2,.48,0,rin);
 // shoes
 sphere(side*.2,.09,.08,.18,.09,.28,mat(0x493d5c),rin);
}
// Hair bow and collar detail
sphere(.37,3.12,-.02,.17,.1,.08,pinkMat,rin).rotation.z=.5;
sphere(-.37,3.12,-.02,.17,.1,.08,pinkMat,rin).rotation.z=-.5;
const collar=sphere(0,2.13,.22,.23,.12,.08,whiteMat,rin);
const mouth=new THREE.Mesh(new THREE.TorusGeometry(.065,.012,8,20,Math.PI),pinkMat);mouth.position.set(0,2.48,.414);mouth.rotation.z=Math.PI;rin.add(mouth);
// tiny hair pins
for(let i=0;i<3;i++){const pin=box(.08,.025,.025,mat(0xffd7a6),-.27+i*.08,2.91,.35);pin.rotation.z=.25;pin.parent=rin;scene.remove(pin)}
// Add chair behind
const chairMat=mat(0x6c526f);box(1.1,1.35,.14,chairMat,-.65,.85,-.8);box(1.1,.12,.8,chairMat,-.65,.28,-.45);

// Camera framing and ambient decor
const ambientStars=[];
for(let i=0;i<90;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.012+Math.random()*.018,6,6),new THREE.MeshBasicMaterial({color:0xffdced,transparent:true,opacity:.55}));s.position.set((Math.random()-.5)*18,Math.random()*7-1,(Math.random()-.5)*12-2);scene.add(s);ambientStars.push(s)}
const clock=new THREE.Clock();
function animate(){requestAnimationFrame(animate);const t=clock.getElapsedTime();rin.position.y=Math.sin(t*1.4)*.025;rin.rotation.y=Math.sin(t*.45)*.035;ambientStars.forEach((s,i)=>{s.position.y+=Math.sin(t*.6+i)*.0008});renderer.render(scene,camera)}
animate();
function resize(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)}
addEventListener('resize',resize);
setTimeout(()=>$('loading').classList.add('hidden'),650);

// Story state
const story = [
 {text:'あ、来てくれたんだ。待ってたよ。ここの窓際、星がよく見えるんだ。', choices:[
  {label:'凛に会えてうれしいよ',delta:8,reply:'ふふ、私も。そう言ってもらえると、今日来てよかったって思う。'},
  {label:'このカフェ、雰囲気がいいね',delta:3,reply:'でしょ？ 静かだし、コーヒーもおいしいの。お気に入りの場所なんだ。'},
  {label:'待たせちゃった？ ごめんね',delta:5,reply:'ううん、全然。待ってる時間も、今日はちょっと楽しみだったから。'}
 ]},
 {text:'そうだ、最近デザインの仕事が忙しくてね。ちょっとだけ自信をなくしてたんだ。',choices:[
  {label:'いつも頑張ってるの、知ってるよ',delta:10,reply:'ありがとう。そういうふうに見てくれてる人がいるって、心強いな。'},
  {label:'気分転換に散歩でもしよう',delta:6,reply:'いいね。夜風にあたったら、頭もすっきりしそう。'},
  {label:'無理しすぎないでね',delta:7,reply:'うん。あなたに言われると、ちゃんと休もうって思える。'}
 ]},
 {text:'ねえ、今度のお休み、もしよかったら一緒に出かけない？ 行ってみたい場所があるの。',choices:[
  {label:'もちろん。凛とならどこでも！',delta:12,reply:'やった。じゃあ約束ね。今からちょっと楽しみになってきた。'},
  {label:'どこに行きたいの？',delta:6,reply:'海の見える展望台。夕暮れがすごくきれいなんだって。'},
  {label:'予定を確認してみるね',delta:2,reply:'うん、ゆっくりで大丈夫。都合が合うといいな。'}
 ]},
 {text:'今日はありがとう。あなたと話していると、時間があっという間だね。',choices:[
  {label:'また二人で会いたいな',delta:10,reply:'私も。次はもっと長く一緒にいられたらいいな。'},
  {label:'次は私におすすめのお店を教えて',delta:5,reply:'任せて。素敵なお店、いくつか知ってるよ。'},
  {label:'気をつけて帰ってね',delta:4,reply:'ありがとう。あなたもね。また連絡するね。'}
 ]}
];
const eventDefs=[
 {at:45,title:'小さな本音',text:'凛は少し照れながら、仕事の悩みをもう少し詳しく話してくれた。'},
 {at:60,title:'休日のお誘い',text:'凛から休日のお出かけに誘われた。二人の距離が少し縮まった気がする。'},
 {at:75,title:'特別な約束',text:'「今度は、二人だけの思い出を作りたいな」凛が微笑んだ。'},
 {at:90,title:'星空の告白',text:'満天の星の下、凛はあなたへの特別な気持ちを伝えてくれた。'}
];
let state={affection:35,day:1,index:0,step:0,events:[],outfit:'casual',finished:false};
let awaiting=false;
function rank(){return state.affection>=90?'かけがえのない人':state.affection>=75?'特別な人':state.affection>=55?'親しい友人':state.affection>=40?'友人':'知り合い'}
function mood(){return state.affection>=75?'とても嬉しそう。':state.affection>=50?'安心して話している。':'少し緊張しているみたい。'}
function updateStatus(){
 $('affectionText').textContent=`${state.affection} / 100`; $('affectionBar').style.width=state.affection+'%';
 $('rankText').textContent=rank();$('moodText').textContent=mood();$('eventCount').textContent=`${state.events.length} / 4`;
 $('dayLabel').textContent=`DAY ${String(state.day).padStart(2,'0')} · ${state.day===1?'放課後':'休日'}`;
}
function toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2100)}
function showModal(title,message){$('modalTitle').textContent=title;$('modalMessage').textContent=message;$('modalBackdrop').classList.add('open')}
function checkEvents(){for(const e of eventDefs){if(state.affection>=e.at&&!state.events.includes(e.at)){state.events.push(e.at);toast('✦ イベント発生：'+e.title);setTimeout(()=>showModal('✦ '+e.title,e.text),450)}}}
function setDialogue(text,choices=[]){
 $('dialogueText').textContent=text;$('choices').innerHTML='';awaiting=choices.length>0;
 choices.forEach((c,i)=>{const b=document.createElement('button');b.className='choice';b.textContent=`${['Ⅰ','Ⅱ','Ⅲ'][i]}　${c.label}`;b.addEventListener('click',()=>choose(c));$('choices').appendChild(b)});
 $('nextBtn').disabled=choices.length>0;$('nextBtn').textContent=choices.length?'選択してください':'次へ →';
}
function choose(c){
 if(!awaiting)return;awaiting=false;state.affection=Math.max(0,Math.min(100,state.affection+c.delta));updateStatus();
 setDialogue(c.reply);$('hint').textContent=c.delta>=8?'好感度が上がった！':c.delta>0?'少し距離が縮まった。':'会話を続けよう。';
 checkEvents();$('nextBtn').disabled=false;toast(`好感度 +${c.delta}`);
}
function next(){
 if(awaiting)return;
 if(state.step<story.length-1){state.step++;const s=story[state.step];setDialogue(s.text,s.choices);$('hint').textContent='選択肢を選んで会話を進めよう';}
 else{
  state.day++;state.step=0;state.finished=true;
  $('chapter').textContent='CHAPTER 02';$('locationTag').textContent='📍 星見カフェ · 夜景の見えるテラス';
  const ending=state.affection>=90?'凛はあなたの手をそっと握った。二人の特別な物語が始まる。':state.affection>=60?'「また会おうね」凛は嬉しそうに手を振った。': '「今日はありがとう。またお話ししようね」凛は優しく微笑んだ。';
  setDialogue(ending,[{label:'もう一度、凛との一日を過ごす',delta:4,reply:'「うん。次はどんな一日になるかな？」凛は楽しそうに笑った。'}]);
  $('hint').textContent='一日のストーリーをクリア！';
 }
 updateStatus();
}
$('nextBtn').addEventListener('click',next);
$('saveBtn').addEventListener('click',()=>{localStorage.setItem('hoshizora-save',JSON.stringify(state));showModal('セーブしました','進行状況をこのブラウザに保存しました。次回も続きから遊べます。')});
$('modalClose').addEventListener('click',()=>$('modalBackdrop').classList.remove('open'));
$('modalOk').addEventListener('click',()=>$('modalBackdrop').classList.remove('open'));
$('soundBtn').addEventListener('click',()=>toast('サウンド機能は今後追加予定です'));
document.querySelectorAll('.outfit').forEach(b=>b.addEventListener('click',()=>{
 currentOutfit=b.dataset.outfit;state.outfit=currentOutfit;
 document.querySelectorAll('.outfit').forEach(x=>x.classList.toggle('active',x===b));
 torso.material=outfitMaterials[currentOutfit];skirt.material=outfitMaterials[currentOutfit];
 const names={casual:'カジュアル',date:'おでかけ',formal:'フォーマル'};toast(`${names[currentOutfit]}に着替えたよ`);
}));
$('wardrobeToggle').addEventListener('click',()=>{const c=$('wardrobeContent');const hide=c.style.display!=='none';c.style.display=hide?'none':'block';$('wardrobeToggle').textContent=hide?'開く ＋':'閉じる −'});
const saved=localStorage.getItem('hoshizora-save');
if(saved){try{const s=JSON.parse(saved);if(typeof s.affection==='number'){state={...state,...s};updateStatus();document.querySelectorAll('.outfit').forEach(b=>b.classList.toggle('active',b.dataset.outfit===state.outfit));torso.material=outfitMaterials[state.outfit]||outfitMaterials.casual;skirt.material=torso.material;}}catch{}}
setDialogue(story[0].text,story[0].choices);updateStatus();
