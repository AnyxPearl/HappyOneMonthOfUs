
const fireflyContainer = document.getElementById("fireflies");

for(let i=0;i<35;i++){

    const f=document.createElement("div");

    f.className="firefly";

    f.style.left=Math.random()*100+"vw";

    f.style.top=Math.random()*100+"vh";

    f.style.animationDelay=Math.random()*3+"s";

    f.style.animationDuration=2+Math.random()*3+"s";

    fireflyContainer.appendChild(f);

}

const petals=document.getElementById("petals");

for(let i=0;i<15;i++){

    const p=document.createElement("div");

    p.innerHTML="🌻";

    p.style.position="fixed";

    p.style.left=Math.random()*100+"vw";

    p.style.top="-10vh";

    p.style.opacity=".15";

    p.style.fontSize=(20+Math.random()*25)+"px";

    p.style.animation = `fall ${8 + Math.random() * 10}s linear infinite`;

    p.style.animationDelay=Math.random()*8+"s";

    petals.appendChild(p);

}

const reveals = document.querySelectorAll(".reveal");

function revealOnScroll(){

    const trigger = window.innerHeight * 0.85;

    reveals.forEach(item=>{

        const top = item.getBoundingClientRect().top;

        if(top < trigger){

            item.classList.add("active");

        }

    });

}

window.addEventListener("scroll",revealOnScroll);

revealOnScroll();

const letter = document.querySelector(".letter");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            letter.classList.add("show");
            releasePetals();
            

            const petalContainer = document.querySelector(".letter-petals");

function releasePetals(){

    for(let i=0;i<6;i++){

        const petal = document.createElement("img");

        petal.src = "assets/images/black-red.png"; // or your sunflower

        petal.className = "letter-petal";

        petal.style.left = (45 + Math.random()*10) + "%";
        petal.style.top = "120px";

        petal.style.setProperty("--x",(Math.random()*240)-120);
        petal.style.setProperty("--r",(Math.random()*720)-360);

        petal.style.animationDelay = (i*0.15)+"s";

        petalContainer.appendChild(petal);

        petal.addEventListener("animationend",()=>{
            petal.remove();
        });

    }

}

    
        }

    });

},{
    threshold:0.35
});

observer.observe(letter);

const corners = document.querySelectorAll(".fairy-lights");

corners.forEach(corner=>{

    for(let i=0;i<18;i++){

        const light=document.createElement("div");

        light.className="fairy";

        light.style.left=(Math.random()*200)+"px";
        light.style.top=(Math.random()*200)+"px";

        light.style.animationDelay=
        (Math.random()*3)+"s";

        corner.appendChild(light);

    }

});

document.querySelectorAll(".border").forEach(border=>{

    for(let i=0;i<20;i++){

        const light=document.createElement("div");

        light.className="border-light";

        light.style.left=Math.random()*100+"%";
        light.style.top=Math.random()*100+"%";

        light.style.animationDelay=Math.random()*4+"s";

        border.appendChild(light);

    }

});

