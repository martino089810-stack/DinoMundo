
document.addEventListener("DOMContentLoaded", () => {

    const bookElement = document.getElementById("book");
    const bookStage = document.querySelector(".book-stage");

    if (!bookElement || !bookStage || typeof St === "undefined" || !St.PageFlip) {
        console.error("DINOMUNDO: no se pudo iniciar el libro.");
        return;
    }

    const pageFlip = new St.PageFlip(bookElement, {
        width: 550,
        height: 680,

        size: "stretch",

        minWidth: 280,
        maxWidth: 1600,

        minHeight: 360,
        maxHeight: 1200,

        usePortrait: true,
        flippingTime: 1000,

        maxShadowOpacity: 0.5,
        drawShadow: true,

        showCover: true,
        startPage: 0,

        mobileScrollSupport: false,
        swipeDistance: 30,
        autoSize: true
    });

    pageFlip.loadFromHTML(
        document.querySelectorAll("#book .page")
    );

    window.dinomundoBook = pageFlip;

// =====================================
// ADAPTACIÓN AL TAMAÑO DE PANTALLA
// =====================================

let resizeTimer;

function updateBookSize() {
    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {
        pageFlip.update();
    }, 180);
}

window.addEventListener("resize", updateBookSize);

window.addEventListener("orientationchange", () => {
    setTimeout(updateBookSize, 300);
});

if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", updateBookSize);
}


    // =====================================
    // INICIAR EXPLORACIÓN
    // =====================================

    const startButton = document.getElementById("start-exploration");

    if (startButton) {
        startButton.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();

            pageFlip.flipNext();
        });
    }

    // =====================================
    // ÍNDICE DINÁMICO
    // =====================================

    const indexOverlay = document.getElementById("dino-index-overlay");
    const indexList = document.getElementById("dino-index-list");
    const openIndex = document.getElementById("open-dino-index");
    const closeIndex = document.getElementById("close-dino-index");

    function buildDinoIndex() {

        if (!indexList) return;

        indexList.innerHTML = "";

        const pages = Array.from(
            document.querySelectorAll("#book .spread-page.left-page")
        );

        pages.forEach((page, position) => {

            const heading = page.querySelector(".page-content h2");

            if (!heading) return;

            const dinosaurName = heading.textContent.trim();

            const pageIndex = Array.from(
                document.querySelectorAll("#book .page")
            ).indexOf(page);

            const button = document.createElement("button");

            button.type = "button";
            button.className = "dino-index-item";

            const number = String(position + 1).padStart(2, "0");

            button.innerHTML = `
                ${number} · ${dinosaurName}
                <span>Explorar →</span>
            `;

            button.addEventListener("click", () => {

                indexOverlay.classList.remove("active");

                pageFlip.turnToPage(pageIndex);

            });

            indexList.appendChild(button);

        });
    }

    buildDinoIndex();

    if (openIndex) {
        openIndex.addEventListener("click", () => {
            indexOverlay.classList.add("active");
        });
    }

    if (closeIndex) {
        closeIndex.addEventListener("click", () => {
            indexOverlay.classList.remove("active");
        });
    }

    if (indexOverlay) {
        indexOverlay.addEventListener("click", (event) => {
            if (event.target === indexOverlay) {
                indexOverlay.classList.remove("active");
            }
        });
    }

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && indexOverlay) {
            indexOverlay.classList.remove("active");
        }
    });

    // =====================================
    // DETENER AUDIOS AL CAMBIAR DE PÁGINA
    // =====================================

    pageFlip.on("flip", () => {

        document.querySelectorAll("audio").forEach(audio => {
            audio.pause();
            audio.currentTime = 0;
        });

    });

});
