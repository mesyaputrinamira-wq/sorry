/* ===========================
   LOADING
=========================== */

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.pointerEvents = "none";

        setTimeout(() => {
            loader.style.display = "none";
        }, 800);

    }, 2000);

});


/* ===========================
   TYPING EFFECT
=========================== */

const text =
"Aku tahu kata maaf mungkin tidak akan langsung menghapus rasa kecewa yang kamu rasakan. Tapi aku ingin kamu tahu kalau aku benar-benar menyesali semuanya. Aku ingin memperbaiki semuanya, sedikit demi sedikit, lewat tindakan nyata.";

let i = 0;

function typing() {

    if (i < text.length) {

        document.getElementById("typing").innerHTML += text.charAt(i);

        i++;

        setTimeout(typing, 40);

    }

}

typing();


/* ===========================
   START BUTTON
=========================== */

const startBtn = document.getElementById("startBtn");
const music = document.getElementById("music");

startBtn.addEventListener("click", () => {

    music.play().catch(() => {});

    document.querySelector(".letter").scrollIntoView({
        behavior: "smooth"
    });

});


/* ===========================
   COUNTDOWN
=========================== */

/*
Ubah tanggal di bawah ini sesuai
hari kalian mulai memperbaiki hubungan.
*/

const targetDate = new Date("2026-12-31 00:00:00").getTime();

setInterval(() => {

    const now = new Date().getTime();

    const distance = targetDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor((distance % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60));

    const minutes = Math.floor((distance % (1000 * 60 * 60))
        / (1000 * 60));

    const seconds = Math.floor((distance % (1000 * 60))
        / 1000);

    document.getElementById("days").textContent = days;

    document.getElementById("hours").textContent = hours;

    document.getElementById("minutes").textContent = minutes;

    document.getElementById("seconds").textContent = seconds;

}, 1000);


/* ===========================
   SCROLL REVEAL
=========================== */

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.2
});

document.querySelectorAll(".hidden").forEach(el => {
    observer.observe(el);
});


/* ===========================
   HEART PARTICLES
=========================== */

const hearts = document.getElementById("hearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.innerHTML = "❤";

    heart.className = "heart";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = Math.random() * 20 + 18 + "px";

    heart.style.animationDuration = (Math.random() * 4 + 5) + "s";

    hearts.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 8000);

}

setInterval(createHeart, 500);


/* ===========================
   VIRTUAL HUG
=========================== */

document.getElementById("hugBtn").addEventListener("click", () => {

    for (let i = 0; i < 60; i++) {

        setTimeout(createHeart, i * 60);

    }

    alert("🤍 Terima kasih sudah membaca semuanya. Semoga kita bisa memperbaiki semuanya bersama.");

});


/* ===========================
   AUTO PLAY MUSIC
=========================== */

window.addEventListener("click", () => {

    music.play().catch(() => {});

}, {
    once: true
});

