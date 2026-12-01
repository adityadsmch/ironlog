const LIB={
  "Chest":"Bench Press:B|Incline Bench Press:B|Decline Bench Press:B|Floor Press:B|Dumbbell Bench Press:D|Incline DB Press:D|Decline Dumbbell Press:D|Dumbbell Fly:D|Incline Dumbbell Fly:D|Dumbbell Pullover:D|Cable Crossover:C|Low Cable Fly:C|Chest Fly:M|Machine Chest Press:M|Smith Machine Bench Press:M|Push-Up:W|Chest Dip:W|Svend Press:O|Incline Push-Up:W|Knee Push-Up:W|Decline Push-Up:W|Wide Push-Up:W|Incline Machine Press:M|Pec Deck:M|Cable Fly:C|Incline Cable Fly:C|Smith Machine Incline Press:M",
  "Back":"Barbell Row:B|Pendlay Row:B|T-Bar Row:B|Deadlift:B|Rack Pull:B|One-Arm Dumbbell Row:D|Chest-Supported Row:D|Lat Pulldown:C|Close-Grip Lat Pulldown:C|Seated Cable Row:C|Straight-Arm Pulldown:C|Face Pull:C|Machine Row:M|Assisted Pull-Up:M|Pull-Up:W|Chin-Up:W|Inverted Row:W|Back Extension:W|Dumbbell Row:D|Wide-Grip Lat Pulldown:C|Single-Arm Lat Pulldown:C|Cable Pullover:C|Lat Pulldown Machine:M|Seated Row Machine:M|Superman:W|Renegade Row:D|Meadows Row:B",
  "Shoulders":"Overhead Press:B|Push Press:B|Upright Row:B|Landmine Press:B|Dumbbell Shoulder Press:D|Arnold Press:D|Lateral Raise:D|Front Raise:D|Rear Delt Fly:D|Cable Lateral Raise:C|Machine Shoulder Press:M|Reverse Pec Deck:M|Seated Dumbbell Press:D|Dumbbell Upright Row:D|Cable Front Raise:C|Cable Rear Delt Fly:C|Machine Lateral Raise:M|Pike Push-Up:W|Band Pull-Apart:O|Y-Raise:D|Handstand Push-Up:W",
  "Traps":"Barbell Shrug:B|Dumbbell Shrug:D|Cable Shrug:C|Smith Machine Shrug:M|Trap Bar Shrug:B",
  "Biceps":"Barbell Curl:B|EZ-Bar Curl:B|Preacher Curl:B|Dumbbell Curl:D|Hammer Curl:D|Incline Dumbbell Curl:D|Concentration Curl:D|Spider Curl:D|Cable Curl:C|Bayesian Curl:C|Machine Curl:M|Cable Hammer Curl:C|Alternating Dumbbell Curl:D|Zottman Curl:D|Drag Curl:B|Resistance Band Curl:O",
  "Triceps":"Skull Crusher:B|Close-Grip Bench Press:B|JM Press:B|Overhead Triceps Extension:D|Triceps Kickback:D|Triceps Pushdown:C|Rope Pushdown:C|Cable Overhead Extension:C|Triceps Dip:W|Bench Dip:W|Diamond Push-Up:W|Dumbbell Skull Crusher:D|Machine Triceps Extension:M|Single-Arm Pushdown:C|Close-Grip Push-Up:W|Triceps Dip Machine:M",
  "Forearms":"Wrist Curl:B|Reverse Wrist Curl:B|Reverse Curl:B|Farmer Carry:D|Wrist Roller:O|Dumbbell Wrist Curl:D|Dead Hang:W|Plate Pinch:O|Gripper:O",
  "Core":"Cable Crunch:C|Pallof Press:C|Woodchopper:C|Machine Crunch:M|Hanging Leg Raise:W|Hanging Knee Raise:W|Crunch:W|Decline Sit-Up:W|Captain Chair Leg Raise:W|Dragon Flag:W|Russian Twist:D|Side Bend:D|Ab Wheel Rollout:O|Weighted Plank:O|Plank:W|Side Plank:W|Sit-Up:W|Leg Raise:W|Bicycle Crunch:W|Mountain Climber:W|Dead Bug:W|Bird Dog:W|Flutter Kick:W|Hollow Hold:W|V-Up:W|Heel Touch:W|Reverse Crunch:W|Toe Touch:W",
  "Quads":"Squat:B|Front Squat:B|Box Squat:B|Pause Squat:B|Lunges:D|Walking Lunge:D|Bulgarian Split Squat:D|Goblet Squat:D|Step-Up:D|Leg Press:M|Hack Squat:M|Leg Extension:M|Smith Machine Squat:M|Sissy Squat:W|Bodyweight Squat:W|Wall Sit:W|Jump Squat:W|Reverse Lunge:D|Split Squat:D|Dumbbell Squat:D|Pistol Squat:W|Smith Machine Lunge:M|Pendulum Squat:M",
  "Hamstrings":"Romanian Deadlift:B|Stiff-Leg Deadlift:B|Good Morning:B|Dumbbell Romanian Deadlift:D|Single-Leg Romanian Deadlift:D|Leg Curl:M|Seated Leg Curl:M|Nordic Curl:W|Kettlebell Deadlift:O|Glute-Ham Raise:W|Stability Ball Leg Curl:O|Standing Leg Curl:M|Cable Leg Curl:C",
  "Glutes":"Hip Thrust:B|Glute Bridge:B|Sumo Deadlift:B|Curtsy Lunge:D|Cable Kickback:C|Cable Pull-Through:C|Hip Abduction:M|Reverse Hyperextension:M|Frog Pump:W|Single-Leg Glute Bridge:W|Donkey Kick:W|Fire Hydrant:W|Glute Kickback Machine:M|Cable Hip Abduction:C|Hip Thrust Machine:M|Dumbbell Hip Thrust:D",
  "Calves":"Calf Raise:M|Seated Calf Raise:M|Donkey Calf Raise:M|Leg Press Calf Raise:M|Single-Leg Calf Raise:W|Standing Calf Raise:M|Dumbbell Calf Raise:D|Smith Machine Calf Raise:M|Bodyweight Calf Raise:W",
  "Full Body":"Power Clean:B|Clean:B|Snatch:B|Thruster:B|Kettlebell Swing:O|Turkish Get-Up:O|Burpee:W|Box Jump:W|Jumping Jack:W|Clean and Press:B|Dumbbell Thruster:D|Man Maker:D|Bear Crawl:W|Battle Ropes:O|Sled Push:O|Wall Ball:O|Medicine Ball Slam:O"
};
const EQN={B:"Barbell",D:"Dumbbell",C:"Cable",M:"Machine",W:"Bodyweight",O:"Other"};
const GRP={},EQ={};
Object.keys(LIB).forEach(g=>LIB[g].split("|").forEach(s=>{const [n,q]=s.split(":");GRP[n]=g;EQ[n]=q||"O"}));
const LNAMES=Object.keys(GRP);
const ALIAS={"Romanian Deadlift":"rdl","Overhead Press":"ohp military shoulder press","Dumbbell Shoulder Press":"db press","Lat Pulldown":"lat pull","Pull-Up":"pullup pull up","Chin-Up":"chinup chin up","Push-Up":"pushup press up","Triceps Pushdown":"tricep pushdown","Triceps Dip":"tricep dip","Overhead Triceps Extension":"tricep extension french press","Skull Crusher":"lying triceps extension","Calf Raise":"standing calf raise","Lunges":"lunge","Squat":"back squat barbell squat","Barbell Row":"bent over row","Incline DB Press":"incline dumbbell press","Chest Fly":"pec deck pec fly","Leg Curl":"hamstring curl lying","Leg Extension":"quad extension","Ab Wheel Rollout":"ab roller","Farmer Carry":"farmers walk","Kettlebell Swing":"kb swing","Face Pull":"rear delt rope","Dumbbell Curl":"bicep curl biceps","Barbell Curl":"bicep curl biceps","Pec Deck":"butterfly chest fly machine","Plank":"front plank core hold","Sit-Up":"situp sit up","Dumbbell Row":"db row one arm row","Bodyweight Squat":"air squat","Standing Calf Raise":"calf raise machine","Leg Raise":"lying leg raise","Mountain Climber":"mountain climbers","Box Jump":"plyo jump","Jumping Jack":"jumping jacks star jump","Diamond Push-Up":"diamond pushup triangle","Wall Sit":"wall squat hold","Dead Hang":"bar hang grip","Superman":"back raise floor"};
const DEF={
  "Push A":["Bench Press","Incline DB Press","Chest Dip","Lateral Raise","Triceps Pushdown","Overhead Triceps Extension"],
  "Pull A":["Pull-Up","Barbell Row","Seated Cable Row","Face Pull","Incline Dumbbell Curl","Hammer Curl","Wrist Curl"],
  "Legs A":["Squat","Leg Press","Bulgarian Split Squat","Leg Extension","Calf Raise","Hanging Leg Raise"],
  "Push B":["Overhead Press","Incline Bench Press","Machine Chest Press","Lateral Raise","Rear Delt Fly","Skull Crusher","Rope Pushdown"],
  "Pull B":["Deadlift","Chest-Supported Row","One-Arm Dumbbell Row","Lat Pulldown","Preacher Curl","Reverse Curl","Wrist Roller"],
  "Legs B":["Romanian Deadlift","Walking Lunge","Leg Curl","Hip Thrust","Seated Calf Raise","Cable Crunch"]
};
const $=s=>document.querySelector(s);
const fmt=n=>Math.round(n).toLocaleString("en-US");
const dl=d=>new Date(d+"T00:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric"});
const ymd=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const today=ymd(new Date());
const app=$("#app");
const clean=n=>n.trim().replace(/[<>"&]/g,"").replace(/\s+/g," ");
const vol=ss=>ss.reduce((a,s)=>a+s.w*s.r,0);
let msg="",note="",edit=false,cd="",qv="";

const SEED=[
  [["2026-11-16","2026-11-23"],[["Bench Press",60,"6,6,5,5","6,6,6,5"],["Incline DB Press",22,"9,8,8","10,9,8"],["Chest Dip",10,"8,8,7","9,8,8"],["Lateral Raise",8,"12,12,11,10","13,12,12,11"],["Triceps Pushdown",30,"10,10,9","11,10,10"],["Overhead Triceps Extension",20,"10,10,9","11,10,10"]]],
  [["2026-11-17","2026-11-24"],[["Pull-Up",10,"6,6,5,5","7,6,6,5"],["Barbell Row",55,"6,6,6,5","7,6,6,6"],["Seated Cable Row",50,"9,9,8","10,9,9"],["Face Pull",20,"12,12,12","13,12,12"],["Incline Dumbbell Curl",10,"10,9,9","11,10,9"],["Hammer Curl",14,"10,10,9","11,10,10"],["Wrist Curl",20,"15,15,14","16,15,15"]]],
  [["2026-11-18","2026-11-25"],[["Squat",80,"6,6,6,5","7,6,6,6"],["Leg Press",140,"10,10,9","11,10,10"],["Bulgarian Split Squat",16,"8,8,8","9,8,8"],["Leg Extension",45,"12,12,11","13,12,12"],["Calf Raise",60,"12,12,12,11","13,12,12,12"]]],
  [["2026-11-19","2026-11-26"],[["Overhead Press",35,"6,6,5,5","6,6,6,5"],["Incline Bench Press",50,"8,8,7","9,8,8"],["Machine Chest Press",50,"10,10,9","11,10,10"],["Lateral Raise",8,"12,12,11,10","13,12,12,11"],["Rear Delt Fly",10,"12,12,12","13,12,12"],["Skull Crusher",25,"8,8,8","9,8,8"],["Rope Pushdown",27.5,"10,10,10","11,10,10"]]],
  [["2026-11-20"],[["Deadlift",90,"5,5,5"],["Chest-Supported Row",22,"8,8,8,7"],["One-Arm Dumbbell Row",24,"8,8,8"],["Lat Pulldown",50,"10,10,9"],["Preacher Curl",25,"10,10,9"],["Reverse Curl",20,"12,12,12"]]],
  [["2026-11-21"],[["Romanian Deadlift",70,"6,6,6,6"],["Walking Lunge",14,"10,10,10"],["Leg Curl",40,"10,10,10"],["Hip Thrust",80,"8,8,8"],["Seated Calf Raise",40,"12,12,12,12"],["Cable Crunch",40,"12,12,12"]]]
];
function seed(){
  const o=[];
  SEED.forEach(([ds,es])=>es.forEach(([e,w,...rs])=>ds.forEach((d,i)=>{(rs[i]||"").split(",").filter(Boolean).forEach(r=>o.push({d,e,w,r:+r}))})));
  return o;
}
function fresh(){return {sets:seed(),tp:JSON.parse(JSON.stringify(DEF)),cg:{},nav:"home",cur:"Push A",sel:"",mf:"All",eq:"All",pt:"All",bm:{},tab:"log"}}
function load(){try{const v=localStorage.getItem("ironlog");if(v)return JSON.parse(v)}catch(e){}return null}
function persist(){try{localStorage.setItem("ironlog",JSON.stringify(S))}catch(e){}}
function norm(o){
  o.sets=o.sets||[];o.tp=o.tp||JSON.parse(JSON.stringify(DEF));o.cg=o.cg||{};o.bm=o.bm||{};
  o.mf=o.mf||"All";o.eq=o.eq||"All";o.pt=o.pt||"All";o.pr=o.pr||"w";o.pg=o.pg||"All";o.ps=["recent","up","down","az"].includes(o.ps)?o.ps:"recent";o.pmf=o.pmf||"All";o.peq=o.peq||"All";o.tab=["log","hist","prog"].includes(o.tab)?o.tab:"log";o.sel=o.sel||"";
  o.nav=o.nav||"home";o.cur=o.cur||o.tpl||Object.keys(o.tp)[0]||"";
  o.prof=Object.assign({icon:"💪",name:"",age:"",gender:"",height:"",weight:""},o.prof||{});
  o.meas=o.meas||[];
  o.set=Object.assign({haptic:true,sound:false,streakCal:true,theme:"light"},o.set||{});
  if(!o.tp[o.cur]||(o.nav==="ex"&&!o.sel))o.nav=o.tp[o.cur]?"tpl":"home";
  return o;
}
let S=norm(load()||fresh());

const exAll=()=>[...new Set(Object.values(S.tp).flat())];
const pool=()=>[...new Set([...exAll(),...LNAMES,...Object.keys(S.cg)])];
const grp=n=>GRP[n]||S.cg[n]||"Other";
const tagc=e=>`<span class="tag">${grp(e)}${EQ[e]?" · "+EQN[EQ[e]]:""}</span>`;
const canon=n=>{n=clean(n);return pool().find(x=>x.toLowerCase()===n.toLowerCase())||n};

function sessions(e){
  const m={};
  S.sets.filter(s=>s.e===e).forEach(s=>{(m[s.d]=m[s.d]||[]).push(s)});
  return Object.keys(m).sort().map(d=>({d,sets:m[d],vol:vol(m[d])}));
}
function info(e){
  const prev=sessions(e).filter(x=>x.d!==today),last=prev[prev.length-1];
  const mine=S.sets.filter(s=>s.d===today&&s.e===e);
  const ref=mine.length?mine[mine.length-1]:(last?last.sets[last.sets.length-1]:null);
  const w=ref?ref.w:"",r=ref?ref.r:"";
  const txt=last?`Last session (${dl(last.d)}): ${last.sets.map(s=>s.r+" × "+s.w).join(", ")} kg`:"No earlier sessions for this exercise.";
  return {w,r,txt};
}
function prMap(){
  const order=S.sets.map((s,i)=>({s,i})).sort((a,b)=>a.s.d<b.s.d?-1:a.s.d>b.s.d?1:a.i-b.i);
  const best={},out={};
  order.forEach(({s,i})=>{
    const b=best[s.e]||(best[s.e]={w:0,m:0,n:0}),m=s.w*(1+s.r/30),f=[];
    if(b.n){if(s.w>b.w)f.push("Weight PR");if(m>b.m+1e-9)f.push("1RM PR")}
    b.w=Math.max(b.w,s.w);b.m=Math.max(b.m,m);b.n++;
    if(f.length)out[i]=f;
  });
  return out;
}
const errp=()=>(msg?`<p class="err" role="alert">${msg}</p>`:"")+(note?`<p class="ok-note" role="status">${note}</p>`:"");

function sug(q,f){
  const ql=q.trim().toLowerCase(),inT=S.tp[S.cur]||[];
  if(!ql&&f==="All"&&S.eq==="All")return "";
  let l=pool();
  if(f!=="All")l=l.filter(x=>grp(x)===f);
  if(S.eq!=="All")l=l.filter(x=>EQ[x]===S.eq);
  if(ql)l=l.filter(x=>(x+" "+(ALIAS[x]||"")).toLowerCase().includes(ql));
  l.sort((a,b)=>a.localeCompare(b));
  const h=l.slice(0,40).map(x=>inT.includes(x)?`<div class="opt dim"><span>${x}${tagc(x)}</span><span>In workout</span></div>`:`<button class="opt" data-a="pick" data-v="${x}"><span>${x}${tagc(x)}</span><span>Add</span></button>`).join("");
  return h||`<div class="opt dim">No match. Tap Add to create a new exercise.</div>`;
}

function homeView(){
  const rows=Object.keys(S.tp).map(t=>{
    if(edit)return `<div class="mrow"><input class="rn" data-rent="${t}" value="${t}" maxlength="24" aria-label="Rename ${t}"><button class="link" data-a="dt" data-v="${t}">${cd===t?"Confirm delete":"Delete"}</button></div>`;
    const ex=S.tp[t],ss=S.sets.filter(s=>ex.includes(s.e)),ds=[...new Set(ss.map(s=>s.d))].sort(),ld=ds[ds.length-1];
    const sub=`${ex.length} exercise${ex.length===1?"":"s"}${ld?" · "+(ld===today?"today":"last "+dl(ld)):""}`;
    return `<button class="exrow" data-a="opentpl" data-v="${t}"><span><b>${t}</b><br><span class="v">${sub}</span></span><span class="v">${ld?fmt(vol(ss.filter(s=>s.d===ld)))+" kg ":""}›</span></button>`;
  }).join("")||`<p class="empty">No workouts yet. Tap Edit split to add one.</p>`;
  return streakCard()+`<div class="head"><h2 class="title">Workouts</h2><button class="link blue" data-a="edit">${edit?"Done":"Edit split"}</button></div>
  <p class="meta">${edit?"Rename or delete a workout, or add a new one.":"Choose a workout to see its exercises."}</p>
  <div class="card">${rows}</div>${errp()}
  ${edit?`<div class="row"><label>New workout<input id="nt" type="text" maxlength="24" autocomplete="off" placeholder="e.g. Upper, Arms, Full body"></label><button class="primary" data-a="nt">Add workout</button></div>`:""}`;
}

function tplView(){
  const t=S.cur,ex=S.tp[t],ts=S.sets.filter(s=>s.d===today);
  const rows=ex.map(x=>{
    if(edit)return `<div class="mrow"><input class="rn" data-ren="${x}" value="${x}" maxlength="40" aria-label="Rename ${x}"><button class="link" data-a="dx" data-v="${x}">${cd===x?"Confirm delete":"Delete"}</button></div>`;
    const td=vol(ts.filter(s=>s.e===x)),last=sessions(x).filter(z=>z.d!==today).pop(),nd=ts.filter(s=>s.e===x).length;
    return `<button class="exrow${nd?" done":""}" data-a="open" data-v="${x}"><span class="ck" aria-hidden="true">${nd?"✓":""}</span><span class="exn"><b>${x}</b>${tagc(x)}</span><span class="v">${td?nd+" set"+(nd>1?"s":"")+" · "+fmt(td)+" kg":last?fmt(last.vol)+" kg last":"No sets yet"} ›</span></button>`;
  }).join("")||`<p class="empty">No exercises yet. Add some below.</p>`;
  const chips=["All",...Object.keys(LIB),"Other"].map(g=>`<button class="chip" data-a="mf" data-v="${g}" aria-pressed="${g===S.mf}">${g}</button>`).join("");
  const eqs=["All",...Object.keys(EQN)].map(q=>`<button class="chip" data-a="eq" data-v="${q}" aria-pressed="${q===S.eq}">${q==="All"?"Any equipment":EQN[q]}</button>`).join("");
  return `<div class="head"><button class="link blue" data-a="nav" data-v="home">‹ Workouts</button><button class="link blue" data-a="edit">${edit?"Done":"Edit"}</button></div>
  <h2 class="title">${t}</h2>${(()=>{const dn=ex.filter(x=>ts.some(s=>s.e===x)).length;return ex.length?`<div class="wprog"><div class="sbp"><i style="width:${dn/ex.length*100}%"></i></div><p class="meta">${dn} of ${ex.length} exercises done today · ${fmt(vol(ts.filter(s=>ex.includes(s.e))))} kg</p></div>`:""})()}
  <div class="card">${rows}</div>${errp()}
  <div class="lbl">Add exercise</div>
  <div class="row"><input id="ex" type="text" maxlength="40" autocomplete="off" placeholder="Search or type a name" value="${qv}"><button class="primary add" data-a="addtyped">Add</button></div>
  <div class="tpls" role="group" aria-label="Muscle group">${chips}</div>
  <div class="tpls" role="group" aria-label="Equipment">${eqs}</div>
  <div class="list" id="sug">${sug(qv,S.mf)}</div>
  <p class="key">Tap a suggestion to add it. Search by name or short names like RDL or OHP. A new name you type is tagged with the selected muscle group.</p>`;
}

function exView(){
  const e=S.sel,inf=info(e),pm=prMap();
  const ts=S.sets.map((s,i)=>({...s,i})).filter(s=>s.d===today&&s.e===e);
  const rows=ts.map((s,n)=>`<div class="set"><b>Set ${n+1}: ${s.r} × ${s.w} kg${(pm[s.i]||[]).map(f=>`<span class="pr">${f}</span>`).join("")}</b><span class="v">${fmt(s.w*s.r)} kg</span><button class="link" data-a="del" data-v="${s.i}" aria-label="Remove set ${n+1}">Remove</button></div>`).join("");
  return `<div class="head"><button class="link blue" data-a="nav" data-v="tpl">‹ ${S.cur}</button></div>
  <h2 class="title">${e}${tagc(e)}</h2>
  <p class="last">${inf.txt}</p>
  <div class="steps">
    <div class="stp"><span class="stl">Weight (kg)</span><div class="stc"><button class="sb" data-a="stp" data-v="w:-2.5" aria-label="Weight minus 2.5">−</button><input id="w" type="number" inputmode="decimal" min="0" step="0.5" value="${inf.w}" aria-label="Weight in kg"><button class="sb" data-a="stp" data-v="w:2.5" aria-label="Weight plus 2.5">+</button></div></div>
    <div class="stp"><span class="stl">Reps</span><div class="stc"><button class="sb" data-a="stp" data-v="r:-1" aria-label="One less rep">−</button><input id="r" type="number" inputmode="numeric" min="1" step="1" value="${inf.r}" aria-label="Reps"><button class="sb" data-a="stp" data-v="r:1" aria-label="One more rep">+</button></div></div>
  </div>
  <button class="primary wide" data-a="add">Add set</button>${errp()}
  <div class="total"><span class="num">${fmt(vol(ts))}</span><span>kg volume today</span></div>
  ${rows?`<div class="card">${rows}</div>`:`<p class="empty">No sets yet today. Set the weight and reps, then tap Add set.</p>`}
  ${(()=>{const L=S.tp[S.cur]||[],i=L.indexOf(e),pv=L[i-1],nx=L[i+1];return i<0?"":`<div class="exnav">${pv?`<button class="chip" data-a="open" data-v="${pv}">‹ ${pv}</button>`:`<span></span>`}${nx?`<button class="chip next" data-a="open" data-v="${nx}">Next: ${nx} ›</button>`:`<button class="chip next" data-a="nav" data-v="tpl">Finish ✓</button>`}</div>`})()}`;
}

let cal=(()=>{const d=new Date();return {y:d.getFullYear(),m:d.getMonth()}})(),selD=today;
const longD=d=>new Date(d+"T00:00:00").toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"});
function dayCard(d,pm){
  const g=S.sets.map((s,i)=>({...s,i})).filter(s=>s.d===d),ex=[...new Set(g.map(s=>s.e))],cnt={};
  ex.forEach(e=>{const t=Object.keys(S.tp).find(k=>S.tp[k].includes(e));if(t)cnt[t]=(cnt[t]||0)+1});
  const top=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0];
  const rows=ex.map(e=>{
    const ss=g.filter(s=>s.e===e);
    const bd=[...new Set(ss.flatMap(s=>pm[s.i]||[]))].map(f=>`<span class="pr">${f}</span>`).join("");
    return `<div class="set"><b>${e}${bd}<br><span class="v">${ss.map(s=>s.r+" × "+s.w).join(", ")} kg</span></b><span class="v">${fmt(vol(ss))} kg</span></div>`;
  }).join("");
  return `<div class="card"><div class="head"><h2>${dl(d)}${d===today?" (today)":""}</h2><span class="delta">${fmt(vol(g))} kg</span></div><p class="meta">${top?top+", ":""}${ex.length} exercise${ex.length>1?"s":""}</p>${rows}</div>`;
}
function histView(){
  const pm=prMap(),has={},sd=streakData(),on=S.set.streakCal;
  S.sets.forEach(s=>{has[s.d]=1});
  const first=new Date(cal.y,cal.m,1),off=(first.getDay()+6)%7,dim=new Date(cal.y,cal.m+1,0).getDate();
  let cells="";
  for(let i=0;i<off;i++)cells+="<span></span>";
  for(let d=1;d<=dim;d++){
    const k=ymd(new Date(cal.y,cal.m,d)),fl=on&&sd.chain.has(k);
    cells+=`<button class="day${k===selD?" sel":""}${k===today?" tod":""}${has[k]?" has":""}${fl?" fire":""}" data-a="day" data-v="${k}" aria-pressed="${k===selD}" aria-label="${longD(k)}${has[k]?", workout logged":""}${fl?", part of your streak":""}">${d}</button>`;
  }
  const ym=ymd(first).slice(0,7),mc=Object.keys(has).filter(k=>k.startsWith(ym)).length;
  const mn=first.toLocaleDateString("en-US",{month:"short"});
  const wd="MTWTFSS".split("").map(x=>`<span>${x}</span>`).join("");
  return `<div class="card hcard"><div class="stats"><div><b>${sd.n}</b><span>Current streak</span></div><div><b>${sd.best}</b><span>Best streak</span></div><div><b>${mc}</b><span>${mn} workout days</span></div></div>
  <div class="head"><button class="link blue" data-a="cm" data-v="-1" aria-label="Previous month">‹</button><h2>${first.toLocaleDateString("en-US",{month:"long",year:"numeric"})}</h2><button class="link blue" data-a="cm" data-v="1" aria-label="Next month">›</button></div>
  <div class="cal cw">${wd}</div><div class="cal">${cells}</div>
  <div class="calfoot"><button class="chip sm" data-a="sw" data-v="streakCal" aria-pressed="${!!on}">Highlight streak</button><button class="link blue" data-a="cm" data-v="0">Today</button></div></div>`
  +(has[selD]?dayCard(selD,pm):`<p class="empty">No workout logged on ${longD(selD)}.</p>`);
}

const PER={d:"Daily",w:"Weekly",m:"Monthly"};
function buckets(){
  const out=[],now=new Date(today+"T00:00:00");
  if(S.pr==="d"){for(let i=13;i>=0;i--){const d=new Date(now);d.setDate(d.getDate()-i);out.push({k:ymd(d),l:String(d.getDate())})}}
  else if(S.pr==="w"){const mon=new Date(now);mon.setDate(mon.getDate()-((mon.getDay()+6)%7));for(let i=7;i>=0;i--){const d=new Date(mon);d.setDate(d.getDate()-i*7);out.push({k:ymd(d),l:dl(ymd(d))})}}
  else{for(let i=5;i>=0;i--){const d=new Date(now.getFullYear(),now.getMonth()-i,1);out.push({k:ymd(d).slice(0,7),l:d.toLocaleDateString("en-US",{month:"short"})})}}
  return out;
}
function bkey(d){
  if(S.pr==="d")return d;
  if(S.pr==="m")return d.slice(0,7);
  const x=new Date(d+"T00:00:00");x.setDate(x.getDate()-((x.getDay()+6)%7));return ymd(x);
}
function volView(){
  const bs=buckets(),idx={};
  bs.forEach((b,i)=>{idx[b.k]=i});
  const ser=bs.map(()=>0),gt={};
  S.sets.forEach(s=>{const i=idx[bkey(s.d)];if(i===undefined)return;const g=grp(s.e),v=s.w*s.r;gt[g]=(gt[g]||0)+v;if(S.pg==="All"||S.pg===g)ser[i]+=v});
  const gs=Object.keys(gt).sort((a,b)=>gt[b]-gt[a]),all=gs.reduce((a,g)=>a+gt[g],0),mx=gt[gs[0]]||1;
  const scale=Math.max(...ser,1)*1.1,n=ser.length,cur=ser[n-1],prev=ser[n-2];
  const u=S.pr==="d"?"day":S.pr==="w"?"week":"month";
  const trend=prev>0?`${cur>=prev?"+":""}${((cur-prev)/prev*100).toFixed(0)}% vs previous ${u}`:"";
  const per=Object.keys(PER).map(k=>`<button class="chip" data-a="per" data-v="${k}" aria-pressed="${k===S.pr}">${PER[k]}</button>`).join("");
  const bars=ser.map((v,i)=>`<div class="bar${i===n-1?" ok":""}"><i style="height:${v/scale*100}%" title="${fmt(v)} kg"></i></div>`).join("");
  const lbls=bs.map((b,i)=>`<span>${b.l}${S.pr==="d"?"":"<br>"+fmt(ser[i])}</span>`).join("");
  const rows=gs.map(g=>`<button class="grow" data-a="pg" data-v="${g}" aria-pressed="${g===S.pg}"><span>${g}</span><span class="gb"><i style="width:${gt[g]/mx*100}%"></i></span><span class="v">${fmt(gt[g])} kg</span></button>`).join("")||`<p class="empty">No sets in this range yet.</p>`;
  const name=S.pg==="All"?"All muscles":S.pg;
  return `<div class="tpls" role="group" aria-label="Period">${per}</div>
  <div class="card"><div class="head"><h2>${name}</h2><span class="delta">${trend}</span></div>
  <p class="meta">Volume per ${u}: ${fmt(ser.reduce((a,b)=>a+b,0))} kg in this range.</p>
  <div class="chart" role="img" aria-label="${PER[S.pr]} volume for ${name}">${bars}</div><div class="lbls${S.pr==="d"?" sm":""}">${lbls}</div>
  <p class="key">The green bar is the current ${u}.</p></div>
  <div class="card"><div class="head"><h2>By muscle group</h2></div>
  <button class="grow" data-a="pg" data-v="All" aria-pressed="${S.pg==="All"}"><span>All muscles</span><span class="gb"><i style="width:100%"></i></span><span class="v">${fmt(all)} kg</span></button>${rows}
  <p class="key">Tap a group to chart it.</p></div><div class="lbl">Workout split</div>`;
}

function mascot(n,sz){
  const eyes=n?`<circle cx="26" cy="44" r="2.8" fill="#1b1b1b"/><circle cx="38" cy="44" r="2.8" fill="#1b1b1b"/>`:`<path d="M23 44h6M35 44h6" stroke="#1b1b1b" stroke-width="2.4" stroke-linecap="round"/>`;
  const mouth=n?`<path d="M27 50q5 5 10 0" stroke="#1b1b1b" stroke-width="2.4" fill="none" stroke-linecap="round"/>`:`<path d="M29 51h6" stroke="#1b1b1b" stroke-width="2.4" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 64 64" width="${sz||56}" height="${sz||56}" aria-hidden="true"><path d="M32 3c4 11 19 16 19 33a19 19 0 0 1-38 0c0-8 4-13 8-17 0 6 3 9 6 9-2-9 0-17 5-25z" fill="${n?"#FF9500":"#B8BEC6"}"/><path d="M32 29c3 6 11 10 11 18a11 11 0 0 1-22 0c0-5 4-9 6-12 0 3 2 5 4 5-1-5-1-8 1-11z" fill="${n?"#FFCC00":"#D5D9DE"}"/>${eyes}${mouth}</svg>`;
}
/* Streak rules
   - Only your training days count. Other days are rest days and never break the streak.
   - Miss a training day: it's frozen (1 freeze per Mon-Sun week) and the streak survives.
   - Miss another training day in the same week: the streak resets to 0.
   - The number counts workout days in the current streak. Today stays open until midnight. */
const DEFDAYS=[0,1,3,4];
const trainDays=()=>Array.isArray(S.set.days)&&S.set.days.length?S.set.days:DEFDAYS;
const wdi=k=>(new Date(k+"T00:00:00").getDay()+6)%7;
const wkKey=k=>{const x=new Date(k+"T00:00:00");x.setDate(x.getDate()-wdi(k));return ymd(x)};
const DNAME=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
function streakData(){
  const have=new Set(S.sets.map(s=>s.d)),ds=[...have].sort(),days=new Set(trainDays());
  const frozen=new Set(),missed=new Set(),used={};
  let n=0,best=0,cur=[],lastFrz="",lastBrk="",hadReset=false,comebacks=0;
  if(ds.length){
    const end=new Date(today+"T00:00:00");
    for(const x=new Date(ds[0]+"T00:00:00");x<=end;x.setDate(x.getDate()+1)){
      const k=ymd(x);
      if(have.has(k)){n++;cur.push(k);if(n>best)best=n;if(n===7&&hadReset)comebacks++;continue}
      if(k===today||!days.has(wdi(k))||!n)continue;
      const w=wkKey(k);
      if(!used[w]){used[w]=k;frozen.add(k);lastFrz=k}
      else{missed.add(k);lastBrk=k;n=0;cur=[];hadReset=true}
    }
  }
  const done=have.has(today),due=days.has(wdi(today))&&!done,freezeLeft=used[wkKey(today)]?0:1;
  const gap=ds.length?Math.round((new Date(today+"T00:00:00")-new Date(ds[ds.length-1]+"T00:00:00"))/864e5):99;
  return {n,best,done,have,chain:new Set(cur),frozen,missed,days,due,freezeLeft,
    frozenNow:!freezeLeft&&n>0,risk:due&&!freezeLeft&&n>0,lastFrz,lastBrk,gap,comebacks};
}
const MILES=[3,7,14,30,60,100,180,365];
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const avatarHTML=()=>S.prof.photo?`<img src="${S.prof.photo}" alt="">`:esc(S.prof.icon);
function paintTop(){
  const nm=S.prof.name;
  const P=progressData(),chip=`<button class="rchip" data-rank style="--rc:${P.rank.c}" aria-label="Rank ${P.label}, ${fmt(P.xp)} XP. Show achievements">${rankBadge(P.rank,16)}${P.label}</button>`;
  topTxt.innerHTML=nm?`<span class="hello">Hello ${chip}</span><h1>${esc(nm)}!</h1>`:`<span class="hello">Welcome to ${chip}</span><h1>Iron Log</h1>`;
  mav.innerHTML=avatarHTML();
}
/* daily volume goal: your own setting, else the typical recent workout, rounded up to 500 kg */
function dailyGoal(){
  const g=parseFloat(S.prof.goal);if(g>0)return g;
  const by={};S.sets.forEach(s=>{if(s.d!==today)by[s.d]=(by[s.d]||0)+s.w*s.r});
  const v=Object.keys(by).sort().slice(-6).map(d=>by[d]).filter(x=>x>0).sort((a,b)=>a-b);
  return v.length?Math.max(500,Math.ceil(v[Math.floor(v.length/2)]/500)*500):5000;
}
const flameIco=(on,sz)=>`<svg class="fico${on?" on":""}" viewBox="0 0 64 64" width="${sz}" height="${sz}" aria-hidden="true"><path d="M32 4c2 8 8 12 13 18 5 6 8 12 8 19a21 21 0 0 1-42 0c0-9 5-16 10-20 0 5 2 8 5 9-1-10 2-19 6-26z" fill="currentColor"/><path d="M32 33c3 5 9 8 9 15a9 9 0 0 1-18 0c0-4 2-7 4-9 0 2 1 4 3 4-1-4 0-7 2-10z" fill="#fff"/></svg>`;
const ckIco='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 12.5l4 4 8-9" fill="none" stroke="var(--stkT)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/* ---------- Ranks & achievements ----------
   XP: +10 per workout day, +1 per set, +15 per PR, +25 per perfect week (every training day done),
   plus streak bonuses (best streak 7: +50, 30: +200, 100: +500). Everything is computed from history. */
const RANKS=[
  {n:"Copper",  x:0,     c:"#D9773F",g:["#FFC9A0","#D9773F","#8A3A14"],f:{shape:"medal", wpn:"sword1"}},
  {n:"Bronze",  x:1500,  c:"#C28A45",g:["#FFE0A8","#C28A45","#6E4518"],f:{shape:"shield",wpn:"sword1",rivets:1}},
  {n:"Iron",    x:4000,  c:"#7E8C9A",g:["#E8EEF3","#8796A5","#36404A"],f:{shape:"hex",   wpn:"axes",rivets:1}},
  {n:"Silver",  x:8000, c:"#A9B6C4",g:["#FFFFFF","#C3CEDA","#6C7887"],f:{shape:"shield",wpn:"swords",wings:1}},
  {n:"Gold",    x:14000, c:"#F2B705",g:["#FFF2A6","#F5C21B","#A66A00"],f:{shape:"shield",wpn:"swords",wings:1,ribbon:1,gem:1}},
  {n:"Platinum",x:21000, c:"#2FB3A4",g:["#D9FFF8","#5ED2C2","#17675E"],f:{shape:"spike", wpn:"hammer",wings:2,ribbon:1,gem:1}},
  {n:"Diamond", x:30000, c:"#7A5CFF",g:["#E7DEFF","#8E6BFF","#3B1FA8"],f:{shape:"gem",   wpn:"trident",wings:2,rays:1,glow:1}},
  {n:"Master",  x:40000, c:"#FF6A1A",g:["#FFE7A8","#FFB020","#8E3A00"],f:{shape:"crest", wpn:"greatswords",wings:2,rays:1,glow:1,flames:1,crown:1,ribbon:1}}
];
const ACH=[
  {id:"fire",i:"🔥",n:"On Fire",d:"Longest streak",t:[7,30,60,100],u:"days"},
  {id:"week",i:"📅",n:"Consistent",d:"Perfect weeks",t:[1,4,12,26],u:"weeks"},
  {id:"kg",i:"🏋️",n:"Heavy Lifter",d:"Total kg lifted",t:[10000,100000,500000,1000000],u:"kg"},
  {id:"pr",i:"🏆",n:"Record Breaker",d:"Personal records",t:[1,10,25,50],u:"PRs"},
  {id:"days",i:"💪",n:"Dedicated",d:"Workout days",t:[10,50,100,250],u:"days"},
  {id:"ex",i:"🧭",n:"Explorer",d:"Different exercises",t:[10,25,50,100],u:"exercises"},
  {id:"back",i:"❄️",n:"Comeback",d:"Back to a 7-day streak after a reset",t:[1,3,5,10],u:"times"}
];
function perfectWeeks(){
  const have=new Set(S.sets.map(s=>s.d)),ds=[...have].sort();if(!ds.length)return 0;
  const tdays=trainDays();let c=0;
  for(const w=new Date(wkKey(ds[0])+"T00:00:00");ymd(w)<=today;w.setDate(w.getDate()+7)){
    const ks=tdays.map(i=>{const d=new Date(w);d.setDate(d.getDate()+i);return ymd(d)});
    if(ks.every(k=>k<=today&&have.has(k)))c++;
  }
  return c;
}
function progressData(){
  const st=streakData(),days=st.have.size,sets=S.sets.length,prs=Object.keys(prMap()).length,pw=perfectWeeks();
  const kg=vol(S.sets),ex=new Set(S.sets.map(s=>s.e)).size;
  const bonus=(st.best>=7?50:0)+(st.best>=30?200:0)+(st.best>=100?500:0);
  const parts=[["Workout days",days*10,`${days} × 10`],["Sets logged",sets,`${sets} × 1`],["Personal records",prs*15,`${prs} × 15`],["Perfect weeks",pw*25,`${pw} × 25`],["Streak bonuses",bonus,`best ${st.best}`]];
  const xp=parts.reduce((a,p)=>a+p[1],0);
  let ri=0;RANKS.forEach((r,i)=>{if(xp>=r.x)ri=i});
  const r=RANKS[ri],nx=RANKS[ri+1];
  let div="",lo=r.x,hi=nx?nx.x:r.x;
  if(nx){const span=(nx.x-r.x)/3,k=Math.min(2,Math.floor((xp-r.x)/span));div=["III","II","I"][k];lo=r.x+span*k;hi=r.x+span*(k+1)}
  const label=r.n+(div?" "+div:""),toNext=nx?Math.ceil(hi-xp):0,pct=nx?Math.min(100,(xp-lo)/(hi-lo)*100):100;
  const nextLabel=!nx?"":div==="I"?nx.n+" III":r.n+" "+(div==="III"?"II":"I");
  const val={fire:st.best,week:pw,kg,pr:prs,days,ex,back:st.comebacks};
  const ach=ACH.map(a=>{const v=val[a.id],tier=a.t.filter(t=>v>=t).length,goal=a.t[Math.min(tier,a.t.length-1)];return {...a,v,tier,goal,max:tier>=a.t.length}});
  return {xp,parts,ri,rank:r,div,label,toNext,pct,nextLabel,ach,st};
}
const stars=t=>"★".repeat(t)+"☆".repeat(4-t);
const short=n=>n>=1e6?(n/1e6).toFixed(n%1e6?1:0)+"M":n>=1e4?Math.round(n/1e3)+"k":fmt(n);
/* rank emblem: original cel-shaded "game league" crest. Thick outlines, lit/shadow halves, specular highlights,
   weapons breaking out of the crest, ornaments that build up rank by rank. */
const SHAPES={
  medal:"M50 14a36 36 0 1 1 0 72a36 36 0 1 1 0-72z",
  shield:"M50 10l34 11v27c0 24-15 37-34 45C31 85 16 72 16 48V21z",
  hex:"M50 8l37 21v42L50 92 13 71V29z",
  spike:"M50 4l9 12 13-8 1 15 12 5v22c0 25-15 38-35 46C30 88 15 75 15 50V28l12-5 1-15 13 8z",
  gem:"M30 10h40l22 24-42 58L8 34z",
  crest:"M50 12c13 0 24 3 34 9v27c0 24-15 37-34 45C31 85 16 72 16 48V21c10-6 21-9 34-9z"
};
function rankBadge(r,sz){
  const i=RANKS.indexOf(r),id="rk"+i,f=r.f,[g0,g1,g2]=r.g,P=SHAPES[f.shape];
  const OUT=`stroke="#14171C" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  const sc=k=>`translate(50 52) scale(${k}) translate(-50 -52)`;
  const defs=`<defs>
    <clipPath id="${id}L"><rect x="-30" y="-30" width="80" height="160"/></clipPath>
    <clipPath id="${id}T"><rect x="-30" y="-30" width="160" height="70"/></clipPath>
    <radialGradient id="${id}g"><stop offset="0" stop-color="${r.c}" stop-opacity=".85"/><stop offset=".6" stop-color="${r.c}" stop-opacity=".25"/><stop offset="1" stop-color="${r.c}" stop-opacity="0"/></radialGradient></defs>`;
  // cel-shaded fill: dark half + lit half (left) + top rim light
  const cel=(d,tr,lit,dark,extra)=>`<path d="${d}" ${tr?`transform="${tr}"`:""} fill="${dark}" ${extra||""}/><path d="${d}" ${tr?`transform="${tr}"`:""} fill="${lit}" clip-path="url(#${id}L)"/>`;
  // ---- weapons ----
  const steelL="#F7FAFC",steelD="#AEB9C5",wood="#7A4A22",woodD="#4E2D12";
  const sword=(x,y,rot,len,w)=>`<g transform="translate(${x} ${y}) rotate(${rot})">
    <path d="M0 ${-len-12}L${w/2} ${-len}V4H${-w/2}V${-len}Z" fill="${steelD}" ${OUT}/>
    <path d="M0 ${-len-12}V4H${-w/2}V${-len}Z" fill="${steelL}"/>
    <path d="M0 ${-len-9}V2" stroke="#7F8B98" stroke-width="1.2"/>
    <rect x="-17" y="4" width="34" height="8" rx="4" fill="${g1}" ${OUT}/><rect x="-15" y="5.5" width="30" height="3" rx="1.5" fill="${g0}"/>
    <rect x="-3.8" y="12" width="7.6" height="15" rx="2" fill="${wood}" ${OUT}/><path d="M-3 16h6M-3 20h6M-3 24h6" stroke="${woodD}" stroke-width="1.4"/>
    <circle cy="31" r="5.4" fill="${g1}" ${OUT}/><circle cx="-1.6" cy="29.4" r="1.8" fill="#fff" opacity=".9"/></g>`;
  const axe=(x,y,rot,flip)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${flip?-1:1} 1)">
    <rect x="-3.2" y="-38" width="6.4" height="72" rx="2.5" fill="${wood}" ${OUT}/><rect x="-3.2" y="-38" width="3" height="72" rx="1.5" fill="#A06A3A"/>
    <path d="M2-36c17-4 27 6 27 20S19 2 2-1z" fill="${steelD}" ${OUT}/><path d="M2-36c10-2 18 2 22 9L2-14z" fill="${steelL}"/>
    <circle cy="-40" r="4" fill="${g1}" ${OUT}/></g>`;
  const hammer=(x,y,rot)=>`<g transform="translate(${x} ${y}) rotate(${rot})">
    <rect x="-3.4" y="-28" width="6.8" height="64" rx="2.5" fill="${wood}" ${OUT}/><rect x="-3.4" y="-28" width="3" height="64" rx="1.5" fill="#A06A3A"/>
    <rect x="-19" y="-44" width="38" height="20" rx="3.5" fill="${steelD}" ${OUT}/><rect x="-19" y="-44" width="19" height="20" rx="3" fill="${steelL}"/>
    <rect x="-21" y="-46" width="8" height="24" rx="2" fill="${g1}" ${OUT}/><rect x="13" y="-46" width="8" height="24" rx="2" fill="${g1}" ${OUT}/></g>`;
  const trident=`<g transform="translate(50 56)">
    <rect x="-3.4" y="-20" width="6.8" height="62" rx="2.5" fill="${g1}" ${OUT}/><rect x="-3.4" y="-20" width="3" height="62" rx="1.5" fill="${g0}"/>
    <path d="M-18-20h36v-6h-36z" fill="${g1}" ${OUT}/>
    <path d="M-18-26v-16l-6 8M18-26v-16l6 8M0-26v-24" fill="none" stroke="#14171C" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M-18-26v-16l-6 8M18-26v-16l6 8M0-26v-24" fill="none" stroke="${steelL}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M0-60l-6 10h12zM-18-50l-5 9h10zM18-50l-5 9h10z" fill="${steelL}" ${OUT}/></g>`;
  const W={
    sword1:sword(50,56,0,44,10),
    axes:axe(50,58,-34,0)+axe(50,58,34,1),
    swords:sword(50,58,-40,46,9)+sword(50,58,40,46,9),
    hammer:sword(50,58,38,44,9)+hammer(50,58,-34),
    trident:trident,
    greatswords:sword(50,60,-38,54,11)+sword(50,60,38,54,11)
  }[f.wpn];
  // ---- ornaments ----
  const feather=(d,k)=>cel(d,"",k?g0:"#FFFFFF",k?g1:"#C9D3DE",OUT);
  const wingOne=w=>w===2
    ?feather("M28 34C14 22 2 24-6 12c0 16 6 24 14 28-9 1-14 5-17 11 12 3 21 0 28-5-7 6-9 11-10 16 11-1 18-7 21-14z",1)+feather("M26 46C16 42 6 44 0 40c4 9 10 13 18 14z",0)
    :feather("M28 38C18 31 9 31 2 24c2 13 8 18 15 21-7 2-10 6-12 10 10 3 17 0 23-5z",1);
  const wings=f.wings?`${wingOne(f.wings)}<g transform="translate(100 0) scale(-1 1)">${wingOne(f.wings)}</g>`:"";
  const rays=f.rays?`<g opacity=".3">${Array.from({length:10},(_,k)=>`<path d="M50 52L${50+62*Math.cos((k*36-6)*Math.PI/180)} ${52+62*Math.sin((k*36-6)*Math.PI/180)}L${50+62*Math.cos((k*36+6)*Math.PI/180)} ${52+62*Math.sin((k*36+6)*Math.PI/180)}Z" fill="${g0}"/>`).join("")}</g>`:"";
  const glow=f.glow?`<circle cx="50" cy="52" r="60" fill="url(#${id}g)"/>`:"";
  const flames=f.flames?cel("M50-12c8 12 20 15 20 30 7-5 11-13 10-21 15 16 16 40 3 58H17C4 37 5 13 20-3c-1 8 3 16 10 21 0-15 12-18 20-30z","","#FFE066","#FF6A1A",OUT):"";
  const ribbon=f.ribbon?`<path d="M14 80h72l-8 10 8 10H14l8-10z" fill="#B3261E" ${OUT}/><path d="M18 81h64v6H18z" fill="#E5483E"/>`:"";
  const rivets=f.rivets?(f.shape==="hex"?[[50,16],[80,33],[80,67],[50,84],[20,67],[20,33]]:[[26,26],[74,26],[30,64],[70,64]]).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.2" fill="${g0}" ${OUT.replace('3"','2"')}/>`).join(""):"";
  const gemDot=f.gem?`<g transform="translate(50 18)"><path d="M-7-2l3-5h8l3 5-7 10z" fill="#3FD0FF" ${OUT.replace('3"','2"')}/><path d="M-7-2h14l-7 10z" fill="#1E88E5"/><circle cx="-2" cy="-3" r="1.4" fill="#fff"/></g>`:"";
  const crown=f.crown?`<g transform="translate(0 -6)">${cel("M30 22l3-18 9 9 8-13 8 13 9-9 3 18z","",g0,g1,OUT)}<circle cx="50" cy="3" r="3" fill="#E53935" ${OUT.replace('3"','1.8"')}/><circle cx="33" cy="6" r="2.4" fill="#3FD0FF" ${OUT.replace('3"','1.6"')}/><circle cx="67" cy="6" r="2.4" fill="#3FD0FF" ${OUT.replace('3"','1.6"')}/></g>`:"";
  // ---- crest body: outlined rim, cel-shaded face, specular ----
  const body=`<path d="${P}" fill="${g2}" ${OUT}/>
    ${cel(P,sc(.82),g0,g1,`stroke="${g2}" stroke-width="2"`)}
    <path d="${P}" transform="${sc(.82)}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="2.4" clip-path="url(#${id}T)"/>
    <path d="${P}" transform="${sc(.95)}" fill="none" stroke="${g0}" stroke-opacity=".8" stroke-width="2" clip-path="url(#${id}T)"/>
    <ellipse cx="34" cy="30" rx="8" ry="3.4" transform="rotate(-35 34 30)" fill="#fff" opacity=".85"/>
    ${f.shape==="gem"?`<path d="M30 10l8 24h24l8-24M8 34h84M38 34l12 58 12-58" fill="none" stroke="${g2}" stroke-width="1.6" opacity=".7"/>`:""}${rivets}`;
  return `<span class="rbadge" style="--rc:${r.c};width:${sz}px;height:${sz}px" aria-hidden="true"><svg viewBox="-14 -18 128 128" width="${sz}" height="${sz}">${defs}
    ${glow}${rays}${flames}${wings}${body}${gemDot}${W}${ribbon}${crown}</svg></span>`;
}
function achHTML(){
  const P=progressData();
  const ladder=`<div class="league"><div class="lrow">${RANKS.map((r,i)=>`<div class="lcol${i<P.ri?" past":i===P.ri?" cur":" lk"}" style="--rc:${r.c}">${rankBadge(r,i===P.ri?66:54)}<div class="lpil" style="height:${44+i*7}px"><b>${r.n}</b><span>${short(r.x)}+ XP</span>${i===P.ri?`<em>${P.div||"MAX"}</em>`:""}</div></div>`).join("")}</div>
    <div class="ldiv"><b>Divisions</b><span class="${P.div==="III"?"on":""}">III</span><span class="${P.div==="II"?"on":""}">II</span><span class="${P.div==="I"?"on":""}">I</span></div></div>`;
  const cards=P.ach.map(a=>`<div class="acard${a.tier?" got":""}"><div class="aic m${a.tier}">${a.i}</div><div class="atx"><b>${a.n}</b><span class="stars" aria-label="${a.tier} of 4 stars">${stars(a.tier)}</span>
    <small>${a.d}</small>${a.max?`<small class="amax">All tiers unlocked</small>`:`<span class="abar"><i style="width:${Math.min(100,a.v/a.goal*100)}%"></i></span><small>${short(a.v)} / ${short(a.goal)} ${a.u}</small>`}</div></div>`).join("");
  const earn=P.parts.map(([l,x,h])=>`<div class="xrow"><span>${l}<small>${h}</small></span><b>${fmt(x)} XP</b></div>`).join("");
  return `<div class="skcard achc">
    <button class="skx" data-sk="close" aria-label="Close">×</button>
    <div class="skhero rhero" style="--rc:${P.rank.c}">
      ${rankBadge(P.rank,96)}
      <div class="rname">${P.label}</div>
      <div class="sklbl">${fmt(P.xp)} XP</div>
      ${P.toNext?`<span class="swbar rbar"><i style="width:${P.pct}%"></i></span><p class="skmsg">${fmt(P.toNext)} XP to <b>${P.nextLabel}</b></p>`:`<p class="skmsg">You reached the top rank. Respect. 👑</p>`}
    </div>
    <div class="skpanel lpanel"><div class="skrow"><b>League ranks</b><span>swipe →</span></div>${ladder}</div>
    <div class="skpanel"><div class="skrow"><b>Achievements</b><span>${P.ach.reduce((a,x)=>a+x.tier,0)} / ${ACH.length*4} ★</span></div><div class="agrid">${cards}</div></div>
    <div class="skpanel"><div class="skrow"><b>Your XP</b><span>${fmt(P.xp)} total</span></div>${earn}
      <p class="key">Earn XP: +10 per workout day, +1 per set, +15 per personal record, +25 for a perfect week (all training days done), and bonuses for 7, 30 and 100-day streaks.</p></div>
    <button class="primary" data-sk="close">Got it</button></div>`;
}
let pendingUnlock=null;
function unlockHTML(u){
  const P=progressData();
  const items=u.ach.map(a=>`<div class="urow"><span class="aic m${a.tier}">${a.i}</span><span><b>${a.n}</b><small>${a.d}</small></span><span class="stars">${stars(a.tier)}</span></div>`).join("");
  return `<div class="skcard cel unl" style="--rc:${P.rank.c}">
    <button class="skx" data-sk="close" aria-label="Close">×</button>
    <div class="skhero rhero">
      ${rankBadge(P.rank,u.rank?120:96)}
      <div class="rname">${u.rank?"Rank up!":u.first?"Achievements unlocked!":"New achievement!"}</div>
      <div class="sklbl">${u.rank?`You’re now <b>${P.label}</b>`:`${P.label} · ${fmt(P.xp)} XP`}</div>
      <p class="skmsg">${u.first?"Your past workouts already earned these. Keep going to unlock the next tiers.":u.rank?"Your hard work is paying off. Keep training to reach the next division.":"Nice work. Check Achievements to see what’s next."}</p>
    </div>
    ${items?`<div class="skpanel">${items}</div>`:""}
    <button class="primary" data-sk="ach">See achievements</button>
    <button class="link blue skmore" data-sk="close">Continue</button></div>`;
}
/* compare with what the user has already seen; queue a celebration for anything new */
function checkUnlocks(){
  const P=progressData(),cur={rank:P.label,ri:P.ri,t:Object.fromEntries(P.ach.map(a=>[a.id,a.tier]))};
  const old=S.set.ach;
  if(!old){S.set.ach=cur;save();const got=P.ach.filter(a=>a.tier);return got.length?{first:true,rank:false,ach:got}:null}
  const newAch=P.ach.filter(a=>a.tier>((old.t||{})[a.id]||0)),rankUp=P.label!==old.rank&&(P.ri>old.ri||(P.ri===old.ri&&["III","II","I"].indexOf(P.div)>["III","II","I"].indexOf(old.rank.split(" ")[1]||"")));
  S.set.ach=cur;save();
  return newAch.length||rankUp?{first:false,rank:rankUp,ach:newAch}:null;
}
function streakWarn(st){
  const recent=k=>k&&k>=wkKey(today);
  if(st.risk)return `<div class="swarn bad" role="alert"><b>Train today or your streak resets.</b> You already used this week’s freeze on ${DNAME[wdi(st.lastFrz)]}.</div>`;
  if(st.frozenNow&&recent(st.lastFrz))return `<div class="swarn frz" role="status"><b>❄️ Streak frozen.</b> You missed ${DNAME[wdi(st.lastFrz)]}. Miss another training day this week and it resets to 0.</div>`;
  if(!st.n&&recent(st.lastBrk))return `<div class="swarn bad" role="status"><b>Streak reset.</b> You missed ${DNAME[wdi(st.lastBrk)]} with no freeze left. Log a set to start again.</div>`;
  return "";
}
function streakCard(){
  const st=streakData(),{n,done}=st,tv=vol(S.sets.filter(s=>s.d===today)),goal=dailyGoal(),pct=Math.min(100,tv/goal*100);
  const days=weekRow(st,false);
  return `<button class="swg" data-a="streak" aria-label="${n} day workout streak. ${fmt(tv)} of ${fmt(goal)} kg today. Show streak details">
    <span class="swl${n?" lit":""}${done?" done":""}">${flameIco(n>0,58)}<b>${n} day${n===1?"":"s"}</b><small>Workout streak</small></span>
    <span class="swr"><span class="swn"><b>${fmt(tv)}</b><small>/ ${fmt(goal)} kg</small></span>
      <span class="swbar${pct>=100?" full":""}"><i style="width:${Math.max(pct,tv?4:0)}%"></i></span>
      <span class="swk">${days}</span></span></button>${streakWarn(st)}`;
}
function streakBox(){
  const {n,gap,done,have}=streakData();
  const m=!n?"Log a workout to light your streak.":done?(n>=30?"Unstoppable. A whole month!":n>=7?"A full week and counting. Keep going!":"Nice work today. Your streak is safe."):gap>=2?"Train today to keep your streak alive!":n>=7?"You’re on fire. Today’s workout keeps it going.":"Today’s workout keeps the streak going.";
  const now=new Date(today+"T00:00:00"),mon=new Date(now);
  mon.setDate(now.getDate()-((now.getDay()+6)%7));
  const dots="MTWTFSS".split("").map((l,i)=>{const d=new Date(mon);d.setDate(mon.getDate()+i);const k=ymd(d);return `<span class="sd${have.has(k)?" on":""}${k===today?" now":""}" title="${k}">${have.has(k)?"✓":l}</span>`}).join("");
  return `<div class="streak" role="group" aria-label="Workout streak" title="One rest day between workouts keeps the streak going.">${mascot(n>0)}<div class="sk"><div><span class="num">${n}</span> <b>day streak</b></div><p>${m}</p><div class="wk">${dots}</div></div></div>`;
}

/* per-exercise progress: a compact sortable list; tap a row to expand its full chart */
let pOpen="";
const PSORT={recent:"Recent",up:"Improving",down:"Needs work",az:"A–Z"};
function pstat(e){
  const ses=sessions(e);
  if(!ses.length)return null;
  const cfg=S.bm[e]||{t:"base"},latest=ses[ses.length-1];
  let bm,lab;
  if(cfg.t==="target"){bm=+cfg.v||0;lab="target"}
  else if(cfg.t==="best"){const p=ses.slice(0,-1);bm=p.length?Math.max(...p.map(x=>x.vol)):latest.vol;lab="best previous session"}
  else{bm=ses[0].vol;lab="baseline (first session)"}
  return {e,ses,cfg,latest,bm,lab,delta:bm?(latest.vol-bm)/bm*100:0};
}
function spark(ses,cls){
  const v=ses.slice(-8).map(x=>x.vol),w=72,h=28,mx=Math.max(...v),mn=Math.min(...v),r=mx-mn||1;
  const pts=v.map((y,i)=>[v.length>1?i/(v.length-1)*(w-4)+2:w/2,h-3-(y-mn)/r*(h-6)]);
  const last=pts[pts.length-1];
  return `<svg class="spk ${cls}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">${pts.length>1?`<polyline points="${pts.map(p=>p.join(",")).join(" ")}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`:""}<circle cx="${last[0]}" cy="${last[1]}" r="3" fill="currentColor"/></svg>`;
}
function pDetail(st){
  const {e,ses,cfg,latest,bm,lab}=st;
  const shown=ses.slice(-8),scale=Math.max(...shown.map(x=>x.vol),bm)*1.1||1;
  const e1=Math.max(...latest.sets.map(s=>s.w*(1+s.r/30)));
  const bars=shown.map(x=>`<div class="bar${x.vol>=bm?" ok":""}"><i style="height:${x.vol/scale*100}%"></i></div>`).join("");
  const lbls=shown.map(x=>`<span>${dl(x.d)}<br>${fmt(x.vol)}</span>`).join("");
  const line=bm?`<div class="bm" style="bottom:${bm/scale*100}%"></div>`:"";
  const sel=t=>cfg.t===t?" selected":"";
  return `<div class="pdet">
      <p class="meta">Latest session ${fmt(latest.vol)} kg vs ${lab} ${fmt(bm)} kg. Estimated 1RM ${fmt(e1)} kg. ${ses.length} session${ses.length>1?"s":""} logged.</p>
      <div class="chart" role="img" aria-label="Volume per session for ${e}, dashed line is the benchmark">${bars}${line}</div>
      <div class="lbls">${lbls}</div>
      <p class="key">Bars show kg volume per session. Green bars meet the benchmark. Dashed line is the benchmark.</p>
      <div class="cfg">
        <label>Benchmark<select data-bm="${e}"><option value="base"${sel("base")}>Baseline (first session)</option><option value="best"${sel("best")}>Best previous session</option><option value="target"${sel("target")}>Target volume</option></select></label>
        ${cfg.t==="target"?`<label>Target (kg)<input type="number" inputmode="numeric" min="0" data-bmv="${e}" value="${cfg.v||""}"></label>`:""}
      </div></div>`;
}
/* Progress search: filters the per-exercise list as you type (searches every exercise you've logged) */
let pq="";
const pmatch=(e,q)=>(e+" "+(ALIAS[e]||"")+" "+grp(e)).toLowerCase().includes(q);
function progRows(){
  const q=pq.trim().toLowerCase(),mf=S.pmf||"All",eq=S.peq||"All",filt=mf!=="All"||eq!=="All";
  const base=(q||filt)&&S.pt==="All"?[...new Set([...exAll(),...S.sets.map(z=>z.e)])]:(S.pt!=="All"&&S.tp[S.pt]?S.tp[S.pt]:exAll());
  const list=base.filter(e=>(!q||pmatch(e,q))&&(mf==="All"||grp(e)===mf)&&(eq==="All"||(EQ[e]||"O")===eq));
  const stats=[],none=[];
  list.forEach(e=>{const st=pstat(e);st?stats.push(st):none.push(e)});
  const srt=S.ps||"recent";
  stats.sort(srt==="az"?(a,b)=>a.e.localeCompare(b.e)
    :srt==="up"?(a,b)=>b.delta-a.delta
    :srt==="down"?(a,b)=>a.delta-b.delta
    :(a,b)=>a.latest.d<b.latest.d?1:a.latest.d>b.latest.d?-1:a.e.localeCompare(b.e));
  const above=stats.filter(st=>st.bm&&st.delta>=0).length,below=stats.filter(st=>st.bm&&st.delta<0).length;
  const hl=e=>{if(!q)return e;const i=e.toLowerCase().indexOf(q);return i<0?e:`${e.slice(0,i)}<mark>${e.slice(i,i+q.length)}</mark>${e.slice(i+q.length)}`};
  const rows=stats.map(st=>{
    const {e,latest,bm,delta}=st,open=pOpen===e,cls=!bm?"":delta>=0?"up":"down";
    const badge=bm?`<span class="pd ${cls}">${delta>=0?"+":""}${delta.toFixed(0)}%</span>`:`<span class="pd">–</span>`;
    return `<div class="pitem${open?" open":""}"><button class="prow" data-a="pex" data-v="${e}" aria-expanded="${open}">
      <span class="pn"><b>${hl(e)}</b><span class="v">${dl(latest.d)} · ${fmt(latest.vol)} kg</span></span>
      ${spark(st.ses,cls)}${badge}<span class="chev" aria-hidden="true">›</span></button>${open?pDetail(st):""}</div>`;
  }).join("");
  const sorts=Object.keys(PSORT).map(k=>`<button class="chip sm" data-a="psort" data-v="${k}" aria-pressed="${k===srt}">${PSORT[k]}</button>`).join("");
  const fl=[q?`“${esc(pq.trim())}”`:"",mf!=="All"?mf:"",eq!=="All"?EQN[eq]:""].filter(Boolean).join(" · ");
  const sum=(q||filt)?`<p class="meta psum">${stats.length} result${stats.length===1?"":"s"} for ${fl}${none.length?` · ${none.length} not logged yet`:""}${filt?` · <button class="link blue pclr" data-a="pfclr">Clear filters</button>`:""}</p>`
    :stats.length?`<p class="meta psum"><span class="up">${above} above</span> · <span class="down">${below} below</span> benchmark${none.length?` · ${none.length} not logged`:""}</p>`:"";
  const rest=none.length?`<details class="pnone"${q||filt?" open":""}><summary>Not logged yet (${none.length})</summary><p class="v">${none.join(", ")}</p></details>`:"";
  const empty=(q||filt)?`<p class="empty">No logged exercise matches ${fl}.</p>`:`<p class="empty">Log a set to start tracking your exercises.</p>`;
  return `${sum}<div class="tpls psort" role="group" aria-label="Sort exercises">${sorts}</div>
  ${rows||(none.length&&(q||filt)?"":empty)}${rest}
  ${stats.length?`<p class="key">Tap an exercise to see its chart and benchmark.</p>`:""}`;
}
function progCards(){
  const pts=["All",...Object.keys(S.tp)].map(t=>`<button class="chip" data-a="ptpl" data-v="${t}" aria-pressed="${t===S.pt}">${t}</button>`).join("");
  return `<div class="tpls" role="group" aria-label="Workout">${pts}</div>
  <div class="card plist"><div class="head"><h2>Exercises</h2></div>
  <div class="psearch"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M15.5 15.5L20 20" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>
    <input id="psq" type="search" inputmode="search" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Search exercises" value="${esc(pq)}" aria-label="Search exercises">
    ${pq?`<button class="psx" data-a="pqclr" aria-label="Clear search">×</button>`:""}</div>
  <div class="tpls pfil" role="group" aria-label="Muscle group">${["All",...Object.keys(LIB),"Other"].map(g=>`<button class="chip sm" data-a="pmf" data-v="${g}" aria-pressed="${g===(S.pmf||"All")}">${g==="All"?"All muscles":g}</button>`).join("")}</div>
  <div class="tpls pfil" role="group" aria-label="Equipment">${["All",...Object.keys(EQN)].map(k=>`<button class="chip sm" data-a="peq" data-v="${k}" aria-pressed="${k===(S.peq||"All")}">${k==="All"?"Any equipment":EQN[k]}</button>`).join("")}</div>
  <div id="prows">${progRows()}</div></div>`;
}

function progView(){return volView()+progCards()}

const ICONS=["💪","🏋️","🔥","🦾","🏃","🧘","⚡","🐯"];
const MEAS=[["neck","Neck"],["shoulders","Shoulders"],["chest","Chest"],["waist","Waist"],["hips","Hips"],["armR","Arm (R)"],["armL","Arm (L)"],["thighR","Thigh (R)"],["thighL","Thigh (L)"],["calfR","Calf (R)"],["calfL","Calf (L)"]];
/* native iOS shell: window.webkit.messageHandlers.ironlog is injected by the Swift app (Face ID, share sheet, haptics) */
const NATIVE=!!(window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.ironlog);
const nat=(cmd,arg)=>window.webkit.messageHandlers.ironlog.postMessage({cmd:cmd,arg:arg||""});
let rc=null,rsOpen=false,drawerOpen=false,locked=false,toastT=0,bt=0,ac=null,hx=null;
try{locked=!!localStorage.getItem("ironlog-pk")}catch(e){}
const pkOn=()=>{try{return !!localStorage.getItem("ironlog-pk")}catch(e){return false}};
const pkOk=()=>NATIVE||!!(window.PublicKeyCredential&&navigator.credentials);
const stamp=t=>new Date(t).toLocaleString("en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"});
function blank(tab){return {sets:[],tp:JSON.parse(JSON.stringify(DEF)),cg:{},nav:"home",cur:"Push A",sel:"",mf:"All",eq:"All",pt:"All",bm:{},tab:tab||"log"}}

