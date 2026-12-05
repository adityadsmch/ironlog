const LIB={
  "Chest":"Bench Press:B|Incline Bench Press:B|Decline Bench Press:B|Floor Press:B|Dumbbell Bench Press:D|Incline DB Press:D|Decline Dumbbell Press:D|Dumbbell Fly:D|Incline Dumbbell Fly:D|Dumbbell Pullover:D|Cable Crossover:C|Low Cable Fly:C|Chest Fly:M|Machine Chest Press:M|Smith Machine Bench Press:M|Push-Up:W|Chest Dip:W|Svend Press:O|Incline Push-Up:W|Knee Push-Up:W|Decline Push-Up:W|Wide Push-Up:W|Incline Machine Press:M|Pec Deck:M|Cable Fly:C|Incline Cable Fly:C|Smith Machine Incline Press:M|Reverse-Grip Bench Press:B|Decline Dumbbell Fly:D|Squeeze Press:D|High-to-Low Cable Fly:C|Low-to-High Cable Fly:C|Mid Cable Fly:C|Single-Arm Cable Fly:C|Cable Press:C|Incline Chest Press:M|Decline Chest Press:M|Plate-Loaded Chest Press:M|Converging Chest Press:M|Archer Push-Up:W|Weighted Push-Up:W",
  "Back":"Barbell Row:B|Pendlay Row:B|T-Bar Row:B|Deadlift:B|Rack Pull:B|One-Arm Dumbbell Row:D|Chest-Supported Row:D|Lat Pulldown:C|Close-Grip Lat Pulldown:C|Seated Cable Row:C|Straight-Arm Pulldown:C|Face Pull:C|Machine Row:M|Assisted Pull-Up:M|Pull-Up:W|Chin-Up:W|Inverted Row:W|Back Extension:W|Dumbbell Row:D|Wide-Grip Lat Pulldown:C|Single-Arm Lat Pulldown:C|Cable Pullover:C|Lat Pulldown Machine:M|Seated Row Machine:M|Superman:W|Renegade Row:D|Meadows Row:B|Underhand Barbell Row:B|Yates Row:B|Wide-Grip Barbell Row:B|Incline Bench Dumbbell Row:D|Neutral-Grip Pulldown:C|Kneeling Cable Pulldown:C|Wide-Grip Cable Row:C|Close-Grip Cable Row:C|High Cable Row:C|Cable Good Morning:C|Iso-Lateral Lat Pulldown:M|Machine High Row:M|Plate-Loaded Lat Pulldown:M|Pullover Machine:M|Chest-Supported Row Machine:M|Iso-Lateral Row:M|Back Extension Machine:M|Lumbar Extension Machine:M|Neutral-Grip Pull-Up:W|Wide-Grip Pull-Up:W|Archer Pull-Up:W|Australian Pull-Up:W|Feet-Elevated Inverted Row:W|Dumbbell Good Morning:D",
  "Shoulders":"Overhead Press:B|Push Press:B|Upright Row:B|Landmine Press:B|Dumbbell Shoulder Press:D|Arnold Press:D|Lateral Raise:D|Front Raise:D|Rear Delt Fly:D|Cable Lateral Raise:C|Machine Shoulder Press:M|Reverse Pec Deck:M|Seated Dumbbell Press:D|Dumbbell Upright Row:D|Cable Front Raise:C|Cable Rear Delt Fly:C|Machine Lateral Raise:M|Pike Push-Up:W|Band Pull-Apart:O|Y-Raise:D|Handstand Push-Up:W|Seated Military Press:B|Behind-the-Neck Press:B|Wide-Grip Upright Row:B|Alternating Front Raise:D|Leaning Lateral Raise:D|Seated Lateral Raise:D|Partial Lateral Raise:D|Incline Rear-Delt Fly:D|Seated Rear-Delt Fly:D|Single-Arm Front Raise:C|Cable Shoulder Press:C|Behind-the-Back Cable Lateral Raise:C|Dual Cable Lateral Raise:C|Reverse Cable Crossover:C|Plate-Loaded Shoulder Press:M|Plate-Loaded Lateral Raise:M|Elevated Pike Push-Up:W|Side-Lying Lateral Raise:W|Inverted Rear-Delt Row:W|Prone T Raise:W",
  "Traps":"Barbell Shrug:B|Dumbbell Shrug:D|Cable Shrug:C|Smith Machine Shrug:M|Trap Bar Shrug:B|Behind-the-Back Shrug:B|High Pull:B|Incline Dumbbell Shrug:D|Cable Upright Row:C|Cable Y Raise:C|Shrug Machine:M|Scapular Pull-Up:W|Prone Y-T-W Raise:W",
  "Biceps":"Barbell Curl:B|EZ-Bar Curl:B|Preacher Curl:B|Dumbbell Curl:D|Hammer Curl:D|Incline Dumbbell Curl:D|Concentration Curl:D|Spider Curl:D|Cable Curl:C|Bayesian Curl:C|Machine Curl:M|Cable Hammer Curl:C|Alternating Dumbbell Curl:D|Zottman Curl:D|Drag Curl:B|Resistance Band Curl:O|Wide-Grip Curl:B|Close-Grip Curl:B|Cross-Body Hammer Curl:D|EZ-Bar Cable Curl:C|Behind-the-Body Cable Curl:C|Single-Arm Cable Curl:C|Cable Preacher Curl:C|Preacher Curl Machine:M|Plate-Loaded Curl Machine:M|Close-Grip Chin-Up:W|Inverted Biceps Curl:W",
  "Triceps":"Skull Crusher:B|Close-Grip Bench Press:B|JM Press:B|Overhead Triceps Extension:D|Triceps Kickback:D|Triceps Pushdown:C|Rope Pushdown:C|Cable Overhead Extension:C|Triceps Dip:W|Bench Dip:W|Diamond Push-Up:W|Dumbbell Skull Crusher:D|Machine Triceps Extension:M|Single-Arm Pushdown:C|Close-Grip Push-Up:W|Triceps Dip Machine:M|Single-Arm Overhead Extension:D|Tate Press:D|Reverse-Grip Pushdown:C|Cross-Body Extension:C|Bodyweight Triceps Extension:W",
  "Forearms":"Wrist Curl:B|Reverse Wrist Curl:B|Reverse Curl:B|Farmer Carry:D|Wrist Roller:O|Dumbbell Wrist Curl:D|Dead Hang:W|Plate Pinch:O|Gripper:O|Behind-the-Back Wrist Curl:B|Dumbbell Reverse Wrist Curl:D|Wrist Rotation:D|Radial Deviation:D|Cable Wrist Curl:C|Reverse Cable Wrist Curl:C|Cable Pronation:C|Cable Supination:C|Wrist Curl Machine:M|Towel Hang:W|Pull-Up Bar Hold:W",
  "Core":"Cable Crunch:C|Pallof Press:C|Woodchopper:C|Machine Crunch:M|Hanging Leg Raise:W|Hanging Knee Raise:W|Crunch:W|Decline Sit-Up:W|Captain Chair Leg Raise:W|Dragon Flag:W|Russian Twist:D|Side Bend:D|Ab Wheel Rollout:O|Weighted Plank:O|Plank:W|Side Plank:W|Sit-Up:W|Leg Raise:W|Bicycle Crunch:W|Mountain Climber:W|Dead Bug:W|Bird Dog:W|Flutter Kick:W|Hollow Hold:W|V-Up:W|Heel Touch:W|Reverse Crunch:W|Toe Touch:W|Landmine Rotation:B|Barbell Side Bend:B|Dumbbell Crunch:D|Weighted Sit-Up:D|Suitcase Carry:D|Kneeling Cable Crunch:C|Standing Cable Crunch:C|Cable Side Bend:C|Cable Rotation:C|Anti-Rotation Hold:C|Plate-Loaded Abdominal Crunch:M|Rotary Torso Machine:M|Oblique Abdominal Machine:M|Abdominal Stabilization Machine:M|Side Crunch:W|Copenhagen Plank:W|Stomach Vacuum:W",
  "Quads":"Squat:B|Front Squat:B|Box Squat:B|Pause Squat:B|Lunges:D|Walking Lunge:D|Bulgarian Split Squat:D|Goblet Squat:D|Step-Up:D|Leg Press:M|Hack Squat:M|Leg Extension:M|Smith Machine Squat:M|Sissy Squat:W|Bodyweight Squat:W|Wall Sit:W|Jump Squat:W|Reverse Lunge:D|Split Squat:D|Dumbbell Squat:D|Pistol Squat:W|Smith Machine Lunge:M|Pendulum Squat:M|Zercher Squat:B|Cable Squat:C|Cable Split Squat:C|Cable Step-Up:C|V-Squat:M|Shrimp Squat:W|Overhead Squat:B",
  "Hamstrings":"Romanian Deadlift:B|Stiff-Leg Deadlift:B|Good Morning:B|Dumbbell Romanian Deadlift:D|Single-Leg Romanian Deadlift:D|Leg Curl:M|Seated Leg Curl:M|Nordic Curl:W|Kettlebell Deadlift:O|Glute-Ham Raise:W|Stability Ball Leg Curl:O|Standing Leg Curl:M|Cable Leg Curl:C|Dumbbell Stiff-Leg Deadlift:D|Sliding Leg Curl:W|Single-Leg Sliding Curl:W",
  "Glutes":"Hip Thrust:B|Glute Bridge:B|Sumo Deadlift:B|Curtsy Lunge:D|Cable Kickback:C|Cable Pull-Through:C|Hip Abduction:M|Reverse Hyperextension:M|Frog Pump:W|Single-Leg Glute Bridge:W|Donkey Kick:W|Fire Hydrant:W|Glute Kickback Machine:M|Cable Hip Abduction:C|Hip Thrust Machine:M|Dumbbell Hip Thrust:D|Sumo Squat:B|Dumbbell Glute Bridge:D|Cable Hip Extension:C|Glute Drive Machine:M|Bodyweight Hip Thrust:W",
  "Calves":"Calf Raise:M|Seated Calf Raise:M|Donkey Calf Raise:M|Leg Press Calf Raise:M|Single-Leg Calf Raise:W|Standing Calf Raise:M|Dumbbell Calf Raise:D|Smith Machine Calf Raise:M|Bodyweight Calf Raise:W|Standing Barbell Calf Raise:B|Barbell Donkey Calf Raise:B|Single-Leg Dumbbell Calf Raise:D|Seated Dumbbell Calf Raise:D|Cable Standing Calf Raise:C|Single-Leg Cable Calf Raise:C|Stair Calf Raise:W",
  "Adductors":"Goblet Sumo Squat:D|Dumbbell Lateral Lunge:D|Standing Cable Hip Adduction:C|Hip Adduction Machine:M|Lateral Lunge:W|Side-Lying Hip Adduction:W",
  "Abductors":"Barbell Lateral Lunge:B|Single-Leg Squat:D|Standing Cable Abduction:C|Side-Lying Leg Raise:W|Clamshell:W|Lateral Band Walk:O|Monster Walk:O",
  "Neck":"Neck Flexion/Extension:D|Cable Neck Flexion/Extension:C|Neck Flexion/Extension Machine:M|Neck Isometrics:W|Prone Neck Extension:W",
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
/* Bodyweight exercises: the load is the share of your body weight the exercise moves, plus any added weight
   (assisted machines subtract the assistance). Body weight comes from the Body weight log on or before that day,
   else the profile weight. Timed or positional moves (planks, hangs, jumps) count 0. Settings can turn this off. */
const BWRULES=[
  [/plank|hold|hang\b|wall sit|vacuum|isometric|bird dog|dead bug|bear crawl|burpee|jump|jack|walk\b|monster|hydrant|clamshell|kick|mountain climber|flutter|superman|y-t-w|t raise|side-lying|toe touch|heel touch|scapular|neck/i,0],
  [/handstand|muscle-up/i,1],
  [/bench dip/i,.6],
  [/inverted|australian/i,.6],
  [/pull-up|chin-up|dip\b/i,.95],
  [/pike/i,.7],
  [/incline push-up|knee push-up/i,.45],
  [/decline push-up|weighted push-up/i,.72],
  [/push-up/i,.64],
  [/pistol|shrimp/i,.85],
  [/squat|lunge|step-up|split/i,.7],
  [/calf raise/i,1],
  [/hip thrust|glute bridge|frog pump/i,.5],
  [/nordic|glute-ham|sliding/i,.55],
  [/back extension|hyperextension/i,.5],
  [/hanging|leg raise|knee raise|captain/i,.35],
  [/crunch|sit-up|v-up|dragon flag/i,.3],
  [/triceps extension|curl/i,.4]
];
const isAssist=e=>/assisted/i.test(e);
function bwShare(e){if(EQ[e]!=="W"&&!isAssist(e))return 0;for(const [re,f] of BWRULES)if(re.test(e))return f;return 0}
let _bwa=null;
const bwDirty=()=>{_bwa=null};
function bwOn(d){
  if(!_bwa)_bwa=[...S.bw].sort((a,b)=>a.d<b.d?-1:1);
  if(!_bwa.length)return parseFloat(S.prof.weight)||0;
  let lo=0,hi=_bwa.length-1,r=0;
  while(lo<=hi){const m=(lo+hi)>>1;if(_bwa[m].d<=d){r=m;lo=m+1}else hi=m-1}
  return _bwa[r].kg;
}
const isBW=e=>S.set.bwvol!==false&&bwShare(e)>0;
function loadOf(s){
  if(!isBW(s.e))return s.w;
  const body=bwOn(s.d)*bwShare(s.e);
  return isAssist(s.e)?Math.max(0,body-s.w):body+s.w;
}
const vol=ss=>ss.reduce((a,s)=>a+loadOf(s)*s.r,0);
/* how a set's weight is written: "60 kg", "BW", "BW+10 kg", "BW−20 kg" (assisted) */
const wtx=s=>isBW(s.e)?(s.w?`BW${isAssist(s.e)?"−":"+"}${s.w} kg`:"BW"):`${s.w} kg`;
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
/* the automated tests open the app with ?test: nothing is ever saved in that mode */
const TESTMODE=/[?&]test(&|$)/.test(location.search);
function persist(){if(TESTMODE)return;try{localStorage.setItem("ironlog",JSON.stringify(S))}catch(e){}}
const AVIKEYS=["dumbbell","kettlebell","flame","bolt","trophy","pulse","mountain","run"];
const OLDICON0={"💪":"dumbbell","🏋️":"dumbbell","🔥":"flame","🦾":"bolt","🏃":"run","🧘":"pulse","⚡":"bolt","🐯":"trophy"};
/* Saved data and imported backup files are untrusted input: strip characters that could inject HTML
   (< > " & `) from every string and key, keep numbers as numbers, and allow only a real image data URL as the photo. */
const PHOTO_RE=/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;
function scrub(v,depth){
  if(depth>8)return null;
  if(typeof v==="string")return v.replace(/[<>"&`]/g,"");
  if(typeof v==="number")return isFinite(v)?v:0;
  if(typeof v==="boolean"||v===null)return v;
  if(Array.isArray(v))return v.map(x=>scrub(x,depth+1));
  if(typeof v==="object"){const o={};for(const k of Object.keys(v)){if(k==="__proto__"||k==="constructor"||k==="prototype")continue;o[scrub(k,depth+1)]=scrub(v[k],depth+1)}return o}
  return null;
}
const num=v=>{const n=parseFloat(v);return isFinite(n)?n:0};
const isDay=k=>typeof k==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(k);
function norm(o){
  const photo=o&&o.prof&&typeof o.prof.photo==="string"&&PHOTO_RE.test(o.prof.photo)?o.prof.photo:null;
  o=scrub(o&&typeof o==="object"?o:{},0);
  o.prof=o.prof&&typeof o.prof==="object"?o.prof:{};
  if(photo)o.prof.photo=photo;else delete o.prof.photo;
  o.sets=(Array.isArray(o.sets)?o.sets:[]).filter(x=>x&&isDay(x.d)&&typeof x.e==="string"&&x.e).map(x=>({d:x.d,e:x.e,w:Math.max(0,num(x.w)),r:Math.max(0,Math.round(num(x.r)))}));
  if(Array.isArray(o.bw))o.bw=o.bw.filter(x=>x&&isDay(x.d)&&num(x.kg)>0).map(x=>({d:x.d,kg:num(x.kg)}));
  if(Array.isArray(o.meas))o.meas=o.meas.filter(x=>x&&isDay(x.d)).map(x=>{const m={d:x.d};Object.keys(x).forEach(k=>{if(k!=="d"&&num(x[k])>0)m[k]=num(x[k])});return m});
  if(o.tp&&typeof o.tp==="object"&&!Array.isArray(o.tp))Object.keys(o.tp).forEach(k=>{o.tp[k]=(Array.isArray(o.tp[k])?o.tp[k]:[]).filter(x=>typeof x==="string"&&x)});else delete o.tp;
  ["goalW","goal","age","height","weight"].forEach(k=>{if(o.prof[k]!==undefined&&o.prof[k]!=="")o.prof[k]=num(o.prof[k])||""});
  if(o.prof.goalBy&&!isDay(o.prof.goalBy))delete o.prof.goalBy;
  if(o.prof.goalStart&&!(isDay(o.prof.goalStart.d)&&num(o.prof.goalStart.kg)>0))delete o.prof.goalStart;
  o.sets=o.sets||[];o.tp=o.tp||JSON.parse(JSON.stringify(DEF));o.cg=o.cg||{};o.bm=o.bm||{};
  o.mf=o.mf||"All";o.bwr=["1m","3m","6m","all"].includes(o.bwr)?o.bwr:"1m";o.ptab=["mus","ex","bw"].includes(o.ptab)?o.ptab:"mus";o.eq=o.eq||"All";o.pt=o.pt||"All";o.pr=o.pr||"w";o.pg=o.pg||"All";o.ps=["recent","up","down","stall"].includes(o.ps)?o.ps:"recent";o.pmf=o.pmf||"All";o.peq=o.peq||"All";o.tab=["log","hist","prog"].includes(o.tab)?o.tab:"log";o.sel=o.sel||"";
  o.nav=o.nav||"home";o.cur=o.cur||o.tpl||Object.keys(o.tp)[0]||"";
  o.prof=Object.assign({icon:"dumbbell",name:"",age:"",gender:"",height:"",weight:""},o.prof||{});
  if(!AVIKEYS.includes(o.prof.icon))o.prof.icon=OLDICON0[o.prof.icon]||"dumbbell";
  o.meas=o.meas||[];o.bw=Array.isArray(o.bw)?o.bw:[];
  o.set=Object.assign({bwvol:true,haptic:true,sound:false,theme:"dark",cal:"heat",rest:90,remind:true,rhour:19},o.set||{});
  ["cg","bm"].forEach(k=>{if(!o[k]||typeof o[k]!=="object"||Array.isArray(o[k]))o[k]={}});
  const okDays=d=>Array.isArray(d)?[...new Set(d.map(x=>parseFloat(x)).filter(x=>Number.isInteger(x)&&x>=0&&x<=6))].sort((a,b)=>a-b):[];
  if(Array.isArray(o.set.dayLog))o.set.dayLog=o.set.dayLog.filter(x=>x&&(x.from===""||isDay(x.from))&&okDays(x.days).length).map(x=>({from:x.from,days:okDays(x.days)}));
  o.set.rest=Math.max(0,num(o.set.rest));o.set.rhour=Math.min(21,Math.max(17,Math.round(num(o.set.rhour))||19));
  if(!Array.isArray(o.set.dayLog)||!o.set.dayLog.length)o.set.dayLog=[{from:"",days:Array.isArray(o.set.days)&&o.set.days.length?o.set.days:[0,1,3,4]}];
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
  const txt=last?`Last session (${dl(last.d)}): ${last.sets.map(s=>s.r+" × "+wtx(s)).join(", ")}`:"No earlier sessions for this exercise.";
  return {w,r,txt};
}
function prMap(){
  const order=S.sets.map((s,i)=>({s,i})).sort((a,b)=>a.s.d<b.s.d?-1:a.s.d>b.s.d?1:a.i-b.i);
  const best={},out={};
  order.forEach(({s,i})=>{
    const L=loadOf(s),b=best[s.e]||(best[s.e]={w:0,m:0,n:0}),m=L*(1+s.r/30),f=[];
    if(b.n){if(L>b.w+1e-9)f.push("Weight PR");if(m>b.m+1e-9)f.push("Strength PR")}
    b.w=Math.max(b.w,L);b.m=Math.max(b.m,m);b.n++;
    if(f.length)out[i]=f;
  });
  return out;
}
const errp=()=>(msg?`<p class="err" role="alert">${msg}</p>`:"")+(note?`<p class="ok-note" role="status">${note}</p>`:"");

function sug(q,f,all){
  const ql=q.trim().toLowerCase(),inT=S.tp[S.cur]||[];
  if(!all&&!ql&&f==="All"&&S.eq==="All")return "";
  let l=pool();
  if(f!=="All")l=l.filter(x=>grp(x)===f);
  if(S.eq!=="All")l=l.filter(x=>EQ[x]===S.eq);
  if(ql)l=l.filter(x=>(x+" "+(ALIAS[x]||"")).toLowerCase().includes(ql));
  l.sort((a,b)=>a.localeCompare(b));
  const h=l.slice(0,all?120:40).map(x=>inT.includes(x)?`<div class="opt dim"><span>${x}${tagc(x)}</span><span>In workout</span></div>`:`<button class="opt" data-a="pick" data-v="${x}"><span>${x}${tagc(x)}</span><span>Add</span></button>`).join("");
  return h||`<div class="opt dim">No match. Tap Add to create a new exercise.</div>`;
}

function homeView(){
  const rows=Object.keys(S.tp).map(t=>{
    if(edit)return `<div class="mrow"><span class="drag" data-drag="tp" data-v="${t}" role="button" aria-label="Drag to reorder ${t}">≡</span><input class="rn" data-rent="${t}" value="${t}" maxlength="24" aria-label="Rename ${t}"><button class="link" data-a="dt" data-v="${t}">${cd===t?"Confirm delete":"Delete"}</button></div>`;
    const ex=S.tp[t],ss=S.sets.filter(s=>ex.includes(s.e)),ds=[...new Set(ss.map(s=>s.d))].sort(),ld=ds[ds.length-1];
      return `<button class="wkc" data-a="opentpl" data-v="${t}"><span class="wkt"><b>${t}</b><small><i>${ex.length} exercise${ex.length===1?"":"s"}</i>${ld?(ld===today?"today":"last "+dl(ld))+" · "+fmt(vol(ss.filter(s=>s.d===ld)))+" kg":"not done yet"}</small></span><span class="wkgo" aria-hidden="true">›</span></button>`;
  }).join("")||`<p class="empty">No workouts yet. Tap Edit split to add one.</p>`;
  return streakCard()+`<div class="head"><h2 class="title">Workouts</h2><button class="link blue" data-a="edit">${edit?"Done":"Edit split"}</button></div>
  <p class="meta">${edit?"Drag ≡ to reorder. Rename or delete a workout, or add a new one.":"Choose a workout to see its exercises."}</p>
  ${edit?`<div class="card">${rows}</div>`:`<div class="wkl">${rows}</div>`}${errp()}
  ${edit?`<div class="row"><label>New workout<input id="nt" type="text" maxlength="24" autocomplete="off" placeholder="e.g. Upper, Arms, Full body"></label><button class="primary" data-a="nt">Add workout</button></div>`:""}`;
}

function tplView(){
  const t=S.cur,ex=S.tp[t],ts=S.sets.filter(s=>s.d===today);
  const rows=ex.map(x=>{
    if(edit)return `<div class="mrow"><span class="drag" data-drag="ex" data-v="${x}" role="button" aria-label="Drag to reorder ${x}">≡</span><input class="rn" data-ren="${x}" value="${x}" maxlength="40" aria-label="Rename ${x}"><button class="link" data-a="dx" data-v="${x}">${cd===x?"Confirm delete":"Delete"}</button></div>`;
    const td=vol(ts.filter(s=>s.e===x)),last=sessions(x).filter(z=>z.d!==today).pop(),nd=ts.filter(s=>s.e===x).length;
    return `<button class="exrow${nd?" done":""}" data-a="open" data-v="${x}"><span class="ck" aria-hidden="true">${nd?"✓":""}</span><span class="exn"><b>${x}</b>${tagc(x)}</span><span class="v">${td?nd+" set"+(nd>1?"s":"")+" · "+fmt(td)+" kg":last?fmt(last.vol)+" kg last":"No sets yet"} ›</span></button>`;
  }).join("")||`<p class="empty">No exercises yet. Add some below.</p>`;
  return `<div class="head"><button class="link blue" data-a="nav" data-v="home">‹ Workouts</button><button class="link blue" data-a="edit">${edit?"Done":"Edit"}</button></div>
  <h2 class="title">${t}</h2>${(()=>{const dn=ex.filter(x=>ts.some(s=>s.e===x)).length;return ex.length?`<div class="wprog"><div class="sbp"><i style="width:${dn/ex.length*100}%"></i></div><p class="meta">${dn} of ${ex.length} exercises done today · ${fmt(vol(ts.filter(s=>ex.includes(s.e))))} kg</p></div>`:""})()}
  ${edit&&ex.length>1?`<p class="meta">Drag ≡ to change the order.</p>`:""}<div class="card">${rows}</div>${errp()}
  <button class="primary wide addbtn" data-a="addx">+ Add exercise</button>`;
}

function exView(){
  const e=S.sel,inf=info(e),pm=prMap();
  const ts=S.sets.map((s,i)=>({...s,i})).filter(s=>s.d===today&&s.e===e);
  return `<div class="head"><button class="link blue" data-a="nav" data-v="tpl">‹ ${S.cur}</button></div>
  <h2 class="title">${e}${tagc(e)}</h2>
  ${exSummary(e)}
  <div class="steps">
    <div class="stp"><span class="stl">${isBW(e)?(isAssist(e)?"Assistance (kg)":"Added weight (kg)"):"Weight (kg)"}</span><div class="stc"><button class="sb" data-a="stp" data-v="w:-2.5" aria-label="Weight minus 2.5">−</button><input id="w" type="number" inputmode="decimal" min="0" step="0.5" value="${inf.w}" aria-label="Weight in kg"><button class="sb" data-a="stp" data-v="w:2.5" aria-label="Weight plus 2.5">+</button></div></div>
    <div class="stp"><span class="stl">Reps</span><div class="stc"><button class="sb" data-a="stp" data-v="r:-1" aria-label="One less rep">−</button><input id="r" type="number" inputmode="numeric" min="1" step="1" value="${inf.r}" aria-label="Reps"><button class="sb" data-a="stp" data-v="r:1" aria-label="One more rep">+</button></div></div>
  </div>
  <p class="bcmp"><em id="bestcmp"></em></p>
  <button class="primary wide" data-a="add">Add set</button>${errp()}
  ${setChips(ts,pm)}
  ${(()=>{const L=S.tp[S.cur]||[],i=L.indexOf(e),pv=L[i-1],nx=L[i+1];return i<0?"":`<div class="exnav">${pv?`<button class="chip" data-a="open" data-v="${pv}">‹ ${pv}</button>`:`<span></span>`}${nx?`<button class="chip next" data-a="open" data-v="${nx}">Next: ${nx} ›</button>`:`<button class="chip next" data-a="nav" data-v="tpl">Finish ✓</button>`}</div>`})()}`;
}

let cal=(()=>{const d=new Date();return {y:d.getFullYear(),m:d.getMonth()}})(),selD=today;
const longD=d=>new Date(d+"T00:00:00").toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"});
function dayCard(d,pm){
  const g=S.sets.map((s,i)=>({...s,i})).filter(s=>s.d===d),ex=[...new Set(g.map(s=>s.e))];
  const mg=[...new Set(ex.map(grp))].join(" · ");
  const rows=ex.map(e=>{
    const ss=g.filter(s=>s.e===e);
    const bd=[...new Set(ss.flatMap(s=>pm[s.i]||[]))].map(f=>`<span class="pr">${f}</span>`).join("");
    return `<div class="set"><b>${e}${bd}<br><span class="v">${ss.map(s=>s.r+" × "+wtx(s)).join(", ")}</span></b><span class="v">${fmt(vol(ss))} kg</span></div>`;
  }).join("");
  return `<div class="card"><div class="head"><h2>${dl(d)}${d===today?" (today)":""}</h2><span class="delta">${fmt(vol(g))} kg</span></div><p class="meta">${mg} · ${ex.length} exercise${ex.length>1?"s":""}</p>${rows}</div>`;
}
function histView(){
  const pm=prMap(),has={},sd=streakData(),mode=S.set.cal==="streak"?"streak":"heat",dv={};
  S.sets.forEach(s=>{has[s.d]=1;dv[s.d]=(dv[s.d]||0)+loadOf(s)*s.r});
  /* heat level 1-4: where the day's volume sits among all your workout days (quartiles) */
  const vs=Object.values(dv).sort((a,b)=>a-b),q=p=>vs[Math.min(vs.length-1,Math.floor(p*vs.length))];
  const lvl=v=>!v?0:v<=q(.25)?1:v<=q(.5)?2:v<=q(.75)?3:4;
  const first=new Date(cal.y,cal.m,1),off=(first.getDay()+6)%7,dim=new Date(cal.y,cal.m+1,0).getDate();
  let cells="";
  for(let i=0;i<off;i++)cells+="<span></span>";
  for(let d=1;d<=dim;d++){
    const k=ymd(new Date(cal.y,cal.m,d)),fl=mode==="streak"&&sd.chain.has(k),hl=mode==="heat"?lvl(dv[k]):0,fz=sd.frozen.has(k),ms=sd.missed.has(k);
    cells+=`<button class="day${k===selD?" sel":""}${k===today?" tod":""}${has[k]?" has":""}${fl?" fire":""}${hl?" h"+hl:""}${fz?" frz":""}${ms?" miss":""}" data-a="day" data-v="${k}" aria-pressed="${k===selD}" aria-label="${longD(k)}${has[k]?", workout logged, "+fmt(dv[k])+" kg":""}${fl?", part of your streak":""}${fz?", streak freeze used":""}${ms?", missed, streak reset":""}">${d}</button>`;
  }
  const ym=ymd(first).slice(0,7),mc=Object.keys(has).filter(k=>k.startsWith(ym)).length;
  const mn=first.toLocaleDateString("en-US",{month:"short"});
  const wd="MTWTFSS".split("").map(x=>`<span>${x}</span>`).join("");
  const leg=mode==="heat"?`<span class="hl">Less<i class="h1"></i><i class="h2"></i><i class="h3"></i><i class="h4"></i>More</span>`:`<span class="hl"><i class="fire"></i>Streak</span>`;
  return `<div class="card hcard"><div class="stats"><div><b>${sd.n}</b><span>Current streak</span></div><div><b>${sd.best}</b><span>Best streak</span></div><div><b>${mc}</b><span>${mn} workout days</span></div></div>
  <div class="head"><button class="link blue" data-a="cm" data-v="-1" aria-label="Previous month">‹</button><h2>${first.toLocaleDateString("en-US",{month:"long",year:"numeric"})}</h2><button class="link blue" data-a="cm" data-v="1" aria-label="Next month">›</button></div>
  <div class="cal cw">${wd}</div><div class="cal">${cells}</div>
  <div class="hleg">${leg}<span class="hl"><i class="frz"></i>Freeze</span><span class="hl"><i class="miss"></i>Reset</span></div>
  <div class="calfoot"><div class="tpls calm" role="group" aria-label="Calendar colours"><button class="chip sm" data-a="calm" data-v="heat" aria-pressed="${mode==="heat"}">Volume</button><button class="chip sm" data-a="calm" data-v="streak" aria-pressed="${mode==="streak"}">Streak</button></div><button class="link blue" data-a="cm" data-v="0">Today</button></div></div>`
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
  S.sets.forEach(s=>{const i=idx[bkey(s.d)];if(i===undefined)return;const g=grp(s.e),v=loadOf(s)*s.r;gt[g]=(gt[g]||0)+v;if(S.pg==="All"||S.pg===g)ser[i]+=v});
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
  <p class="meta">Total lifted per ${u}: ${fmt(ser.reduce((a,b)=>a+b,0))} kg in this range.</p>
  <div class="chart" role="img" aria-label="${PER[S.pr]} total lifted for ${name}">${bars}</div><div class="lbls${S.pr==="d"?" sm":""}">${lbls}</div>
  <p class="key">The green bar is the current ${u}.</p></div>
  <div class="card"><div class="head"><h2>By muscle group</h2></div>
  <button class="grow" data-a="pg" data-v="All" aria-pressed="${S.pg==="All"}"><span>All muscles</span><span class="gb"><i style="width:100%"></i></span><span class="v">${fmt(all)} kg</span></button>${rows}
  <p class="key">Tap a group to chart it.</p></div>`;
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
/* Training days are remembered with the date they were picked (S.set.dayLog, oldest first), so changing
   your split only affects days from that date on. Past weeks keep the split you had then. */
const dayLog=()=>Array.isArray(S.set.dayLog)&&S.set.dayLog.length?S.set.dayLog:[{from:"",days:DEFDAYS}];
const trainDays=()=>dayLog()[dayLog().length-1].days;
function daysAt(k){let d=dayLog()[0].days;for(const e of dayLog()){if(e.from<=k)d=e.days;else break}return d}
function setTrainDays(days){
  const log=dayLog().slice(),last=log[log.length-1];
  if(last.from===today)log.pop();
  if(!log.length||log[log.length-1].days.join()!==days.join())log.push({from:log.length?today:"",days});
  S.set.dayLog=log;S.set.days=days;
}
const wdi=k=>(new Date(k+"T00:00:00").getDay()+6)%7;
const wkKey=k=>{const x=new Date(k+"T00:00:00");x.setDate(x.getDate()-wdi(k));return ymd(x)};
const DNAME=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
const _today=()=>today;
function streakData(at){
  const today=at||_today();
  const have=new Set(S.sets.map(s=>s.d)),ds=[...have].sort(),days=new Set(trainDays()),sets={};
  const onAt=k=>{const d=daysAt(k);return (sets[d]||(sets[d]=new Set(d))).has(wdi(k))};
  const frozen=new Set(),missed=new Set(),used={};
  let n=0,best=0,cur=[],lastFrz="",lastBrk="",hadReset=false,comebacks=0;
  if(ds.length){
    const end=new Date(today+"T00:00:00");
    for(const x=new Date(ds[0]+"T00:00:00");x<=end;x.setDate(x.getDate()+1)){
      const k=ymd(x);
      if(have.has(k)){n++;cur.push(k);if(n>best)best=n;if(n===7&&hadReset)comebacks++;continue}
      if(k===today||!onAt(k)||!n)continue;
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
const avatarHTML=()=>S.prof.photo?`<img src="${S.prof.photo}" alt="">`:(AVI[S.prof.icon]||AVI.dumbbell);
function paintTop(){
  const nm=S.prof.name;
  const P=progressData(),chip=`<button class="rchip" data-rank style="--rc:${P.rank.c}" aria-label="Rank ${P.label}, ${fmt(P.xp)} XP. Show achievements">${rankBadge(P.rank,16)}${P.label}</button>`;
  const hr=new Date().getHours(),hi=hr<12?"Good morning!":hr<17?"Good afternoon!":"Good evening!";
  topTxt.innerHTML=`<span class="hello">${hi} ${chip}</span><h1>${nm?esc(nm):"Iron Log"}</h1>`;
  mav.innerHTML=avatarHTML();menu.classList.toggle("due",bkDue());
}
/* daily volume goal: your own setting, else the typical recent workout, rounded up to 500 kg */
function dailyGoal(){
  const g=parseFloat(S.prof.goal);if(g>0)return g;
  const by={};S.sets.forEach(s=>{if(s.d!==today)by[s.d]=(by[s.d]||0)+loadOf(s)*s.r});
  const v=Object.keys(by).sort().slice(-6).map(d=>by[d]).filter(x=>x>0).sort((a,b)=>a-b);
  return v.length?Math.max(500,Math.ceil(v[Math.floor(v.length/2)]/500)*500):5000;
}
const flameIco=(on,sz)=>`<svg class="fico${on?" on":""}" viewBox="0 0 64 64" width="${sz}" height="${sz}" aria-hidden="true"><path d="M32 4c2 8 8 12 13 18 5 6 8 12 8 19a21 21 0 0 1-42 0c0-9 5-16 10-20 0 5 2 8 5 9-1-10 2-19 6-26z" fill="currentColor"/><path d="M32 33c3 5 9 8 9 15a9 9 0 0 1-18 0c0-4 2-7 4-9 0 2 1 4 3 4-1-4 0-7 2-10z" fill="#fff"/></svg>`;
const ckIco='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 12.5l4 4 8-9" fill="none" stroke="var(--stkT)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/* ---------- Ranks & achievements ----------
   XP: +10 per workout day, +1 per set, +15 per PR, +25 per perfect week (every training day done),
   plus streak bonuses (best streak 7: +50, 30: +200, 100: +500). Everything is computed from history. */
const RANKS=[
  {n:"Copper",  x:0,     c:"#D9773F"},
  {n:"Bronze",  x:1500,  c:"#C28A45"},
  {n:"Iron",    x:4000,  c:"#7E8C9A"},
  {n:"Silver",  x:8000, c:"#A9B6C4"},
  {n:"Gold",    x:14000, c:"#F2B705"},
  {n:"Platinum",x:21000, c:"#2FB3A4"},
  {n:"Diamond", x:30000, c:"#7A5CFF"},
  {n:"Master",  x:40000, c:"#FF6A1A"}
];
const ACH=[
  {id:"fire",i:"flame",n:"On Fire",d:"Longest streak",t:[7,30,60,100],u:"days"},
  {id:"week",i:"cal",n:"Consistent",d:"Perfect weeks",t:[1,4,12,26],u:"weeks"},
  {id:"kg",i:"dumbbell",n:"Heavy Lifter",d:"Total kg lifted",t:[10000,100000,500000,1000000],u:"kg"},
  {id:"pr",i:"trophy",n:"Record Breaker",d:"Personal records",t:[1,10,25,50],u:"PRs"},
  {id:"days",i:"pulse",n:"Dedicated",d:"Workout days",t:[10,50,100,250],u:"days"},
  {id:"ex",i:"compass",n:"Explorer",d:"Different exercises",t:[10,25,50,100],u:"exercises"},
  {id:"back",i:"snow",n:"Comeback",d:"Back to a 7-day streak after a reset",t:[1,3,5,10],u:"times"}
];
function perfectWeeks(){
  const have=new Set(S.sets.map(s=>s.d)),ds=[...have].sort();if(!ds.length)return 0;
  let c=0;
  for(const w=new Date(wkKey(ds[0])+"T00:00:00");ymd(w)<=today;w.setDate(w.getDate()+7)){
    const ks=[0,1,2,3,4,5,6].map(i=>{const d=new Date(w);d.setDate(d.getDate()+i);return ymd(d)}).filter((k,i)=>daysAt(k).includes(i));
    if(ks.length&&ks.every(k=>k<=today&&have.has(k)))c++;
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
  const DS={III:"★",II:"★★",I:"★★★"},label=r.n+(div?" "+DS[div]:""),toNext=nx?Math.ceil(hi-xp):0,pct=nx?Math.min(100,(xp-lo)/(hi-lo)*100):100;
  const nextLabel=!nx?"":div==="I"?nx.n+" ★":r.n+" "+(div==="III"?"★★":"★★★");
  const val={fire:st.best,week:pw,kg,pr:prs,days,ex,back:st.comebacks};
  const ach=ACH.map(a=>{const v=val[a.id],tier=a.t.filter(t=>v>=t).length,goal=a.t[Math.min(tier,a.t.length-1)];return {...a,v,tier,goal,max:tier>=a.t.length}});
  return {xp,parts,ri,rank:r,div,label,toNext,pct,nextLabel,ach,st};
}
const stars=t=>"★".repeat(t)+"☆".repeat(4-t);
const short=n=>n>=1e6?(n/1e6).toFixed(n%1e6?1:0)+"M":n>=1e4?Math.round(n/1e3)+"k":fmt(n);
/* rank emblem: original glossy "tier badge". Bevelled metal frame lit from the upper left, faceted gem face,
   insignia (chevrons -> star -> gem -> crown) and ornaments (wings, top gem, outer frame, rays, sparkles)
   that build up rank by rank. Pentagon for the lower ranks, hexagon from Gold up. */
const TIERV=[
 {shape:5,m:["#F0B58A","#B5683A","#5A2A10"],gem:["#FFD2A8","#E58A4E","#9A4718"],ins:"ch1"},
 {shape:5,m:["#F6D29A","#B98443","#5E3A12"],gem:["#FFE3B0","#D9A25A","#8C5A1E"],ins:"ch2"},
 {shape:5,m:["#D8E0E8","#7D8894","#323A44"],gem:["#C9D6E4","#7C93AC","#3D5068"],ins:"ch3"},
 {shape:5,m:["#FFFFFF","#B8C4D2","#5D6B7C"],gem:["#E9F4FF","#9CC3EC","#4F7DB0"],ins:"star"},
 {shape:6,m:["#FFF1A8","#F2B705","#8A5300"],gem:["#FFF3C4","#FFC93C","#C77F00"],ins:"star",wings:1},
 {shape:6,m:["#E2F1FF","#5C8DE0","#223D8C"],gem:["#D6FFF6","#4FD8C4","#11806F"],ins:"star2",wings:2,spark:1},
 {shape:6,m:["#FFF1A8","#E7AE1E","#7A4A00"],gem:["#F1E8FF","#A98BFF","#5532C8"],ins:"gem",wings:2,spark:1,top:1,frame2:["#E4E9FF","#6C7BE8","#2B2F9A"]},
 {shape:6,m:["#FFF1A8","#F2B705","#8A4A00"],gem:["#FFE6F0","#FF7A9A","#C9233F"],ins:"crown",wings:3,spark:2,top:1,rays:1,frame2:["#FFB0A0","#E8423A","#7E1010"]}
];
const _hx=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const _mix=(a,b,t)=>{const A=_hx(a),B=_hx(b);return"#"+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,"0")).join("")};
const _shade=(g,t)=>t<.5?_mix(g[2],g[1],t*2):_mix(g[1],g[0],(t-.5)*2);
const _poly=(n,r)=>Array.from({length:n},(_,k)=>{const a=(-90+k*360/n)*Math.PI/180;return[50+r*Math.cos(a),54+r*Math.sin(a)]});
const _pts=p=>p.map(v=>v[0].toFixed(1)+","+v[1].toFixed(1)).join(" ");
const _lit=(a,b)=>{const mx=(a[0]+b[0])/2-50,my=(a[1]+b[1])/2-54,l=Math.hypot(mx,my);return(mx/l)*-.55+(my/l)*-.83};
function _bevel(n,ro,ri,g){const o=_poly(n,ro),i=_poly(n,ri);let s=`<polygon points="${_pts(o)}" fill="${g[2]}" stroke="#141020" stroke-width="3" stroke-linejoin="round"/>`;
  for(let k=0;k<n;k++){const k2=(k+1)%n;s+=`<polygon points="${_pts([o[k],o[k2],i[k2],i[k]])}" fill="${_shade(g,.5+_lit(o[k],o[k2])*.5)}"/>`}return s}
function _gem(n,r,g){const o=_poly(n,r);let s="";
  for(let k=0;k<n;k++){const k2=(k+1)%n;s+=`<polygon points="${_pts([[50,54],o[k],o[k2]])}" fill="${_shade(g,.45+_lit(o[k],o[k2])*.4)}"/>`}
  return s+`<polygon points="${_pts(_poly(n,r*.45))}" fill="${g[0]}" opacity=".35"/><polygon points="${_pts(o)}" fill="none" stroke="${g[2]}" stroke-width="1.4"/>`}
function _ins(t){const ink="#2A1530";
  const chev=y=>`<path d="M38 ${y}l12 7 12-7v5l-12 7-12-7z" fill="#fff" stroke="${ink}" stroke-width="1.6" stroke-linejoin="round"/>`;
  const star=(cx,cy,r)=>{const p=[];for(let k=0;k<10;k++){const a=(-90+k*36)*Math.PI/180,q=k%2?r*.45:r;p.push([cx+q*Math.cos(a),cy+q*Math.sin(a)])}
    return `<polygon points="${_pts(p)}" fill="#FFE070" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"/><polygon points="${_pts(p.slice(0,6).concat([[cx,cy]]))}" fill="#FFF6C8" opacity=".6"/>`};
  return {ch1:chev(50),ch2:chev(45)+chev(55),ch3:chev(40)+chev(50)+chev(60),star:star(50,55,13),
    star2:star(50,53,13)+`<path d="M36 66h28" stroke="${ink}" stroke-width="5" stroke-linecap="round"/><path d="M36 66h28" stroke="#FFE070" stroke-width="2.4" stroke-linecap="round"/>`,
    gem:`<path d="M38 48l6-8h12l6 8-12 16z" fill="#E6F7FF" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"/><path d="M38 48h24M44 40l6 8 6-8M50 48v16" fill="none" stroke="#7FB8E8" stroke-width="1.2"/>`,
    crown:`<path d="M36 64l-2-16 9 7 7-12 7 12 9-7-2 16z" fill="#FFE070" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"/><circle cx="50" cy="58" r="2.6" fill="#FF3B5C" stroke="${ink}" stroke-width="1.2"/>`}[t]}
function _wings(lvl,g){const f=[`M18 42 L-2 ${lvl>1?24:32} L6 48Z`,`M17 51 L-6 ${lvl>1?44:50} L4 58Z`,`M18 60 L0 66 L10 68Z`].slice(0,lvl>1?3:2);
  const b=f.map((d,i)=>`<path d="${d}" fill="${_shade(g,.85-i*.2)}" stroke="#141020" stroke-width="2" stroke-linejoin="round"/>`).join("");
  return b+`<g transform="translate(100 0) scale(-1 1)">${b}</g>`}
let _bid=0;
function rankBadge(r,sz){
  const t=TIERV[Math.max(0,RANKS.indexOf(r))],id="rb"+(++_bid),n=t.shape,ro=n===6?38:39,ri=ro-7,c=ro+(t.frame2?6:0);
  const ray=k=>{const a=(k*30-90)*Math.PI/180;return `<path d="M50 54L${(50+70*Math.cos(a+.09)).toFixed(1)} ${(54+70*Math.sin(a+.09)).toFixed(1)}L${(50+70*Math.cos(a-.09)).toFixed(1)} ${(54+70*Math.sin(a-.09)).toFixed(1)}Z" fill="url(#${id}r)"/>`};
  const sp=(x,y,q)=>`<path d="M${x} ${y-q}Q${x} ${y} ${x+q} ${y}Q${x} ${y} ${x} ${y+q}Q${x} ${y} ${x-q} ${y}Q${x} ${y} ${x} ${y-q}Z" fill="#fff"/>`;
  const hi=_poly(n,ro-2),rim=[hi[n-2],hi[n-1],hi[0]];
  return `<span class="rbadge" style="--rc:${r.c};width:${sz}px;height:${sz}px" aria-hidden="true"><svg viewBox="-12 -14 124 124" width="${sz}" height="${sz}">
  <defs><radialGradient id="${id}g"><stop offset="0" stop-color="${t.gem[1]}" stop-opacity=".55"/><stop offset="1" stop-color="${t.gem[1]}" stop-opacity="0"/></radialGradient>
  <linearGradient id="${id}r"><stop offset="0" stop-color="#FFD36A"/><stop offset="1" stop-color="#FF8A3D" stop-opacity="0"/></linearGradient></defs>
  ${t.spark?`<circle cx="50" cy="54" r="${44+t.spark*6}" fill="url(#${id}g)"/>`:""}${t.rays?`<g opacity=".45">${Array.from({length:12},(_,k)=>ray(k)).join("")}</g>`:""}
  ${t.wings?_wings(t.wings,t.m):""}${t.frame2?_bevel(n,c,ro,t.frame2):""}${_bevel(n,ro,ri,t.m)}
  <polygon points="${_pts(_poly(n,ri))}" fill="#1B1426" stroke="#141020" stroke-width="1.5"/>${_gem(n,ri-3,t.gem)}${_ins(t.ins)}
  <polyline points="${_pts(rim)}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.8" stroke-linecap="round"/>
  ${t.top?`<polygon points="50,${54-ro-16} 58,${54-ro-6} 50,${54-ro+2} 42,${54-ro-6}" fill="${t.gem[1]}" stroke="#141020" stroke-width="2.4" stroke-linejoin="round"/><polygon points="50,${54-ro-16} 58,${54-ro-6} 50,${54-ro-6}" fill="${t.gem[0]}"/>`:""}
  ${t.spark?sp(16,16,5)+sp(86,24,4)+(t.spark>1?sp(82,90,4)+sp(12,82,3):""):""}</svg></span>`;
}
function achHTML(){
  const P=progressData();
  const ri=P.ri,T=RANKS;
  /* one slide per rank: swipe left/right to see passed and locked leagues */
  const slide=(r,i)=>{
    const st=i<ri?"past":i===ri?"cur":"lk",nx=T[i+1];
    const info=st==="cur"?`<div class="lxp"><i style="width:${P.pct}%"></i><span>${fmt(P.xp)} XP</span></div>
        <p class="lmsg">${P.toNext?`${fmt(P.toNext)} XP to <b>${P.nextLabel}</b>`:"You reached the top rank. Respect. 👑"}</p>`
      :st==="past"?`<div class="lxp"><i style="width:100%"></i><span>UNLOCKED ✓</span></div><p class="lmsg">${fmt(r.x)}${nx?" – "+fmt(nx.x):"+"} XP</p>`
      :`<div class="lxp lkb"><i style="width:${Math.min(100,P.xp/r.x*100)}%"></i><span>${fmt(P.xp)} / ${fmt(r.x)} XP</span></div><p class="lmsg">🔒 <b>${fmt(r.x-P.xp)} XP</b> to unlock</p>`;
    return `<div class="lslide ${st}" data-c="${r.c}" role="group" aria-label="${r.n}, rank ${i+1} of ${T.length}${st==="lk"?", locked":st==="cur"?", your rank":", unlocked"}">
      <div class="lmid">${rankBadge(r,118)}${st==="lk"?`<span class="llock" aria-hidden="true">🔒</span>`:""}</div>
      <div class="ltag">${st==="cur"?"YOUR RANK":st==="lk"?"LOCKED":"COMPLETED"}</div>
      <div class="lname">${st==="cur"?P.label:r.n}</div>${info}</div>`;
  };
  const league=`<div class="lspotp" style="--rc:${P.rank.c}" data-ri="${ri}">
      <div class="lhd"><b>LEAGUE</b><span class="lpos">${ri+1} / ${T.length}</span></div>
      <div class="lstage"><div class="lcone"></div><div class="lcone l2"></div><div class="lfloor"></div><div class="lmotes" aria-hidden="true">${"<i></i>".repeat(10)}</div>
        <div class="ltrack">${T.map(slide).join("")}</div>
        <button class="larr prev" data-sk="lnav" data-v="-1" aria-label="Previous league">‹</button><button class="larr next" data-sk="lnav" data-v="1" aria-label="Next league">›</button></div>
      <div class="ldots" aria-hidden="true">${T.map((r,i)=>`<i class="${i===ri?"you":""}"></i>`).join("")}</div>
      <button class="lshare" data-sk="share">Share my rank</button></div>`;
  const cards=P.ach.map(a=>`<div class="acard${a.tier?" got":""}"><div class="aic m${a.tier}">${achIcon(a)}</div><div class="atx"><b>${a.n}</b><span class="stars" aria-label="${a.tier} of 4 stars">${stars(a.tier)}</span>
    <small>${a.d}</small>${a.max?`<small class="amax">All tiers unlocked</small>`:`<span class="abar"><i style="width:${Math.min(100,a.v/a.goal*100)}%"></i></span><small>${short(a.v)} / ${short(a.goal)} ${a.u}</small>`}</div></div>`).join("");
  const earn=P.parts.map(([l,x,h])=>`<div class="xrow"><span>${l}<small>${h}</small></span><b>${fmt(x)} XP</b></div>`).join("");
  return `<div class="skcard achc">
    <button class="skx" data-sk="close" aria-label="Close">×</button>
    ${league}
    <div class="skpanel"><div class="skrow"><b>Achievements</b><span>${P.ach.reduce((a,x)=>a+x.tier,0)} / ${ACH.length*4} ★</span></div><div class="agrid">${cards}</div></div>
    <div class="skpanel"><div class="skrow"><b>Your XP</b><span>${fmt(P.xp)} total</span></div>${earn}
      <p class="key">Earn XP: +10 per workout day, +1 per set, +15 per personal record, +25 for a perfect week (all training days done), and bonuses for 7, 30 and 100-day streaks.</p></div>
    <button class="primary" data-sk="close">Got it</button></div>`;
}
/* ---------- Add exercise popup (opened from a workout) ---------- */
let addOpen=false;
const addEl=document.createElement("div");
addEl.id="addx";addEl.className="sheet axsheet";addEl.setAttribute("role","dialog");addEl.setAttribute("aria-modal","true");addEl.setAttribute("aria-label","Add exercise");
document.body.appendChild(addEl);
function paintAdd(){
  if(addOpen&&(S.tab!=="log"||S.nav!=="tpl"||!S.tp[S.cur]))addOpen=false;
  if(!addOpen){if(addEl.classList.contains("open")){addEl.classList.remove("open");if(!sheetOpen&&!drawerOpen){wrapEl.inert=false;document.body.style.overflow=""}}return}
  const card=addEl.querySelector(".skcard"),st=card?card.scrollTop:0,first=!addEl.classList.contains("open");
  const chips=["All",...Object.keys(LIB),"Other"].map(g=>`<button class="chip sm" data-a="mf" data-v="${g}" aria-pressed="${g===S.mf}">${g==="All"?"All muscles":g}</button>`).join("");
  const eqs=["All",...Object.keys(EQN)].map(q=>`<button class="chip sm" data-a="eq" data-v="${q}" aria-pressed="${q===S.eq}">${q==="All"?"Any equipment":EQN[q]}</button>`).join("");
  addEl.innerHTML=`<div class="skcard axcard">
    <div class="axhead"><div><b>Add exercise</b><span>to ${S.cur} · ${(S.tp[S.cur]||[]).length} in workout</span></div><button class="skx" data-a="addclose" aria-label="Close">×</button></div>
    <div class="row axrow"><input id="ex" type="text" maxlength="40" autocomplete="off" placeholder="Search or type a new name" value="${esc(qv)}" aria-label="Search exercises"><button class="primary add" data-a="addtyped">Add</button></div>
    <div class="tpls" role="group" aria-label="Muscle group">${chips}</div>
    <div class="tpls" role="group" aria-label="Equipment">${eqs}</div>
    ${errp()}
    <div class="list axlist" id="sug">${sug(qv,S.mf,true)}</div>
    <p class="key">Tap Add on any exercise; the popup stays open so you can add several. Short names like RDL or OHP work. A new name you type is tagged with the selected muscle group.</p></div>`;
  const c2=addEl.querySelector(".skcard");if(c2&&!first)c2.scrollTop=st;
  if(first){addEl.classList.add("open");wrapEl.inert=true;document.body.style.overflow="hidden";setTimeout(()=>{const i=$("#ex");if(i&&matchMedia("(pointer:fine)").matches)i.focus()},300)}
}
addEl.addEventListener("click",ev=>{if(ev.target===addEl){tick(600);addOpen=false;qv="";render();return}onClick(ev)});
addEl.addEventListener("input",ev=>onInput(ev));
document.addEventListener("keydown",ev=>{if(ev.key==="Escape"&&addOpen){addOpen=false;qv="";render()}});

let pendingUnlock=null;
/* small banner under the top bar (instead of a full-screen popup); tap it for details */
const bannerEl=document.createElement("button");bannerEl.id="banner";bannerEl.className="banner";bannerEl.setAttribute("role","status");document.body.appendChild(bannerEl);
let bannerT=0,bannerAct=null;
function banner(html,act,kind){
  bannerEl.innerHTML=`<span>${html}</span><i aria-hidden="true">›</i>`;bannerEl.className="banner show "+(kind||"");bannerAct=act;
  if(NATIVE)nat("haptic","success").catch(()=>{});
  clearTimeout(bannerT);bannerT=setTimeout(()=>{bannerEl.className="banner"},6000);
}
bannerEl.addEventListener("click",()=>{tick(600);bannerEl.className="banner";clearTimeout(bannerT);if(bannerAct)bannerAct()});
function unlockHTML(u){
  const P=progressData();
  const items=u.ach.map(a=>`<div class="urow"><span class="aic m${a.tier}">${achIcon(a)}</span><span><b>${a.n}</b><small>${a.d}</small></span><span class="stars">${stars(a.tier)}</span></div>`).join("");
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
/* division of a saved rank label: "Gold ★★" (new) or "Gold II" (older saves) */
const divIdx=l=>{const m=(l||"").split(" ")[1]||"";return m.includes("★")?m.length-1:["III","II","I"].indexOf(m)};
function checkUnlocks(){
  const P=progressData(),cur={rank:P.label,ri:P.ri,t:Object.fromEntries(P.ach.map(a=>[a.id,a.tier]))};
  const old=S.set.ach;
  if(!old){S.set.ach=cur;save();const got=P.ach.filter(a=>a.tier);return got.length?{first:true,rank:false,ach:got}:null}
  const newAch=P.ach.filter(a=>a.tier>((old.t||{})[a.id]||0)),rankUp=P.label!==old.rank&&(P.ri>old.ri||(P.ri===old.ri&&["III","II","I"].indexOf(P.div)>divIdx(old.rank)));
  S.set.ach=cur;save();
  return newAch.length||rankUp?{first:false,rank:rankUp,ach:newAch}:null;
}
function streakCard(){
  const st=streakData(),n=st.n,tv=vol(S.sets.filter(s=>s.d===today)),goal=dailyGoal(),mon=wkKey(today);
  const dates=[0,1,2,3,4,5,6].map(i=>ymd(new Date(new Date(mon+"T00:00:00").getTime()+i*864e5)));
  const tdays=dates.filter((k,i)=>daysAt(k).includes(i)),done=tdays.filter(k=>st.have.has(k)).length;
  const C=2*Math.PI*38,f=tdays.length?done/tdays.length:0;
  const fl=`<svg width="16" height="16" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 4c2 8 8 12 13 18 5 6 8 12 8 19a21 21 0 0 1-42 0c0-9 5-16 10-20 0 5 2 8 5 9-1-10 2-19 6-26z" fill="#FF2D3B"/></svg>`;
  const days=dates.map((k,i)=>`<button class="wd${k===today?" on":""}${st.have.has(k)?" dn":""}" data-a="wday" data-v="${k}" aria-label="${longD(k)}${st.have.has(k)?", workout logged":""}">${"MTWTFSS"[i]}<b>${k.slice(8)}</b></button>`).join("");
  return `<button class="hero2" data-a="streak" aria-label="${n} day workout streak, ${done} of ${tdays.length} training days this week. Show streak details">
    <span class="h2t"><small>${fl}Workout streak</small><b>${n?`You’re on a<br>${n}-day streak`:"Start your<br>streak today"}</b><small>${done} of ${tdays.length} training days this week</small>${st.risk?`<em>Train today or your streak resets</em>`:""}</span>
    <span class="ring"><svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="38" class="rt"/>${f?`<circle cx="48" cy="48" r="38" class="rv" stroke-dasharray="${(C*f).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 48 48)"/>`:""}<circle cx="48" cy="48" r="28" class="rc"/></svg><b>${n}<i>day${n===1?"":"s"}</i></b></span></button>
  <div class="g2t"><button class="tile2" data-a="tab" data-v="prog"><span class="tth">Lifted<br>today<i class="ti o">${SI.dumbbell||AVI.dumbbell}</i></span><span class="tv">${fmt(tv)}<small>/ ${short(goal)} kg</small></span></button>
    <button class="tile2" data-a="restset"><span class="tth">Rest<br>timer<i class="ti b">${SI.timer}</i></span><span class="tv">${+S.set.rest?mmss(+S.set.rest):"Off"}<small>${+S.set.rest?"min":""}</small></span></button></div>
  <div class="wstrip"><div class="wsh"><b>${new Date(today+"T00:00:00").toLocaleDateString("en-US",{month:"long",year:"numeric"})}</b><button class="link blue" data-a="tab" data-v="hist">History ›</button></div><div class="wds">${days}</div></div>`;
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
const PSORT={recent:"Recent",up:"Improving",down:"Needs work",stall:"Stalled"};
function pstat(e){
  const ses=sessions(e);
  if(!ses.length)return null;
  const cfg=S.bm[e]||{t:"base"},latest=ses[ses.length-1];
  let bm,lab;
  if(cfg.t==="target"){bm=+cfg.v||0;lab="target"}
  else if(cfg.t==="best"){const p=ses.slice(0,-1);bm=p.length?Math.max(...p.map(x=>x.vol)):latest.vol;lab="best previous session"}
  else{bm=ses[0].vol;lab="baseline (first session)"}
  return {e,ses,cfg,latest,bm,lab,delta:bm?(latest.vol-bm)/bm*100:0,stalled:stalled(ses)};
}
/* Stalled: trained in the last 30 days, at least 4 sessions, and the last 3 sessions beat none of your
   earlier bests (estimated 1RM, session volume or total reps). */
function stalled(ses){
  if(ses.length<4)return false;
  const last=ses[ses.length-1].d,cut=ymd(new Date(new Date(today+"T00:00:00")-30*864e5));if(last<cut)return false;
  const sc=x=>[Math.max(...x.sets.map(s=>loadOf(s)*(1+s.r/30))),x.vol,x.sets.reduce((a,s)=>a+s.r,0)];
  const before=ses.slice(0,-3).map(sc),recent=ses.slice(-3).map(sc);
  return [0,1,2].every(i=>Math.max(...recent.map(r=>r[i]))<=Math.max(...before.map(b=>b[i]))+1e-9);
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
  const e1=Math.max(...latest.sets.map(s=>loadOf(s)*(1+s.r/30)));
  const bars=shown.map(x=>`<div class="bar${x.vol>=bm?" ok":""}"><i style="height:${x.vol/scale*100}%"></i></div>`).join("");
  const lbls=shown.map(x=>`<span>${dl(x.d)}<br>${fmt(x.vol)}</span>`).join("");
  const line=bm?`<div class="bm" style="bottom:${bm/scale*100}%"><span class="bml">${cfg.t==="target"?"Target":cfg.t==="best"?"Your best":"First session"} ${fmt(bm)} kg</span></div>`:"";
  const sel=t=>cfg.t===t?" selected":"";
  return `<div class="pdet">
      ${st.stalled?`<p class="stall">⚠️ <b>Stalled:</b> your last 3 sessions didn’t beat your best weight, volume or reps. Try one more rep per set, a different rep range, or a lighter deload week.</p>`:""}
      <p class="meta">Latest session ${fmt(latest.vol)} kg vs ${lab} ${fmt(bm)} kg. Estimated 1RM ${fmt(e1)} kg. ${ses.length} session${ses.length>1?"s":""} logged.</p>
      <div class="chart" role="img" aria-label="Total lifted per session for ${e}, dashed line is what you compare with">${bars}${line}</div>
      <div class="lbls">${lbls}</div>
      <p class="key">Each bar is one session’s total lifted. Green bars beat the dashed line.</p>
      <div class="cfg">
        <label>Compare with<select data-bm="${e}"><option value="base"${sel("base")}>Your first session</option><option value="best"${sel("best")}>Your best session</option><option value="target"${sel("target")}>A target (kg)</option></select></label>
        ${cfg.t==="target"?`<label>Target (kg)<input type="number" inputmode="numeric" min="0" data-bmv="${e}" value="${cfg.v||""}"></label>`:""}
      </div></div>`;
}
/* Progress search: filters the per-exercise list as you type (searches every exercise you've logged) */
let pq="";
const pmatch=(e,q)=>(e+" "+(ALIAS[e]||"")+" "+grp(e)).toLowerCase().includes(q);
function progRows(){
  const q=pq.trim().toLowerCase(),mf=S.pmf||"All",eq=S.peq||"All",filt=mf!=="All"||eq!=="All";
  const base=[...new Set([...S.sets.map(z=>z.e),...exAll()])];
  const list=base.filter(e=>(!q||pmatch(e,q))&&(mf==="All"||grp(e)===mf)&&(eq==="All"||(EQ[e]||"O")===eq));
  const stats=[],none=[];
  list.forEach(e=>{const st=pstat(e);st?stats.push(st):none.push(e)});
  const srt=S.ps||"recent";
  stats.sort(srt==="up"?(a,b)=>b.delta-a.delta
    :srt==="down"?(a,b)=>a.delta-b.delta
    :srt==="stall"?(a,b)=>(b.stalled-a.stalled)||(a.latest.d<b.latest.d?1:-1)
    :(a,b)=>a.latest.d<b.latest.d?1:a.latest.d>b.latest.d?-1:a.e.localeCompare(b.e));
  const above=stats.filter(st=>st.bm&&st.delta>=0).length,below=stats.filter(st=>st.bm&&st.delta<0).length,nst=stats.filter(st=>st.stalled).length;
  const hl=e=>{if(!q)return e;const i=e.toLowerCase().indexOf(q);return i<0?e:`${e.slice(0,i)}<mark>${e.slice(i,i+q.length)}</mark>${e.slice(i+q.length)}`};
  const rows=stats.map(st=>{
    const {e,latest,bm,delta}=st,open=pOpen===e,cls=!bm?"":delta>=0?"up":"down";
    const badge=bm?`<span class="pd ${cls}">${delta>=0?"+":""}${delta.toFixed(0)}%</span>`:`<span class="pd">–</span>`;
    return `<div class="pitem${open?" open":""}"><button class="prow" data-a="pex" data-v="${e}" aria-expanded="${open}">
      <span class="pn"><b>${hl(e)}${st.stalled?` <span class="stl">Stalled</span>`:""}</b><span class="v">${dl(latest.d)} · ${fmt(latest.vol)} kg</span></span>
      ${spark(st.ses,cls)}${badge}<span class="chev" aria-hidden="true">›</span></button>${open?pDetail(st):""}</div>`;
  }).join("");
  const fl=[q?`“${esc(pq.trim())}”`:"",mf!=="All"?mf:"",eq!=="All"?EQN[eq]:""].filter(Boolean).join(" · ");
  const sum=(q||filt)?`<p class="meta psum">${stats.length} result${stats.length===1?"":"s"} for ${fl}${none.length?` · ${none.length} not logged yet`:""}${filt?` · <button class="link blue pclr" data-a="pfclr">Clear filters</button>`:""}</p>`
    :stats.length?`<p class="meta psum"><span class="up">${above} improving</span> · <span class="down">${below} behind</span>${nst?` · <span class="stl">${nst} stalled</span>`:""}${none.length?` · ${none.length} not logged`:""}</p>`:"";
  const rest=none.length?`<details class="pnone"${q||filt?" open":""}><summary>Not logged yet (${none.length})</summary><p class="v">${none.join(", ")}</p></details>`:"";
  const empty=(q||filt)?`<p class="empty">No logged exercise matches ${fl}.</p>`:`<p class="empty">Log a set to start tracking your exercises.</p>`;
  return `${sum}${rows||(none.length&&(q||filt)?"":empty)}${rest}
  ${stats.length?`<p class="key">Tap an exercise to see its chart.</p>`:""}`;
}
function progCards(){
  const sel=(k,cur,opts,label)=>`<label class="psel"><span>${label}</span><select data-sel="${k}" aria-label="${label}">${opts.map(([v,l])=>`<option value="${v}"${v===cur?" selected":""}>${l}</option>`).join("")}</select></label>`;
  return `<div class="card plist"><div class="ptool">
  <div class="psearch"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M15.5 15.5L20 20" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>
    <input id="psq" type="search" inputmode="search" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Search exercises" value="${esc(pq)}" aria-label="Search exercises">
    ${pq?`<button class="psx" data-a="pqclr" aria-label="Clear search">×</button>`:""}</div>
  <div class="tpls pfil" role="group" aria-label="Muscle group">${["All",...Object.keys(LIB),"Other"].map(g=>`<button class="chip sm" data-a="pmf" data-v="${g}" aria-pressed="${g===(S.pmf||"All")}">${g==="All"?"All muscles":g}</button>`).join("")}</div>
  <div class="psels">${sel("peq",S.peq||"All",[["All","Any"],...Object.keys(EQN).map(k=>[k,EQN[k]])],"Equipment")}${sel("psort",S.ps||"recent",Object.keys(PSORT).map(k=>[k,PSORT[k]]),"Sort")}</div>
  </div><div id="prows">${progRows()}</div></div>`;
}

/* Progress is split into three tabs so each part gets the whole screen; swipe left/right to switch */
const PTABS=[["mus","Muscle groups"],["ex","Exercises"],["bw","Body weight"]];
/* Progress: one-glance summary of this week (Monday to today) vs the same days last week */
function weekSummary(){
  const mon=wkKey(today),goal=dailyGoal(),pm=prMap(),D=k=>new Date(k+"T00:00:00").getTime();
  const dates=[0,1,2,3,4,5,6].map(i=>ymd(new Date(D(mon)+i*864e5)));
  const kgOf=k=>vol(S.sets.filter(s=>s.d===k)),kgs=dates.map(kgOf),total=kgs.reduce((a,b)=>a+b,0);
  const days=Math.round((D(today)-D(mon))/864e5),lw=[0,1,2,3,4,5,6].slice(0,days+1).reduce((a,i)=>a+kgOf(ymd(new Date(D(mon)-7*864e5+i*864e5))),0);
  const chg=lw>0?Math.round((total-lw)/lw*100):null,wd=kgs.filter(v=>v>0).length,prs=S.sets.filter((s,i)=>s.d>=mon&&pm[i]).length;
  const bars=dates.map((k,i)=>{const pc=Math.round(kgs[i]/goal*100),fut=k>today;
    return `<div class="wb${k===today?" now":""}"><span class="wp">${fut?"–":pc+"%"}</span><span class="wc"><i></i><i style="height:${Math.min(100,pc)}%"></i></span>${["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i]}</div>`}).join("");
  return `<div class="wsum"><div class="wsh"><small>Lifted this week</small>${chg===null?"":`<span class="${chg>=0?"up":"down"}">${chg>=0?"▲":"▼"} ${Math.abs(chg)}%</span>`}</div>
  <div class="wsn"><b>${fmt(total)}<span>kg</span></b><em>Daily goal: <b>${fmt(goal)} kg</b></em></div>
  <div class="wbars" role="img" aria-label="Each day's kg lifted as a percent of your daily goal">${bars}</div>
  <p class="wsf">${wd} workout${wd===1?"":"s"} · ${prs} PR${prs===1?"":"s"} this week${chg===null?"":` · ${chg>=0?"up":"down"} ${Math.abs(chg)}% vs the same days last week`}</p></div>`;
}
function progView(){
  const bar=`<div class="ptabs" role="tablist" aria-label="Progress">${PTABS.map(([k,l])=>`<button class="ptab" role="tab" data-a="ptab" data-v="${k}" aria-selected="${S.ptab===k}">${l}</button>`).join("")}</div>`;
  return weekSummary()+bar+`<div class="ppane">${S.ptab==="ex"?progCards():S.ptab==="bw"?bwCard():volView()}</div>`;
}

/* profile icons: line drawings in the same style as the Settings icons */
const _av=d=>`<svg class="avi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const AVI={
  dumbbell:_av('<path d="M6.5 7.5v9M17.5 7.5v9M4 9.5v5M20 9.5v5M6.5 12h11"/>'),
  kettlebell:_av('<path d="M9 9V7.5a3 3 0 0 1 6 0V9"/><path d="M7.5 9h9l1.5 4.5A6 6 0 0 1 12 20.5a6 6 0 0 1-6-7z"/>'),
  flame:_av('<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.2-4 2.5-5 .2 1.8 1 2.8 2 3-.5-3 0-5.5.5-8z"/>'),
  bolt:_av('<path d="M13 2.5 5 13.5h6l-1 8 8-11h-6z"/>'),
  trophy:_av('<path d="M8 3.5h8v5a4 4 0 0 1-8 0z"/><path d="M8 5.5H5a3 3 0 0 0 3 4M16 5.5h3a3 3 0 0 1-3 4M12 12.5v4M8.5 20.5h7M10 16.5h4v4h-4z"/>'),
  pulse:_av('<path d="M3 12h4l2-5 4 10 2-5h6"/>'),
  mountain:_av('<path d="M2.5 19.5 9 8l3.5 6 2-3 7 8.5z"/><path d="M7.5 10.7 9 12l1.3-1.4"/>'),
  run:_av('<circle cx="14.5" cy="4.5" r="1.8"/><path d="M6 20.5l3-5 3 1.5 1-5 3 3h3M9 11.5l2-3h4"/>')
};
const ICONS=Object.keys(AVI);
const MEAS=[["neck","Neck"],["shoulders","Shoulders"],["chest","Chest"],["waist","Waist"],["hips","Hips"],["armR","Arm (R)"],["armL","Arm (L)"],["thighR","Thigh (R)"],["thighL","Thigh (L)"],["calfR","Calf (R)"],["calfL","Calf (L)"]];
/* native iOS shell: window.webkit.messageHandlers.ironlog is injected by the Swift app (Face ID, share sheet, haptics) */
const NATIVE=!!(window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.ironlog);
/* Android app: window.IronAndroid saves files through the system "Save to" picker (WebView has no downloads or share sheet) */
const ANDROID=!NATIVE&&!!window.IronAndroid;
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
/* a message with an Undo button (shown for 5 seconds) */
function undoToast(t,undo){
  toast(t);const e=$("#toast"),b=document.createElement("button");
  b.textContent="Undo";b.className="tundo";b.onclick=()=>{tick(600);e.className="toast";undo()};
  e.appendChild(b);e.className="toast show act";
  clearTimeout(toastT);toastT=setTimeout(()=>{e.className="toast"},5000);
}
function tick(f){
  const st=S.set||{};
  if(st.haptic){
    try{
      if(NATIVE)nat("haptic",f>900?"medium":"light").catch(()=>{});
      else if(ANDROID)IronAndroid.vibrate(f>900?30:12);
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
  if(ANDROID){IronAndroid.saveText(name,json,"application/json");S.set.lastBk=Date.now();persist();return "saved"}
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

/* Profile: hero with avatar, name, rank and stats; then details as settings-style rows */
function profHTML(icons,gOpts){
  const p=S.prof,P=progressData(),st=P.st,goal=parseFloat(p.goalW)||0;
  const e=[...S.bw].sort((a,b)=>a.d<b.d?-1:1),gi=goal?goalInfo(e,{kg:goal,by:p.goalBy||"",start:p.goalStart}):null;
  /* settings-style row: icon · label · input/value · unit or arrow */
  const F=(ic,l,ctl,u)=>`<label class="mrow2 mfield"><span class="mic">${SI[ic]}</span><span class="ml">${l}</span>${ctl}${u?`<span class="mu">${u}</span>`:""}</label>`;
  const B=(ic,l,val,act)=>`<button class="mrow2" data-a="${act}"><span class="mic">${SI[ic]}</span><span class="ml">${l}</span>${val?`<span class="mv">${val}</span>`:""}<span class="mar">${SI.arrow}</span></button>`;
  return `<div class="mprof pedit">
    <label class="pav" aria-label="${p.photo?"Change":"Choose"} profile photo"><span class="avatar">${avatarHTML()}</span><span class="pcam" aria-hidden="true">${SI.camera}</span><input id="pp" type="file" accept="image/*" hidden></label>
    <span class="mpt"><input class="pname" data-pf="name" value="${esc(p.name)}" placeholder="Your name" maxlength="30" aria-label="Name"><span>Tap to change photo or name</span></span></div>
  <div class="mgrp">Icon</div>
  <div class="mcard micons"><div class="icons" role="group" aria-label="Profile icon">${icons}</div>${p.photo?`<button class="link" data-a="pprm">Remove photo and use the icon</button>`:""}</div>
  <div class="mgrp">About you</div>
  <div class="mcard">
    ${F("cake","Age",`<input data-pf="age" type="number" inputmode="numeric" min="10" max="100" value="${p.age}" placeholder="–">`,"yrs")}
    ${F("user","Gender",`<select data-pf="gender">${gOpts}</select>`)}
    ${F("height","Height",`<input data-pf="height" type="number" inputmode="decimal" min="0" value="${p.height}" placeholder="–">`,"cm")}
    ${F("scale","Weight",`<input data-pf="weight" type="number" inputmode="decimal" min="0" step="0.1" value="${p.weight}" placeholder="–">`,"kg")}
  </div>
  <div class="mgrp">Progress</div>
  <div class="mcard">
    ${B("medal","Rank",`${P.label} · ${fmt(P.xp)} XP`,"prank")}
    ${B("target","Weight goal",goal?`${goal} kg${gi?` · ${Math.round(gi.pct)}%`:""}`:"Set a goal","pgoal")}
    <div class="mrow2 mstat"><span class="mic">${SI.flame}</span><span class="ml">Streak</span><span class="mv">${st.n} days · best ${st.best}</span></div>
    <div class="mrow2 mstat"><span class="mic">${SI.cal}</span><span class="ml">Workouts</span><span class="mv">${st.have.size} days</span></div>
  </div>`;
}
function setView(){
  const p=S.prof,st=S.set;
  const standalone=NATIVE||(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true;
  const sw=(k,l,sub)=>`<div class="srow"><div><b>${l}</b>${sub?`<br><span class="v">${sub}</span>`:""}</div><button class="sw" role="switch" aria-checked="${!!st[k]}" aria-label="${l}" data-a="sw" data-v="${k}"><i></i></button></div>`;
  const gOpts=["","Male","Female","Non-binary","Prefer not to say"].map(g=>`<option value="${g}"${p.gender===g?" selected":""}>${g||"Select"}</option>`).join("");
  const icons=ICONS.map(i=>`<button class="ico" data-a="icon" data-v="${i}" aria-pressed="${i===p.icon}" aria-label="Icon: ${i}">${AVI[i]}</button>`).join("");
  const latest=MEAS.map(([k,l])=>{
    const e=S.meas.filter(m=>m[k]>0).sort((a,b)=>a.d<b.d?-1:1),a=e[e.length-1],b=e[e.length-2];
    if(!a)return "";
    const dd=b?Math.round((a[k]-b[k])*10)/10:null;
    return `<div class="set"><b>${l}</b><span class="v">${a[k]} cm${dd===null?"":` (${dd>0?"+":""}${dd})`}</span></div>`;
  }).join("");
  const ents=S.meas.map((m,i)=>({m,i})).sort((a,b)=>a.m.d<b.m.d?1:-1).slice(0,6).map(({m,i})=>`<div class="set"><b>${dl(m.d)}</b><span class="v">${MEAS.filter(([k])=>m[k]>0).length} measured</span><button class="link" data-a="mdel" data-v="${i}" aria-label="Remove entry from ${dl(m.d)}">Remove</button></div>`).join("");
  const rcCard=rc?`<div class="warn"><b>Replace data on this device?</b><p class="meta">${rc.label}. Your current data will be overwritten.</p><div class="btns"><button class="chip" data-a="rcgo">Replace data</button><button class="chip" data-a="rcno">Cancel</button></div></div>`:"";
  const pages={
    profile:["Manage profile",profHTML(icons,gOpts)],
    meas:["Body measurements",`<div class="card"><p class="meta">In centimetres. Fill in what you measured today.</p>
      <div class="grid2">${MEAS.map(([k,l])=>`<label>${l}<input id="m_${k}" type="number" inputmode="decimal" min="0" step="0.1"></label>`).join("")}</div>
      <button class="primary" data-a="msave" style="margin-top:12px">Save today’s measurements</button>
      ${latest?`<div class="lbl">Latest (change since previous)</div>${latest}`:""}
      ${ents?`<div class="lbl">Entries</div>${ents}`:""}</div>`],
    security:[NATIVE?"Face ID lock":"Passkey lock",`<div class="card"><div class="srow"><div><b>${NATIVE?"Face ID lock":"Passkey lock"}</b><br><span class="v">Ask for Face ID, Touch ID or your device passcode when the app opens. Works on this device only.</span></div><button class="sw" role="switch" aria-checked="${pkOn()}" aria-label="Passkey lock" data-a="${pkOn()?"pkoff":"pkon"}"><i></i></button></div>${pkOk()?"":`<p class="key">Passkeys aren’t supported in this browser view.</p>`}</div>`],
    remind:["Notifications",`<div class="card">${NATIVE?sw("remind","Streak reminder","A notification on training days when you haven’t trained yet.")+(st.remind?`<div class="tpls" role="group" aria-label="Reminder time">${[17,18,19,20,21].map(h=>`<button class="chip" data-a="rhour" data-v="${h}" aria-pressed="${(+st.rhour||19)===h}">${h-12} pm</button>`).join("")}</div>`:""):`<p class="meta">Streak reminders work in the Iron Log iPhone app.</p>`}</div>`],
    backup:["Backup",`<div class="card">${bkDue()?`<div class="warn"><b>Time for a backup</b><p class="meta">Last backup: ${S.set.lastBk?Math.floor((Date.now()-S.set.lastBk)/864e5)+" days ago":"never"}.</p><button class="link" data-a="bklater">Remind me in 3 days</button></div>`:""}<p class="meta">Your data is stored on this device. Export a backup file to keep it safe or move it to another phone.</p>${rcCard}
      <div class="btns"><button class="chip" data-a="export">Export backup</button><label class="chip filechip">Import backup<input id="rf" type="file" accept=".json,application/json" hidden></label></div>
      <p class="key">${st.lastBk?"Last backup file: "+stamp(st.lastBk)+".":"No backup file yet."}${stored===true?" Storage is protected from automatic clearing.":stored===false?" Export a backup now and then, since the browser can clear stored data.":""}</p></div>`],
    theme:["Theme",`<div class="card"><div class="tpls" role="group" aria-label="Theme">${[["light","Light"],["dark","Dark"],["system","System"]].map(([k,l])=>`<button class="chip" data-a="theme" data-v="${k}" aria-pressed="${(st.theme||"dark")===k}">${l}</button>`).join("")}</div></div>`],
    vgoal:["Daily lifting goal",`<div class="card"><label class="glabel" style="margin-top:0">Daily lifting goal (kg)<input data-pf="goal" type="number" inputmode="numeric" min="0" step="500" value="${p.goal||""}" placeholder="Auto: ${fmt(dailyGoal())}"></label><p class="key">Leave empty to use your typical recent workout.</p></div>`],
    rest:["Rest timer",`<div class="card"><p class="meta">Starts after every set you add.</p><div class="tpls" role="group" aria-label="Rest time">${[[0,"Off"],[60,"1:00"],[90,"1:30"],[120,"2:00"],[180,"3:00"]].map(([k,l])=>`<button class="chip" data-a="rest" data-v="${k}" aria-pressed="${(+st.rest||0)===k}">${l}</button>`).join("")}</div></div>`],
    bwvol:["Body weight in totals",`<div class="card">${sw("bwvol","Count body weight","Push-ups, pull-ups, dips and other bodyweight exercises count part of your body weight (from Progress → Body weight) plus any added weight. Planks, hangs and jumps never count.")}</div>`],
    feedback:["Haptics & sounds",`<div class="card">${sw("haptic","Haptics","A small tap when you press buttons and tabs.")}${sw("sound","Click sounds","A soft click. Silent mode mutes it on iPhone.")}</div>`],
    install:["Install the app",`<div class="card"><p class="meta">In Safari, tap Share, then Add to Home Screen, to use Iron Log like a normal app, even offline.</p></div>`],
    data:["Data",`<div class="card">
      <div class="srow"><div><b>Load sample data</b><br><span class="v">Replaces your data with the demo split and two weeks of sessions.</span></div><button class="link blue" data-a="sample">${cd==="sample"?"Tap to confirm":"Load"}</button></div>
      <div class="srow"><div><b>Reset all data</b><br><span class="v">Deletes workouts, measurements and profile on this device.</span></div><button class="link" data-a="rs">${rsOpen?"Cancel":"Reset"}</button></div>
      ${rsOpen?`<div class="warn"><p class="meta">This can’t be undone. Backup files you exported and the passkey lock are not affected. Type RESET to confirm.</p><div class="row"><input id="rsi" type="text" autocapitalize="characters" autocomplete="off" placeholder="RESET"><button class="primary add danger" data-a="rsgo">Delete</button></div></div>`:""}</div>`]
  };
  if(dpage&&pages[dpage])return `<div class="head dhead"><button class="link blue" data-a="dback">‹ Settings</button><button class="link blue" data-a="close">Done</button></div>
    <h2 class="title dtitle">${pages[dpage][0]}</h2>${pages[dpage][1]}`;
  /* main menu: profile card, then grouped rows (line icon · label · value · arrow) */
  const P=progressData(),goal=parseFloat(p.goalW)||0,hr=+st.rhour||19;
  const R=(page,ic,l,val,act)=>`<button class="mrow2" data-a="${act||"dpage"}" data-v="${page}"><span class="mic">${SI[ic]}</span><span class="ml">${l}</span>${val?`<span class="mv">${val}</span>`:""}<span class="mar">${SI.arrow}</span></button>`;
  const G=(t,rows)=>`<div class="mgrp">${t}</div><div class="mcard">${rows}</div>`;
  const restV={0:"Off",60:"1:00",90:"1:30",120:"2:00",180:"3:00"}[+st.rest||0]||"";
  return `<div class="head"><h2 class="title">Settings</h2><button class="link blue" data-a="close">Done</button></div>
  <button class="mprof" data-a="dpage" data-v="profile"><span class="avatar">${avatarHTML()}</span><span class="mpt"><b>${p.name?esc(p.name):"Add your name"}</b><span>${P.label} · ${P.st.n}-day streak</span></span><span class="mar">${SI.arrow}</span></button>
  ${G("Account",R("profile","user","Manage profile")+R("meas","ruler","Body measurements",S.meas.length?S.meas.length+(S.meas.length===1?" entry":" entries"):"")+R("goal","target","Weight goal",goal?goal+" kg":"Not set","pgoal")+R("security","lock",NATIVE?"Face ID lock":"Passkey lock",pkOn()?"On":"Off")+R("remind","bell","Notifications",NATIVE?(st.remind?`${hr-12} pm`:"Off"):""))}
  ${G("Preferences",R("theme","theme","Theme",{light:"Light",dark:"Dark",system:"System"}[st.theme||"dark"])+R("rest","timer","Rest timer",restV)+R("vgoal","flag","Daily lifting goal",p.goal?fmt(p.goal)+" kg":"Auto")+R("feedback","wave","Haptics & sounds",st.haptic?"On":"Off")+R("bwvol","scale","Body weight in totals",st.bwvol===false?"Off":"On"))}
  ${G("Data",R("backup","cloud","Backup",bkDue()?'<span class="mdue">Due</span>':st.lastBk?dl(ymd(new Date(st.lastBk))):"Never")+(standalone?"":R("install","phone","Install the app"))+R("data","db","Sample & reset data"))}`;
}
/* line icons for the Settings menu (24×24, drawn with the current text colour) */
const _si=d=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const SI={
  user:_si('<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="10" r="3.2"/><path d="M6.2 18.6c1.3-2.3 3.4-3.4 5.8-3.4s4.5 1.1 5.8 3.4"/>'),
  ruler:_si('<rect x="2.5" y="8" width="19" height="8" rx="1.5"/><path d="M6.5 8v3M10 8v4M13.5 8v3M17 8v4"/>'),
  target:_si('<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="1.6"/>'),
  lock:_si('<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><path d="M12 14.5v2.5"/>'),
  bell:_si('<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2H4.5z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>'),
  theme:_si('<circle cx="12" cy="12" r="9.5"/><path d="M12 2.5v19"/><path d="M12 6.5a5.5 5.5 0 0 1 0 11" fill="currentColor"/>'),
  timer:_si('<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 2M9.5 2.5h5M18.5 6.5l1.5-1.5"/>'),
  flag:_si('<path d="M5 21V4M5 4.5h11l-2 3.5 2 3.5H5"/>'),
  wave:_si('<rect x="8" y="3" width="8" height="18" rx="2"/><path d="M4.5 8.5v7M2 10.5v3M19.5 8.5v7M22 10.5v3"/>'),
  cloud:_si('<path d="M7 18.5h10.5a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.5 9.6 4.5 4.5 0 0 0 7 18.5z"/><path d="M12 15.5v-5M9.8 12.5 12 10.3l2.2 2.2"/>'),
  phone:_si('<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18.5h2"/>'),
  db:_si('<ellipse cx="12" cy="5.5" rx="7.5" ry="3"/><path d="M4.5 5.5v13c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-13M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3"/>'),
  camera:_si('<path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'),
  arrow:_si('<path d="M5 12h13M13 7l5 5-5 5"/>'),
  compass:_si('<circle cx="12" cy="12" r="9.5"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>'),
  snow:_si('<path d="M12 2.5v19M3.8 7.2l16.4 9.6M20.2 7.2 3.8 16.8M9.5 4 12 6l2.5-2M9.5 20l2.5-2 2.5 2"/>'),
  cake:_si('<path d="M4 20.5h16M5 20.5v-7h14v7M5 16.5c2 1 3.5 1 5 0s3 -1 5 0 3 1 4 0M12 13.5v-3M12 7.5c-1-1 0-2.5 0-3 0 .5 1 2 0 3z"/>'),
  height:_si('<path d="M8 3.5v17M5.5 6 8 3.5 10.5 6M5.5 18 8 20.5 10.5 18M14 6.5h5M14 12h3.5M14 17.5h5"/>'),
  scale:_si('<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><rect x="8" y="6.5" width="8" height="4" rx="1.2"/><path d="M12 8.5l1.3-1"/>'),
  medal:_si('<circle cx="12" cy="15" r="5.5"/><path d="M8.5 3.5 10.5 9.8M15.5 3.5 13.5 9.8M8.5 3.5h7"/><path d="m12 12.6.9 1.7 1.9.3-1.4 1.3.3 1.9-1.7-.9-1.7.9.3-1.9-1.4-1.3 1.9-.3z"/>'),
  flame:_si('<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.2-4 2.5-5 .2 1.8 1 2.8 2 3-.5-3 0-5.5.5-8z"/>'),
  cal:_si('<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>')
};
let dpage="";
/* achievement icons: the same line style as the profile and Settings icons, coloured by medal tier in CSS */
const achIcon=a=>SI[a.i]||AVI[a.i]||"";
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
  drawerOpen=false;rc=null;rsOpen=false;dpage="";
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
  const t=(S.set&&S.set.theme)||"dark",r=document.documentElement;
  if(t==="system")delete r.dataset.theme;else r.dataset.theme=t;
  if(NATIVE)nat("theme",t).catch(()=>{});
  else if(ANDROID)IronAndroid.theme(t);
}
function render(){
  bwDirty();
  applyTheme();
  paintTop();
  if(locked){closeDrawer();menu.hidden=true;sbtn.hidden=true;app.innerHTML=lockView();msg="";note="";return}
  menu.hidden=false;sbtn.hidden=false;paintStreakBtn();
  const TI={log:'<path d="M4 10.5 12 4l8 6.5V20H4z"/>',hist:'<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',prog:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'};
  const tabs=[["log","Workouts"],["hist","History"],["prog","Progress"]].map(([k,n])=>`<button class="tab" role="tab" data-a="tab" data-v="${k}" aria-selected="${S.tab===k}"><span class="tic"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TI[k]}</svg></span>${n}</button>`).join("");
  const v=S.tab==="hist"?histView():S.tab==="prog"?progView():(S.nav==="ex"?exView():S.nav==="tpl"?tplView():homeView());
  app.innerHTML=`<div class="tabs" role="tablist">${tabs}</div>`+v;
  const tb=$(".top");if(tb)document.documentElement.style.setProperty("--toph",tb.offsetHeight+"px");
  paintBest();
  if(drawerOpen)paintDrawer();
  paintAdd();
  msg="";note="";
}

function doAsync(a){
  if(a==="export"){exportBackup().then(r=>{if(r==="shared")toast("Backup shared");else if(r==="downloaded")toast("Backup file downloaded");else if(r==="saved")toast("Choose where to save the backup");render()}).catch(()=>toast("Couldn’t create the backup file."));return true}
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
    inp.value=nv;paintBest();return;
  }
  if(a==="hint"){const [w,r]=v.split(":"),iw=$("#w"),ir=$("#r");if(iw)iw.value=w;if(ir)ir.value=r;paintBest();return}
  if(a==="tab"){if(S.tab!==v)window.scrollTo(0,0);S.tab=v;rc=null;rsOpen=false}
  else if(a==="close")closeDrawer();
  else if(a==="dpage"){dpage=v;drawer.scrollTop=0}
  else if(a==="dback"){dpage="";rc=null;rsOpen=false;drawer.scrollTop=0}
  else if(a==="nav"){S.nav=v;edit=false;qv="";window.scrollTo(0,0)}
  else if(a==="opentpl"){S.cur=v;S.nav="tpl";S.mf="All";S.eq="All";qv="";window.scrollTo(0,0)}
  else if(a==="open"){S.sel=v;S.nav="ex";selSet=-1;esumOpen=false;window.scrollTo(0,0)}
  else if(a==="edit")edit=!edit;
  else if(a==="mf")S.mf=v;
  else if(a==="eq")S.eq=v;
  else if(a==="pick"){T.push(v);toast(`Added ${v} to ${S.cur}`)}
  else if(a==="addx"){addOpen=true;qv="";}
  else if(a==="addclose"){addOpen=false;qv=""}
  else if(a==="addtyped"){
    const n=canon($("#ex").value);
    if(!n)msg="Type an exercise name.";
    else if(T.includes(n))msg="That exercise is already in this workout.";
    else{T.push(n);if(!GRP[n]&&!S.cg[n])S.cg[n]=S.mf==="All"?"Other":S.mf;qv=""}
  }
  else if(a==="dx"){if(cd===v){S.tp[S.cur]=T.filter(x=>x!==v);cd=""}else cd=v}
  else if(a==="dt"){if(cd===v){delete S.tp[v];cd="";if(S.cur===v)S.nav="home"}else cd=v}
  else if(a==="nt"){
    const n=clean($("#nt").value);
    if(!n)msg="Type a workout name.";
    else if(Object.keys(S.tp).some(k=>k.toLowerCase()===n.toLowerCase()))msg="That workout already exists.";
    else S.tp[n]=[];
  }
  else if(a==="del"){const i=+v,[gone]=S.sets.splice(i,1);selSet=-1;if(gone)undoToast("Set deleted",()=>{S.sets.splice(Math.min(i,S.sets.length),0,gone);save();render()})}
  else if(a==="ssel")selSet=selSet===+v?-1:+v;
  else if(a==="esum")esumOpen=!esumOpen;
  else if(a==="wday"){S.tab="hist";selD=v;const d=new Date(v+"T00:00:00");cal={y:d.getFullYear(),m:d.getMonth()};window.scrollTo(0,0)}
  else if(a==="restset"){openDrawer();dpage="rest";paintDrawer();return}
  else if(a==="pex")pOpen=pOpen===v?"":v;
  else if(a==="psort")S.ps=v;
  else if(a==="ptab"){S.ptab=v;window.scrollTo(0,0)}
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
  else if(a==="bklater")S.set.bkSnooze=Date.now()+3*864e5;
  else if(a==="rest")S.set.rest=+v;
  else if(a==="rhour")S.set.rhour=+v;
  else if(a==="calm")S.set.cal=v;
  else if(a==="bwlog"){
    const x=parseFloat($("#bwi").value);
    if(!(x>=20&&x<=400)){toast("Enter your weight in kg.");return}
    const t=S.bw.find(b=>b.d===today);if(t)t.kg=x;else S.bw.push({d:today,kg:x});
    S.prof.weight=x;if(S.prof.goalW&&!S.prof.goalStart)S.prof.goalStart={d:today,kg:x};toast("Weight logged");
  }
  else if(a==="bwr")S.bwr=v;
  else if(a==="prank"){closeDrawer();setTimeout(()=>openSheet("ach"),250);return}
  else if(a==="pgoal"){closeDrawer();S.tab="prog";S.ptab="bw";if(!S.prof.goalW)bwEdit=true;window.scrollTo(0,0)}
  else if(a==="gedit")bwEdit=true;
  else if(a==="gcancel")bwEdit=false;
  else if(a==="gclr"){delete S.prof.goalW;delete S.prof.goalBy;delete S.prof.goalStart;bwEdit=false}
  else if(a==="gsave"){
    const g=parseFloat($("#gw").value),by=$("#gby").value;
    if(!(g>=20&&g<=400)){toast("Enter a goal weight in kg.");return}
    if(by&&by<=today){toast("Pick a date after today.");return}
    const e=[...S.bw].sort((x,y)=>x.d<y.d?-1:1),l=e[e.length-1];
    /* keep the original starting point when you only adjust the goal; set it the first time */
    if(!S.prof.goalStart&&l)S.prof.goalStart={d:today,kg:kgf(bwAvg(e,l.d))};
    S.prof.goalW=g;if(by)S.prof.goalBy=by;else delete S.prof.goalBy;bwEdit=false;toast("Goal saved");
  }
  else if(a==="bwdel"){S.bw=S.bw.filter(b=>b.d!==today);const l=[...S.bw].sort((x,y)=>x.d<y.d?-1:1).pop();S.prof.weight=l?l.kg:""}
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
    restStart(S.set.rest);
    if(firstToday)celebrate=true;
    const pf=prMap()[S.sets.length-1];
    if(pf){note=`New personal record on ${S.sel}: ${pf.join(" and ")}.`;tick(1320)}
  }
  save();render();
};
app.addEventListener("click",onClick);dbody.addEventListener("click",onClick);

/* Swipe between Progress tabs (ignored on chip rows, the chart, inputs and the exercise list's sparklines) */
let sw0=null;
app.addEventListener("touchstart",e=>{if(S.tab!=="prog"||e.touches.length>1||e.target.closest(".tpls,.chart,input,select,.pdet"))return;const t=e.touches[0];sw0={x:t.clientX,y:t.clientY}},{passive:true});
app.addEventListener("touchend",e=>{
  if(!sw0)return;const t=e.changedTouches[0],dx=t.clientX-sw0.x,dy=t.clientY-sw0.y;sw0=null;
  if(Math.abs(dx)<60||Math.abs(dy)>Math.abs(dx)*.6)return;
  const i=PTABS.findIndex(p=>p[0]===S.ptab),j=i+(dx<0?1:-1);if(j<0||j>=PTABS.length)return;
  tick(600);S.ptab=PTABS[j][0];save();render();window.scrollTo(0,0);
},{passive:true});

/* Drag to reorder workouts (Workouts > Edit split) and exercises (workout > Edit): hold the ≡ handle and move */
let drag=null;
app.addEventListener("pointerdown",e=>{
  const h=e.target.closest("[data-drag]");if(!h)return;
  e.preventDefault();
  const row=h.closest(".mrow"),rows=[...row.parentNode.querySelectorAll(".mrow")],i=rows.indexOf(row);
  const tops=rows.map(r=>r.getBoundingClientRect().top),step=rows.length>1?(tops[rows.length-1]-tops[0])/(rows.length-1):row.offsetHeight;
  drag={kind:h.dataset.drag,row,rows,i,to:i,y0:e.clientY,step};
  row.classList.add("dragging");h.setPointerCapture(e.pointerId);tick(600);
});
app.addEventListener("pointermove",e=>{
  if(!drag)return;
  const {row,rows,i,step}=drag,dy=e.clientY-drag.y0,to=Math.max(0,Math.min(rows.length-1,i+Math.round(dy/step)));
  row.style.transform=`translateY(${dy}px)`;
  if(to!==drag.to){drag.to=to;tick(500)}
  rows.forEach((r,j)=>{if(r!==row)r.style.transform=`translateY(${i<j&&j<=to?-step:to<=j&&j<i?step:0}px)`});
});
const endDrag=()=>{
  if(!drag)return;
  const {kind,rows,i,to}=drag;drag=null;
  rows.forEach(r=>{r.style.transform="";r.classList.remove("dragging")});
  if(to===i)return;
  if(kind==="tp"){const k=Object.keys(S.tp),[m]=k.splice(i,1);k.splice(to,0,m);const nt={};k.forEach(x=>{nt[x]=S.tp[x]});S.tp=nt}
  else{const L=S.tp[S.cur];if(!L)return;const [m]=L.splice(i,1);L.splice(to,0,m)}
  save();render();
};
app.addEventListener("pointerup",endDrag);app.addEventListener("pointercancel",endDrag);

const onInput=ev=>{
  const t=ev.target;
  if(t.id==="w"||t.id==="r"){paintBest();return}
  if(t.id==="ex"){qv=t.value;const s=$("#sug");if(s){s.innerHTML=sug(qv,S.mf,addOpen);s.scrollTop=0}}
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
  if(t.dataset.sel){const k=t.dataset.sel;if(k==="peq")S.peq=t.value;else if(k==="psort")S.ps=t.value;pOpen="";save();render();return}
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
    const on=st.have.has(k),fz=st.frozen.has(k),ms=st.missed.has(k),rest=!daysAt(k).includes(i);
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
      <p class="key">Tap to match your split. Days you don’t pick are rest days and never break your streak. Changes count from today; past weeks keep the days you had then.</p></div>`:"";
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
/* League carousel: start on your rank, keep header, dots, arrows and light colour in step while swiping */
function initLeague(){
  const pan=sheet.querySelector(".lspotp"),tr=pan&&pan.querySelector(".ltrack");if(!tr)return;
  const sl=[...tr.children],dots=[...pan.querySelectorAll(".ldots i")],pos=pan.querySelector(".lpos");
  const prev=pan.querySelector(".larr.prev"),next=pan.querySelector(".larr.next");
  let cur=-1;
  const paint=()=>{
    const i=Math.max(0,Math.min(sl.length-1,Math.round(tr.scrollLeft/tr.clientWidth)));if(i===cur)return;cur=i;pan.dataset.cur=i;
    dots.forEach((d,k)=>d.classList.toggle("on",k===i));pos.textContent=`${i+1} / ${sl.length}`;
    pan.style.setProperty("--rc",sl[i].dataset.c);pan.classList.toggle("dim",sl[i].classList.contains("lk"));
    prev.disabled=i===0;next.disabled=i===sl.length-1;
  };
  tr.scrollLeft=+pan.dataset.ri*tr.clientWidth;paint();
  tr.addEventListener("scroll",paint,{passive:true});
}
/* animate the carousel ourselves: a browser smooth scroll gets cancelled by the haptic tap */
function slideTo(tr,i){
  const from=tr.scrollLeft,to=i*tr.clientWidth,t0=performance.now();
  tr.style.scrollSnapType="none";
  const step=t=>{const k=Math.min(1,(t-t0)/320);tr.scrollLeft=from+(to-from)*(1-Math.pow(1-k,3));if(k<1)requestAnimationFrame(step);else tr.style.scrollSnapType=""};
  requestAnimationFrame(step);
}
function openSheet(mode){
  const cel=mode===true;
  sheet.innerHTML=sheetHTML(mode);sheetOpen=true;
  initLeague();
  sheet.classList.add("open");sheet.setAttribute("aria-hidden","false");
  wrapEl.inert=true;document.body.style.overflow="hidden";
  if(mode==="frz"||mode==="brk"){if(NATIVE)nat("haptic","medium").catch(()=>{})}
  if(mode&&mode.unlock){if(NATIVE)nat("haptic","success").catch(()=>{});else tick(1320)}
  if(cel){
    if(NATIVE)nat("haptic","success").catch(()=>{});else tick(1320);
    const num=sheet.querySelector(".sknum"),bar=sheet.querySelector("[data-w]");
    setTimeout(()=>{num.textContent=num.dataset.to;num.classList.add("bump");bar.style.width=bar.dataset.w+"%"},650);
  }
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
    setTrainDays([...cur].sort((a,b)=>a-b));save();
    const c=sheet.querySelector(".skcard"),y=c?c.scrollTop:0;
    sheet.innerHTML=sheetHTML(false);const c2=sheet.querySelector(".skcard");if(c2)c2.scrollTop=y;
    render();return;
  }
  if(ev.target.closest("[data-sk=share]")){tick(600);shareRank().then(r=>{if(r==="downloaded")toast("Rank card downloaded")}).catch(()=>toast("Couldn’t create the rank card."));return}
  if(ev.target.closest("[data-sk=ach]")){tick(600);sheet.innerHTML=achHTML();initLeague();const c=sheet.querySelector(".skcard");if(c)c.scrollTop=0;return}
  const ln=ev.target.closest("[data-sk=lnav]");
  if(ln){const pan=ln.closest(".lspotp"),tr=pan.querySelector(".ltrack"),n=tr.children.length,i=Math.max(0,Math.min(n-1,+pan.dataset.cur+(+ln.dataset.v)));slideTo(tr,i);tick(600);return}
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
  if(evt){S.set.seenEvt=evt;save();const brk=evt===st.lastBrk;
    banner(brk?`<b>Streak reset.</b> You missed ${DNAME[wdi(evt)]} after this week’s freeze.`:`<b>❄️ Streak frozen.</b> You missed ${DNAME[wdi(evt)]}; your streak is safe this time.`,()=>openSheet(brk?"brk":"frz"),brk?"bad":"frz");return}
  const u=pendingUnlock||checkUnlocks();pendingUnlock=null;
  if(u){const P=progressData(),n=u.ach.length;
    banner(u.rank?`<b>🏅 Rank up!</b> You’re now ${P.label}.`:u.first?`<b>🏅 ${n} achievement${n===1?"":"s"} unlocked</b> from your past workouts.`:`<b>🏅 ${u.ach.map(a=>a.n).join(", ")}</b> ${n===1?"tier":"tiers"} unlocked.`,()=>openSheet({unlock:u}),"win")}
}
render=function(){
  _render();
  if(locked)return;
  nativeSync();
  if(celebrate){celebrate=false;pendingUnlock=checkUnlocks();setTimeout(()=>openSheet(true),350);return}
  checkAlerts();
};

/* ---------- Backup reminder: a dot on the profile button and on Settings → Backup once a week ---------- */
const bkDue=()=>S.sets.length>=10&&Date.now()-(S.set.lastBk||0)>=7*864e5&&(S.set.bkSnooze||0)<=Date.now();

/* ---------- Progression hint: double progression. Add reps until every set at your top weight
   reaches the top of the range (8 for heavy sets, 12 for lighter ones), then add weight. ---------- */
function nextHint(e){
  const prev=sessions(e).filter(x=>x.d!==today),last=prev[prev.length-1];if(!last)return null;
  const top=Math.max(...last.sets.map(s=>s.w)),at=last.sets.filter(s=>s.w===top);
  const first=at[0].r,lo=Math.min(...at.map(s=>s.r)),goal=first<8?8:12;
  if(top>0&&lo>=goal)return {w:Math.round((top+(top>=20?2.5:1))*10)/10,r:goal===8?5:8,why:`You hit ${goal}+ reps on every set at ${top} kg. Time to go heavier.`};
  return {w:top,r:first+1,why:"Beat last time: one more rep on your first set."};
}
/* "Last best" note above Add set: the strongest set (highest estimated 1RM) of your previous session,
   plus your all-time best if that is different. The tick updates live as you change weight or reps. */
const e1rm=s=>loadOf(s)*(1+s.r/30);
function bestSets(e){
  const prev=sessions(e).filter(x=>x.d!==today);if(!prev.length)return null;
  const top=ss=>ss.reduce((a,s)=>e1rm(s)>e1rm(a)?s:a);
  const last=top(prev[prev.length-1].sets),all=top(prev.flatMap(x=>x.sets));
  return {last,all};
}
/* one tappable summary line instead of four separate notes; details open underneath */
let esumOpen=false,selSet=-1;
function exSummary(e){
  const b=bestSets(e),h=nextHint(e),prev=sessions(e).filter(x=>x.d!==today),last=prev[prev.length-1];
  const tgt=h?(isBW(e)?wtx({e,w:h.w})+" × "+h.r:h.w?h.w+" kg × "+h.r:h.r+" reps"):"";
  const head=b?`Last <b>${b.last.r} × ${wtx(b.last)}</b>${tgt?` · 🎯 <b>${tgt}</b>`:""}`:"First time: pick a weight you can lift 8–12 times";
  const bw=isBW(e)?(bwOn(today)?`Counts ${Math.round(bwShare(e)*100)}% of your body weight (${bwOn(today)} kg)${isAssist(e)?" minus the assistance":" plus any added weight"}.`:"Log your body weight in Progress → Body weight so this exercise counts in your totals."):"";
  const det=esumOpen?`<div class="edet">${last?`<p><b>Last session</b> · ${dl(last.d)}<br>${last.sets.map(s=>s.r+" × "+wtx(s)).join(", ")}</p>`:""}${b&&e1rm(b.all)>e1rm(b.last)+1e-9?`<p><b>Best ever</b> · ${b.all.r} × ${wtx(b.all)} (${dl(b.all.d)})</p>`:""}${h?`<p><b>🎯 Today’s target</b> · ${h.why}</p>`:""}${bw?`<p>${bw}</p>`:""}</div>`:"";
  return `<div class="esum"><button class="esumt" data-a="esum" aria-expanded="${esumOpen}"><span>${head}</span><i aria-hidden="true">${esumOpen?"⌄":"›"}</i></button>${h?`<button class="chip sm" data-a="hint" data-v="${h.w}:${h.r}">Use</button>`:""}</div>${det}${!b&&bw&&!esumOpen?`<p class="bwnote">${bw}</p>`:""}`;
}
/* today's sets as small chips; tap one to see it and delete it (with Undo) */
function setChips(ts,pm){
  if(!ts.length)return `<p class="empty">No sets yet. Set the weight and reps, then tap Add set.</p>`;
  const sel=ts.find(s=>s.i===selSet);
  const chips=ts.map((s,n)=>{const pr=(pm[s.i]||[]).length;return `<button class="schip${pr?" pr":""}${s.i===selSet?" sel":""}" data-a="ssel" data-v="${s.i}" aria-pressed="${s.i===selSet}" aria-label="Set ${n+1}: ${s.r} reps, ${wtx(s)}${pr?", personal record":""}">${pr?"★ ":""}${wtx(s).replace(" kg","")} × ${s.r}</button>`}).join("");
  return `<div class="card sets"><div class="sethead"><b>${fmt(vol(ts))} kg</b> lifted today · ${ts.length} set${ts.length===1?"":"s"}</div><div class="schips">${chips}</div>
  ${sel?`<div class="sact"><span>Set ${ts.indexOf(sel)+1}: ${sel.r} × ${wtx(sel)} · ${fmt(loadOf(sel)*sel.r)} kg${(pm[sel.i]||[]).map(f=>` <span class="pr">${f}</span>`).join("")}</span><button class="link danger" data-a="del" data-v="${sel.i}">Delete</button></div>`:`<p class="key">Tap a set to delete it.</p>`}</div>`;
}
function paintBest(){
  const el=$("#bestcmp");if(!el)return;
  const b=bestSets(S.sel);if(!b)return;
  const w=parseFloat($("#w").value),r=parseInt($("#r").value,10);
  if(!(w>=0)||!(r>0)){el.textContent="";el.className="";return}
  const now=e1rm({d:today,e:S.sel,w,r}),last=e1rm(b.last),pr=e1rm(b.all);
  const t=now>pr+1e-9&&pr>0?["▲ New PR","up"]:now>last+1e-9?["▲ Beats last best","up"]:Math.abs(now-last)<1e-9?["= Matches last best","eq"]:["",""];
  el.textContent=t[0];el.className=t[1];
}


/* ---------- Body weight (Progress tab): daily entries, 7-day average and a long-term goal ----------
   Goal: S.prof.goalW (kg), optional S.prof.goalBy (date) and S.prof.goalStart {d,kg}, saved when the goal is set,
   so progress is measured from where you started. */
const kgf=v=>Math.round(v*10)/10;
const dnum=k=>new Date(k+"T00:00:00").getTime();
function bwAvg(e,k){const from=ymd(new Date(dnum(k)-6*864e5)),w=e.filter(x=>x.d>=from&&x.d<=k);return w.length?w.reduce((a,x)=>a+x.kg,0)/w.length:null}
/* trend in kg per week: latest 7-day average vs the 7-day average about 4 weeks earlier (needs 2+ weeks of data) */
function bwRate(e){
  if(e.length<2)return null;
  const last=e[e.length-1].d,then=e.filter(x=>x.d<=ymd(new Date(dnum(last)-28*864e5))).pop()||e[0];
  const days=(dnum(last)-dnum(then.d))/864e5;
  return days>=14?(bwAvg(e,last)-bwAvg(e,then.d))/(days/7):null;
}
/* everything the goal panel shows, as plain numbers (tested in /tests/) */
function goalInfo(e,g){
  if(!(g&&g.kg>0)||!e.length)return null;
  const now=bwAvg(e,e[e.length-1].d),st=g.start||{d:e[e.length-1].d,kg:now},dir=st.kg>g.kg?1:-1;
  const total=Math.abs(st.kg-g.kg),done=(st.kg-now)*dir,pct=total?Math.max(0,Math.min(100,done/total*100)):100;
  const left=(now-g.kg)*dir,r=bwRate(e),reached=left<=0.3;
  const o={now,start:st,dir,total,done,pct,left:Math.max(0,left),rate:r,reached,lose:dir>0};
  if(g.by&&!reached){
    const span=dnum(g.by)-dnum(st.d),f=span>0?Math.max(0,Math.min(1,(dnum(today)-dnum(st.d))/span)):1;
    o.plan=st.kg+(g.kg-st.kg)*f;o.behind=(now-o.plan)*dir;
    const wk=(dnum(g.by)-dnum(today))/(7*864e5);
    o.need=wk>0?(g.kg-now)/wk:null;o.late=wk<=0;
    o.status=o.late?"late":Math.abs(o.behind)<=0.3?"on":o.behind>0?"behind":"ahead";
  }
  return o;
}
function goalHTML(e){
  const g={kg:parseFloat(S.prof.goalW)||0,by:S.prof.goalBy||"",start:S.prof.goalStart};
  if(bwEdit)return `<div class="gform card"><label>Goal (kg)<input id="gw" type="number" inputmode="decimal" min="20" max="400" step="0.1" value="${g.kg||""}" placeholder="e.g. 75"></label>
    <label>By (optional)<input id="gby" type="date" min="${today}" value="${g.by}"></label>
    <div class="gbtn"><button class="chip next sm" data-a="gsave">Save</button><button class="chip sm" data-a="gcancel">Cancel</button>${g.kg?`<button class="link" data-a="gclr">Remove goal</button>`:""}</div></div>`;
  if(!g.kg)return `<button class="gset" data-a="gedit"><b>🎯 Set a weight goal</b><span>Track progress from today, with an optional target date.</span></button>`;
  const o=goalInfo(e,g);
  if(!o)return `<div class="ghl"><div class="gtx"><small>WEIGHT GOAL</small><b>${g.kg} kg</b><span>Log your weight below to start tracking it.</span></div><button class="link blue gedit" data-a="gedit">Edit</button></div>`;
  const verb=o.lose?"Lost":"Gained",by=g.by?` by ${dl(g.by)}`:"";
  const pace=o.reached?"🎉 Goal reached!"
    :g.by?(o.late?`Target date passed. ${kgf(o.left)} kg to go.`
      :`${{on:"✅ On track",ahead:"🚀 Ahead",behind:"⚠️ Behind"}[o.status]}${o.status==="on"?"":` by ${kgf(Math.abs(o.behind))} kg`} · need ${o.need>0?"+":""}${kgf(o.need)} kg/week`)
    :o.rate===null?"Log a few more weeks to see your pace."
    :Math.abs(o.rate)<0.05?`Steady (${kgf(o.rate)} kg/week).`
    :(o.rate<0)===o.lose?`About ${Math.max(1,Math.round(o.left/Math.abs(o.rate)))} weeks at your pace (${o.rate>0?"+":""}${kgf(o.rate)} kg/week).`
    :`Trend is moving away (${o.rate>0?"+":""}${kgf(o.rate)} kg/week).`;
  const C=2*Math.PI*26;
  return `<div class="ghl">
    <div class="gring"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" class="gtrk"/><circle cx="32" cy="32" r="26" class="gval" stroke-dasharray="${(C*o.pct/100).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 32 32)"/></svg><b>${Math.round(o.pct)}%</b></div>
    <div class="gtx"><small>WEIGHT GOAL</small><b>${g.kg} kg${by}</b>
      <span>${verb} <b>${kgf(Math.max(0,o.done))}</b> of ${kgf(o.total)} kg · from ${kgf(o.start.kg)} kg, ${dl(o.start.d)}</span>
      <em class="gstat">${pace}</em></div>
    <button class="link blue gedit" data-a="gedit">Edit</button></div>`;
}
let bwEdit=false;
const BWR={"1m":["1M",30],"3m":["3M",91],"6m":["6M",182],"all":["All",0]};
function bwChart(e,goal){
  const key=BWR[S.bwr]?S.bwr:"1m",gs=S.prof.goalStart;
  let D=BWR[key][1];
  if(!D){const first=[e[0]&&e[0].d,gs&&gs.d].filter(Boolean).sort()[0]||today;D=Math.max(30,Math.round((dnum(today)-dnum(first))/864e5)+1)}
  const t0=dnum(today)-(D-1)*864e5,start=ymd(new Date(t0)),inR=e.filter(x=>x.d>=start&&x.d<=today);
  const chips=`<div class="bwr" role="group" aria-label="Chart range">${Object.keys(BWR).map(k=>`<button class="chip sm" data-a="bwr" data-v="${k}" aria-pressed="${k===key}">${BWR[k][0]}</button>`).join("")}</div>`;
  if(inR.length<2)return chips+`<p class="meta">${inR.length?"Log on another day to see your trend here.":"No weigh-ins in this range yet."}</p>`;
  /* up to a month: daily weigh-ins + 7-day average. Longer: one point per week (weekly average). */
  const weekly=D>31;
  let pts;
  if(weekly){const by={};inR.forEach(x=>{(by[wkKey(x.d)]=by[wkKey(x.d)]||[]).push(x)});
    pts=Object.keys(by).sort().map(k=>{const L=by[k];return {d:L[Math.floor(L.length/2)].d,kg:L.reduce((a,x)=>a+x.kg,0)/L.length}})}
  const W=300,H=96,ys=inR.map(x=>x.kg),av=weekly?pts.map(p=>p.kg):inR.map(x=>bwAvg(e,x.d));
  let plan=goal>0&&S.prof.goalBy&&gs?[gs,{d:S.prof.goalBy,kg:goal}]:null;
  /* only draw the plan line when it passes through this range's weights (otherwise it is a stray stub at the edge) */
  if(plan){const at=k=>plan[0].kg+(plan[1].kg-plan[0].kg)*Math.max(0,Math.min(1,(dnum(k)-dnum(plan[0].d))/(dnum(plan[1].d)-dnum(plan[0].d)||1)));
    const lo=Math.min(...ys)-1,hi=Math.max(...ys)+1;if(![start,today].some(k=>at(k)>=lo&&at(k)<=hi))plan=null}
  const showGoal=goal>0&&goal>=Math.min(...ys)-3&&goal<=Math.max(...ys)+3;
  const all=ys.concat(av,showGoal?[goal]:[]),mx=Math.max(...all),mn=Math.min(...all),r=mx-mn||1;
  const X=d=>((dnum(d)-t0)/864e5/(D-1)*(W-12)+6).toFixed(1),Y=y=>(H-8-(y-mn)/r*(H-16)).toFixed(1);
  const fr=[.25,.5,.75],grid=fr.map(f=>`<line x1="${(f*(W-12)+6).toFixed(1)}" x2="${(f*(W-12)+6).toFixed(1)}" y1="0" y2="${H}" class="bwgr" vector-effect="non-scaling-stroke"/>`).join("");
  const tick=f=>{const d=new Date(t0+f*(D-1)*864e5);return D>200?d.toLocaleDateString("en-US",{month:"short",year:"2-digit"}):dl(ymd(d))};
  return chips+`<svg class="bwc" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">${grid}
    ${showGoal?`<line x1="0" x2="${W}" y1="${Y(goal)}" y2="${Y(goal)}" class="bwg" vector-effect="non-scaling-stroke"/>`:""}
    ${plan?`<line x1="${X(plan[0].d)}" y1="${Y(plan[0].kg)}" x2="${X(plan[1].d)}" y2="${Y(plan[1].kg)}" class="bwp" vector-effect="non-scaling-stroke"/>`:""}
    ${weekly?"":`<polyline points="${inR.map(x=>X(x.d)+","+Y(x.kg)).join(" ")}" class="bwd" vector-effect="non-scaling-stroke"/>`}
    <polyline points="${(weekly?pts:inR).map((x,i)=>X(x.d)+","+Y(av[i])).join(" ")}" class="bwa" vector-effect="non-scaling-stroke"/></svg>
    <div class="bwax wk"><span style="left:0">${tick(0)}</span>${fr.map(f=>`<span style="left:${(f*(W-12)+6)/W*100}%;transform:translateX(-50%)">${tick(f)}</span>`).join("")}<span style="right:0">Today</span></div>
    <div class="bwax"><span><i class="ka"></i>${weekly?"weekly avg":"7-day avg"}${weekly?"":' <i class="kd"></i>daily'}${showGoal?' <i class="kg"></i>goal':""}${plan?' <i class="kp"></i>plan':""}</span><span>${kgf(Math.min(...ys))}–${kgf(Math.max(...ys))} kg</span></div>`;
}
function bwCard(){
  const e=[...S.bw].sort((a,b)=>a.d<b.d?-1:1),last=e[e.length-1],goal=parseFloat(S.prof.goalW)||0;
  const avg=last?bwAvg(e,last.d):null,todayE=last&&last.d===today;
  return `<div class="goal">${goalHTML(e)}</div>
  <div class="card bwcard"><div class="head"><h2>Body weight</h2>${last?`<span class="delta">${last.kg} kg${e.length>1?` · avg ${kgf(avg)}`:""}</span>`:""}</div>
  <div class="bwlog"><input id="bwi" type="number" inputmode="decimal" min="20" max="400" step="0.1" placeholder="${last?last.kg:"Weight"}" aria-label="Body weight in kg"><span>kg</span><button class="chip next sm" data-a="bwlog">${todayE?"Update":"Log"}</button>${todayE?`<button class="link" data-a="bwdel" aria-label="Remove today’s entry">Undo</button>`:""}</div>
  ${e.length?bwChart(e,goal):`<p class="meta">Log your weight to track it over time.</p>`}</div>`;
}

/* ---------- Rest timer: starts after each set; vibrates when done. The iPhone app also schedules
   a notification, so it still alerts you when the phone is locked. ---------- */
let restEnd=0,restT=0;
const restEl=document.createElement("div");
restEl.id="rtimer";restEl.className="rtimer";restEl.setAttribute("role","timer");
restEl.innerHTML=`<span>Rest</span><b>0:00</b><button data-r="-15" aria-label="15 seconds less">−15</button><button data-r="15" aria-label="15 seconds more">+15</button><button data-r="x">Skip</button>`;
document.body.appendChild(restEl);
const restB=restEl.querySelector("b"),mmss=s=>Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
function restPaint(){
  const left=Math.ceil((restEnd-Date.now())/1000);
  if(left>0){restB.textContent=mmss(left);restEl.classList.add("on");return}
  if(restEnd){tick(1320);if(NATIVE)nat("haptic","success").catch(()=>{});toast("Rest over. Next set!")}
  restEnd=0;clearInterval(restT);restT=0;restEl.classList.remove("on");
}
function restStart(sec){
  restEnd=sec>0?Date.now()+sec*1000:0;
  if(NATIVE)nat("rest",String(sec>0?sec:0)).catch(()=>{});
  clearInterval(restT);restT=restEnd?setInterval(restPaint,1000):0;
  if(restEnd)restPaint();else restEl.classList.remove("on");
}
restEl.addEventListener("click",e=>{
  const b=e.target.closest("[data-r]");if(!b)return;tick(600);
  const left=b.dataset.r==="x"?0:Math.ceil((restEnd-Date.now())/1000)+(+b.dataset.r);
  restStart(left>0?left:0);
});
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&restEnd)restPaint()});

