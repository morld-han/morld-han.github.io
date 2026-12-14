document.getElementById("year").textContent = new Date().getFullYear();

// A static surface sampled along parallel sine waves. Redraw only on resize.
const canvas = document.querySelector(".field canvas");
if (canvas) {
    const context = canvas.getContext("2d");
    const styles = getComputedStyle(canvas);
    const color = name => styles.getPropertyValue(name);

    function drawField() {
        const scale = Math.min(devicePixelRatio, 2);
        canvas.width = canvas.clientWidth * scale;
        canvas.height = canvas.clientHeight * scale;
        context.setTransform(canvas.width / 700, 0, 0, canvas.height / 480, 0, 0);
        context.strokeStyle = color("--color-primary-light");
        context.globalAlpha = 0.5;
        for (const x of [116, 584]) {
            for (const y of [60, 420]) {
                context.beginPath();
                context.moveTo(x - 5, y);
                context.lineTo(x + 5, y);
                context.moveTo(x, y - 5);
                context.lineTo(x, y + 5);
                context.stroke();
            }
        }

        for (let row = 0; row < 90; row++) {
            const z = row / 89;
            const brightness = Math.pow(Math.cos(z * 7), 4);
            context.fillStyle = color(brightness > .97 ? "--color-primary-light" : "--color-primary");
            for (let i = 0; i < 190; i++) {
                const t = i / 189;
                const x = t * 700;
                const fade = Math.sin(Math.PI * t);
                const amplitude = 115 * fade;
                const y = 230 + (z - .5) * 150
                    + amplitude * Math.sin(10 * t + 3.9 * z - 1.65)
                    + 26 * Math.cos(16 * t - 4 * z);
                const radius = .72 + z * .55;
                context.globalAlpha = fade * (.45 + .52 * brightness);
                context.beginPath();
                context.arc(x, y, radius, 0, Math.PI * 2);
                context.fill();
            }
        }
    }

    new ResizeObserver(drawField).observe(canvas);
}
