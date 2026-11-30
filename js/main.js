// ===== Links de contato =====
// Troque os valores abaixo pelos seus dados reais.
const CONTATO = {
    email: "gumedeiroscunha2@gmail.com",
    github: "https://github.com/gustavomedeirocunha", 
    linkedin: "https://www.linkedin.com/in/gustavo-medeiros-cunha", 
    instagram: "https://www.instagram.com/gustavo_medeiros_cunha/",
    whatsNumero: "5511916779092", 
    whatsMsg: "Oi, Gustavo! Vi o seu portfólio e quero conversar."
};

const ligar = (classe, href) =>
    document.querySelectorAll(".link-" + classe).forEach((a) => (a.href = href));

ligar("email", "mailto:" + CONTATO.email + "?subject=" + encodeURIComponent("Contato pelo portfólio"));
ligar("github", CONTATO.github);
ligar("linkedin", CONTATO.linkedin);
ligar("instagram", CONTATO.instagram);
ligar("whatsapp", "https://wa.me/" + CONTATO.whatsNumero + "?text=" + encodeURIComponent(CONTATO.whatsMsg));

// Evita injetar HTML vindo de texto
const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ESCAPES[c]);

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/";

// ===== Skills =====

const SKILLS = [
    { nome: "HTML", icone: DEVICON + "html5/html5-original.svg" },
    { nome: "CSS", icone: DEVICON + "css3/css3-original.svg" },
    { nome: "JS", icone: DEVICON + "javascript/javascript-original.svg" },
    { nome: "Java", icone: DEVICON + "java/java-original.svg" },
    { nome: "Python", icone: DEVICON + "python/python-original.svg" },
    { nome: "MySQL", icone: DEVICON + "mysql/mysql-original.svg" },
    { nome: "Android Studio", icone: DEVICON + "androidstudio/androidstudio-original.svg" },
    { nome: "PHP", icone: DEVICON + "php/php-original.svg" }
];

// ===== Projetos =====
const PROJETOS = [
    {
        titulo: "Site do TCC",
        texto: "Consultoria Apis, que faz sites para empresas. O site da Lupita é o cliente de exemplo.",
        imagem: "./img/proj-tcc.png",
        alt: "Página inicial do site da Lupita, do Instituto Percorre",
        link: "https://github.com/Pedropii77/pi-devweb-n1-202602-apis"
    },
    {
        titulo: "Aulas do Percorre",
        texto: "Exercícios e atividades do curso de Desenvolvimento Web do Instituto Percorre.",
        imagem: "./img/proj-percorre.png",
        alt: "Camiseta roxa do Instituto Percorre",
        link: "https://github.com/gustavomedeirocunha/aulas-percorre-noite-202602" 
    },
    {
        titulo: "Este portfólio",
        texto: "Meu site pessoal, feito do zero para mostrar meus projetos e formas de contato.",
        imagem: "./img/proj-portfolio.png",
        alt: "Página inicial do portfólio de Gustavo Medeiros Cunha",
        link: "https://github.com/gustavomedeirocunha/portifolio-percorre-202602"
    }
];

// ===== Animação de entrada (reveal) =====
const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function iniciarReveal() {
    const itens = document.querySelectorAll(".reveal");
    if (reduzMovimento || !("IntersectionObserver" in window)) {
        itens.forEach((el) => el.classList.add("visivel"));
        return;
    }
    const obs = new IntersectionObserver((entradas) => {
        entradas.forEach((e) => {
            if (e.isIntersecting) {
                e.target.classList.add("visivel");
                obs.unobserve(e.target);
            }
        });
    }, { threshold: 0.15 });

    // pequeno atraso em cascata para irmãos
    document.querySelectorAll(".inicio-texto, .contatos-grid, .projetos-grid").forEach((grupo) => {
        grupo.querySelectorAll(".reveal").forEach((el, i) => el.style.setProperty("--atraso", i * 0.12 + "s"));
    });
    itens.forEach((el) => obs.observe(el));
}

// ===== Projetos =====
const projetosGrid = document.getElementById("projetosGrid");
if (projetosGrid) {
    projetosGrid.innerHTML = PROJETOS.map((p) => `
        <article class="projeto-card reveal">
            <div class="projeto-img"><img src="${esc(p.imagem)}" alt="${esc(p.alt)}" loading="lazy"></div>
            <div class="projeto-info">
                <h3>${esc(p.titulo)}</h3>
                <p>${esc(p.texto)}</p>
                <a class="projeto-link" href="${esc(p.link)}" target="_blank" rel="noopener">Ver no GitHub</a>
            </div>
        </article>`).join("");
}

// ===== Carrossel de skills =====
const skillsTrack = document.getElementById("skillsTrack");
const skillsDots = document.getElementById("skillsDots");
const skillsPrev = document.getElementById("skillsPrev");
const skillsNext = document.getElementById("skillsNext");

