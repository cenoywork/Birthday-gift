
const correctPIN = "5126";
let enteredPIN = "";

const lockScreen = document.getElementById("lockScreen");
const mainPage = document.getElementById("mainPage");
const pinDisplay = document.getElementById("pinDisplay");
const pinMessage = document.getElementById("pinMessage");


/* =========================
   PIN
========================= */

function pressPIN(number) {
    if (enteredPIN.length >= 4) return;

    enteredPIN += number;
    updatePINDisplay();

    if (enteredPIN.length === 4) {
        setTimeout(unlock, 300);
    }
}

function updatePINDisplay() {
    pinDisplay.textContent = "● ".repeat(enteredPIN.length);
}

function deletePIN() {
    enteredPIN = enteredPIN.slice(0, -1);
    updatePINDisplay();
    pinMessage.textContent = "";
}

function unlock() {
    if (enteredPIN === correctPIN) {
        lockScreen.style.display = "none";
        mainPage.style.display = "block";
        pinMessage.textContent = "";
    } else {
        pinMessage.textContent = "Oops! PIN-nya salah ♡";
        enteredPIN = "";

        setTimeout(() => {
            updatePINDisplay();
        }, 300);
    }
}


/* =========================
   NAVIGATION
========================= */

function openPage(pageName, button) {

    const selectedPage = document.getElementById(pageName);
    const homePhoto = document.getElementById("homePhoto");

    // Kalau tombol yang sama diklik lagi
    if (selectedPage.style.display === "block") {
        selectedPage.style.display = "none";
        homePhoto.style.display = "block";

        document.querySelectorAll(".nav-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        return;
    }

    // Sembunyikan semua section
    document.querySelectorAll(".gift-content").forEach(page => {
        page.style.display = "none";
    });

    // Sembunyikan Home
    homePhoto.style.display = "none";

    // Tampilkan halaman yang dipilih
    selectedPage.style.display = "block";

    // Update tombol aktif
    document.querySelectorAll(".nav-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    // Animasi Twenty
    if (pageName === "twenty") {
        const strip = document.querySelector(".photobooth-strip");

        strip.classList.remove("show");

        void strip.offsetWidth;

        strip.classList.add("show");
    }
}


/* =========================
   ENVELOPE
========================= */

function openEnvelope() {
    const envelope = document.querySelector(".envelope");

    envelope.classList.toggle("open");
}


/* =========================
   BACK TO PIN
========================= */

function backToPIN() {

    lockScreen.style.display = "flex";
    mainPage.style.display = "none";

    enteredPIN = "";
    updatePINDisplay();

    pinMessage.textContent = "";

    // Reset semua halaman
    document.querySelectorAll(".gift-content").forEach(page => {
        page.style.display = "none";
    });

    // Tampilkan Home
    document.getElementById("homePhoto").style.display = "block";

    // Reset tombol navbar
    document.querySelectorAll(".nav-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    // Reset envelope
    document.querySelector(".envelope").classList.remove("open");

    // Reset animasi Twenty
    document.querySelector(".photobooth-strip").classList.remove("show");
}
