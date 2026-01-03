function celebrate() {
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement("div");
        confetti.className = "confetti";
        confetti.style.left = Math.random() * window.innerWidth + "px";
        confetti.style.top = "-10px";
        confetti.style.backgroundColor =
            `hsl(${Math.random() * 360},100%,50%)`;
        confetti.style.animationDuration =
            (Math.random() * 2 + 2) + "s";
        confetti.style.animationName = "fall";
        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 3000);
    }
}

const style = document.createElement("style");
style.innerHTML = `
@keyframes fall {
    to {
        transform: translateY(110vh) rotate(360deg);
    }
}`;
document.head.appendChild(style);