/* ---------- Shareable rank card (1080×1350 PNG) ---------- */
function badgeSVG(r,sz){return rankBadge(r,sz).replace(/^[\s\S]*?<svg /,'<svg xmlns="http://www.w3.org/2000/svg" ').replace(/<\/span>\s*$/,"")}
function loadImg(src){return new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src})}
async function shareRank(){
  const P=progressData(),st=P.st,W=1080,H=1350,c=document.createElement("canvas");c.width=W;c.height=H;
  const x=c.getContext("2d"),g=x.createLinearGradient(0,0,0,H);
  g.addColorStop(0,"#2A2050");g.addColorStop(.55,"#15112A");g.addColorStop(1,"#0B0816");x.fillStyle=g;x.fillRect(0,0,W,H);
  const sg=x.createLinearGradient(0,0,0,760);sg.addColorStop(0,"rgba(255,248,220,.45)");sg.addColorStop(1,"rgba(255,240,200,0)");
  x.fillStyle=sg;x.beginPath();x.moveTo(470,0);x.lineTo(610,0);x.lineTo(920,760);x.lineTo(160,760);x.closePath();x.fill();
  const fl=x.createRadialGradient(540,700,10,540,700,300);fl.addColorStop(0,P.rank.c+"AA");fl.addColorStop(1,P.rank.c+"00");
  x.fillStyle=fl;x.beginPath();x.ellipse(540,700,340,110,0,0,Math.PI*2);x.fill();
  const img=await loadImg("data:image/svg+xml;charset=utf-8,"+encodeURIComponent(badgeSVG(P.rank,560)));
  x.save();x.shadowColor="rgba(0,0,0,.55)";x.shadowBlur=40;x.shadowOffsetY=20;x.drawImage(img,260,140,560,560);x.restore();
  const T=(t,cx,y,sz,col,sw,al)=>{x.font=`italic 900 ${sz}px "Arial Black","Helvetica Neue",Helvetica,sans-serif`;x.textAlign=al||"center";x.lineJoin="round";
    if(sw){x.lineWidth=sw;x.strokeStyle="#0B0816";x.strokeText(t,cx,y)}x.fillStyle=col;x.fillText(t,cx,y)};
  T(P.label.toUpperCase(),540,830,104,"#fff",20);
  T(fmt(P.xp)+" XP",540,910,52,"#FFD54A",12);
  [[st.n,"DAY STREAK"],[st.best,"BEST STREAK"],[st.have.size,"WORKOUT DAYS"]].forEach(([v,l],i)=>{
    const cx=200+i*340;x.fillStyle="rgba(255,255,255,.08)";x.beginPath();x.roundRect(cx-150,990,300,180,28);x.fill();
    T(String(v),cx,1095,80,"#fff",14);x.font="700 26px -apple-system,Helvetica,sans-serif";x.fillStyle="#C9C2E8";x.textAlign="center";x.fillText(l,cx,1140);
  });
  T("IRON LOG",540,1270,44,"#fff",10);
  if(S.prof.name){x.font="600 30px -apple-system,Helvetica,sans-serif";x.fillStyle="#9F98BE";x.textAlign="center";x.fillText(S.prof.name,540,1310)}
  if(NATIVE)return nat("shareImage",c.toDataURL("image/png").split(",")[1]);
  if(ANDROID){IronAndroid.saveBase64("iron-log-rank.png",c.toDataURL("image/png").split(",")[1],"image/png");return "saved"}
  const blob=await new Promise(r=>c.toBlob(r,"image/png")),f=new File([blob],"iron-log-rank.png",{type:"image/png"});
  try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:"My Iron Log rank"});return "shared"}}catch(e){if(e&&e.name==="AbortError")return "cancel"}
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="iron-log-rank.png";document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);return "downloaded";
}

