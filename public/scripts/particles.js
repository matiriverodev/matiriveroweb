(() => {
    const hero = document.querySelector('#contenido');
    const field = hero.querySelector('.particles');
    const motion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const layers = [
        { travel: 4, count: 15800, radius: .68, opacity: .62 },
        { travel: 10, count: 2600, radius: 1.15, opacity: .82 },
        { travel: 20, count: 95, radius: 2.1, opacity: .95 }
    ];

    for (const layer of layers) {
        const canvas = document.createElement('canvas');
        layer.ctx = canvas.getContext('2d');
        if (!layer.ctx) return;
        field.append(canvas);
    }

    function draw() {
        const width = field.clientWidth;
        const height = field.clientHeight;
        const scale = Math.min(devicePixelRatio, 2);
        const narrow = width <= 800;
        const margin = Math.min(width * .18, Math.max(42, (width - 800) / 2));
        // Repetir la misma distribución al cambiar el tamaño.
        let seed = 37;
        const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;

        for (const { ctx, count, radius, opacity } of layers) {
            const canvas = ctx.canvas;
            canvas.width = Math.round(canvas.clientWidth * scale);
            canvas.height = Math.round(canvas.clientHeight * scale);
            ctx.setTransform(scale, 0, 0, scale, -canvas.offsetLeft * scale, -canvas.offsetTop * scale);
            ctx.fillStyle = '#19c3d1';
            ctx.shadowColor = '#19c3d1';
            const density = Math.min(1.6, margin / 240) * (narrow ? .78 : 1);

            for (let i = 0; i < count * density; i++) {
                // Dos curvas opuestas con mayor concentración en esquinas alternas.
                const t = random();
                const curve = .34 + .40 * Math.exp(-t * 10)
                    + .16 * Math.sin(t * 12) - .26 * Math.exp(-((t - .28) ** 2) * 360);
                const scatter = (random() + random() + random() - 1.5) * (.07 + .56 * random() ** 2);
                const x = margin * (curve + scatter);
                const y = height * t;
                if (x > margin) continue;
                const fade = Math.max(0, 1 - t) ** (narrow ? 4 : 1.4);
                const size = radius * (.32 + random());
                ctx.globalAlpha = opacity * random() * fade;
                ctx.shadowBlur = size > 1.5 ? size * 3 * scale : 0;
                ctx.beginPath();
                ctx.arc(i % 2 ? x : width - x, i % 2 ? y : height - y, size, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }

    function reset() {
        field.classList.remove('is-tracking');
        for (const { ctx } of layers) ctx.canvas.style.transform = '';
    }

    function track(event) {
        if (event.pointerType !== 'mouse') return;
        const bounds = hero.getBoundingClientRect();
        const x = 1 - 2 * (event.clientX - bounds.left) / bounds.width;
        const y = 1 - 2 * (event.clientY - bounds.top) / bounds.height;
        field.classList.add('is-tracking');
        for (const { ctx, travel } of layers) {
            ctx.canvas.style.transform = `translate(${x * travel}px, ${y * travel}px)`;
        }
    }

    function updateMotion() {
        reset();
        if (motion.matches && !navigator.maxTouchPoints) {
            hero.addEventListener('pointermove', track);
        } else {
            hero.removeEventListener('pointermove', track);
        }
    }

    new ResizeObserver(draw).observe(field);
    hero.addEventListener('pointerleave', reset);
    hero.addEventListener('pointercancel', reset);
    window.addEventListener('blur', reset);
    motion.addEventListener('change', updateMotion);
    updateMotion();
})();
