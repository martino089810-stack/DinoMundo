
// =============================================
// DINOMUNDO · SISTEMA DE INTERACCIONES
// ALLOSAURUS + ANKYLOSAURUS + APATOSAURUS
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
        },

        // =====================================
        // DINOSAURIO 03: APATOSAURUS
        // =====================================

        apatosaurus: {

            name: "Apatosaurus",

            skeleton: {
                title: "El esqueleto del Apatosaurus",
                kicker: "ARCHIVO PALEONTOLÓGICO · 03",
                intro: "Explora la estructura ósea de uno de los gigantes herbívoros que caminaron por la Tierra durante el Jurásico.",
                image: "assets/apatosaurus-skeleton.jpg",
                alt: "Reconstrucción del esqueleto de un Apatosaurus",

                facts: [
                    {
                        title: "🦴 Cuello",
                        text: "Su largo cuello estaba formado por numerosas vértebras que sostenían su enorme cabeza."
                    },
                    {
                        title: "🦴 Extremidades",
                        text: "Sus cuatro patas eran robustas y soportaban el peso de su enorme cuerpo."
                    },
                    {
                        title: "🦴 Cola",
                        text: "Su larga cola le ayudaba a mantener el equilibrio."
                    }
                ]
            },

             size: {
                title: "¿Qué tan grande era el Apatosaurus?",
                intro: "¡Prepárate para conocer a uno de los gigantes del Jurásico!",
                image: "assets/apatosaurus-size.jpg",
                alt: "Comparación de tamaño entre Apatosaurus y un humano",

                facts: [
                    "Podía alcanzar aproximadamente <strong>21 a 23 metros de longitud</strong>.",
                    "¡Su enorme cuerpo podía pesar varias toneladas!"
                ]
            }
        },

        // =====================================
        // DINOSAURIO 04: BRACHIOSAURUS
        // =====================================

        brachiosaurus: {

            name: "Brachiosaurus",

            skeleton: {
                title: "El esqueleto del Brachiosaurus",
                kicker: "ARCHIVO PALEONTOLÓGICO · 04",
                intro: "Descubre la estructura ósea de uno de los dinosaurios más altos y sorprendentes del período Jurásico.",
                image: "assets/brachiosaurus-skeleton.jpg",
                alt: "Reconstrucción del esqueleto de un Brachiosaurus",

                facts: [
                    {
                        title: "🦴 Cuello",
                        text: "Su largo cuello le permitía alcanzar la vegetación situada a gran altura."
                    },
                    {
                        title: "🦴 Extremidades",
                        text: "Sus patas delanteras eran más largas que las traseras y soportaban gran parte de su cuerpo."
                    },
                    {
                        title: "🦴 Cola",
                        text: "Su larga cola contribuía al equilibrio de su enorme cuerpo."
                    }
                ]
            },

            size: {
                title: "¿Qué tan grande era el Brachiosaurus?",
                intro: "¡Conoce las dimensiones de este impresionante gigante!",
                image: "assets/brachiosaurus-size.jpg",
                alt: "Comparación de tamaño entre Brachiosaurus y un humano",

                facts: [
                    "Podía alcanzar aproximadamente <strong>hasta 26 metros de longitud</strong>.",
                    "Su cuello elevado le permitía alimentarse de vegetación a gran altura."
                ]
            }
        },

        // =====================================
        // DINOSAURIO 05: PARASAUROLOPHUS
        // =====================================

        parasaurolophus: {

            name: "Parasaurolophus",

            skeleton: {
                title: "El esqueleto del Parasaurolophus",
                kicker: "ARCHIVO PALEONTOLÓGICO · 05",
                intro: "Explora la estructura ósea de este fascinante dinosaurio herbívoro, famoso por su extraordinaria cresta.",
                image: "assets/parasaurolophus-skeleton.jpg",
                alt: "Reconstrucción del esqueleto de un Parasaurolophus",

                facts: [
                    {
                        title: "🦴 Cráneo y cresta",
                        text: "Su cráneo tenía una larga cresta ósea curvada hacia atrás, una de sus características más distintivas."
                    },
                    {
                        title: "🦴 Extremidades",
                        text: "Podía desplazarse sobre dos patas y también caminar en cuatro extremidades."
                    },
                    {
                        title: "🦴 Cola",
                        text: "Su larga cola ayudaba a equilibrar su cuerpo mientras caminaba."
                    }
                ]
            },

            size: {
                title: "¿Qué tan grande era el Parasaurolophus?",
                intro: "¡Descubre las dimensiones de este extraordinario dinosaurio!",
                image: "assets/parasaurolophus-size.jpg",
                alt: "Comparación de tamaño entre Parasaurolophus y un humano",

                
                facts: [
                    "Podía alcanzar aproximadamente <strong>9 a 10 metros de longitud</strong>.",
                    "Su característica cresta podía superar el metro de longitud."
                ]
            }
        },

        // =====================================
        // DINOSAURIO 06: SPINOSAURUS
        // =====================================

        spinosaurus: {

            name: "Spinosaurus",

            skeleton: {
                title: "El esqueleto del Spinosaurus",
                kicker: "ARCHIVO PALEONTOLÓGICO · 06",
                intro: "Explora la estructura ósea de uno de los dinosaurios carnívoros más extraordinarios de la prehistoria, famoso por su enorme vela dorsal y su adaptación a ambientes acuáticos.",
                image: "assets/spinosaurus-skeleton.jpg",
                alt: "Reconstrucción del esqueleto de un Spinosaurus",

                facts: [
                    {
                        title: "🦴 Cráneo",
                        text: "Su largo hocico y sus dientes cónicos estaban adaptados para capturar presas, especialmente peces."
                    },
                    {
                        title: "🦴 Vela dorsal",
                        text: "Las prolongaciones de sus vértebras formaban una estructura alta y distintiva sobre su espalda."
                    },
                    {
                        title: "🦴 Extremidades y cola",
                        text: "Su anatomía muestra adaptaciones particulares relacionadas con su forma de vida en ambientes acuáticos."
                    }
                ]
            },

            size: {
                title: "¿Qué tan grande era el Spinosaurus?",
                intro: "¡Descubre las dimensiones de uno de los gigantes más fascinantes del Cretácico!",

                image: "assets/spinosaurus-size.jpg",
                alt: "Comparación de tamaño entre Spinosaurus y un humano",

                facts: [
                    "Algunas estimaciones sitúan su longitud por encima de <strong>14 metros</strong>.",
                    "Su enorme vela dorsal y su largo cráneo lo distinguían de otros grandes dinosaurios carnívoros."
                ]
            }
        },
    // =====================================
        // DINOSAURIO 07: STEGOSAURUS
        // =====================================

        stegosaurus: {

            name: "Stegosaurus",

            skeleton: {
                title: "El esqueleto del Stegosaurus",
                kicker: "ARCHIVO PALEONTOLÓGICO · 07",
                intro: "Explora la estructura ósea de uno de los dinosaurios herbívoros más reconocibles del Jurásico, famoso por sus placas dorsales y su poderosa cola.",
                image: "assets/stegosaurus-skeleton.jpg",
                alt: "Reconstrucción del esqueleto de un Stegosaurus",

                facts: [
                    {
                        title: "🦴 Cráneo",
                        text: "Tenía una cabeza pequeña y un hocico adaptado para alimentarse de vegetación."
                    },
                    {
                        title: "🦴 Placas dorsales",
                        text: "Dos filas de placas óseas recorrían su espalda desde el cuello hasta la cola."
                    },
                    {
                        title: "🦴 Cola y púas",
                        text: "Su cola terminaba en cuatro largas púas óseas que podían utilizarse para defenderse."
                    }
                ]
            },

            size: {
                title: "¿Qué tan grande era el Stegosaurus?",
                intro: "¡Descubre las dimensiones de este impresionante dinosaurio acorazado!",

                image: "assets/stegosaurus-size.jpg",
                alt: "Comparación de tamaño entre Stegosaurus y un humano",

                facts: [
                    "Podía alcanzar aproximadamente <strong>9 metros de longitud</strong>.",
                    "Su cuerpo podía pesar alrededor de <strong>4 a 5 toneladas</strong>."
                ]
            }
        },


