
// =============================================
// DINOMUNDO · SISTEMA DE INTERACCIONES
// ALLosaurus + ANKYLOSAURUS
// =============================================

document.addEventListener("DOMContentLoaded", () => {

    // =========================================
    // 1. ELEMENTOS PRINCIPALES
    // =========================================

    const overlay = document.getElementById("interaction-overlay");
    const content = document.getElementById("interaction-content");
    const closeButton = document.getElementById("close-interaction");

    if (!overlay || !content || !closeButton) {
        console.error("DINOMUNDO: faltan elementos del modal.");
        return;
    }

    // Mantener el modal directamente dentro de BODY
    if (overlay.parentElement !== document.body) {
        document.body.appendChild(overlay);
    }

    // =========================================
    // 2. INFORMACIÓN DE LOS DINOSAURIOS
    // =========================================

    const dinosaurs = {

        allosaurus: {

            name: "Allosaurus",

            skeleton: {
                title: "El esqueleto del Allosaurus",
                kicker: "ARCHIVO PALEONTOLÓGICO · 01",
                intro: "Descubre la estructura ósea de uno de los grandes depredadores del período Jurásico.",
                image: "assets/allosaurus-skeleton.jpg",
                alt: "Reconstrucción del esqueleto de un Allosaurus",

                facts: [
                    {
                        title: "🦴 Cráneo",
                        text: "Tenía un cráneo grande y mandíbulas con dientes afilados."
                    },
                    {
                        title: "🦴 Extremidades",
                        text: "Sus patas traseras eran fuertes y sus extremidades delanteras tenían tres dedos con garras."
                    },
                    {
                        title: "🦴 Cola",
                        text: "Su larga cola le ayudaba a mantener el equilibrio al desplazarse."
                    }
                ]
            },

            size: {
                title: "¿Qué tan grande era el Allosaurus?",
                intro: "¡Prepárate para descubrir su impresionante tamaño!",
                image: "assets/allosaurus-size.jpg",
                alt: "Comparación de tamaño entre Allosaurus y un humano",
                facts: [
                    "El Allosaurus podía alcanzar aproximadamente <strong>9 metros de longitud</strong>.",
                    "¡Era un enorme depredador del período Jurásico!"
                ]
            }
        },

        ankylosaurus: {

            name: "Ankylosaurus",

            skeleton: {
                title: "El esqueleto del Ankylosaurus",
                kicker: "ARCHIVO PALEONTOLÓGICO · 02",
                intro: "Explora la estructura ósea de uno de los dinosaurios mejor protegidos de la prehistoria.",
                image: "assets/ankylosaurus-skeleton.jpg",
                alt: "Reconstrucción del esqueleto de un Ankylosaurus",

                facts: [
                    {
                        title: "🦴 Cráneo",
                        text: "Tenía un cráneo ancho y robusto, adaptado para alimentarse de plantas."
                    },
                    {
                        title: "🦴 Armadura",
                        text: "Su cuerpo estaba protegido por placas óseas llamadas osteodermos."
                    },
                    {
                        title: "🦴 Cola",
                        text: "Terminaba en una poderosa maza ósea que utilizaba como defensa."
                    }
                ]
            },

            size: {
                title: "¿Qué tan grande era el Ankylosaurus?",
                intro: "¡Descubre las dimensiones de este tanque prehistórico!",
                image: "assets/ankylosaurus-size.jpg",
                alt: "Comparación de tamaño entre Ankylosaurus y un humano",
                facts: [
                    "Podía alcanzar aproximadamente <strong>6 a 8 metros de longitud</strong>.",
                    "Su cuerpo robusto podía pesar varias toneladas."
                ]
            }
        }

    };

    // =========================================
    // 3. FUNCIONES GENERALES DEL MODAL
    // =========================================

    function openModal(html) {
        content.innerHTML = html;
        overlay.classList.add("active");
    }

    function closeModal() {
        overlay.classList.remove("active");
        content.innerHTML = "";
    }

    closeButton.addEventListener("click", closeModal);

    overlay.addEventListener("click", event => {
        if (event.target === overlay) {
            closeModal();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeModal();
        }
    });

    // =========================================
    // 4. GENERAR VENTANA DE ESQUELETO
    // =========================================

    function showSkeleton(dino) {

        const data = dino.skeleton;

        const factsHTML = data.facts.map(fact => `
            <div class="skeleton-fact">
                <strong>${fact.title}</strong>
                <p>${fact.text}</p>
            </div>
        `).join("");

        openModal(`
            <div class="skeleton-content">

                <span class="modal-kicker">
                    ${data.kicker}
                </span>

                <h2>${data.title}</h2>

                <p class="skeleton-intro">
                    ${data.intro}
                </p>

                <div class="skeleton-image-container">
                    <img
                        src="${data.image}"
                        class="skeleton-image"
                        alt="${data.alt}"
                    >
                </div>

                <div class="skeleton-facts">
                    ${factsHTML}
                </div>

            </div>
        `);
    }

    // =========================================
    // 5. GENERAR VENTANA DE TAMAÑO
    // =========================================

    function showSize(dino) {

        const data = dino.size;

        const factsHTML = data.facts.map(fact => `
            <p>${fact}</p>
        `).join("");

        openModal(`
            <div class="size-content">

                <span class="modal-kicker">
                    COMPARACIÓN PREHISTÓRICA
                </span>

                <h2>${data.title}</h2>

                <p class="size-intro">
                    ${data.intro}
                </p>

                <div class="size-image-container">
                    <img
                        src="${data.image}"
                        class="size-image"
                        alt="${data.alt}"
                    >
                </div>

                <div class="size-fact">
                    ${factsHTML}
                </div>

            </div>
        `);
    }

    // =========================================
    // 6. REPRODUCIR SONIDO
    // =========================================

    async function playSound(species) {

        const audio = document.getElementById(`${species}-audio`);

        if (!audio) {
            alert(`Todavía falta agregar el audio del ${dinosaurs[species].name}.`);
            return;
        }

        try {

            if (!audio.paused) {
                return;
            }

            audio.currentTime = 0;
            audio.loop = false;

            await audio.play();

        } catch (error) {

            console.error("DINOMUNDO: error al reproducir audio.", error);

            alert("No se pudo reproducir el audio. Revisa el archivo MP3.");

        }
    }

    // =========================================
    // 7. CONECTAR TODOS LOS BOTONES
    // =========================================

    document.querySelectorAll(".action-button").forEach(button => {

        button.addEventListener("pointerdown", event => {
            event.stopPropagation();
        });

        button.addEventListener("click", async event => {

            event.preventDefault();
            event.stopPropagation();

            const action = button.dataset.modal;

            // Si no se especifica especie, usar Allosaurus
            const species = button.dataset.dino || "allosaurus";

            const dino = dinosaurs[species];

            if (!dino) {
                console.error(`DINOMUNDO: especie no registrada: ${species}`);
                return;
            }

            // SONIDO
            if (action === "sound") {
                await playSound(species);
                return;
            }

            // ESQUELETO
            if (action === "skeleton") {
                showSkeleton(dino);
                return;
            }

            // TAMAÑO
            if (action === "size") {
                showSize(dino);
                return;
            }

            // DESAFÍO
            if (action === "quiz") {
                console.log(`DINOMUNDO: desafío de ${dino.name} reservado.`);
                return;
            }

        });

    });

    console.log("DINOMUNDO: interacciones listas.");

});
