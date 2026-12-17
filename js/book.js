
document.addEventListener("DOMContentLoaded", () => {

    const bookElement = document.getElementById("book");
    const bookStage = document.querySelector(".book-stage");

    if (!bookElement || !bookStage) {
        console.error("DINOMUNDO: no se encontró el contenedor del libro.");
        return;
    }

    if (typeof St === "undefined" || !St.PageFlip) {
        console.error("DINOMUNDO: PageFlip no se ha cargado.");
        return;
    }

    const pageFlip = new St.PageFlip(bookElement, {

        width: 550,
        height: 680,

        size: "stretch",

        minWidth: 280,
        maxWidth: 1100,

        minHeight: 360,
        maxHeight: 760,

        /* Permite cambiar entre una y dos páginas */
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

// =========================================
// DETENER AUDIOS AL CAMBIAR DE PÁGINA
// =========================================

pageFlip.on("flip", () => {

    document.querySelectorAll("audio").forEach(audio => {

        audio.pause();
        audio.currentTime = 0;

    });

});

window.dinomundoBook = pageFlip;


});