triceratops: {
    name: "Triceratops",

    skeleton: {
        title: "El esqueleto del Triceratops",
        kicker: "ARCHIVO PALEONTOLÓGICO · 08",

        intro: "Explora la estructura ósea de uno de los dinosaurios herbívoros más reconocibles del Cretácico. Su enorme cráneo, sus tres cuernos y su característica gola lo convertían en un animal extraordinario.",

        image: "assets/triceratops-skeleton.jpg",
        alt: "Reconstrucción del esqueleto de un Triceratops",

        facts: [
            {
                title: "🦴 Cráneo",
                text: "Poseía uno de los cráneos más grandes entre los animales terrestres conocidos. Su cabeza podía superar los dos metros de longitud."
            },
            {
                title: "🦴 Tres cuernos",
                text: "Tenía dos grandes cuernos sobre los ojos y uno más pequeño sobre la nariz, posiblemente utilizados para defenderse y exhibirse."
            },
            {
                title: "🦴 Gola ósea",
                text: "La estructura que sobresalía detrás de su cabeza protegía parte del cuello y pudo tener también una función de exhibición."
            }
        ]
    },

    size: {
        title: "¿Qué tan grande era el Triceratops?",

        intro: "¡Descubre las dimensiones de este impresionante dinosaurio de tres cuernos!",

        image: "assets/triceratops-size.png",
        alt: "Comparación de tamaño entre Triceratops y un ser humano",

        facts: [
            "Podía alcanzar aproximadamente <strong>9 metros de longitud</strong>.",
            "Su peso podía llegar a unas <strong>6 a 12 toneladas</strong>, dependiendo del ejemplar."
        ]
    }
},


