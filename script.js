function transition(page){document.body.style.opacity=0;setTimeout(()=>{window.location.href=page;},600);}
function nextPage(page){transition(page);}

function enterWorld(){
    const pass=document.getElementById("password").value.toLowerCase().trim();
    if(["kofo","kofoworola"].includes(pass)){
        document.getElementById("music").play();
        transition("welcome.html");
    } else { alert("Access denied ❌"); }
}

function petals(){for(let i=0;i<15;i++){
    const p=document.createElement("div");
    p.className="petal";
    p.innerText="🌸";
    p.style.left=Math.random()*100+"vw";
    p.style.animationDuration=(5+Math.random()*5)+"s";
    document.body.appendChild(p);
    setTimeout(()=>p.remove(),9000);
}} setInterval(petals,3000);

function sparkles(){const s=document.createElement("div");
    s.className="sparkle";
    s.innerText="✨";
    s.style.left=Math.random()*100+"vw";
    s.style.top=Math.random()*100+"vh";
    document.body.appendChild(s);
    setTimeout(()=>s.remove(),2000);
} setInterval(sparkles,500);

function startFloatingFrames(){document.querySelectorAll('.floatingFrame').forEach(el=>{el.style.animation='floatFrame 4s ease-in-out infinite alternate';});}

function startParticles(){petals();sparkles();}

function typeStory(text, el){let i=0;function typing(){if(i<text.length){el.innerHTML+=text.charAt(i);i++;setTimeout(typing,25);}}typing();}
function startParticles() {
    // Floating petals
    setInterval(() => {
        const p = document.createElement('div');
        p.className = 'petal';
        p.innerText = '🌸';
        p.style.left = Math.random()*100 + 'vw';
        p.style.animationDuration = (5+Math.random()*5)+'s';
        document.body.appendChild(p);
        setTimeout(()=>p.remove(), 9000);
    }, 3000);

    // Sparkles
    setInterval(() => {
        const s = document.createElement('div');
        s.className = 'sparkle';
        s.innerText = '✨';
        s.style.left = Math.random()*100 + 'vw';
        s.style.top = Math.random()*100 + 'vh';
        document.body.appendChild(s);
        setTimeout(()=>s.remove(), 2000);
    }, 500);
}

function startFloatingFrames() {
    document.querySelectorAll('.floatingFrame').forEach(el=>{
        el.style.animation='floatFrame 4s ease-in-out infinite alternate';
    });
}

// Page transition
function nextPage(page){
    document.body.style.opacity = 0;
    setTimeout(()=>{ window.location.href = page; }, 600);
}