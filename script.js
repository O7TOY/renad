const song = document.getElementById("mySong");
    let isPlaying = false;

    // --- 1. LOGIN LOGIC ---
    function checkDate() {
        const inputDate = document.getElementById("input-date").value;
        if (inputDate === "2025-04-26") {
            const loginWrapper = document.getElementById("login-wrapper");
            loginWrapper.classList.add("fade-out-up");
            setTimeout(() => {
                loginWrapper.style.display = "none";
                document.getElementById("main-content").classList.add("show-section");
                document.getElementById("music-control").classList.remove("hidden");
                song.play().then(() => { isPlaying = true; }).catch(e => console.log("Autoplay blocked"));
                reveal();
            }, 1200);
        } else {
            const errMsg = document.getElementById("error-msg");
            errMsg.classList.remove("hidden");
            setTimeout(() => { errMsg.classList.add("hidden"); }, 3000);
        }
    }

    // --- 2. MUSIC CONTROL ---
    function toggleMusic() {
        const text = document.getElementById("music-text");
        const bars = document.querySelectorAll(".music-bar");
        if (isPlaying) {
            song.pause(); text.innerText = "OFF";
            bars.forEach(b => b.classList.add('paused'));
            isPlaying = false;
        } else {
            song.play(); text.innerText = "ON";
            bars.forEach(b => b.classList.remove('paused'));
            isPlaying = true;
        }
    }

    // --- 3. LOVE COUNTER (Set ke 26 April 2025) ---
    const startDate = new Date("2025-04-26T00:00:00"); 
    function updateCounter() {
        const now = new Date();
        const diff = now - startDate;
        if (diff > 0) {
            document.getElementById("days").innerText = Math.floor(diff / (1000 * 60 * 60 * 24));
            document.getElementById("hours").innerText = Math.floor((diff / (1000 * 60 * 60)) % 24);
            document.getElementById("minutes").innerText = Math.floor((diff / (1000 * 60)) % 60);
            document.getElementById("seconds").innerText = Math.floor((diff / 1000) % 60);
        }
    }
    setInterval(updateCounter, 1000);
    updateCounter();

    // --- 4. MINI QUIZ LOGIC (Yang Tadi Hilang) ---
    function wrongAnswer(btn) {
        const feedback = document.getElementById("quiz-feedback");
        feedback.innerText = "Hahaha salah! Coba inget-inget lagi.. 😜";
        feedback.classList.remove("hidden");
        btn.style.opacity = "0.3";
        btn.disabled = true;
    }

    function rightAnswer() {
        const feedback = document.getElementById("quiz-feedback");
        feedback.innerHTML = "PINTERRR! Emang memori kita gak ada duanya!";
        feedback.classList.remove("hidden");
        setTimeout(() => { alert("Hadiahnya: yeyyy dapet unlimeted loveeee !"); }, 500);
    }

    // --- 5. REASON WHY I LOVE YOU ---
    const reasons = [
        "ketawa kamu tuh kadang gak jelas, tapi bikin aku ikut senyum terus",
        "sama kamu tuh kadang ngeselin, tapi kalau gak ada malah kerasa sepi banget",
        "aku emang gak pinter ngomong, tapi kalau soal kamu aku serius.",
        "tiap ada apa apa, yang kepikiran pertama pasti kamu",
        "kamu tuh bukan yang paling ngeselin, tapi aku tetep gak bisa jauh jauh dari kamu",
        "kadang aku mikir, kok bisa ya aku dapet kamu",
        "makasih ya sayang masih mau sabar sama aku sampe sekarang"
    ];
    function generateReason() {
        const reasonText = document.getElementById("reason-text");
        reasonText.style.opacity = 0;
        setTimeout(() => {
            reasonText.innerText = reasons[Math.floor(Math.random() * reasons.length)];
            reasonText.style.opacity = 1;
        }, 300);
    }

    // --- 6. SCROLL REVEAL ---
    function reveal() {
        document.querySelectorAll(".reveal").forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight - 80) el.classList.add("active");
        });
    }
    // --- HIDDEN LETTER LOGIC ---
function openLetter() {
    const modal = document.getElementById("letter-modal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    
    // Animasi muncul
    setTimeout(() => {
        modal.style.opacity = "1";
        modal.querySelector('.glass').style.transform = "scale(1)";
    }, 10);
}

function closeLetter() {
    const modal = document.getElementById("letter-modal");
    modal.style.opacity = "0";
    modal.querySelector('.glass').style.transform = "scale(0.9)";
    
    setTimeout(() => {
        modal.classList.remove("flex");
        modal.classList.add("hidden");
    }, 500);
}

// Menutup modal jika klik di luar area surat
window.onclick = function(event) {
    const modal = document.getElementById("letter-modal");
    if (event.target == modal) {
        closeLetter();
    }
}
// --- FITUR 1: CLICK HEART EFFECT ---
document.addEventListener('click', (e) => {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.className = 'click-heart';
    heart.style.left = e.clientX + 'px';
    heart.style.top = e.clientY + 'px';
    document.body.appendChild(heart);
    
    setTimeout(() => { heart.remove(); }, 1500);
});

// --- FITUR 3: SPOTIFY PROGRESS BAR SIMULATION ---
function updateMusicProgress() {
    const bar = document.getElementById('music-progress');
    const audio = document.getElementById('mySong');
    if (audio && !audio.paused) {
        const progress = (audio.currentTime / audio.duration) * 100;
        bar.style.width = progress + '%';
    }
}

setInterval(updateMusicProgress, 1000);
    window.addEventListener("scroll", reveal);