tyrannosaurus: {
    name: "Tyrannosaurus rex",

    skeleton: {
        title: "El esqueleto del Tyrannosaurus rex",
        kicker: "ARCHIVO PALEONTOLÓGICO · 09",

        intro: "Explora la estructura ósea de uno de los mayores depredadores terrestres de todos los tiempos. Su enorme cráneo, sus poderosas patas traseras y su larga cola formaban una anatomía impresionante.",

        image: "assets/tyrannosaurus-skeleton.jpg",
        alt: "Reconstrucción del esqueleto de un Tyrannosaurus rex",

        facts: [
            {
                title: "🦴 Cráneo y mandíbula",
                text: "Su enorme cráneo tenía una mandíbula poderosa y dientes robustos, adaptados para sujetar y desgarrar carne."
            },
            {
                title: "🦴 Extremidades",
                text: "Sus patas traseras eran fuertes y sostenían su enorme cuerpo. Sus brazos eran cortos y tenían dos dedos."
            },
            {
                title: "🦴 Columna y cola",
                text: "Su larga cola ayudaba a mantener el equilibrio mientras caminaba y se desplazaba."
            }
        ]
    },

    size: {
        title: "¿Qué tan grande era el Tyrannosaurus rex?",

        intro: "¡Descubre las dimensiones de uno de los depredadores terrestres más grandes de la historia!",

        image: "assets/tyrannosaurus-size.jpg",
        alt: "Comparación de tamaño entre Tyrannosaurus rex y un ser humano",

        facts: [
            "Podía alcanzar aproximadamente <strong>12 a 13 metros de longitud</strong>.",
            "Algunos ejemplares podían pesar alrededor de <strong>8 a 10 toneladas</strong>."
        ]
    }
},


velociraptor: {
    name: "Velociraptor",

    skeleton: {
        title: "El esqueleto del Velociraptor",
        kicker: "ARCHIVO PALEONTOLÓGICO · 10",

        intro: "Explora la estructura ósea de uno de los pequeños dinosaurios carnívoros más fascinantes del Cretácico. Su cuerpo ligero, su larga cola y sus extremidades adaptadas para la locomoción lo convertían en un cazador ágil.",

        image: "assets/velociraptor-skeleton.jpg",
        alt: "Reconstrucción del esqueleto de un Velociraptor",

        facts: [
            {
                title: "🦴 Cráneo",
                text: "Tenía un cráneo alargado y un hocico con dientes afilados, adecuados para capturar y sujetar presas."
            },
            {
                title: "🦴 Garra característica",
                text: "En el segundo dedo de cada pata trasera tenía una gran garra curva que podía mantener levantada al caminar."
            },
            {
                title: "🦴 Cola y extremidades",
                text: "Su larga cola ayudaba a estabilizar el cuerpo, mientras sus patas traseras estaban adaptadas para correr."
            }
        ]
    },

    size: {
        title: "¿Qué tan grande era el Velociraptor?",

        intro: "¡Descubre el tamaño real de este pequeño cazador del Cretácico!",

        image: "assets/velociraptor-size.jpg",
        alt: "Comparación de tamaño entre Velociraptor y un ser humano",

        facts: [
            "Podía alcanzar aproximadamente <strong>2 metros de longitud</strong>, contando su cola.",
            "Su altura hasta la cadera era cercana a <strong>50 centímetros</strong> y su peso rondaba los 15 a 20 kilogramos."
        ]
    }
},



        

    };


    // =========================================
    // 3. FUNCIONES GENERALES DEL MODAL
    // =========================================

    function openModal(html) {
        content.innerHTML = html;
        overlay.classList.add("active");
        activateImageZoom();

    }

    // =========================================
// ZOOM PARA IMÁGENES DE ESQUELETO Y TAMAÑO
// =========================================

