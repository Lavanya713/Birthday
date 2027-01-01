const SECRET_PASSWORD = "navyasreelavanya";

function showPassword() {
    document.getElementById("envelopeSection")
        .classList.add("hidden");

    document.getElementById("passwordSection")
        .classList.remove("hidden");
}

function checkPassword() {
    const enteredPassword =
        document.getElementById("password").value;

    if (enteredPassword === SECRET_PASSWORD) {
        document.getElementById("passwordSection")
            .classList.add("hidden");

        document.getElementById("letterSection")
            .classList.remove("hidden");
    } else {
        document.getElementById("error").textContent =
            "Wrong password! Try again ❤️";
    }
}

function revealFace() {
    document.getElementById("letterSection")
        .classList.add("hidden");

    document.getElementById("faceSection")
        .classList.remove("hidden");

    startParticleReveal();
}

function startParticleReveal() {

    const canvas = document.getElementById("particleCanvas");
    const ctx = canvas.getContext("2d");
    const photo = document.getElementById("herPhoto");

    canvas.width = 850;
canvas.height = 750;

    function createParticles() {

        const offscreen = document.createElement("canvas");
        const offCtx = offscreen.getContext("2d");

        const imageWidth = 520;
        const imageHeight = 650;

        offscreen.width = imageWidth;
        offscreen.height = imageHeight;

        offCtx.drawImage(
            photo, 0, 0, imageWidth, imageHeight
        );

        const imageData = offCtx.getImageData(
            0, 0, imageWidth, imageHeight
        ).data;

        const particles = [];

        for (let y = 0; y < imageHeight; y += 4) {
            for (let x = 0; x < imageWidth; x += 4) {

                const index = (y * imageWidth + x) * 4;

                const r = imageData[index];
                const g = imageData[index + 1];
                const b = imageData[index + 2];
                const a = imageData[index + 3];

                if (a < 100) continue;

                particles.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,

                    targetX: (canvas.width - imageWidth) / 2 + x,
                    targetY: (canvas.height - imageHeight) / 2 + y,

                    color: `rgb(${r},${g},${b})`,
                    radius: Math.random() * 1.8 + 1
                });
            }
        }

        return particles;
    }

    if (!photo.complete || !photo.naturalWidth) {
        photo.onload = () => startParticleReveal();
        return;
    }

    const particles = createParticles();

    const start = performance.now();
    const duration = 6500;

    function animate(now) {

        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);

        const eased = 1 - Math.pow(1 - progress, 3);

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (const p of particles) {

            const scatterX = Math.sin(p.y * 0.04 + now * 0.001)
                * 35 * (1 - eased);

            const scatterY = Math.cos(p.x * 0.03 + now * 0.001)
                * 35 * (1 - eased);

            const currentX =
                p.x + (p.targetX - p.x) * eased + scatterX;

            const currentY =
                p.y + (p.targetY - p.y) * eased + scatterY;

            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(
                currentX,
                currentY,
                p.radius,
                0,
                Math.PI * 2
            );
            ctx.fill();
        }

        if (progress < 1) {
    requestAnimationFrame(animate);
} else {
    photo.classList.add("show");
    canvas.style.opacity = "0";
}
    }

    requestAnimationFrame(animate);
}