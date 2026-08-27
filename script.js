/* ============================================================
   BIRTHDAY WEBSITE
   GALUH — 19
   ============================================================ */


/* ============================================================
   ELEMENTS
   ============================================================ */

const loadingScreen =
    document.getElementById("loadingScreen");

const loadingPercent =
    document.getElementById("loadingPercent");

const loadingProgress =
    document.getElementById("loadingLineProgress");

const openingScreen =
    document.getElementById("openingScreen");

const enterButton =
    document.getElementById("enterButton");

const yearsIntro =
    document.getElementById("yearsIntro");

const lifeCards =
    document.querySelectorAll(".life-card");

const timelineFill =
    document.getElementById("timelineFill");

const continueButton =
    document.getElementById("continueButton");

const coupleScene =
    document.getElementById("coupleScene");

const letterButton =
    document.getElementById("letterButton");

const letterScene =
    document.getElementById("letterScene");

const birthdayFinalButton =
    document.getElementById(
        "birthdayFinalButton"
    );

const finalScene =
    document.getElementById("finalScene");

const birthdayMusic =
    document.getElementById("birthdayMusic");

// Lagu lokal: diputar setelah tombol pembuka diklik agar lolos aturan autoplay browser.
if (birthdayMusic) {
    birthdayMusic.src = "assets/music/pilu-membiru.mp3";
    birthdayMusic.load();
}



/* ============================================================
   LOADING
   ============================================================ */

let loadingValue = 0;


const loadingInterval =
    setInterval(
        () => {

            loadingValue +=
                Math.floor(
                    Math.random() * 4
                ) + 1;


            if (
                loadingValue >= 100
            ) {

                loadingValue = 100;

                clearInterval(
                    loadingInterval
                );


                setTimeout(
                    () => {

                        loadingScreen.classList.add(
                            "hide"
                        );

                    },
                    700
                );

            }


            loadingPercent.textContent =
                loadingValue + "%";


            loadingProgress.style.width =
                loadingValue + "%";


        },
        45
    );



/* ============================================================
   ENTER BUTTON
   ============================================================ */

enterButton.addEventListener(
    "click",
    () => {

        openingScreen.classList.add(
            "opening-exit"
        );


        /*
         * Musik akan dicoba dimainkan
         * kalau nanti kamu memasukkan file
         * instrumental ke audio element.
         */

        if (
            birthdayMusic &&
            birthdayMusic.src
        ) {

            birthdayMusic.volume = .45;

            birthdayMusic.play()
                .catch(
                    () => {}
                );

        }


        setTimeout(
            () => {

                yearsIntro.scrollIntoView(
                    {
                        behavior: "smooth"
                    }
                );

            },
            700
        );

    }
);



/* ============================================================
   OPENING EXIT STYLE
   ============================================================ */

const openingExitStyle =
    document.createElement("style");


openingExitStyle.textContent = `

.opening-exit {

    opacity: 0 !important;

    transform:
        scale(1.08);

    filter:
        blur(10px);

    pointer-events: none;

    transition:
        opacity 1s ease,
        transform 1.2s ease,
        filter 1.2s ease;

}

`;


document.head.appendChild(
    openingExitStyle
);



/* ============================================================
   PARTICLE SYSTEM
   ============================================================ */

const canvas =
    document.getElementById(
        "particleCanvas"
    );


const ctx =
    canvas.getContext("2d");


let particles = [];


function resizeCanvas() {

    canvas.width =
        window.innerWidth *
        window.devicePixelRatio;

    canvas.height =
        window.innerHeight *
        window.devicePixelRatio;


    canvas.style.width =
        window.innerWidth + "px";

    canvas.style.height =
        window.innerHeight + "px";


    ctx.setTransform(
        window.devicePixelRatio,
        0,
        0,
        window.devicePixelRatio,
        0,
        0
    );

}


resizeCanvas();


window.addEventListener(
    "resize",
    resizeCanvas
);



/* ============================================================
   CREATE PARTICLES
   ============================================================ */

function createParticles() {

    particles = [];

    const amount =
        window.innerWidth < 600
            ? 95
            : 190;


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        particles.push({

            x:
                Math.random() *
                window.innerWidth,

            y:
                Math.random() *
                window.innerHeight,

            size:
                Math.random() *
                2.2 +
                .4,

            speed:
                Math.random() *
                .35 +
                .05,

            drift:
                (
                    Math.random() -
                    .5
                ) *
                .3,

            opacity:
                Math.random() *
                .6 +
                .1

        });

    }

}


