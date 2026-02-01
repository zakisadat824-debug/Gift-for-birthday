let song;

// 1️⃣ WELCOME → LOGIN
function goToLogin() {
    document.getElementById("welcome").classList.remove("active");
    document.getElementById("login").classList.add("active");
}

// 2️⃣ LOGIN → BIRTHDAY
function startBirthday() {
    document.getElementById("login").classList.remove("active");
    document.getElementById("birthday").classList.add("active");

    song = document.getElementById("song");

    // Auto-play & loop song
    song.loop = true;
    song.currentTime = 0;
    song.play().catch(() => {
        console.log("Autoplay blocked until interaction");
    });

    // Panda cheering loop
    setInterval(() => {
        document.getElementById("pandaText").textContent =
            "Happy Birthday Zeenat 🎉";
    }, 2000);
}

// 🎁 OPEN MESSAGE CARD
function openMessage() {
    const card = document.getElementById("messageCard");
    card.classList.remove("closed");
    card.classList.add("opened");
}

