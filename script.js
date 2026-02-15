const canvas = document.getElementById("background");
const ctx = canvas.getContext("2d");
const messageBox = document.querySelector(".message");
const music = document.getElementById("bgMusic");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

/* 🌙 Cambiar modo */
function toggleMode(){
    document.body.classList.toggle("night");
}

/* =========================
   ✍️ EFECTO MÁQUINA DE ESCRIBIR
========================= */

const textLines = [
    "Alguien me dijo una vez:",
    "Siempre hay una razón por la que conoces a alguien.",
    "Ya sea porque tú los necesitabas a ellos para cambiar tu vida o tú eres quien va a cambiar la suya.",
    " PIWKENYEYU ❤️",
                                " —G "
];

function typeWriter() {

    // Guardamos el HTML original (incluye Snoopy)
    const originalHTML = `
        <div id="typedText"></div>
        <img src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExcnV1ZmQyODR0NGh3bjhwOHJncnpzbjIyajd0bjJ4OXVnaWs1MjJ1dSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/FqHTyEllkHxAY/giphy.gif"
             class="snoopy"
             alt="Snoopy">
    `;

    messageBox.innerHTML = originalHTML;

    const typedContainer = document.getElementById("typedText");

    let lineIndex = 0;
    let charIndex = 0;
    let currentP = document.createElement("p");
    typedContainer.appendChild(currentP);

    function type() {

        if (lineIndex < textLines.length) {

            if (charIndex < textLines[lineIndex].length) {
                currentP.innerHTML += textLines[lineIndex].charAt(charIndex);
                charIndex++;
                setTimeout(type, 40);
            } else {
                lineIndex++;
                charIndex = 0;

                if (lineIndex < textLines.length) {
                    currentP = document.createElement("p");
                    typedContainer.appendChild(currentP);
                    setTimeout(type, 300);
                }
            }
        }
    }

    type();
}

typeWriter();

/* =========================
   💖 Corazones flotantes
========================= */

function createHearts(){
    for(let i=0;i<25;i++){
        let heart=document.createElement("div");
        heart.classList.add("heart");

        heart.style.left=Math.random()*window.innerWidth+"px";
        heart.style.top=window.innerHeight+"px";
        heart.style.animationDuration=(Math.random()*5+5)+"s";

        document.body.appendChild(heart);
        setTimeout(()=>heart.remove(),8000);
    }
}

setInterval(createHearts,2000);

/* =========================
   ✨ Fondo tenue
========================= */

let particles=[];

for(let i=0;i<80;i++){
    particles.push({
        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,
        size:Math.random()*2,
        speed:Math.random()*0.3
    });
}

function animate(){
    ctx.clearRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle = document.body.classList.contains("night")
        ? "rgba(255,255,255,0.3)"
        : "rgba(255,192,203,0.3)";

    particles.forEach(p=>{
        ctx.beginPath();
        ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
        ctx.fill();
        p.y+=p.speed;
        if(p.y>canvas.height) p.y=0;
    });

    requestAnimationFrame(animate);
}

animate();

/* =========================
   📱 Efecto táctil
========================= */

document.addEventListener("click", explode);
document.addEventListener("touchstart", explode);

function explode(e){
    let x=e.clientX || e.touches[0].clientX;
    let y=e.clientY || e.touches[0].clientY;

    for(let i=0;i<6;i++){
        let heart=document.createElement("div");
        heart.classList.add("heart");
        heart.style.left=x+"px";
        heart.style.top=y+"px";
        heart.style.animation="float 3s linear forwards";
        document.body.appendChild(heart);
        setTimeout(()=>heart.remove(),3000);
    }
}

/* =========================
   🎵 Activación segura música móvil
========================= */

document.addEventListener("click", () => {
    if (music && music.paused) {
        music.play().catch(()=>{});
    }
});