function toast(t){
  let e=$("#toast");
  if(!e){e=document.createElement("div");e.id="toast";e.setAttribute("role","status");document.body.appendChild(e)}
  e.textContent=t;e.className="toast show";
  clearTimeout(toastT);toastT=setTimeout(()=>{e.className="toast"},3200);
}
function tick(f){
  const st=S.set||{};
  if(st.haptic){
    try{
      if(NATIVE)nat("haptic",f>900?"medium":"light").catch(()=>{});
      else if(navigator.vibrate)navigator.vibrate(f>900?[12,40,12]:12);
      else{
        if(!hx){hx=document.createElement("label");hx.setAttribute("aria-hidden","true");hx.style.cssText="position:fixed;left:-99px;top:0;opacity:0;pointer-events:none";hx.innerHTML='<input type="checkbox" switch tabindex="-1">';document.body.appendChild(hx)}
        hx.click();
      }
    }catch(e){}
  }
  if(st.sound){
    try{
      ac=ac||new (window.AudioContext||window.webkitAudioContext)();
      const o=ac.createOscillator(),g=ac.createGain();
      o.frequency.value=f||700;o.connect(g);g.connect(ac.destination);
      g.gain.setValueAtTime(.06,ac.currentTime);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+.05);
      o.start();o.stop(ac.currentTime+.06);
    }catch(e){}
  }
}

