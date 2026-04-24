/* =============================================
   Birthday Greeting — Script
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    // ——— Elements ———
    const overlay = document.getElementById('entry-overlay');
    const openBtn = document.getElementById('open-btn');
    const mainContent = document.getElementById('main-content');
    const heartsCanvas = document.getElementById('hearts-canvas');
    const confettiCanvas = document.getElementById('confetti-canvas');
    const flameContainer = document.getElementById('flame-container');
    const cake = document.querySelector('.cake');

    // ——— Entry Button ———
    openBtn.addEventListener('click', () => {
        overlay.classList.add('fade-out');
        setTimeout(() => {
            overlay.style.display = 'none';
            mainContent.classList.remove('hidden');
            startHeroAnimations();
            initHeartsCanvas();
            initScrollReveal();
            launchConfetti();
        }, 600);
    });

    // ——— Hero text reveal ———
    function startHeroAnimations() {
        const reveals = document.querySelectorAll('.reveal-text');
        reveals.forEach(el => el.classList.add('animate'));
    }

    // ——— Scroll Reveal ———
    function initScrollReveal() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

        document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
    }

    // ——— Floating Hearts Canvas ———
    function initHeartsCanvas() {
        const ctx = heartsCanvas.getContext('2d');
        let width, height;
        const hearts = [];
        const heartSymbols = ['💖', '💗', '✨', '💫', '🌸', '♥', '💛'];

        function resize() {
            width = heartsCanvas.width = window.innerWidth;
            height = heartsCanvas.height = window.innerHeight;
        }

        resize();
        window.addEventListener('resize', resize);

        class Heart {
            constructor() {
                this.reset();
                this.y = Math.random() * height;
            }

            reset() {
                this.x = Math.random() * width;
                this.y = height + 20;
                this.size = Math.random() * 16 + 10;
                this.speed = Math.random() * 0.6 + 0.2;
                this.opacity = Math.random() * 0.4 + 0.1;
                this.wobble = Math.random() * Math.PI * 2;
                this.wobbleSpeed = Math.random() * 0.02 + 0.005;
                this.wobbleRange = Math.random() * 30 + 10;
                this.symbol = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            }

            update() {
                this.y -= this.speed;
                this.wobble += this.wobbleSpeed;
                this.x += Math.sin(this.wobble) * 0.3;

                if (this.y < -30) {
                    this.reset();
                }
            }

            draw() {
                ctx.save();
                ctx.globalAlpha = this.opacity;
                ctx.font = `${this.size}px serif`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(this.symbol, this.x, this.y);
                ctx.restore();
            }
        }

        // Create particles
        const count = Math.min(Math.floor(width / 40), 35);
        for (let i = 0; i < count; i++) {
            hearts.push(new Heart());
        }

        function animate() {
            ctx.clearRect(0, 0, width, height);
            hearts.forEach(h => {
                h.update();
                h.draw();
            });
            requestAnimationFrame(animate);
        }

        animate();
    }

    // ——— Candle Blow Out ———
    let candleBlown = false;

    cake.addEventListener('click', () => {
        if (candleBlown) return;
        candleBlown = true;

        flameContainer.classList.add('blown-out');

        // Create smoke effect
        createSmoke();

        // Show wish text
        setTimeout(() => {
            const wishText = document.createElement('p');
            wishText.className = 'wish-text';
            wishText.textContent = 'May all your wishes come true 🌟';
            document.querySelector('.candle-container').appendChild(wishText);
            setTimeout(() => wishText.classList.add('visible'), 50);

            // Burst of confetti
            launchConfetti();
        }, 600);
    });

    function createSmoke() {
        const cakeRect = cake.getBoundingClientRect();
        for (let i = 0; i < 5; i++) {
            const smoke = document.createElement('div');
            smoke.style.cssText = `
                position: fixed;
                left: ${cakeRect.left + cakeRect.width / 2 - 4}px;
                top: ${cakeRect.top - 10}px;
                width: 8px;
                height: 8px;
                background: rgba(200, 200, 200, 0.4);
                border-radius: 50%;
                pointer-events: none;
                z-index: 100;
                animation: smokeRise 1.5s ease-out forwards;
                animation-delay: ${i * 0.15}s;
            `;
            document.body.appendChild(smoke);
            setTimeout(() => smoke.remove(), 2000);
        }
    }

    // ——— Confetti ———
    function launchConfetti() {
        const ctx = confettiCanvas.getContext('2d');
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;

        const pieces = [];
        const colors = [
            '#f4a0b5', '#fbc4d4', '#f5d09a', '#ffe4b5',
            '#c9b8ff', '#ffb89e', '#ff7eb3', '#ffd1dc',
            '#b5ead7', '#ffdac1', '#e2f0cb', '#c7ceea'
        ];

        for (let i = 0; i < 150; i++) {
            pieces.push({
                x: Math.random() * confettiCanvas.width,
                y: Math.random() * confettiCanvas.height - confettiCanvas.height,
                w: Math.random() * 10 + 5,
                h: Math.random() * 6 + 3,
                color: colors[Math.floor(Math.random() * colors.length)],
                speed: Math.random() * 3 + 2,
                wobble: Math.random() * Math.PI * 2,
                wobbleSpeed: Math.random() * 0.1 + 0.03,
                rotation: Math.random() * Math.PI * 2,
                rotSpeed: (Math.random() - 0.5) * 0.1,
                opacity: 1
            });
        }

        let frame = 0;
        const maxFrames = 240;

        function animateConfetti() {
            ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
            frame++;

            if (frame > maxFrames - 60) {
                pieces.forEach(p => { p.opacity = Math.max(0, p.opacity - 0.02); });
            }

            let allDone = true;

            pieces.forEach(p => {
                if (p.opacity <= 0) return;
                allDone = false;

                p.y += p.speed;
                p.wobble += p.wobbleSpeed;
                p.x += Math.sin(p.wobble) * 1.5;
                p.rotation += p.rotSpeed;

                ctx.save();
                ctx.globalAlpha = p.opacity;
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rotation);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
                ctx.restore();
            });

            if (!allDone && frame < maxFrames) {
                requestAnimationFrame(animateConfetti);
            } else {
                ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
            }
        }

        animateConfetti();
    }
});