createParticles();



/* ============================================================
   ANIMATE PARTICLES
   ============================================================ */

function animateParticles() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );


    particles.forEach(
        (
            particle
        ) => {

            particle.y -=
                particle.speed;


            particle.x +=
                particle.drift;


            if (
                particle.y < -10
            ) {

                particle.y =
                    window.innerHeight +
                    10;

            }


            if (
                particle.x < -10
            ) {

                particle.x =
                    window.innerWidth +
                    10;

            }


            if (
                particle.x >
                window.innerWidth +
                10
            ) {

                particle.x = -10;

            }


            ctx.beginPath();


            ctx.arc(
                particle.x,
                particle.y,
                particle.size,
                0,
                Math.PI * 2
            );


            ctx.fillStyle =
                `rgba(
                    244,
                    239,
                    230,
                    ${particle.opacity}
                )`;


            ctx.fill();

        }
    );


    requestAnimationFrame(
        animateParticles
    );

}


animateParticles();



/* ============================================================
   YEARS PARTICLES
   ============================================================ */

const yearsParticles =
    document.getElementById(
        "yearsParticles"
    );


function createYearsParticles() {

    if (
        !yearsParticles
    ) {
        return;
    }


    const amount =
        window.innerWidth < 600
            ? 45
            : 100;


    yearsParticles.innerHTML =
        "";


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        const dot =
            document.createElement(
                "span"
            );


        dot.style.position =
            "absolute";


        dot.style.left =
            Math.random() *
            100 +
            "%";


        dot.style.top =
            Math.random() *
            100 +
            "%";


        dot.style.width =
            Math.random() *
            3 +
            1 +
            "px";


        dot.style.height =
            dot.style.width;


        dot.style.borderRadius =
            "50%";


        dot.style.background =
            "rgba(244,239,230,.5)";


        dot.style.boxShadow =
            "0 0 12px rgba(200,170,124,.5)";


        dot.style.animation =
            `
            yearsFloat
            ${3 + Math.random() * 5}s
            ease-in-out
            infinite
            `;


        dot.style.animationDelay =
            -Math.random() *
            5 +
            "s";


        yearsParticles.appendChild(
            dot
        );

    }

}


createYearsParticles();


const particleAnimationStyle =
    document.createElement("style");


particleAnimationStyle.textContent = `

@keyframes yearsFloat {

    0%,100% {

        transform:
            translate(0,0)
            scale(.5);

        opacity:
            .15;

    }

    50% {

        transform:
            translate(
                ${Math.random() * 40 - 20}px,
                ${Math.random() * 50 - 25}px
            )
            scale(1.4);

        opacity:
            .8;

    }

}

`;


document.head.appendChild(
    particleAnimationStyle
);



/* ============================================================
   LIFE CARD OBSERVER
   ============================================================ */

const lifeObserver =
    new IntersectionObserver(
        (
            entries
        ) => {

            entries.forEach(
                (
                    entry
                ) => {

                    if (
                        entry.isIntersecting
                    ) {

                        lifeCards.forEach(
                            (
                                card
                            ) => {

                                card.classList.remove(
                                    "active"
                                );

                            }
                        );


                        entry.target.classList.add(
                            "active"
                        );

                    }

                }
            );

        },
        {
            threshold: .45
        }
    );


lifeCards.forEach(
    (
        card
    ) => {

        lifeObserver.observe(
            card
        );

    }
);



/* ============================================================
   TIMELINE PROGRESS
   ============================================================ */

function updateTimeline() {

    const timeline =
        document.getElementById(
            "lifeTimeline"
        );


    if (
        !timeline ||
        !timelineFill
    ) {

        return;

    }


    const rect =
        timeline.getBoundingClientRect();


    const total =
        timeline.offsetHeight -
        window.innerHeight;


    const passed =
        -rect.top;


    let progress =
        passed /
        total;


    progress =
        Math.max(
            0,
            Math.min(
                1,
                progress
            )
        );


    timelineFill.style.height =
        progress *
        100 +
        "%";

}


window.addEventListener(
    "scroll",
    updateTimeline,
    {
        passive: true
    }
);


updateTimeline();



/* ============================================================
   PHOTO MOUSE TILT
   ============================================================ */

const memoryPhotos =
    document.querySelectorAll(
        ".memory-photo"
    );