/* backup: export / import a JSON file (share sheet on iPhone) */
let stored=null;
if(NATIVE)stored=true;
else if(navigator.storage&&navigator.storage.persist){navigator.storage.persist().then(v=>{stored=v;if(drawerOpen)render()}).catch(()=>{})}
async function exportBackup(){
  const json=JSON.stringify(S,null,1),name="iron-log-backup-"+today+".json";
  if(NATIVE){const r=await nat("share",JSON.stringify({name:name,json:json}));if(r==="shared"){S.set.lastBk=Date.now();persist()}return r}
  try{
    const f=new File([json],name,{type:"application/json"});
    if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:"Iron Log backup"});S.set.lastBk=Date.now();persist();return "shared"}
  }catch(e){if(e&&e.name==="AbortError")return "cancel"}
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([json],{type:"application/json"}));a.download=name;
  document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);
  S.set.lastBk=Date.now();persist();return "downloaded";
}
function save(){persist()}

/* passkey lock: a device-level gate, no server involved */
const b2s=b=>btoa(String.fromCharCode(...new Uint8Array(b)));
const s2b=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const rnd=n=>crypto.getRandomValues(new Uint8Array(n));
async function pkCreate(){
  if(NATIVE){await nat("auth","Turn on the Face ID lock for Iron Log");localStorage.setItem("ironlog-pk","native");return}
  const c=await navigator.credentials.create({publicKey:{challenge:rnd(32),rp:{name:"Iron Log"},user:{id:rnd(16),name:"iron-log",displayName:S.prof.name||"Iron Log"},pubKeyCredParams:[{type:"public-key",alg:-7},{type:"public-key",alg:-257}],authenticatorSelection:{authenticatorAttachment:"platform",userVerification:"required",residentKey:"preferred"},timeout:60000}});
  localStorage.setItem("ironlog-pk",b2s(c.rawId));
}
async function pkAsk(){
  if(NATIVE){await nat("auth","Unlock Iron Log");return}
  await navigator.credentials.get({publicKey:{challenge:rnd(32),allowCredentials:[{type:"public-key",id:s2b(localStorage.getItem("ironlog-pk")),transports:["internal"]}],userVerification:"required",timeout:60000}});
}
function lockView(){
  return `<div class="lock">${mascot(0,72)}<h1>Iron Log</h1><p class="sub">Locked. Use ${NATIVE?"Face ID":"your passkey"} to continue.</p><button class="primary" data-a="unlock">Unlock with ${NATIVE?"Face ID":"passkey"}</button><button class="link" data-a="erase">${cd==="erase"?"Tap again to erase all data and remove the lock":"Can’t unlock? Erase data"}</button></div>`;
}

