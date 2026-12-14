document.addEventListener("DOMContentLoaded", () => {

    console.log("JavaScript cargado correctamente ❤️");

    // 1. DESCUBRIR LA SORPRESA
    const btnHistoria = document.getElementById("btnHistoria");
    const historia = document.getElementById("historia");

    btnHistoria?.addEventListener("click", () => {
        historia?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });

    // 2. ABRIR LA CARTA
    const envelope = document.getElementById("envelope");
    const letter = document.getElementById("letter");

    const openLetter = () => {
        if (!envelope || !letter) return;

        envelope.classList.add("open");
        letter.classList.add("show");
        envelope.setAttribute("aria-expanded", "true");
    };

    if (envelope && letter) {
        envelope.setAttribute("aria-expanded", "false");

        envelope.addEventListener("click", openLetter);

        envelope.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openLetter();
            }
        });
    }

    // 3. ACEPTAR INVITACIÓN
    const btnYes = document.getElementById("btnYes");
    const answer = document.getElementById("answer");

    btnYes?.addEventListener("click", () => {
        if (answer) {
            answer.textContent =
                "¡YAY! Ya quiero que llegue el sábado. Te espero para nuestra cita navideña. ❤️";
        }
    });

    // 4. PEDIR UNA PISTA
    const btnMaybe = document.getElementById("btnMaybe");

    btnMaybe?.addEventListener("click", () => {
        if (answer) {
            answer.textContent =
                "La pista es: luces, Navidad y tu compañía favorita... ¡yo! 🎄";
        }
    });

});
