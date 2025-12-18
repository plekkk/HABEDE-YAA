// =======================
// LOGIN
// =======================
const correctPassword = "26122004";

const loginBtn = document.getElementById("btn-login");
const errorMsg = document.getElementById("error-msg");

loginBtn.addEventListener("click", () => {
    const input = document.getElementById("pass").value;

    if (input === correctPassword) {
        document.getElementById("login-container").classList.add("hidden");
        document.getElementById("slide-container").classList.remove("hidden");
        updateSlide();
    } else {
        errorMsg.textContent = "coba lagi yaa, jangan lah sampe salah lagiii";
    }
});

// =======================
// SLIDE SETUP
// =======================
let currentSlide = 1;
let previousSlide = 1;
const totalSlides = 4;

const slides = document.querySelectorAll(".slide");
const audio = document.getElementById("lagu");

let videoTimer = null;
const VIDEO_DURATION = 209 * 1000; // 3:29

// =======================
// UPDATE SLIDE
// =======================
function updateSlide() {

    slides.forEach((slide, index) => {
        slide.style.display = (index + 1 === currentSlide) ? "block" : "none";
    });

    clearTimeout(videoTimer);

    // ================= VIDEO SLIDE 2 =================
    if (currentSlide === 2) {
        const iframe = document.querySelector("#slide2 iframe");
        if (iframe) iframe.src = iframe.src;

        videoTimer = setTimeout(() => {
            previousSlide = currentSlide;
            currentSlide = 3;
            updateSlide();
        }, VIDEO_DURATION);
    }

    // ================= AUDIO LOGIC =================
    const inMusicSlides = (currentSlide === 3 || currentSlide === 4);
    const wasInMusicSlides = (previousSlide === 3 || previousSlide === 4);

    if (inMusicSlides) {
        if (audio && audio.paused) {
            audio.play().catch(() => {});
        }
    } else {
        if (audio && wasInMusicSlides) {
            audio.pause();
            audio.currentTime = 0;
        }
    }

    previousSlide = currentSlide;
}

// =======================
// NAVIGASI
// =======================
function nextSlide() {
    if (currentSlide < totalSlides) {
        clearTimeout(videoTimer);
        previousSlide = currentSlide;
        currentSlide++;
        updateSlide();
    }
}

function prevSlide() {
    if (currentSlide > 1) {
        clearTimeout(videoTimer);
        previousSlide = currentSlide;
        currentSlide--;
        updateSlide();
    }
}

// =======================
// KLIK UNTUK NEXT
// =======================
document.addEventListener("click", () => {
    if (!document.getElementById("login-container").classList.contains("hidden")) return;
    nextSlide();
});

// =======================
// SWIPE HP
// =======================
let startX = 0;
let endX = 0;
const threshold = 60;

document.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
});

document.addEventListener("touchend", (e) => {
    endX = e.changedTouches[0].clientX;
    let diff = endX - startX;

    if (diff > threshold) prevSlide();
    if (diff < -threshold) nextSlide();
});

const helpBtn = document.getElementById("help-btn");

helpBtn.addEventListener("click", () => {
    alert("Cara menggunakan website ini:\n\n1. Masukkan tangggal, bulan, dan tahun lahir tanpa spasi\n2. Klik tombol 'Masuk'\n3. lihat video nya sampai habis dan tunggu beberapa saat\n4.di silde berikutnya kamu bisa ngeslide kiri dan kanan");
});
