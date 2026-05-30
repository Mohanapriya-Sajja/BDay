function showPage(n){

    document.querySelectorAll(".page")
    .forEach(page => page.classList.remove("active"));

    document.getElementById("page" + n)
    .classList.add("active");

    if(n === 3){
        typeMessage();
    }

}

let started = false;

function typeMessage(){

    if(started) return;
    started = true;

    const msg = "Wishing you lots of laughter, success, and cake today. Enjoy it while you can. The uncle era has officially begun. 😎🎉";

    let i = 0;

    let area = document.getElementById("typing");

    area.innerHTML = ""; // ✅ important reset

    let timer = setInterval(() => {

        area.innerHTML += msg.charAt(i);
        i++;

        if(i >= msg.length){
            clearInterval(timer);
        }

    }, 40);

}

/* floating sparkles */
setInterval(() => {

    const star = document.createElement("div");
    star.innerHTML = "✨";

    star.style.position = "fixed";
    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 100 + "vh";
    star.style.fontSize = "25px";
    star.style.opacity = "0.8";
    star.style.pointerEvents = "none"; // ✅ important

    document.body.appendChild(star);

    star.animate([
        { opacity: 0 },
        { opacity: 1 },
        { opacity: 0 }
    ], {
        duration: 3000
    });

    setTimeout(() => {
        star.remove();
    }, 3000);

}, 400);

function toggleMusic(){

    let music = document.getElementById("bgMusic");

    if(music.paused){
        music.play();
    } else {
        music.pause();
    }
}

function blowCandle(){

    document.querySelector(".big-candle")
    .innerHTML = "🕯";

    document.getElementById("finalMessage")
    .innerHTML =
    "🎉 Wish Successfully Sent! 🎉<br><br>Have an amazing year ahead!";

    for(let i = 0; i < 100; i++){

        let confetti = document.createElement("div");
        confetti.innerHTML = "🎊";

        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-20px";

        document.body.appendChild(confetti);

        confetti.animate([
            { transform: "translateY(0)" },
            { transform: "translateY(100vh)" }
        ], {
            duration: 3000
        });

        setTimeout(() => {
            confetti.remove();
        }, 3000);

    }

}