memoryPhotos.forEach(
    (
        photo
    ) => {

        photo.addEventListener(
            "mousemove",
            (
                event
            ) => {

                if (
                    window.innerWidth <= 800
                ) {
                    return;
                }


                const rect =
                    photo.getBoundingClientRect();


                const x =
                    (
                        event.clientX -
                        rect.left
                    ) /
                    rect.width -
                    .5;


                const y =
                    (
                        event.clientY -
                        rect.top
                    ) /
                    rect.height -
                    .5;


                const rotateX =
                    y *
                    -8;


                const rotateY =
                    x *
                    8;


                photo.style.transform =
                    `
                    perspective(900px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    scale(1.03)
                    `;

            }
        );


        photo.addEventListener(
            "mouseleave",
            () => {

                photo.style.transform =
                    "";

            }
        );

    }
);



/* ============================================================
   CONTINUE TO COUPLE
   ============================================================ */

continueButton.addEventListener(
    "click",
    () => {

        coupleScene.scrollIntoView(
            {
                behavior: "smooth"
            }
        );

    }
);



/* ============================================================
   COUPLE PHOTO CAPTIONS
   ============================================================ */

const couplePhotos =
    document.querySelectorAll(
        ".couple-photo"
    );


const coupleCaption =
    document.getElementById(
        "coupleCaption"
    );


couplePhotos.forEach(
    (
        photo
    ) => {

        photo.addEventListener(
            "click",
            () => {

                const caption =
                    photo.dataset.caption;


                coupleCaption.textContent =
                    caption;


                couplePhotos.forEach(
                    (
                        item
                    ) => {

                        item.classList.remove(
                            "selected"
                        );

                    }
                );


                photo.classList.add(
                    "selected"
                );

            }
        );

    }
);



/* ============================================================
   LETTER BUTTON
   ============================================================ */

letterButton.addEventListener(
    "click",
    () => {

        letterScene.scrollIntoView(
            {
                behavior: "smooth"
            }
        );

    }
);



/* ============================================================
   LETTER / FOR YOU — TYPEWRITER PARAGRAPH
   ============================================================ */

const letterText = document.getElementById("letterText");
const letterParagraphs = document.querySelectorAll(".letter-text p");

const letterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        letterParagraphs.forEach((paragraph) => {
            paragraph.dataset.text = paragraph.textContent.replace(/\s+/g, " ").trim();
            paragraph.textContent = "";
            paragraph.classList.add("typing-paragraph");
        });

        let delay = 350;
        letterParagraphs.forEach((paragraph) => {
            const text = paragraph.dataset.text || "";
            setTimeout(() => typeParagraph(paragraph, text), delay);
            delay += Math.max(900, text.length * 24) + 260;
        });

        letterObserver.unobserve(entry.target);
    });
}, { threshold: .25 });

function typeParagraph(element, text) {
    let i = 0;
    element.classList.add("is-typing");

    const type = () => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            const speed = text.charAt(i - 1) === "," || text.charAt(i - 1) === "." ? 55 : 22;
            setTimeout(type, speed);
        } else {
            element.classList.remove("is-typing");
            element.classList.add("typed");
        }
    };

    type();
}

if (letterText) letterObserver.observe(letterText);


/* ============================================================
   FINAL BUTTON
   ============================================================ */

birthdayFinalButton.addEventListener(
    "click",
    () => {

        finalScene.scrollIntoView(
            {
                behavior: "smooth"
            }
        );


        createFinalExplosion();

    }
);



/* ============================================================
   FINAL PARTICLE EXPLOSION
   ============================================================ */

function createFinalExplosion() {

    const amount = 80;


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        const particle =
            document.createElement(
                "span"
            );


        particle.style.position =
            "fixed";


        particle.style.left =
            "50%";


        particle.style.top =
            "50%";


        particle.style.width =
            Math.random() *
            5 +
            2 +
            "px";


        particle.style.height =
            particle.style.width;


        particle.style.borderRadius =
            "50%";


        particle.style.background =
            i % 2 === 0
                ? "#c8aa7c"
                : "#f4efe6";


        particle.style.zIndex =
            "200";


        particle.style.pointerEvents =
            "none";


        document.body.appendChild(
            particle
        );


        const angle =
            Math.random() *
            Math.PI *
            2;


        const distance =
            150 +
            Math.random() *
            500;


        const x =
            Math.cos(angle) *
            distance;


        const y =
            Math.sin(angle) *
            distance;


        particle.animate(
            [
                {
                    transform:
                        "translate(-50%,-50%) scale(1)",
                    opacity: 1
                },

                {
                    transform:
                        `
                        translate(
                            calc(-50% + ${x}px),
                            calc(-50% + ${y}px)
                        )
                        scale(0)
                        `,
                    opacity: 0
                }

            ],
            {
                duration:
                    1200 +
                    Math.random() *
                    800,

                easing:
                    "cubic-bezier(.16,1,.3,1)",

                fill:
                    "forwards"
            }
        );


        setTimeout(
            () => {

                particle.remove();

            },
            2200
        );

    }

}



