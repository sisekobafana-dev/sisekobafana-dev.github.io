const noBtn = document.getElementById("noBtn");

// Make NO run away
noBtn.addEventListener("mouseenter", () => {
    const x = Math.random() * (window.innerWidth - 150);
    const y = Math.random() * (window.innerHeight - 150);

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});

// Confetti effect
function celebrate() {
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement("div");
        confetti.innerHTML = "🎉";
        confetti.style.position = "absolute";
        confetti.style.left = Math.random() * window.innerWidth + "px";
        confetti.style.top = "-20px";
        confetti.style.fontSize = "30px";
        confetti.style.animation = "fall 3s linear";
        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 3000);
    }
}

// Confetti animation
const style = document.createElement("style");
style.innerHTML = `
@keyframes fall {
    to {
        transform: translateY(100vh);
        opacity: 0;
    }
}`;
document.head.appendChild(style);

document.addEventListener("mousemove", (e) => {
    const heart = document.createElement("div");
    heart.classList.add("cursor-heart");

    const hearts = ["💖", "💕", "💗", "💞"];
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.left = e.clientX + "px";
    heart.style.top = e.clientY + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 1500);
});

const heartEmojis = ["💖", "💕", "💗", "💓", "💞"];
const nameLetters = ["N", "A", "N", "D", "I"];

// Heart math
function heartShape(t) {
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y =
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t);
    return { x, y };
}

// Create heart cloud that spells NANDI
function createHeartCloud() {
    const heart = document.createElement("div");
    heart.classList.add("floating-heart");

    const letter =
        nameLetters[Math.floor(Math.random() * nameLetters.length)];
    const emoji =
        heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

    heart.textContent = `${emoji} ${letter}`;

    const t = Math.random() * Math.PI * 2;
    const pos = heartShape(t);

    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2 + 100;

    heart.style.left = centerX + pos.x * 15 + "px";
    heart.style.top = centerY - pos.y * 15 + "px";

    heart.style.fontSize = Math.random() * 10 + 26 + "px";

    heart.style.animationDuration =
        Math.random() * 6 + 10 + "s, " +
        (Math.random() * 2 + 2.5) + "s";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 16000);
}

// Spawn hearts
const heartInterval = setInterval(createHeartCloud, 450);

// 💥 CONFETTI HEART EXPLOSION ON YES
function celebrate() {
    clearInterval(heartInterval);

    for (let i = 0; i < 150; i++) {
        const confetti = document.createElement("div");
        confetti.textContent =
            heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        confetti.style.position = "fixed";
        confetti.style.left = window.innerWidth / 2 + "px";
        confetti.style.top = window.innerHeight / 2 + "px";
        confetti.style.fontSize = Math.random() * 20 + 20 + "px";
        confetti.style.color = "#fff";
        confetti.style.pointerEvents = "none";
        confetti.style.transform =
            `translate(${Math.random() * 400 - 200}px, ${Math.random() * 400 - 200}px)`;
        confetti.style.animation = "explode 2s ease-out forwards";

        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 2000);
    }

    setTimeout(() => {
        alert("She said YES!!! 💖🥰");
    }, 500);
}