if (skillsTrack && skillsDots && skillsPrev && skillsNext) {
    skillsTrack.innerHTML = SKILLS.map((s) => `
        <article class="skill-card">
            <h3 class="skill-nome${s.nome.length > 8 ? " longo" : ""}">${esc(s.nome)}</h3>
            <img src="${esc(s.icone)}" alt="Logo ${esc(s.nome)}" draggable="false">
        </article>`).join("");

    const cards = skillsTrack.querySelectorAll(".skill-card");

    // Largura de um card + espaço entre eles
    const passo = () => {
        const gap = parseFloat(getComputedStyle(skillsTrack).columnGap) || 0;
        return cards[0].offsetWidth + gap;
    };

    const totalPosicoes = () => {
        const visiveis = Math.max(1, Math.round(skillsTrack.clientWidth / passo()));
        return Math.max(1, cards.length - visiveis + 1);
    };

    const indiceAtual = () => Math.round(skillsTrack.scrollLeft / passo());

    function atualizar() {
        const atual = Math.min(indiceAtual(), totalPosicoes() - 1);
        skillsDots.querySelectorAll(".skills-dot").forEach((dot, i) => {
            const ativo = i === atual;
            dot.classList.toggle("ativo", ativo);
            if (ativo) dot.setAttribute("aria-current", "true");
            else dot.removeAttribute("aria-current");
        });
        skillsPrev.disabled = skillsTrack.scrollLeft <= 2;
        skillsNext.disabled = skillsTrack.scrollLeft >= skillsTrack.scrollWidth - skillsTrack.clientWidth - 2;
    }

    function montarDots() {
        skillsDots.innerHTML = "";
        for (let i = 0; i < totalPosicoes(); i++) {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.className = "skills-dot";
            dot.setAttribute("aria-label", `Ir para a skill ${i + 1}`);
            dot.addEventListener("click", () => skillsTrack.scrollTo({ left: i * passo(), behavior: "smooth" }));
            skillsDots.appendChild(dot);
        }
        atualizar();
    }

    let timerResize;
    window.addEventListener("resize", () => {
        clearTimeout(timerResize);
        timerResize = setTimeout(montarDots, 150);
    });

    skillsPrev.addEventListener("click", () => skillsTrack.scrollBy({ left: -passo(), behavior: "smooth" }));
    skillsNext.addEventListener("click", () => skillsTrack.scrollBy({ left: passo(), behavior: "smooth" }));
    skillsTrack.addEventListener("scroll", atualizar, { passive: true });

    montarDots();

    // Animação: os cards inclinam seguindo o mouse (efeito 3D)
    if (!reduzMovimento) {
        cards.forEach((card) => {
            card.addEventListener("pointermove", (e) => {
                if (e.pointerType !== "mouse") return;
                const r = card.getBoundingClientRect();
                const x = (e.clientX - r.left) / r.width - 0.5;
                const y = (e.clientY - r.top) / r.height - 0.5;
                card.style.transform = `perspective(700px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) scale(1.04)`;
            });
            card.addEventListener("pointerleave", () => (card.style.transform = ""));
        });
    }

    // Animação: avança sozinho, pausa quando o mouse/dedo está em cima
    if (!reduzMovimento) {
        let pausado = false;
        const area = skillsTrack.closest(".skills-carrossel");
        ["mouseenter", "focusin", "touchstart"].forEach((ev) => area.addEventListener(ev, () => (pausado = true), { passive: true }));
        ["mouseleave", "focusout", "touchend"].forEach((ev) => area.addEventListener(ev, () => (pausado = false), { passive: true }));

        setInterval(() => {
            if (pausado || document.hidden) return;
            const fim = skillsTrack.scrollLeft >= skillsTrack.scrollWidth - skillsTrack.clientWidth - 2;
            if (fim) skillsTrack.scrollTo({ left: 0, behavior: "smooth" });
            else skillsTrack.scrollBy({ left: passo(), behavior: "smooth" });
        }, 3500);
    }
}

iniciarReveal();

// ===== Efeito de digitação no subtítulo =====
const digitando = document.getElementById("digitando");
if (digitando && !reduzMovimento) {
    const texto = digitando.textContent;
    digitando.style.minWidth = digitando.offsetWidth + "px"; // evita o texto "pular"
    digitando.textContent = "";
    let i = 0;
    setTimeout(function digitar() {
        digitando.textContent = texto.slice(0, ++i);
        if (i < texto.length) setTimeout(digitar, 70);
    }, 700);
}

// ===== Header: sombra ao rolar + link da seção atual + botão de topo =====
const header = document.getElementById("header");
const voltarTopo = document.getElementById("voltarTopo");

window.addEventListener("scroll", () => {
    header.classList.toggle("rolou", window.scrollY > 10);
    voltarTopo.classList.toggle("mostrar", window.scrollY > 600);
}, { passive: true });

voltarTopo.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const linksMenu = document.querySelectorAll(".navbar-menu a");
if ("IntersectionObserver" in window) {
    const secoes = ["inicio", "sobre", "skills", "contatos"].map((id) => document.getElementById(id));
    const obsMenu = new IntersectionObserver((entradas) => {
        entradas.forEach((e) => {
            if (e.isIntersecting) {
                linksMenu.forEach((a) => a.classList.toggle("ativo", a.getAttribute("href") === "#" + e.target.id));
            }
        });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secoes.forEach((s) => s && obsMenu.observe(s));
}
