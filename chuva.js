// Chuva, neve e granizo: na frente dos cards, com respingo e pausa na rolagem
(() => {
    const canvas = document.getElementById('chuva-canvas');
    const ctx = canvas.getContext('2d');
    const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let particulas = [];
    let respingos = [];
    let tipo = 'chuva';
    let visivel = window.scrollY <= 10 ? 1 : 0; // 0 = apagado, 1 = total
    let quadro = null;
    let antes = 0;
    let ritmo = 1;

    // Gota pronta: fina, de bordas macias, quase invisível em cima
    const gota = document.createElement('canvas');
    gota.width = 6;
    gota.height = 64;
    const g = gota.getContext('2d');
    const degrade = g.createLinearGradient(0, 0, 0, 64);
    degrade.addColorStop(0, 'rgba(180,200,235,0)');
    degrade.addColorStop(0.9, 'rgba(205,220,250,1)');
    degrade.addColorStop(1, 'rgba(205,220,250,0)');
    g.fillStyle = degrade;
    g.globalAlpha = 0.35;
    g.fillRect(1, 0, 4, 64); // halo macio
    g.globalAlpha = 1;
    g.fillRect(2, 0, 2, 64); // miolo

    function redimensionar() {
        const escala = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = innerWidth * escala;
        canvas.height = innerHeight * escala;
        ctx.setTransform(escala, 0, 0, escala, 0, 0);
    }

    function nova(naTela) {
        const perto = Math.random() ** 2; // a maioria fica ao longe // profundidade: 0 longe, 1 perto
        return {
            x: Math.random() * innerWidth,
            y: naTela ? Math.random() * innerHeight : -40,
            perto,
            vel: tipo === 'neve' ? 35 + perto * 55 : 650 + perto * 750,
            fase: Math.random() * 6.28
        };
    }

    function respingar(x, y) {
        const total = tipo === 'granizo' ? 2 : 3;
        for (let i = 0; i < total; i++) {
            respingos.push({
                x, y,
                vx: (Math.random() - 0.5) * 70,
                vy: -30 - Math.random() * 60,
                vida: 1
            });
        }
    }

    function desenhar(agora) {
        const dt = Math.min((agora - antes) / 1000, 0.05);
        antes = agora;

        // Fade ao rolar, e as nuvens desaceleram junto
        const alvo = window.scrollY <= 10 ? 1 : 0;
        const passo = dt * 2;
        visivel = alvo > visivel ? Math.min(alvo, visivel + passo) : Math.max(alvo, visivel - passo);
        if (visivel !== ritmo) {
            ritmo = visivel;
            document.querySelectorAll('.nuvem-camada').forEach(nuvem => {
                nuvem.getAnimations().forEach(a => a.updatePlaybackRate(ritmo));
            });
        }

        ctx.clearRect(0, 0, innerWidth, innerHeight);

        const bordas = [...document.querySelectorAll('.previsao, .horas')]
            .map(card => card.getBoundingClientRect())
            .filter(r => r.width > 0);

        if (visivel > 0) {
            particulas.forEach((p, i) => {
                const yAntes = p.y;
                p.y += p.vel * dt;

                if (tipo === 'neve') {
                    p.fase += dt;
                    p.x += Math.sin(p.fase) * 14 * dt;
                    ctx.fillStyle = `rgba(240,246,255,${(0.25 + p.perto * 0.5) * visivel})`;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, 0.8 + p.perto * 1.8, 0, 6.29);
                    ctx.fill();
                } else if (tipo === 'granizo') {
                    ctx.fillStyle = `rgba(225,238,255,${(0.3 + p.perto * 0.4) * visivel})`;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, 1 + p.perto * 1.5, 0, 6.29);
                    ctx.fill();
                } else {
                    ctx.globalAlpha = (0.12 + p.perto * 0.33) * visivel;
                    ctx.drawImage(gota, p.x, p.y, 1.8 + p.perto * 1.4, 7 + p.perto * 20);
                    ctx.globalAlpha = 1;
                }

                // Parte das gotas bate no topo do card; o resto passa na frente
                const ponta = tipo === 'chuva' ? 7 + p.perto * 20 : 0;
                const bateu = tipo !== 'neve' && p.perto > 0.5 && bordas.some(r =>
                    yAntes + ponta < r.top && p.y + ponta >= r.top &&
                    p.x > r.left + 12 && p.x < r.right - 12);

                if (bateu) respingar(p.x, p.y + ponta);
                if (bateu || p.y > innerHeight) particulas[i] = nova(false);
            });
        }

        respingos.forEach(s => {
            s.vida -= dt * 3.5;
            s.vy += 40 * dt;
            s.x += s.vx * dt;
            s.y += s.vy * dt;
            ctx.fillStyle = `rgba(220,235,255,${Math.max(s.vida, 0) * 0.6 * visivel})`;
            ctx.beginPath();
            ctx.arc(s.x, s.y, 1, 0, 6.29);
            ctx.fill();
        });
        respingos = respingos.filter(s => s.vida > 0);

        // Para de desenhar quando não há nada para mostrar
        const ativo = visivel !== alvo || (visivel > 0 && particulas.length > 0);
        quadro = ativo ? requestAnimationFrame(desenhar) : null;
        if (!ativo) ctx.clearRect(0, 0, innerWidth, innerHeight);
    

        // Logo depois de calcular `bordas`:
const cardsVisiveis = [...document.querySelectorAll('.previsao, .horas, .icone, .datas, .horas, .horas-titulo')]
    .map(card => card.getBoundingClientRect())
    .filter(r => r.width > 0 && r.bottom > 0 && r.top < innerHeight);

// Dentro de `if (visivel > 0)`:
if (tipo !== 'neve' && cardsVisiveis.length > 0 && Math.random() < dt * 18) {
    const r = cardsVisiveis[Math.floor(Math.random() * cardsVisiveis.length)];
    const rx = r.left + 8 + Math.random() * (r.width - 16);
    const ry = r.top + 8 + Math.random() * (r.height - 16);
    respingar(rx, ry);
}

    }

    function acordar() {
        if (quadro) return;
        antes = performance.now();
        quadro = requestAnimationFrame(desenhar);
    }

    window.configurarGotas = (quantidade, novoTipo = 'chuva') => {
        tipo = novoTipo;
        respingos = [];
        if (tipo === 'chuva') quantidade = Math.round(quantidade * 2);
        particulas = semMovimento ? [] : Array.from({ length: quantidade }, () => nova(true));
        acordar();
    };

    window.addEventListener('resize', redimensionar);
    window.addEventListener('scroll', acordar, { passive: true });
    redimensionar();
})();