function activateImageZoom() {

    const containers = content.querySelectorAll(
        ".skeleton-image-container, .size-image-container"
    );

    containers.forEach(container => {

        const img = container.querySelector("img");

        if (!img) return;

        let scale = 1;
        let x = 0;
        let y = 0;

        let startX = 0;
        let startY = 0;

        let dragging = false;
        let pointers = new Map();
        let pinchStartDistance = 0;
        let pinchStartScale = 1;

        const toolbar = document.createElement("div");
        toolbar.className = "zoom-toolbar";

        toolbar.innerHTML = `
            <button type="button" data-zoom="out" aria-label="Alejar">−</button>
            <button type="button" data-zoom="reset" aria-label="Restablecer zoom">⟲</button>
            <button type="button" data-zoom="in" aria-label="Acercar">+</button>
        `;

        container.appendChild(toolbar);

        container.classList.add("zoom-enabled");

        function render() {
            img.style.transform =
                `translate(${x}px, ${y}px) scale(${scale})`;

            container.classList.toggle("is-zoomed", scale > 1);
        }

        function reset() {
            scale = 1;
            x = 0;
            y = 0;
            render();
        }

        function changeZoom(amount) {
            scale = Math.max(1, Math.min(4, scale + amount));

            if (scale === 1) {
                x = 0;
                y = 0;
            }

            render();
        }

        toolbar.addEventListener("click", event => {
            event.stopPropagation();

            const button = event.target.closest("button");
            if (!button) return;

            if (button.dataset.zoom === "in") changeZoom(0.5);
            if (button.dataset.zoom === "out") changeZoom(-0.5);
            if (button.dataset.zoom === "reset") reset();
        });

        container.addEventListener("pointerdown", event => {

            if (event.target.closest(".zoom-toolbar")) return;

            event.preventDefault();
            event.stopPropagation();

            container.setPointerCapture(event.pointerId);

            pointers.set(event.pointerId, {
                x: event.clientX,
                y: event.clientY
            });

            if (pointers.size === 1 && scale > 1) {
                dragging = true;
                startX = event.clientX - x;
                startY = event.clientY - y;
            }

            if (pointers.size === 2) {
                const points = Array.from(pointers.values());

                pinchStartDistance = Math.hypot(
                    points[1].x - points[0].x,
                    points[1].y - points[0].y
                );

                pinchStartScale = scale;
                dragging = false;
            }

        });

        container.addEventListener("pointermove", event => {

            if (!pointers.has(event.pointerId)) return;

            event.preventDefault();
            event.stopPropagation();

            pointers.set(event.pointerId, {
                x: event.clientX,
                y: event.clientY
            });

            if (pointers.size === 2) {

                const points = Array.from(pointers.values());

                const distance = Math.hypot(
                    points[1].x - points[0].x,
                    points[1].y - points[0].y
                );

                if (pinchStartDistance > 0) {
                    scale = Math.max(
                        1,
                        Math.min(
                            4,
                            pinchStartScale * distance / pinchStartDistance
                        )
                    );

                    render();
                }

                return;
            }

            if (dragging && scale > 1) {
                x = event.clientX - startX;
                y = event.clientY - startY;
                render();
            }

        });

        function endPointer(event) {
            pointers.delete(event.pointerId);

            if (pointers.size < 2) {
                pinchStartDistance = 0;
            }

            if (pointers.size === 0) {
                dragging = false;
            }
        }

        container.addEventListener("pointerup", endPointer);
        container.addEventListener("pointercancel", endPointer);

        container.addEventListener("wheel", event => {
            event.preventDefault();
            event.stopPropagation();

            changeZoom(event.deltaY < 0 ? 0.25 : -0.25);

        }, { passive: false });

        container.addEventListener("dblclick", event => {
            event.preventDefault();
            event.stopPropagation();

            if (scale > 1) {
                reset();
            } else {
                changeZoom(1);
            }
        });

        render();

    });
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
    // 4. VENTANA DE ESQUELETO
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
    // 5. VENTANA DE TAMAÑO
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
// 6. DETENER TODOS LOS AUDIOS
// =========================================

function stopAllAudios() {

    document.querySelectorAll("audio").forEach(audio => {
        audio.pause();
        audio.currentTime = 0;
    });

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
            const species = button.dataset.dino || "allosaurus";

            const dino = dinosaurs[species];

            if (!dino) {
                console.error(`DINOMUNDO: especie no registrada: ${species}`);
                return;
            }

            if (action === "sound") {
                await playSound(species);
                return;
            }

            if (action === "skeleton") {
                showSkeleton(dino);
                return;
            }

            if (action === "size") {
                showSize(dino);
                return;
            }

            if (action === "quiz") {
                console.log(`DINOMUNDO: desafío de ${dino.name} reservado.`);
                return;
            }

        });

    });

    console.log("DINOMUNDO: tres especies registradas. Interacciones listas.");

});
