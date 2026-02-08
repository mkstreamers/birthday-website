/* PHOTO SLIDESHOW */
let images = [
    "images/PHOTO5.jpeg",
    "images/PHOTO3.jpeg",
    "images/PHOTO2.jpeg",
    "images/PHOTO4.jpeg"
];

let index = 0;
let slide = document.getElementById("slide");

setInterval(() => {
    index = (index + 1) % images.length;
    slide.src = images[index];
}, 2500);

/* SURPRISE MESSAGE */
function showSurprise() {
    document.getElementById("surprise").style.display = "block";
    startConfetti();
}

/* CONFETTI ANIMATION */
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confettiPieces = [];

function startConfetti() {
    confettiPieces = [];
    for (let i = 0; i < 200; i++) {
        confettiPieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 6 + 4,
            d: Math.random() * 10,
            color: `hsl(${Math.random() * 360},100%,70%)`
        });
    }
    animateConfetti();
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    confettiPieces.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        p.y += p.d;
        if (p.y > canvas.height) {
            p.y = 0;
            p.x = Math.random() * canvas.width;
        }
    });

    requestAnimationFrame(animateConfetti);
}