/* ---------- iPhone app: keep streak reminders and the home screen widget up to date ---------- */
let natSig="",embSig="";
function weekStates(st){
  const mon=new Date(today+"T00:00:00");mon.setDate(mon.getDate()-wdi(today));
  return [0,1,2,3,4,5,6].map(i=>{const d=new Date(mon);d.setDate(mon.getDate()+i);const k=ymd(d);
    return st.have.has(k)?"on":st.frozen.has(k)?"frz":st.missed.has(k)?"miss":!daysAt(k).includes(i)?"rest":k>=today?"todo":"off"});
}
function nativeSync(){
  if(!NATIVE)return;
  const st=streakData(),P=progressData();
  const snap=JSON.stringify({day:today,n:st.n,best:st.best,done:st.done,due:st.due,risk:st.risk,frozen:st.frozenNow,
    rank:P.label,xp:P.xp,pct:Math.round(P.pct),next:P.nextLabel,toNext:P.toNext,week:weekStates(st),
    remind:!!S.set.remind,hour:+S.set.rhour||19,days:[...st.days]});
  if(snap!==natSig){natSig=snap;nat("sync",snap).catch(()=>{})}
  if(P.rank.n!==embSig){
    embSig=P.rank.n;
    loadImg("data:image/svg+xml;charset=utf-8,"+encodeURIComponent(badgeSVG(P.rank,240))).then(i=>{
      const c=document.createElement("canvas");c.width=c.height=240;c.getContext("2d").drawImage(i,0,0,240,240);
      return nat("emblem",c.toDataURL("image/png").split(",")[1]);
    }).catch(()=>{embSig=""});
  }
}

/* read-only hook for /tests/ (no eval needed, so the Content Security Policy can stay strict) */
if(TESTMODE)window.IronTest={get S(){return S},set S(v){S=v;bwDirty()},loadOf,vol,bwShare,bwDirty,today,ymd,norm,blank,setTrainDays,perfectWeeks,progressData,streakData,stalled,sessions,bwAvg,bwRate,goalInfo,RANKS};
render();

if(!NATIVE&&"serviceWorker" in navigator){
  /* when an updated service worker takes over, reload once so the new version shows immediately */
  const hadSW=!!navigator.serviceWorker.controller;let reloaded=false;
  navigator.serviceWorker.addEventListener("controllerchange",()=>{if(hadSW&&!reloaded){reloaded=true;location.reload()}});
  window.addEventListener("load",()=>{navigator.serviceWorker.register("sw.js").then(r=>r.update()).catch(()=>{})});
}
