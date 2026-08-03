/*=========================================
        PREMIUM MORNING PAGE
=========================================*/

const message = `

Sabahın xeyir, Lalə. ☀️🌷💐

Ümid edirəm bu günün çox gözəl keçər. Hər şey istədiyin kimi olar və gün ərzində üzündən təbəssüm əskik olmaz 🤗🤍
Gülümsəməyi unutma 😀😉😊

`;

const typing = document.getElementById("typing");
const card = document.querySelector(".card");

let i = 0;

/*=========================================
        TYPE WRITER
=========================================*/

function typeWriter() {

    if (i < message.length) {

        typing.innerHTML += message.charAt(i);

        i++;

        setTimeout(typeWriter, 28);

    }

}

typeWriter();

/*=========================================
        FLOATING PARTICLES
=========================================*/

const particles = document.getElementById("particles");

for(let p = 0; p < 45; p++){

    const item = document.createElement("div");

    item.className = "particle";

    const size = Math.random()*5 + 2;

    item.style.width = size + "px";
    item.style.height = size + "px";

    item.style.left = Math.random()*100 + "vw";

    item.style.animationDuration =
        (8 + Math.random()*10) + "s";

    item.style.animationDelay =
        (Math.random()*8) + "s";

    item.style.opacity =
        Math.random()*0.6;

    particles.appendChild(item);

}

/*=========================================
        PETALS
=========================================*/

const petals = document.getElementById("petals");

for(let i=0;i<18;i++){

    const petal=document.createElement("div");

    petal.className="petal";

    petal.style.left=Math.random()*100+"vw";

    petal.style.animationDuration=
    (10+Math.random()*8)+"s";

    petal.style.animationDelay=
    (Math.random()*10)+"s";

    petal.style.opacity=
    .5+Math.random()*.5;

    petal.style.transform=
    `scale(${.6+Math.random()})`;

    petals.appendChild(petal);

}

/*=========================================
        3D CARD
=========================================*/

document.addEventListener("mousemove",(e)=>{

    const x=(window.innerWidth/2-e.clientX)/30;

    const y=(window.innerHeight/2-e.clientY)/30;

    card.style.transform=`
    rotateY(${-x}deg)
    rotateX(${y}deg)
    `;

});

document.addEventListener("mouseleave",()=>{

    card.style.transform="rotateX(0) rotateY(0)";

});

/*=========================================
        MOBILE TILT
=========================================*/

window.addEventListener("deviceorientation",(e)=>{

    if(e.beta===null) return;

    const x=e.gamma/5;

    const y=e.beta/10;

    card.style.transform=
    `rotateY(${x}deg)
     rotateX(${-y}deg)`;

});

/*=========================================
        CARD FLOAT
=========================================*/

let t=0;

function floatCard(){

    t+=0.02;

    card.style.marginTop=
    Math.sin(t)*5+"px";

    requestAnimationFrame(floatCard);

}

floatCard();
/*=========================================
            HEART BUTTON
=========================================*/

const heart = document.getElementById("heart");

heart.addEventListener("click", () => {

    heart.innerHTML = "❤️";

    heart.animate([
        { transform: "scale(1)" },
        { transform: "scale(1.35)" },
        { transform: "scale(1)" }
    ], {
        duration: 450,
        easing: "ease-out"
    });

    // Vibrasiya (telefon)
    if (navigator.vibrate) {
        navigator.vibrate(40);
    }

    // Uçan ürəklər
    createHearts();

    // Konfetti
    createConfetti();

    // Musiqi
    playMusic();

});

/*=========================================
            MUSIC
=========================================*/

const music = document.getElementById("music");

let started = false;

function playMusic(){

    if(started) return;

    started = true;

    music.volume = 0;

    music.play().catch(()=>{});

    let volume = 0;

    const fade = setInterval(()=>{

        volume += 0.05;

        if(volume >= 0.35){

            volume = 0.35;

            clearInterval(fade);

        }

        music.volume = volume;

    },200);

}
/*=========================================
            FLOATING HEARTS
=========================================*/

function createHearts(){

    for(let i=0;i<18;i++){

        const h=document.createElement("div");

        h.className="flying-heart";

        h.innerHTML="❤️";

        h.style.left=
        (window.innerWidth/2-10)+"px";

        h.style.top=
        (window.innerHeight/2+100)+"px";

        h.style.setProperty(
            "--x",
            (Math.random()*240-120)+"px"
        );

        h.style.fontSize=
        (18+Math.random()*18)+"px";

        document.body.appendChild(h);

        setTimeout(()=>{

            h.remove();

        },2000);

    }

}

/*=========================================
            CONFETTI
=========================================*/

function createConfetti(){

    for(let i=0;i<70;i++){

        const c=document.createElement("div");

        c.style.position="fixed";

        c.style.width="8px";
        c.style.height="14px";

        c.style.left=Math.random()*100+"vw";

        c.style.top="-20px";

        c.style.borderRadius="3px";

        const colors=[
            "#FFD166",
            "#FF8FA3",
            "#A0E7E5",
            "#BDB2FF",
            "#FFF275",
            "#FFFFFF"
        ];

        c.style.background=
        colors[Math.floor(Math.random()*colors.length)];

        c.style.pointerEvents="none";

        c.style.zIndex="999";

        c.style.transition=
        "transform 3s linear, opacity 3s linear";

        document.body.appendChild(c);

        requestAnimationFrame(()=>{

            c.style.transform=
            `translate(
            ${(Math.random()*400)-200}px,
            ${window.innerHeight+150}px)
            rotate(${Math.random()*1080}deg)`;

            c.style.opacity="0";

        });

        setTimeout(()=>{

            c.remove();

        },3000);

    }

}

/*=========================================
        PARALLAX SUN
=========================================*/

const sun=document.querySelector(".sun");

document.addEventListener("mousemove",(e)=>{

    const x=(e.clientX/window.innerWidth-.5)*20;

    const y=(e.clientY/window.innerHeight-.5)*20;

    sun.style.transform=
    `translateX(calc(-50% + ${x}px))
     translateY(${y}px)`;

});

/*=========================================
        RANDOM SHINE SPEED
=========================================*/

setInterval(()=>{

    const shine=document.querySelector(".shine");

    shine.style.animationDuration=
    (4+Math.random()*3)+"s";

},6000);

/*=========================================
        PERFORMANCE
=========================================*/

document.addEventListener("visibilitychange",()=>{

    if(document.hidden){

        music.pause();

    }else{

        if(started){

            music.play().catch(()=>{});

        }

    }

});

/*=========================================
        PREVENT DOUBLE TAP ZOOM
=========================================*/

let lastTouchEnd = 0;

document.addEventListener("touchend", function (event) {

    const now = Date.now();

    if (now - lastTouchEnd <= 300) {

        event.preventDefault();

    }

    lastTouchEnd = now;

}, { passive: false });

/*=========================================
        END
=========================================*/

console.log("Premium Morning Page Loaded ☀️");
