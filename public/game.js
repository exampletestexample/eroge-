const scenes = {
  start: {chapter:"PROLOGUE",place:"東京・展望テラス / 21:40",name:"？？？",text:"……来てくれたんだ。夜景、思ったよりきれいでしょう？",next:"intro"},
  intro: {name:"凛",text:"急に呼び出してごめんね。少しだけ、あなたと話したかったの。",next:"choice1"},
  choice1: {name:"凛",text:"ねえ。今夜は、どう過ごそうか？",choices:[
    {text:"景色を見ながら、ゆっくり話す",aff:2,next:"warm"},
    {text:"凛の好きな場所へ一緒に行く",aff:1,next:"walk"},
    {text:"どうして呼んでくれたのか聞く",aff:0,next:"honest"}
  ]},
  warm:{name:"凛",text:"ふふ、そういうところ好きだな。あなたといると時間を忘れちゃう。",next:"choice2"},
  walk:{name:"凛",text:"じゃあ、少し歩こう。あなたに見せたい場所があるの。",next:"choice2"},
  honest:{name:"凛",text:"ちゃんと聞いてくれるんだね。実は、伝えたいことがあって……。",next:"choice2"},
  choice2:{name:"凛",text:"もう少しだけ、一緒にいてくれる？",choices:[
    {text:"もちろん。まだ帰りたくない",aff:2,next:"good"},
    {text:"明日も会えるなら、今日はここまで",aff:1,next:"normal"}
  ]},
  good:{chapter:"ENDING",name:"凛",text:"ありがとう。今夜のこと、きっと忘れない。これからも、隣にいてね。",ending:"GOOD END：夜明け前の約束"},
  normal:{chapter:"ENDING",name:"凛",text:"うん、また明日。次に会うときは、もっと素直に話せる気がする。",ending:"NORMAL END：また明日"}
};
let current="start", affection=0, history=[], auto=false, autoTimer=null;
const $=id=>document.getElementById(id);
function render(key){
  current=key; const s=scenes[key];
  $("chapter").textContent=s.chapter||"STORY";
  $("sceneLabel").textContent=s.place||"東京・展望テラス / 夜";
  $("speaker").textContent=s.name||"凛"; $("line").textContent=s.text;
  $("affection").textContent=affection;
  $("choices").hidden=!s.choices;
  $("choices").innerHTML="";
  $("nextBtn").hidden=!!s.choices||!!s.ending;
  if(s.choices) s.choices.forEach(c=>{const b=document.createElement("button");b.textContent=c.text;b.onclick=()=>{affection+=c.aff;save();render(c.next)};$("choices").append(b)});
  if(s.ending){$("nextBtn").hidden=false;$("nextBtn").textContent="タイトルへ";$("nextBtn").onclick=reset;}
  else $("nextBtn").onclick=advance;
  history.push({name:$("speaker").textContent,text:s.text});
  $("saveState").textContent=s.ending||"進行状況を保存しました";
  save();
  if(auto&&!s.choices&&!s.ending) autoTimer=setTimeout(advance,2600);
}
function advance(){clearTimeout(autoTimer);const s=scenes[current];if(s?.next)render(s.next)}
function save(){localStorage.setItem("yoru-save",JSON.stringify({current,affection}))}
function reset(){clearTimeout(autoTimer);affection=0;history=[];render("start")}
$("autoBtn").onclick=()=>{auto=!auto;$("autoBtn").textContent=`AUTO: ${auto?"ON":"OFF"}`;clearTimeout(autoTimer);if(auto)advance()};
$("logBtn").onclick=()=>{$("logEntries").innerHTML=history.map(h=>`<p><b>${escapeHtml(h.name)}</b><br>${escapeHtml(h.text)}</p>`).join("");$("logDialog").showModal()};
$("closeLog").onclick=()=>$("logDialog").close();
$("resetBtn").onclick=()=>{if(confirm("最初から始めますか？")){localStorage.removeItem("yoru-save");reset()}};
function escapeHtml(v){return v.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
const saved=JSON.parse(localStorage.getItem("yoru-save")||"null");
if(saved&&scenes[saved.current]){affection=saved.affection||0;render(saved.current)}else render("start");
