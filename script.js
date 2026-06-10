const words = [
    "apple",
    "dog",
    "cat",
    "house",
    "school",
    "water",
    "book",
    "teacher",
    "computer",
    "music",
    "sun",
    "moon",
    "car",
    "tree",
    "phone",
    "table",
    "chair",
    "bird",
    "flower",
    "milk"
];

const canvas = document.getElementById("wheelCanvas");
const ctx = canvas.getContext("2d");

const centerX = 250;
const centerY = 250;
const radius = 250;

let rotation = 0;
let spinning = false;
let currentWord = "";

let score = 0;
let correct = 0;
let wrong = 0;

/* =========================
   DIBUJAR RULETA
========================= */

function drawWheel() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.save();

    ctx.translate(centerX, centerY);
    ctx.rotate(rotation);
    ctx.translate(-centerX, -centerY);

    const slice =
        (2 * Math.PI) / words.length;

    for (let i = 0; i < words.length; i++) {

        ctx.beginPath();

        ctx.moveTo(
            centerX,
            centerY
        );

        ctx.arc(
            centerX,
            centerY,
            radius,
            i * slice,
            (i + 1) * slice
        );

        ctx.fillStyle =
            `hsl(${i * 18},70%,60%)`;

        ctx.fill();

        ctx.save();

        ctx.translate(
            centerX,
            centerY
        );

        ctx.rotate(
            i * slice + slice / 2
        );

        ctx.fillStyle = "black";
        ctx.font = "bold 14px Arial";
        ctx.textAlign = "center";

        ctx.fillText(
            words[i],
            170,
            5
        );

        ctx.restore();
    }

    ctx.restore();
}

/* =========================
   PRONUNCIAR PALABRA
========================= */

function speakWord(){

    if(currentWord === ""){
        return;
    }

    speechSynthesis.cancel();

    const speech =
    new SpeechSynthesisUtterance(
        currentWord
    );

    speech.lang = "en-US";
    speech.rate = 0.8;
    speech.pitch = 1;
    speech.volume = 1;

    const voices =
    speechSynthesis.getVoices();

    const englishVoice =
    voices.find(
        voice =>
        voice.lang.startsWith("en")
    );

    if(englishVoice){
        speech.voice =
        englishVoice;
    }

    speechSynthesis.speak(
        speech
    );
}

/* =========================
   GIRAR RULETA
========================= */

document
.getElementById("spinBtn")
.addEventListener("click", () => {

    if (spinning) return;

    spinning = true;

    const selectedIndex =
    Math.floor(
        Math.random() * words.length
    );

    currentWord =
    words[selectedIndex];

    const slice =
    (2 * Math.PI) / words.length;

    /* Flecha arriba */
    const pointerAngle =
    (3 * Math.PI) / 2;

    /* Centro exacto del sector */
    const sectorCenter =
    (selectedIndex * slice) +
    (slice / 2);

    /* Ajuste exacto */
    const targetRotation =
    pointerAngle -
    sectorCenter +
    (Math.PI * 12);

    const startRotation =
    rotation;

    const duration = 4000;

    const startTime =
    performance.now();

    function animate(now){

        const elapsed =
        now - startTime;

        const progress =
        Math.min(
            elapsed / duration,
            1
        );

        const ease =
        1 -
        Math.pow(
            1 - progress,
            3
        );

        rotation =
        startRotation +
        (
            targetRotation -
            startRotation
        ) * ease;

        drawWheel();

        if(progress < 1){

            requestAnimationFrame(
                animate
            );

        }else{

            rotation =
            targetRotation;

            drawWheel();

            spinning = false;

            document
            .getElementById(
                "selectedWord"
            )
            .innerHTML =
            "🎯 Palabra seleccionada: <b>" +
            currentWord +
            "</b>";

            setTimeout(()=>{

                speakWord();

            },500);
        }
    }

    requestAnimationFrame(
        animate
    );
});
/* =========================
   BOTÓN ESCUCHAR
========================= */

document
.getElementById("speakBtn")
.addEventListener("click", () => {

    if (currentWord === "") {

        alert(
            "Primero gira la ruleta"
        );

        return;
    }

    speakWord();
});

/* =========================
   RECONOCIMIENTO DE VOZ
========================= */

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

const recognition =
    new SpeechRecognition();

recognition.lang = "en-US";
recognition.continuous = false;
recognition.interimResults = false;

document
.getElementById("micBtn")
.addEventListener("click", () => {

    if (currentWord === "") {

        alert(
            "Primero gira la ruleta"
        );

        return;
    }

    recognition.start();
});

recognition.onresult =
function (event) {

    const spoken =
        event.results[0][0]
        .transcript
        .toLowerCase()
        .trim();

    if (
        spoken ===
        currentWord.toLowerCase()
    ) {

        document
        .getElementById("result")
        .innerHTML =
        "✅ Pronunciación Correcta";

        score += 10;
        correct++;

    } else {

        document
        .getElementById("result")
        .innerHTML =
        "❌ Incorrecta. Dijiste: " +
        spoken;

        wrong++;
    }

    document
    .getElementById("score")
    .textContent =
    score;

    document
    .getElementById("correct")
    .textContent =
    correct;

    document
    .getElementById("wrong")
    .textContent =
    wrong;
};

recognition.onerror =
function () {

    document
    .getElementById("result")
    .innerHTML =
    "⚠️ No se pudo reconocer la voz";
};

/* =========================
   CARGAR RULETA
========================= */

window.onload = () => {

    speechSynthesis.getVoices();

    drawWheel();
};

speechSynthesis.onvoiceschanged =
() => {

    speechSynthesis.getVoices();
};
window.onload = () => {

    speechSynthesis.getVoices();

    drawWheel();
};

speechSynthesis.onvoiceschanged =
() => {

    speechSynthesis.getVoices();
};