function setView(){
  const p=S.prof,st=S.set;
  const standalone=NATIVE||(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true;
  const sw=(k,l,sub)=>`<div class="srow"><div><b>${l}</b>${sub?`<br><span class="v">${sub}</span>`:""}</div><button class="sw" role="switch" aria-checked="${!!st[k]}" aria-label="${l}" data-a="sw" data-v="${k}"><i></i></button></div>`;
  const gOpts=["","Male","Female","Non-binary","Prefer not to say"].map(g=>`<option value="${g}"${p.gender===g?" selected":""}>${g||"Select"}</option>`).join("");
  const icons=ICONS.map(i=>`<button class="ico" data-a="icon" data-v="${i}" aria-pressed="${i===p.icon}" aria-label="Icon ${i}">${i}</button>`).join("");
  const latest=MEAS.map(([k,l])=>{
    const e=S.meas.filter(m=>m[k]>0).sort((a,b)=>a.d<b.d?-1:1),a=e[e.length-1],b=e[e.length-2];
    if(!a)return "";
    const dd=b?Math.round((a[k]-b[k])*10)/10:null;
    return `<div class="set"><b>${l}</b><span class="v">${a[k]} cm${dd===null?"":` (${dd>0?"+":""}${dd})`}</span></div>`;
  }).join("");
  const ents=S.meas.map((m,i)=>({m,i})).sort((a,b)=>a.m.d<b.m.d?1:-1).slice(0,6).map(({m,i})=>`<div class="set"><b>${dl(m.d)}</b><span class="v">${MEAS.filter(([k])=>m[k]>0).length} measured</span><button class="link" data-a="mdel" data-v="${i}" aria-label="Remove entry from ${dl(m.d)}">Remove</button></div>`).join("");
  const rcCard=rc?`<div class="warn"><b>Replace data on this device?</b><p class="meta">${rc.label}. Your current data will be overwritten.</p><div class="btns"><button class="chip" data-a="rcgo">Replace data</button><button class="chip" data-a="rcno">Cancel</button></div></div>`:"";
  return `<div class="head"><h2 class="title">Settings</h2><button class="link blue" data-a="close">Done</button></div>
  <div class="card"><div class="prof"><div class="avatar" aria-hidden="true">${avatarHTML()}</div><input data-pf="name" value="${esc(p.name)}" placeholder="Your name" maxlength="30" aria-label="Name"></div>
    <div class="btns pbtns"><label class="chip filechip">${p.photo?"Change photo":"Choose photo"}<input id="pp" type="file" accept="image/*" hidden></label>${p.photo?`<button class="chip" data-a="pprm">Remove photo</button>`:""}</div>
    <div class="icons" role="group" aria-label="Profile icon">${icons}</div>
    <div class="grid2"><label>Age<input data-pf="age" type="number" inputmode="numeric" min="10" max="100" value="${p.age}"></label><label>Gender<select data-pf="gender">${gOpts}</select></label>
    <label>Height (cm)<input data-pf="height" type="number" inputmode="decimal" min="0" value="${p.height}"></label><label>Weight (kg)<input data-pf="weight" type="number" inputmode="decimal" min="0" step="0.1" value="${p.weight}"></label></div></div>
  <div class="card"><h2>Body measurements</h2><p class="meta">In centimetres. Fill in what you measured today.</p>
    <div class="grid2">${MEAS.map(([k,l])=>`<label>${l}<input id="m_${k}" type="number" inputmode="decimal" min="0" step="0.1"></label>`).join("")}</div>
    <button class="primary" data-a="msave" style="margin-top:12px">Save today’s measurements</button>
    ${latest?`<div class="lbl">Latest (change since previous)</div>${latest}`:""}
    ${ents?`<div class="lbl">Entries</div>${ents}`:""}</div>
  <div class="card"><h2>Backup</h2><p class="meta">Your data is stored on this device. Export a backup file to keep it safe or move it to another phone.</p>${rcCard}
    <div class="btns"><button class="chip" data-a="export">Export backup</button><label class="chip filechip">Import backup<input id="rf" type="file" accept=".json,application/json" hidden></label></div>
    <p class="key">${st.lastBk?"Last backup file: "+stamp(st.lastBk)+".":"No backup file yet."}${stored===true?" Storage is protected from automatic clearing.":stored===false?" Export a backup now and then, since the browser can clear stored data.":""}</p></div>
  ${standalone?"":`<div class="card"><h2>Install</h2><p class="meta">In Safari, tap Share, then Add to Home Screen, to use Iron Log like a normal app, even offline.</p></div>`}
  <div class="card"><h2>Appearance</h2><div class="tpls" role="group" aria-label="Theme">${[["light","Light"],["dark","Dark"],["system","System"]].map(([k,l])=>`<button class="chip" data-a="theme" data-v="${k}" aria-pressed="${(st.theme||"light")===k}">${l}</button>`).join("")}</div>
    <label class="glabel">Daily volume goal (kg)<input data-pf="goal" type="number" inputmode="numeric" min="0" step="500" value="${p.goal||""}" placeholder="Auto: ${fmt(dailyGoal())}"></label></div>
  <div class="card"><h2>Feedback</h2>${sw("haptic","Haptics","A small tap when you press buttons and tabs.")}${sw("sound","Click sounds","A soft click. Silent mode mutes it on iPhone.")}</div>
  <div class="card"><h2>Security</h2><div class="srow"><div><b>${NATIVE?"Face ID lock":"Passkey lock"}</b><br><span class="v">Ask for Face ID, Touch ID or your device passcode when the app opens. Works on this device only.</span></div><button class="sw" role="switch" aria-checked="${pkOn()}" aria-label="Passkey lock" data-a="${pkOn()?"pkoff":"pkon"}"><i></i></button></div>${pkOk()?"":`<p class="key">Passkeys aren’t supported in this browser view.</p>`}</div>
  <div class="card"><h2>Data</h2>
    <div class="srow"><div><b>Load sample data</b><br><span class="v">Replaces your data with the demo split and two weeks of sessions.</span></div><button class="link blue" data-a="sample">${cd==="sample"?"Tap to confirm":"Load"}</button></div>
    <div class="srow"><div><b>Reset all data</b><br><span class="v">Deletes workouts, measurements and profile on this device.</span></div><button class="link" data-a="rs">${rsOpen?"Cancel":"Reset"}</button></div>
    ${rsOpen?`<div class="warn"><p class="meta">This can’t be undone. Backup files you exported and the passkey lock are not affected. Type RESET to confirm.</p><div class="row"><input id="rsi" type="text" autocapitalize="characters" autocomplete="off" placeholder="RESET"><button class="primary add danger" data-a="rsgo">Delete</button></div></div>`:""}</div>`;
}

const drawer=$("#drawer"),dbody=$("#dbody"),scrim=$("#scrim"),menu=$("#menu"),mav=$("#mav"),wrapEl=$(".wrap"),topTxt=$(".top>div");
function paintDrawer(){const st=drawer.scrollTop;dbody.innerHTML=setView();drawer.scrollTop=st}
function openDrawer(){
  if(locked)return;
  drawerOpen=true;paintDrawer();
  drawer.classList.add("open");scrim.classList.add("open");
  drawer.setAttribute("aria-hidden","false");menu.setAttribute("aria-expanded","true");
  wrapEl.inert=true;document.body.style.overflow="hidden";
  const c=drawer.querySelector("[data-a=close]");if(c)c.focus();
}
function closeDrawer(){
  if(!drawerOpen)return;
  drawerOpen=false;rc=null;rsOpen=false;
  drawer.classList.remove("open");scrim.classList.remove("open");
  drawer.setAttribute("aria-hidden","true");menu.setAttribute("aria-expanded","false");
  wrapEl.inert=false;document.body.style.overflow="";menu.focus();
}
menu.addEventListener("click",()=>{tick(600);openDrawer()});
scrim.addEventListener("click",()=>{tick(600);closeDrawer()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeDrawer()});
let tx=0;
drawer.addEventListener("touchstart",e=>{tx=e.touches[0].clientX},{passive:true});
drawer.addEventListener("touchend",e=>{if(tx-e.changedTouches[0].clientX>70)closeDrawer()},{passive:true});

function applyTheme(){
  const t=(S.set&&S.set.theme)||"light",r=document.documentElement;
  if(t==="system")delete r.dataset.theme;else r.dataset.theme=t;
  if(NATIVE)nat("theme",t).catch(()=>{});
}
function render(){
  applyTheme();
  paintTop();
  if(locked){closeDrawer();menu.hidden=true;sbtn.hidden=true;app.innerHTML=lockView();msg="";note="";return}
  menu.hidden=false;sbtn.hidden=false;paintStreakBtn();
  const tabs=[["log","Workouts"],["hist","History"],["prog","Progress"]].map(([k,n])=>`<button class="tab" role="tab" data-a="tab" data-v="${k}" aria-selected="${S.tab===k}">${n}</button>`).join("");
  const v=S.tab==="hist"?histView():S.tab==="prog"?progView():(S.nav==="ex"?exView():S.nav==="tpl"?tplView():homeView());
  app.innerHTML=`<div class="tabs" role="tablist">${tabs}</div>`+v;
  if(drawerOpen)paintDrawer();
  msg="";note="";
}

function doAsync(a){
  if(a==="export"){exportBackup().then(r=>{if(r==="shared")toast("Backup shared");else if(r==="downloaded")toast("Backup file downloaded");render()}).catch(()=>toast("Couldn’t create the backup file."));return true}
  if(a==="pkon"){pkCreate().then(()=>{toast("Passkey lock is on");render()}).catch(()=>toast("Couldn’t create a passkey in this view."));return true}
  if(a==="pkoff"){pkAsk().then(()=>{try{localStorage.removeItem("ironlog-pk")}catch(e){}toast("Passkey lock is off");render()}).catch(()=>toast("Couldn’t verify, so the lock stays on."));return true}
  if(a==="unlock"){pkAsk().then(()=>{locked=false;render()}).catch(()=>toast("Couldn’t verify your passkey. Try again."));return true}
  return false;
}

const onClick=ev=>{
  const b=ev.target.closest("[data-a]");if(!b)return;
  const a=b.dataset.a,v=b.dataset.v,T=S.tp[S.cur]||[];
  tick(a==="add"?700:600);
  if(!["dx","dt","sample","erase"].includes(a))cd="";
  if(doAsync(a))return;
  if(a==="streak"){openSheet(false);return}
  if(a==="stp"){
    const [k,d]=v.split(":"),inp=$("#"+k);if(!inp)return;
    const cur=parseFloat(inp.value)||0,nv=Math.max(k==="r"?1:0,Math.round((cur+parseFloat(d))*10)/10);
    inp.value=nv;return;
  }
  if(a==="tab"){if(S.tab!==v)window.scrollTo(0,0);S.tab=v;rc=null;rsOpen=false}
  else if(a==="close")closeDrawer();
  else if(a==="nav"){S.nav=v;edit=false;qv="";window.scrollTo(0,0)}
  else if(a==="opentpl"){S.cur=v;S.nav="tpl";S.mf="All";S.eq="All";qv="";window.scrollTo(0,0)}
  else if(a==="open"){S.sel=v;S.nav="ex";window.scrollTo(0,0)}
  else if(a==="edit")edit=!edit;
  else if(a==="mf")S.mf=v;
  else if(a==="eq")S.eq=v;
  else if(a==="pick"){T.push(v);qv=""}
  else if(a==="addtyped"){
    const n=canon($("#ex").value);
    if(!n)msg="Type an exercise name.";
    else if(T.includes(n))msg="That exercise is already in this workout.";
    else{T.push(n);if(!GRP[n]&&!S.cg[n])S.cg[n]=S.mf==="All"?"Other":S.mf;qv=""}
  }
  else if(a==="dx"){if(cd===v){S.tp[S.cur]=T.filter(x=>x!==v);cd=""}else cd=v}
  else if(a==="dt"){if(cd===v){delete S.tp[v];cd="";if(S.cur===v)S.nav="home";if(S.pt===v)S.pt="All"}else cd=v}
  else if(a==="nt"){
    const n=clean($("#nt").value);
    if(!n)msg="Type a workout name.";
    else if(Object.keys(S.tp).some(k=>k.toLowerCase()===n.toLowerCase()))msg="That workout already exists.";
    else S.tp[n]=[];
  }
  else if(a==="del")S.sets.splice(+v,1);
  else if(a==="ptpl")S.pt=v;
  else if(a==="pex")pOpen=pOpen===v?"":v;
  else if(a==="psort")S.ps=v;
  else if(a==="pqclr"){pq="";pOpen=""}
  else if(a==="pmf"){S.pmf=v;pOpen=""}
  else if(a==="peq"){S.peq=v;pOpen=""}
  else if(a==="pfclr"){S.pmf="All";S.peq="All";pOpen=""}
  else if(a==="day")selD=v;
  else if(a==="cm"){
    if(v==="0"){const d=new Date();cal={y:d.getFullYear(),m:d.getMonth()};selD=today}
    else{const d=new Date(cal.y,cal.m+(+v),1);cal={y:d.getFullYear(),m:d.getMonth()}}
  }
  else if(a==="per")S.pr=v;
  else if(a==="pg")S.pg=v;
  else if(a==="icon")S.prof.icon=v;
  else if(a==="theme")S.set.theme=v;
  else if(a==="pprm")delete S.prof.photo;
  else if(a==="sw"){
    S.set[v]=!S.set[v];
  }
  else if(a==="msave"){
    const e={};
    MEAS.forEach(([k])=>{const x=parseFloat($("#m_"+k).value);if(x>0)e[k]=x});
    if(!Object.keys(e).length){toast("Enter at least one measurement.");return}
    const t=S.meas.find(m=>m.d===today);
    if(t)Object.assign(t,e);else S.meas.push({d:today,...e});
    toast("Measurements saved");
  }
  else if(a==="mdel")S.meas.splice(+v,1);
  else if(a==="rcgo"&&rc){S=norm(rc.o);rc=null;toast("Data restored")}
  else if(a==="rcno")rc=null;
  else if(a==="rs")rsOpen=!rsOpen;
  else if(a==="rsgo"){
    if(clean($("#rsi").value).toUpperCase()==="RESET"){S=norm(blank("log"));rsOpen=false;toast("All data was reset")}
    else{toast("Type RESET to confirm.");return}
  }
  else if(a==="sample"){if(cd==="sample"){S=norm(fresh());cd="";toast("Sample data loaded")}else cd="sample"}
  else if(a==="erase"){
    if(cd==="erase"){S=norm(blank("log"));persist();try{localStorage.removeItem("ironlog-pk")}catch(e){}locked=false;cd=""}
    else cd="erase";
  }
  else if(a==="add"){
    const x=$("#w").value,y=$("#r").value,w=parseFloat(x),r=parseInt(y,10);
    if(!(w>=0)||!(r>0)){msg="Enter a weight (0 for bodyweight) and the number of reps.";render();$("#w").value=x;$("#r").value=y;return}
    const firstToday=!S.sets.some(z=>z.d===today);
    S.sets.push({d:today,e:S.sel,w,r});
    if(firstToday)celebrate=true;
    const pf=prMap()[S.sets.length-1];
    if(pf){note=`New personal record on ${S.sel}: ${pf.join(" and ")}.`;tick(1320)}
  }
  save();render();
};
app.addEventListener("click",onClick);dbody.addEventListener("click",onClick);

const onInput=ev=>{
  const t=ev.target;
  if(t.id==="ex"){qv=t.value;const s=$("#sug");if(s)s.innerHTML=sug(qv,S.mf)}
  if(t.id==="psq"){
    pq=t.value;const r=$("#prows");if(r)r.innerHTML=progRows();
    const box=t.parentNode;let x=box.querySelector(".psx");
    if(pq&&!x){box.insertAdjacentHTML("beforeend",'<button class="psx" data-a="pqclr" aria-label="Clear search">×</button>')}
    else if(!pq&&x)x.remove();
  }
};
app.addEventListener("input",onInput);

const onChange=ev=>{
  const t=ev.target;
  if(t.dataset.pf){
    const k=t.dataset.pf,n=parseFloat(t.value);
    S.prof[k]=k==="name"?clean(t.value).slice(0,30):k==="gender"?t.value:(n>0?n:"");
    save();if(k==="name")paintTop();return;
  }
  if(t.id==="pp"){
    const f=t.files[0];if(!f)return;
    const url=URL.createObjectURL(f),img=new Image();
    img.onload=()=>{
      const z=192,c=document.createElement("canvas"),m=Math.min(img.naturalWidth,img.naturalHeight);
      c.width=c.height=z;
      c.getContext("2d").drawImage(img,(img.naturalWidth-m)/2,(img.naturalHeight-m)/2,m,m,0,0,z,z);
      URL.revokeObjectURL(url);
      S.prof.photo=c.toDataURL("image/jpeg",.85);save();render();toast("Profile photo updated");
    };
    img.onerror=()=>{URL.revokeObjectURL(url);toast("Couldn’t open that image.")};
    img.src=url;t.value="";return;
  }
  if(t.id==="rf"){
    const f=t.files[0];if(!f)return;
    const r=new FileReader();
    r.onload=()=>{try{const o=JSON.parse(r.result);if(!o||!Array.isArray(o.sets))throw 0;rc={o,label:"Backup file “"+clean(f.name)+"” ("+o.sets.length+" sets)"};render()}catch(e){toast("That file isn’t an Iron Log backup.")}};
    r.readAsText(f);return;
  }
  if(t.dataset.rent){
    const o=t.dataset.rent,n=clean(t.value);
    if(!n||n===o){render();return}
    if(Object.keys(S.tp).some(k=>k!==o&&k.toLowerCase()===n.toLowerCase())){msg="That name is already used.";render();return}
    const nt={};Object.keys(S.tp).forEach(k=>{nt[k===o?n:k]=S.tp[k]});S.tp=nt;
    if(S.cur===o)S.cur=n;
    if(S.pt===o)S.pt=n;
    save();render();return;
  }
  if(t.dataset.ren){
    const o=t.dataset.ren,n=clean(t.value);
    if(!n||n===o){render();return}
    if(pool().some(x=>x!==o&&x.toLowerCase()===n.toLowerCase())){msg="That name is already used.";render();return}
    Object.keys(S.tp).forEach(k=>{S.tp[k]=S.tp[k].map(x=>x===o?n:x)});
    S.sets.forEach(s=>{if(s.e===o)s.e=n});
    if(S.bm[o]){S.bm[n]=S.bm[o];delete S.bm[o]}
    if(S.cg[o]){S.cg[n]=S.cg[o];delete S.cg[o]}
    if(S.sel===o)S.sel=n;
    save();render();return;
  }
  if(t.dataset.bm){S.bm[t.dataset.bm]={t:t.value,v:(S.bm[t.dataset.bm]||{}).v};save();render()}
  else if(t.dataset.bmv){S.bm[t.dataset.bmv]={t:"target",v:parseFloat(t.value)||0};save();render()}
};
app.addEventListener("change",onChange);dbody.addEventListener("change",onChange);

/* ---------- Streak: flame badge in the top bar, streak sheet, daily celebration ---------- */
let celebrate=false,sheetOpen=false;
const sbtn=document.createElement("button");
sbtn.id="sbtn";sbtn.className="sbtn";sbtn.setAttribute("aria-haspopup","dialog");
$(".top").insertBefore(sbtn,menu);
const sheet=document.createElement("div");
sheet.id="sheet";sheet.className="sheet";sheet.setAttribute("role","dialog");sheet.setAttribute("aria-modal","true");sheet.setAttribute("aria-hidden","true");
document.body.appendChild(sheet);
function paintStreakBtn(){
  const st=streakData(),{n,done}=st;
  sbtn.className="sbtn"+(done?" lit":"")+(st.frozenNow&&!done?" frz":"")+(st.risk?" risk":"");
  sbtn.innerHTML=`${st.frozenNow&&!done?`<span class="snow">${snowIco}</span>`:flameIco(done,24)}<span>${n}</span>`;
  sbtn.setAttribute("aria-label",`${n} day streak${done?", trained today":st.frozenNow?", frozen this week":""}${st.risk?", train today or it resets":""}. Show streak`);
}
const snowIco='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 2v20M4 7l16 10M20 7L4 17M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const xIco='<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>';
function weekRow(st,anim){
  const now=new Date(today+"T00:00:00"),mon=new Date(now);mon.setDate(now.getDate()-wdi(today));
  return ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((l,i)=>{
    const d=new Date(mon);d.setDate(mon.getDate()+i);const k=ymd(d);
    const on=st.have.has(k),fz=st.frozen.has(k),ms=st.missed.has(k),rest=!st.days.has(i);
    const cls=on?" on":fz?" frz":ms?" miss":rest?" rest":"";
    const lab=on?"trained":fz?"missed, frozen":ms?"missed, streak reset":rest?"rest day":k>today?"training day":k===today?"training day today":"training day";
    return `<span class="swd${cls}${k===today?" now":""}${k>today?" fut":""}${k===today&&anim?" anim":""}" title="${DNAME[i]}: ${lab}"><i>${on?ckIco:fz?snowIco:ms?xIco:""}</i>${l}</span>`;
  }).join("");
}
function sheetHTML(mode){
  if(mode==="ach")return achHTML();
  if(mode&&mode.unlock)return unlockHTML(mode.unlock);
  const cel=mode===true,st=streakData(),{n,best,done,have,days}=st;
  const next=MILES.find(m=>m>n)||n+1,prevM=[0,...MILES].filter(m=>m<=n).pop()||0;
  const pct=Math.round((n-prevM)/(next-prevM)*100),left=next-n;
  const dn=k=>k?DNAME[wdi(k)]:"";
  const msg=cel?(n===1?"Your streak has started. Keep training on your training days to grow it!":MILES.includes(n)?`${n} days! You hit a new milestone. 🏅`:"You extended your streak. Keep the fire burning!")
    :mode==="frz"?`You missed ${dn(st.lastFrz)}’s workout, so we used this week’s streak freeze ❄️. Your ${n}-day streak is safe, but miss another training day this week and it resets to 0.`
    :mode==="brk"?`You missed ${dn(st.lastBrk)}’s workout and this week’s freeze was already used, so your streak reset to 0. Log a set to start a new one.`
    :!n?(st.lastBrk?"Your streak reset after a missed training day. Log a set to start again.":"Log a set to light your first flame.")
    :done?"You trained today. Your streak is safe."
    :st.risk?"No freeze left this week. Train today or your streak resets to 0."
    :st.due?"Today is a training day. Log a set to grow your streak."
    :"Rest day. Your streak is safe.";
  const hero=mode==="frz"?`<div class="skflame frzic">${snowIco.replace('width="16" height="16"','width="84" height="84"')}</div>`:`<div class="skflame">${flameIco(n>0,cel?120:96)}</div>`;
  const lbl=mode==="frz"?"Streak frozen":mode==="brk"?"Streak reset":`day${n===1?"":"s"} streak${cel?"!":""}`;
  const tv=vol(S.sets.filter(z=>z.d===today)),goal=dailyGoal(),gp=Math.min(100,tv/goal*100);
  const trained=[...have].filter(k=>k>=wkKey(today)&&k<=today).length;
  const picker=(mode===false)?`<div class="skpanel">
      <div class="skrow"><b>Training days</b><span>${days.size} day${days.size===1?"":"s"} a week</span></div>
      <div class="tdays" role="group" aria-label="Training days">${["M","T","W","T","F","S","S"].map((l,i)=>`<button class="tday" data-sk="day" data-v="${i}" aria-pressed="${days.has(i)}" aria-label="${DNAME[i]}">${l}</button>`).join("")}</div>
      <p class="key">Tap to match your split. Days you don’t pick are rest days and never break your streak.</p></div>`:"";
  return `<div class="skcard${cel?" cel":""}${mode==="frz"?" frzm":""}${mode==="brk"?" brkm":""}">
    <button class="skx" data-sk="close" aria-label="Close">×</button>
    <div class="skhero">
      ${hero}
      <div class="sknum" ${cel?`data-to="${n}"`:""}>${cel?Math.max(0,n-1):n}</div>
      <div class="sklbl">${lbl}</div>
      <p class="skmsg">${msg}</p>
    </div>
    <div class="skpanel">
      <div class="skrow"><b>This week</b><span>${trained} / ${days.size} training days${st.freezeLeft?" · ❄️ 1 freeze left":" · freeze used"}</span></div>
      <div class="swk">${weekRow(st,cel)}</div>
      <div class="sklegend"><span><i class="on"></i>Trained</span><span><i class="frz"></i>Frozen</span><span><i class="miss"></i>Reset</span><span><i class="rest"></i>Rest</span></div>
    </div>
    ${picker}
    <div class="skpanel">
      <div class="skrow"><b>Next goal</b><span>${left} more day${left===1?"":"s"} to ${next}</span></div>
      <span class="swbar"><i style="width:${cel?0:pct}%" data-w="${pct}"></i></span>
      <div class="skrow sm"><span>${n} day${n===1?"":"s"}</span><span>${next} days</span></div>
    </div>
    <div class="skpanel">
      <div class="skrow"><b>Today</b><span>${fmt(tv)} / ${fmt(goal)} kg</span></div>
      <span class="swbar${gp>=100?" full":""}"><i style="width:${Math.max(gp,tv?4:0)}%"></i></span>
    </div>
    <div class="skstats"><div><b>${best}</b><span>Best streak</span></div><div><b>${have.size}</b><span>Workout days</span></div></div>
    <button class="achlink" data-sk="ach">🏅 Rank & achievements <span>›</span></button>
    <p class="key">Train on your training days to grow your streak. Miss one and it’s frozen (1 freeze a week). Miss another that week and it resets to 0.</p>
    <button class="primary" data-sk="close">${cel?"Continue":mode==="frz"||mode==="brk"?"I’ll get back to it":"Got it"}</button></div>`;
}
function centerRank(){setTimeout(()=>{const row=sheet.querySelector(".lrow"),cur=row&&row.querySelector(".cur");if(cur)row.scrollLeft=cur.offsetLeft-row.clientWidth/2+cur.clientWidth/2},60)}
function openSheet(mode){
  const cel=mode===true;
  sheet.innerHTML=sheetHTML(mode);sheetOpen=true;
  sheet.classList.add("open");sheet.setAttribute("aria-hidden","false");
  wrapEl.inert=true;document.body.style.overflow="hidden";
  if(mode==="frz"||mode==="brk"){if(NATIVE)nat("haptic","medium").catch(()=>{})}
  if(mode&&mode.unlock){if(NATIVE)nat("haptic","success").catch(()=>{});else tick(1320)}
  if(cel){
    if(NATIVE)nat("haptic","success").catch(()=>{});else tick(1320);
    const num=sheet.querySelector(".sknum"),bar=sheet.querySelector("[data-w]");
    setTimeout(()=>{num.textContent=num.dataset.to;num.classList.add("bump");bar.style.width=bar.dataset.w+"%"},650);
  }
  if(mode==="ach")centerRank();
  setTimeout(()=>{const b=sheet.querySelector(".primary");if(b)b.focus({preventScroll:true});const c=sheet.querySelector(".skcard");if(c)c.scrollTop=0},50);
}
function closeSheet(){
  if(!sheetOpen)return;sheetOpen=false;
  sheet.classList.remove("open");sheet.setAttribute("aria-hidden","true");
  wrapEl.inert=false;document.body.style.overflow="";sbtn.focus();
  setTimeout(checkAlerts,350);
}
sbtn.addEventListener("click",()=>{tick(600);openSheet(false)});
sheet.addEventListener("click",ev=>{
  const dy=ev.target.closest("[data-sk=day]");
  if(dy){
    tick(600);const i=+dy.dataset.v,cur=new Set(trainDays());
    if(cur.has(i)){if(cur.size>1)cur.delete(i);else{toast("Keep at least one training day.");return}}else cur.add(i);
    S.set.days=[...cur].sort((a,b)=>a-b);save();
    const c=sheet.querySelector(".skcard"),y=c?c.scrollTop:0;
    sheet.innerHTML=sheetHTML(false);const c2=sheet.querySelector(".skcard");if(c2)c2.scrollTop=y;
    render();return;
  }
  if(ev.target.closest("[data-sk=ach]")){tick(600);sheet.innerHTML=achHTML();const c=sheet.querySelector(".skcard");if(c)c.scrollTop=0;centerRank();return}
  if(ev.target===sheet||ev.target.closest("[data-sk=close]")){tick(600);closeSheet()}
});
/* rank chip in the header opens Achievements */
$(".top").addEventListener("click",ev=>{if(ev.target.closest("[data-rank]")){ev.stopPropagation();tick(600);openSheet("ach")}});
document.addEventListener("keydown",ev=>{if(ev.key==="Escape"&&sheetOpen)closeSheet()});
/* show the celebration right after the first set of the day is saved */
const _render=render;
function checkAlerts(){
  if(locked||sheetOpen)return;
  const st=streakData(),wk=wkKey(today),seen=S.set.seenEvt||"";
  const evt=[st.lastFrz,st.lastBrk].filter(k=>k&&k>=wk&&k>seen).sort().pop();
  if(evt){S.set.seenEvt=evt;save();setTimeout(()=>{if(!sheetOpen)openSheet(evt===st.lastBrk?"brk":"frz")},400);return}
  const u=pendingUnlock||checkUnlocks();pendingUnlock=null;
  if(u)setTimeout(()=>{if(!sheetOpen)openSheet({unlock:u});else pendingUnlock=u},400);
}
render=function(){
  _render();
  if(locked)return;
  if(celebrate){celebrate=false;pendingUnlock=checkUnlocks();setTimeout(()=>openSheet(true),350);return}
  checkAlerts();
};

render();

if(!NATIVE&&"serviceWorker" in navigator){
  /* when an updated service worker takes over, reload once so the new version shows immediately */
  const hadSW=!!navigator.serviceWorker.controller;let reloaded=false;
  navigator.serviceWorker.addEventListener("controllerchange",()=>{if(hadSW&&!reloaded){reloaded=true;location.reload()}});
  window.addEventListener("load",()=>{navigator.serviceWorker.register("sw.js").then(r=>r.update()).catch(()=>{})});
}
