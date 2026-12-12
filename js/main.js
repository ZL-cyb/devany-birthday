
// ==========================================
// PAGE ENTER TRANSITION
// ==========================================

// Beri browser kesempatan menampilkan kondisi awal opacity: 0
requestAnimationFrame(() => {
    requestAnimationFrame(() => {
        document.body.classList.add("page-ready");
    });
});


// ==========================================
// RANDOM STARS
// ==========================================

const starsContainer = document.getElementById("stars");

if (starsContainer) {
    const totalStars = 100;

    for (let i = 0; i < totalStars; i++) {
        const star = document.createElement("span");

        star.classList.add("star");

        const x = Math.random() * 100;
        const y = Math.random() * 100;

        const delay = Math.random() * 4;
        const duration = 2 + Math.random() * 4;

        star.style.left = `${x}%`;
        star.style.top = `${y}%`;
        star.style.animationDelay = `${delay}s`;
        star.style.animationDuration = `${duration}s`;

        starsContainer.appendChild(star);
    }
}


// ==========================================
// FLOATING HEARTS DECORATION
// ==========================================

const heartPage = document.querySelector("[data-floating-hearts]");

if (heartPage) {
    const decorationContainer = document.createElement("div");
    decorationContainer.className = "floating-hearts";
    decorationContainer.setAttribute("aria-hidden", "true");

    const symbols = ["♡", "♥", "✦", "✧"];

    for (let i = 0; i < 18; i++) {
        const particle = document.createElement("span");

        particle.className = "floating-heart";
        particle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 12}s`;
        particle.style.animationDuration = `${9 + Math.random() * 9}s`;
        particle.style.fontSize = `${12 + Math.random() * 12}px`;

        decorationContainer.appendChild(particle);
    }

    document.body.appendChild(decorationContainer);
}


/* ==========================================
   SHOOTING STARS - UNIVERSE ONLY
========================================== */

const universePage = document.querySelector("[data-shooting-stars]");

if (universePage) {
    const sky = document.createElement("div");
    sky.className = "shooting-stars";
    sky.setAttribute("aria-hidden", "true");

    for (let i = 0; i < 4; i++) {
        const star = document.createElement("span");

        star.className = "shooting-star";
        star.style.top = `${Math.random() * 65}%`;
        star.style.left = `${45 + Math.random() * 55}%`;
        star.style.animationDelay = `${i * 3 + Math.random() * 3}s`;
        star.style.animationDuration = `${2 + Math.random() * 1.5}s`;

        sky.appendChild(star);
    }

    document.body.appendChild(sky);
}



// ==========================================
// GLOBAL PAGE TRANSITION
// ==========================================

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

document.addEventListener("click", function(event) {
    const link = event.target.closest("a");

    if (!link) return;

    // Abaikan klik yang bukan navigasi biasa
    if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
    ) {
        return;
    }

    const href = link.getAttribute("href");

    if (
        !href ||
        link.target === "_blank" ||
        link.hasAttribute("download") ||
        /^(#|mailto:|tel:|javascript:)/i.test(href)
    ) {
        return;
    }

    const destination = new URL(link.href, window.location.href);

    // Abaikan website eksternal
    if (destination.origin !== window.location.origin) {
        return;
    }

    // Abaikan halaman yang sama
    if (destination.href === window.location.href) {
        return;
    }

    event.preventDefault();

    // Jika pengguna memilih reduced motion, langsung pindah
    if (reduceMotion) {
        window.location.href = destination.href;
        return;
    }

    document.body.classList.add("page-leaving");

    // Tunggu sampai animasi fade-out selesai
    setTimeout(() => {
        window.location.href = destination.href;
    }, 420);
});


// DREAMY GLOBAL MUSIC
const music = document.getElementById("background-music");
const musicButton = document.getElementById("music-toggle");
const musicPlayer = document.getElementById("music-player");

if (music) {
    const savedTime = sessionStorage.getItem("musicTime");
    const wasPlaying = sessionStorage.getItem("musicPlaying") === "true";

    // Restore music position before playing
    const restoreMusic = async () => {
        try {
            if (savedTime !== null) {
                music.currentTime = Number(savedTime);
            }

            if (wasPlaying) {
                await music.play();
            }
        } catch (error) {
            console.log("Music needs user interaction:", error);
            sessionStorage.setItem("musicNeedsResume", "true");
        }
    };

    // Wait until audio metadata is ready
    if (music.readyState >= 1) {
        restoreMusic();
    } else {
        music.addEventListener("loadedmetadata", restoreMusic, {
            once: true
        });
    }

    // Save music position before leaving page
    window.addEventListener("pagehide", () => {
        sessionStorage.setItem("musicTime", music.currentTime);
        sessionStorage.setItem("musicPlaying", String(!music.paused));
    });

    // First play button (cover only)
    if (musicButton) {
        musicButton.addEventListener("click", async () => {
            try {
                await music.play();

                sessionStorage.setItem("musicPlaying", "true");
                sessionStorage.setItem("musicNeedsResume", "false");

                if (musicPlayer) {
                    musicPlayer.classList.add("music-hidden");
                }
            } catch (error) {
                console.error("Music playback failed:", error);
            }
        });
    }
}


// DREAMY SECRET MESSAGE
const secretTrigger = document.getElementById("secret-trigger");
const secretMessage = document.getElementById("secret-message");

if (secretTrigger && secretMessage) {
    secretTrigger.addEventListener("click", () => {
        secretMessage.classList.toggle("show");
    });
}