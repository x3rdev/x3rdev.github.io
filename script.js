// ✏️ EDIT YOUR QUESTIONS HERE
const QUESTIONS = [
    {
        question: "Where did we first meet?",
        options: ["Odegaard", "District Market", "Learning Resource Center", "Denny Room"],
        correct: 3,
        feedback: "Technically I saw you in Denny Room 🤓☝️",
        wrongFb: "Terrible guess, I can smell you through the screen"
    },
    {
        question: "If we're going out to eat, where do we usually go?",
        options: ["You decide!", "umm... idk", "Shirin's choice", "Anywhere"],
        correct: 2,
        feedback: "You have to actually pick 😼",
        wrongFb: "No 🤬😡🤬"
    },
    {
        question: "Where is the first place we kissed?",
        options: ["Under a table", "Madrona couch", "In a restaurant", "Paris"],
        correct: 1,
        feedback: "That couch is really disgusting",
        wrongFb: "Please lock in"
    },
    {
        question: "How much do you love me?",
        options: ["-0%", "10%", "🦒%", "∞%"],
        correct: 3,
        feedback: "Good answer 😤",
        wrongFb: "You're PMO'ing me off"
    }
];

let qIndex=0, score=0, answered=false;
let isLocked = false;

// Floating hearts logic
(function(){
    const c= document.getElementById('hearts-bg');
    const ic=['💕','💗','💖','🌸','🌷','💓'];
    function add(){
        const e=document.createElement('span'); e.className='fh';
        e.textContent=ic[Math.floor(Math.random()*ic.length)];
        e.style.left=Math.random()*100+'%';
        e.style.fontSize=(.5+Math.random()*.9)+'rem';
        const d=10+Math.random()*16;
        e.style.animationDuration=d+'s';
        c.appendChild(e);
        setTimeout(()=>e.remove(),(d+4)*1000);
    }
    setInterval(add,2000);
})();

function show(id){
    document.querySelectorAll('.screen').forEach(s=>{s.classList.remove('active');s.style.display='none';});
    const el=document.getElementById(id);
    el.style.display='block'; void el.offsetWidth; el.classList.add('active');
}

function startQuiz(){
    qIndex=0; score=0; show('quiz'); renderQ();
}

function renderQ(){
    answered=false;
    const q=QUESTIONS[qIndex], total=QUESTIONS.length;
    document.getElementById('qnum').textContent=qIndex+1;
    document.getElementById('qtotal').textContent=total;
    document.getElementById('q-text').textContent=q.question;
    document.getElementById('pts-lbl').textContent=score+' pts';
    document.getElementById('prog-fill').style.width=(qIndex/total*100)+'%';

    const grid=document.getElementById('options'); grid.innerHTML='';
    ['A','B','C','D'].forEach((l,i)=>{
        const b=document.createElement('button'); b.className='opt';
        b.innerHTML=`<span class="opt-ltr">${l}</span><span>${q.options[i]}</span>`;
        b.onclick=()=>pick(i,b); grid.appendChild(b);
    });
    document.getElementById('feedback').className='feedback';
    document.getElementById('next-btn').style.display='none';
}

function pick(idx,btn){
    if(answered) return;
    const q=QUESTIONS[qIndex];
    if(idx===q.correct){
        answered=true; btn.classList.add('correct'); score++;
        document.querySelectorAll('.opt').forEach((b,i)=>{if(i!==idx)b.classList.add('faded');});
        showFb(true,'✅',q.feedback);
        document.getElementById('next-btn').style.display='flex';
        document.getElementById('next-lbl').textContent=qIndex===QUESTIONS.length-1?'See Results 🎁':'Next →';
    } else {
        btn.classList.add('wrong'); showFb(false,'❌',q.wrongFb);
        setTimeout(()=>btn.classList.remove('wrong'), 600);
    }
}

function showFb(ok,ico,msg){
    const fb=document.getElementById('feedback');
    fb.className='feedback show '+(ok?'ok':'bad');
    document.getElementById('fb-ico').textContent=ico;
    document.getElementById('fb-msg').textContent=msg;
}

function nextQ(){
    qIndex++;
    isLocked = true;
    if(qIndex>=QUESTIONS.length) {
        showResults();
        setTimeout(() => {
            isLocked = false;
        }, 500);
    }
    else renderQ();
}

function showResults(){
    console.log("showResults() called");
    launchConfetti(3000);
    show('results');
}

function showValentine(){ show('valentine'); }
function handleNo(){ alert("Nice try! But you have to say yes 😉"); }
function handleYes(){ show('final'); launchConfetti(8000); }
function restart(){ startQuiz(); }

// Confetti Engine
const cnv=document.getElementById('confetti-canvas'), cctx=cnv.getContext('2d');
let pieces=[], confActive=false;
function launchConfetti(dur){
    cnv.width=window.innerWidth; cnv.height=window.innerHeight;
    confActive=true;
    for(let i=0;i<100;i++) pieces.push({
        x:Math.random()*cnv.width, y:Math.random()*cnv.height-cnv.height,
        v:2+Math.random()*3, r:Math.random()*360
    });
    animConf();
    setTimeout(()=>{confActive=false; pieces=[]; cctx.clearRect(0,0,cnv.width,cnv.height);},dur);
}
function animConf(){
    if(!confActive) return;
    cctx.clearRect(0,0,cnv.width,cnv.height);
    pieces.forEach(p=>{
        p.y+=p.v; cctx.fillStyle='#ff3d6b'; cctx.fillRect(p.x,p.y,8,8);
        if(p.y>cnv.height) p.y=-10;
    });
    requestAnimationFrame(animConf);
}

//

const dodgeBtn = document.getElementById('dodge-btn');

dodgeBtn.onclick = function() {
    if(!isLocked) {
        // Play the funny exit animation
        this.classList.add('panic-mode');

        // Optional: Change the text one last time before it vanishes
        this.innerText = "You cant click that! 🪂💨";

        // Optional: Make the "Yes" button huge to "help" them
        const yesBtn = document.querySelector('.btn-rose');
        if (yesBtn) {
            yesBtn.style.transform = "scale(1.5)";
            yesBtn.style.transition = "transform 0.5s ease";
        }
    }
};