/* ============================================================
   RESPONSIVE PARTICLES
   ============================================================ */

window.addEventListener(
    "resize",
    () => {

        createParticles();

        createYearsParticles();

    }
);

/* ============================================================
   REFINED PAGE MOTION
   ============================================================ */

const pageProgress = document.getElementById("pageProgress");

function updatePageProgress() {
    if (!pageProgress) return;

    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = maxScroll > 0
        ? (scrollTop / maxScroll) * 100
        : 0;

    pageProgress.style.width = progress + "%";
}

window.addEventListener("scroll", updatePageProgress, { passive: true });
updatePageProgress();


/* Very small parallax on large decorative numbers.
   It gives depth without moving the photos aggressively. */
const backgroundNumbers =
    document.querySelectorAll(".life-background-number");

function updateBackgroundParallax() {
    if (window.innerWidth <= 800) return;

    backgroundNumbers.forEach((number) => {
        const rect = number.parentElement.getBoundingClientRect();
        const center = window.innerHeight / 2;
        const distance = (rect.top + rect.height / 2) - center;
        const offset = Math.max(-28, Math.min(28, distance * -0.035));

        number.style.transform = `translate3d(0, ${offset}px, 0)`;
    });
}

window.addEventListener("scroll", updateBackgroundParallax, { passive: true });
updateBackgroundParallax();


/* Add a restrained glow to the currently focused timeline card. */
const timelineGlowObserver =
    new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.setProperty(
                    "--focus-strength",
                    "1"
                );
            }
        });
    }, { threshold: .55 });

lifeCards.forEach(card => timelineGlowObserver.observe(card));

/* ============================================================
   EXTRA CINEMATIC INTERACTION LAYER
   ============================================================ */
