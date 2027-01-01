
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

async function startParticleReveal() {
    const canvas = document.getElementById("particleCanvas");
    const ctx = canvas.getContext("2d");
    const photo = document.getElementById("herPhoto");

    // Wait until the original photo is ready
    try {
        if (!photo.complete || !photo.naturalWidth) {
            await new Promise((resolve, reject) => {
                photo.onload = resolve;
                photo.onerror = reject;
            });
        }

        if (photo.decode) {
            await photo.decode();
        }
    } catch (error) {
        console.error("Photo could not be loaded:", error);
        return;
    }

    // Canvas drawing dimensions
    const W = 720;
    const H = 900;

    canvas.width = W;
    canvas.height = H;

    // Create a correctly fitted copy of the photo
    const offscreen = document.createElement("canvas");
    offscreen.width = W;
    offscreen.height = H;

    const offCtx = offscreen.getContext("2d");

    const scale = Math.min(
        560 / photo.naturalWidth,
        740 / photo.naturalHeight
    );

    const imgW = photo.naturalWidth * scale;
    const imgH = photo.naturalHeight * scale;

    const offsetX = (W - imgW) / 2;
    const offsetY = (H - imgH) / 2;

    offCtx.drawImage(
        photo,
        offsetX,
        offsetY,
        imgW,
        imgH
    );

    const imageData = offCtx.getImageData(
        0, 0, W, H
    ).data;

    const particles = [];

    // Sample the photo to create flower particles
    for (let y = 0; y < H; y += 3) {
    for (let x = 0; x < W; x += 3) {
            const index = (y * W + x) * 4;

            const r = imageData[index];
            const g = imageData[index + 1];
            const b = imageData[index + 2];
            const a = imageData[index + 3];

            if (a < 90) continue;

            // Add colourful flower-like variations
           const red = r;
const green = g;
const blue = b;

            particles.push({
                startX: Math.random() * W,
                startY: Math.random() * H,

                targetX: x,
                targetY: y,

                color: `rgb(${red},${green},${blue})`,

                size: 0.7 + Math.random() * 0.5,
                angle: Math.random() * Math.PI * 2,
                speed: 0.5 + Math.random() * 1.5
            });
        }
    }

    // Background floating flower petals
    const floatingFlowers = [];

    for (let i = 0; i < 65; i++) {
        floatingFlowers.push({
            x: Math.random() * W,
            y: Math.random() * H,
            size: 1.5 + Math.random() * 3,
            speed: 0.3 + Math.random() * 0.8,
            angle: Math.random() * Math.PI * 2,
            color: [
                "#ff72bd",
                "#ffb2d9",
                "#d98bff",
                "#ffc56e",
                "#8dcaff"
            ][Math.floor(Math.random() * 5)]
        });
    }

    // Twinkling stars
    const stars = [];

    for (let i = 0; i < 110; i++) {
        stars.push({
            x: Math.random() * W,
            y: Math.random() * H,
            size: Math.random() * 1.5 + 0.3,
            phase: Math.random() * Math.PI * 2
        });
    }

    // Draw one tiny flower using five petals
    function drawFlower(x, y, size, color, angle) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);

        ctx.fillStyle = color;

        for (let i = 0; i < 5; i++) {
            const a = (Math.PI * 2 * i) / 5;

            const px = Math.cos(a) * size * 0.75;
            const py = Math.sin(a) * size * 0.75;

            ctx.beginPath();
            ctx.arc(
                px,
                py,
                size * 0.48,
                0,
                Math.PI * 2
            );
            ctx.fill();
        }

        ctx.fillStyle = "#ffe8a3";
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.3, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    const startTime = performance.now();
    const duration = 9500;

    function animate(now) {
        const elapsed = now - startTime;

        const progress = Math.min(
            elapsed / duration,
            1
        );

        // Smooth assembly
        const eased = 1 - Math.pow(1 - progress, 3);

        ctx.clearRect(0, 0, W, H);

        // Twinkling stars in the background
        for (const star of stars) {
            const glow =
                0.3 + 0.7 *
                Math.abs(Math.sin(now * 0.001 + star.phase));

            ctx.globalAlpha = glow;
            ctx.fillStyle = "#ffffff";

            ctx.beginPath();
            ctx.arc(
                star.x,
                star.y,
                star.size,
                0,
                Math.PI * 2
            );
            ctx.fill();
        }

        ctx.globalAlpha = 1;

        // Floating flowers
        for (const flower of floatingFlowers) {
            flower.y -= flower.speed;

            if (flower.y < -10) {
                flower.y = H + 10;
                flower.x = Math.random() * W;
            }

            flower.angle += 0.01;

            drawFlower(
                flower.x,
                flower.y,
                flower.size,
                flower.color,
                flower.angle
            );
        }

        // Assemble the portrait
        for (const p of particles) {
            const swirl = (1 - eased) * 110;

            const currentX =
                p.startX +
                (p.targetX - p.startX) * eased +
                Math.sin(now * 0.0015 + p.angle) * swirl;

            const currentY =
                p.startY +
                (p.targetY - p.startY) * eased +
                Math.cos(now * 0.0015 + p.angle) * swirl;

            // Gentle movement after the portrait forms
            const breathing = eased === 1 ? 0 : 0;

            const x = currentX +
                Math.sin(now * 0.001 + p.angle) * breathing;

            const y = currentY +
                Math.cos(now * 0.001 + p.angle) * breathing;

            drawFlower(
                x,
                y,
                p.size,
                p.color,
                p.angle + now * 0.0002 * p.speed
            );
        }

        ctx.globalAlpha = 1;

        // Keep the completed portrait gently animated
        requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
}
