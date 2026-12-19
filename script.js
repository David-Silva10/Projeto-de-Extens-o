// =========================================
// MENU HAMBÚRGUER (MOBILE)
// =========================================
const menuToggle = document.getElementById("menuToggle");
const menuSecoes = document.getElementById("menuSecoes");

if (menuToggle && menuSecoes) {
    menuToggle.addEventListener("click", () => {
        const aberto = menuSecoes.classList.toggle("aberto");
        menuToggle.classList.toggle("ativo", aberto);
        menuToggle.setAttribute("aria-expanded", String(aberto));
    });

    menuSecoes.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            menuSecoes.classList.remove("aberto");
            menuToggle.classList.remove("ativo");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// =========================================
// CARROSSEL DE BANNERS
// =========================================
const carrossel = document.getElementById("bannerCarousel");
const trilho = document.getElementById("carouselTrack");

if (carrossel && trilho) {
    const slides = Array.from(trilho.children);
    const containerBolinhas = document.getElementById("carouselDots");

    const TEMPO_TROCA_MS = 5000;
    const DISTANCIA_ARRASTE = 60;

    let indiceAtual = 0;
    let inicioX = 0;
    let diferencaX = 0;
    let arrastando = false;
    let temporizador = null;

    if (containerBolinhas) {
        slides.forEach((_, indice) => {
            const bolinha = document.createElement("button");
            bolinha.type = "button";
            bolinha.classList.add("carousel-dot");
            bolinha.setAttribute("aria-label", `Ir para o banner ${indice + 1}`);
            bolinha.addEventListener("click", () => {
                irParaSlide(indice);
                reiniciarTemporizador();
            });
            containerBolinhas.appendChild(bolinha);
        });
    }

    const bolinhas = containerBolinhas ? Array.from(containerBolinhas.children) : [];

    function atualizarCarrossel() {
        trilho.style.transform = `translateX(-${indiceAtual * 100}%)`;
        bolinhas.forEach((bolinha, indice) => {
            bolinha.classList.toggle("ativo", indice === indiceAtual);
        });
    }

    function irParaSlide(indice) {
        const total = slides.length;
        if (!total) return;
        indiceAtual = ((indice % total) + total) % total;
        atualizarCarrossel();
    }

    function proximoSlide() {
        irParaSlide(indiceAtual + 1);
    }

    function iniciarTemporizador() {
        pararTemporizador();
        temporizador = setInterval(proximoSlide, TEMPO_TROCA_MS);
    }

    function pararTemporizador() {
        if (temporizador !== null) {
            clearInterval(temporizador);
            temporizador = null;
        }
    }

    function reiniciarTemporizador() {
        pararTemporizador();
        iniciarTemporizador();
    }

    function pegarPosicaoX(evento) {
        return evento.touches ? evento.touches[0].clientX : evento.clientX;
    }

    function iniciarArraste(evento) {
        arrastando = true;
        inicioX = pegarPosicaoX(evento);
        diferencaX = 0;
        pararTemporizador();
        trilho.classList.add("sem-transicao");
    }

    function moverArraste(evento) {
        if (!arrastando) return;
        diferencaX = pegarPosicaoX(evento) - inicioX;
        const largura = carrossel.clientWidth || 1;
        const deslocamentoPorcento = (-indiceAtual * 100) + (diferencaX / largura) * 100;
        trilho.style.transform = `translateX(${deslocamentoPorcento}%)`;
    }

    function finalizarArraste() {
        if (!arrastando) return;
        arrastando = false;
        trilho.classList.remove("sem-transicao");

        if (diferencaX < -DISTANCIA_ARRASTE) {
            irParaSlide(indiceAtual + 1);
        } else if (diferencaX > DISTANCIA_ARRASTE) {
            irParaSlide(indiceAtual - 1);
        } else {
            atualizarCarrossel();
        }

        iniciarTemporizador();
    }

    carrossel.addEventListener("mousedown", iniciarArraste);
    window.addEventListener("mousemove", moverArraste);
    window.addEventListener("mouseup", finalizarArraste);

    carrossel.addEventListener("touchstart", iniciarArraste, { passive: true });
    carrossel.addEventListener("touchmove", moverArraste, { passive: true });
    carrossel.addEventListener("touchend", finalizarArraste);

    carrossel.addEventListener("mouseenter", pararTemporizador);
    carrossel.addEventListener("mouseleave", () => {
        if (!arrastando) iniciarTemporizador();
    });

    atualizarCarrossel();
    iniciarTemporizador();
}