(function(){
    const root=document.documentElement;
    const luxLayers=document.querySelectorAll('.lux-layer');
    const isMobile=window.matchMedia('(max-width: 700px)').matches;

    // Fill each section with restrained but clearly visible ornaments.
    luxLayers.forEach((layer,sectionIndex)=>{
        const dotCount=isMobile?8:16;
        for(let i=0;i<dotCount;i++){
            const dot=document.createElement('i');
            dot.className='lux-dot';
            dot.style.left=(5+Math.random()*90)+'%';
            dot.style.top=(5+Math.random()*90)+'%';
            dot.style.setProperty('--d',(3.5+Math.random()*4)+'s');
            dot.style.setProperty('--delay',(-Math.random()*5)+'s');
            layer.appendChild(dot);
        }
        for(let i=0;i<4;i++){
            const line=document.createElement('i');
            line.className='lux-line';
            line.style.left=(8+Math.random()*84)+'%';
            line.style.top=(8+Math.random()*75)+'%';
            line.style.setProperty('--r',(15+Math.random()*70)+'deg');
            line.style.animationDelay=(-Math.random()*6)+'s';
            layer.appendChild(line);
        }
        for(let i=0;i<2;i++){
            const circle=document.createElement('i');
            circle.className='lux-circle';
            circle.style.left=(10+Math.random()*75)+'%';
            circle.style.top=(15+Math.random()*65)+'%';
            circle.style.setProperty('--s',(100+Math.random()*170)+'px');
            circle.style.animationDuration=(14+Math.random()*12)+'s';
            circle.style.animationDelay=(-Math.random()*8)+'s';
            layer.appendChild(circle);
        }
        for(let i=0;i<2;i++){
            const cross=document.createElement('i');
            cross.className='lux-crosshair';
            cross.style.left=(7+Math.random()*86)+'%';
            cross.style.top=(10+Math.random()*75)+'%';
            cross.style.transform=`scale(${.65+Math.random()*.55})`;
            layer.appendChild(cross);
        }
        const star=document.createElement('i');
        star.className='lux-star';
        star.style.left=(45+Math.random()*25)+'%';
        star.style.top=(15+Math.random()*65)+'%';
        star.style.animationDelay=(-Math.random()*3)+'s';
        layer.appendChild(star);
    });

    // Cursor spotlight/parallax: makes the decorative layer respond to movement.
    if(!isMobile){
        window.addEventListener('pointermove',e=>{
            root.style.setProperty('--mx',e.clientX+'px');
            root.style.setProperty('--my',e.clientY+'px');
            document.querySelectorAll('.opening-glow,.years-big-glow,.letter-glow,.final-halo').forEach((el,i)=>{
                const x=(e.clientX/window.innerWidth-.5)*(i%2?16:-12);
                const y=(e.clientY/window.innerHeight-.5)*(i%2?-12:10);
                el.style.transform=`translate3d(${x}px,${y}px,0)`;
            });
        },{passive:true});
    }

    // More expressive scroll reveal without changing the existing layout.
    const revealTargets=document.querySelectorAll('.life-card,.couple-header,.couple-photo,.couple-caption,.letter-content,.final-content');
    const revealObserver=new IntersectionObserver(entries=>{
        entries.forEach(entry=>{
            if(entry.isIntersecting){
                entry.target.classList.add('is-revealed');
            }
        });
    },{threshold:.18,rootMargin:'0px 0px -8% 0px'});
    revealTargets.forEach(el=>revealObserver.observe(el));

    // Button click creates a small elegant burst rather than loud confetti.
    function burst(x,y,count=14){
        const layer=document.createElement('div');
        layer.className='click-burst';
        Object.assign(layer.style,{position:'fixed',left:x+'px',top:y+'px',width:'1px',height:'1px',zIndex:120,pointerEvents:'none'});
        for(let i=0;i<count;i++){
            const p=document.createElement('i');
            const a=(Math.PI*2/count)*i;
            const d=28+Math.random()*48;
            p.style.cssText=`position:absolute;left:0;top:0;width:${Math.random()*3+2}px;height:${Math.random()*3+2}px;border-radius:50%;background:rgba(200,170,124,.9);box-shadow:0 0 12px rgba(200,170,124,.7);transform:translate(-50%,-50%);`;
            p.animate([{transform:'translate(-50%,-50%) scale(.4)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*d}px),calc(-50% + ${Math.sin(a)*d}px)) scale(0)`,opacity:0}],{duration:650+Math.random()*350,easing:'cubic-bezier(.22,1,.36,1)'});
            layer.appendChild(p);
        }
        document.body.appendChild(layer);
        setTimeout(()=>layer.remove(),1200);
    }
    document.addEventListener('click',e=>{
        if(e.target.closest('button')) burst(e.clientX,e.clientY);
    });

    // Couple gallery gets a stronger active-photo interaction.
    document.querySelectorAll('.couple-photo').forEach((photo,index)=>{
        photo.addEventListener('click',()=>{
            document.querySelectorAll('.couple-photo').forEach(p=>p.classList.remove('selected'));
            photo.classList.add('selected');
            photo.style.setProperty('--photo-delay',index*80+'ms');
        });
    });

    // Progress glow at the top follows scroll position.
    const progress=document.getElementById('pageProgress');
    function updatePageProgress(){
        if(!progress)return;
        const max=document.documentElement.scrollHeight-window.innerHeight;
        const pct=max>0?(window.scrollY/max)*100:0;
        progress.style.width=pct+'%';
        progress.style.boxShadow=`0 0 ${8+pct/8}px rgba(200,170,124,.75)`;
    }
    window.addEventListener('scroll',updatePageProgress,{passive:true});
    updatePageProgress();
})();

/* ============================================================
   EXTRA MOVING SPRINKLES
   ============================================================ */
(function createSprinkles(){
    const fields = document.querySelectorAll(".sprinkle-field");
    fields.forEach((field, fieldIndex) => {
        const count = window.innerWidth < 700 ? 34 : 58;
        for(let i=0;i<count;i++){
            const dot=document.createElement("span");
            dot.className="sprinkle";
            dot.style.left=(Math.random()*100)+"%";
            dot.style.top=(Math.random()*100)+"%";
            dot.style.setProperty("--size", (Math.random()*3+1)+"px");
            dot.style.setProperty("--delay", (Math.random()*8)+"s");
            dot.style.setProperty("--duration", (7+Math.random()*10)+"s");
            dot.style.setProperty("--dx", ((Math.random()-.5)*70)+"px");
            dot.style.setProperty("--dy", (-20-Math.random()*80)+"px");
            field.appendChild(dot);
        }
    });
})();
