document.addEventListener("DOMContentLoaded", () => {

    const bookElement = document.getElementById("book");

    if (!bookElement) {
        console.error("DINOMUNDO: no se encontró el libro.");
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

        usePortrait: false,
        flippingTime: 1200,

        maxShadowOpacity: 0.6,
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

    console.log("DINOMUNDO: libro 3D iniciado.");

});