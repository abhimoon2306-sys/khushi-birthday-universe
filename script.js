
/* ==========================================
   TWO SOULS, ONE UNIVERSE
   Website interactions and animations
========================================== */


/* 1. PHOTO DATA */

const photos = [
    {
        src: "assets/photos/photo1.jpeg",
        title: "A Beautiful Memory",
        caption: "One of my favourite moments."
    },
    {
        src: "assets/photos/photo2.jpeg",
        title: "My Favourite Smile",
        caption: "That smile never gets old."
    },
    {
        src: "assets/photos/photo3.jpeg",
        title: "Little Moments",
        caption: "The little things mean everything."
    },
    {
        src: "assets/photos/photo4.jpeg",
        title: "Forever Special",
        caption: "A memory close to my heart."
    },
    {
        src: "assets/photos/photo5.jpeg",
        title: "My Happiness",
        caption: "You make ordinary days beautiful."
    },
    {
        src: "assets/photos/photo6.jpeg",
        title: "Our Story",
        caption: "Another page in our story."
    },
    {
        src: "assets/photos/photo7.jpeg",
        title: "Sweet Memories",
        caption: "I wish I could relive this moment."
    },
    {
        src: "assets/photos/photo8.jpeg",
        title: "My Person",
        caption: "My favourite person in this universe."
    },
    {
        src: "assets/photos/photo9.jpeg",
        title: "Little Forever",
        caption: "A moment worth remembering."
    },
    {
        src: "assets/photos/photo10.jpeg",
        title: "Together",
        caption: "Every memory has its own magic."
    },
    {
        src: "assets/photos/photo11.jpeg",
        title: "My Favourite Chapter",
        caption: "And the story continues."
    },
    {
        src: "assets/photos/photo12.jpeg",
        title: "To More Memories",
        caption: "Here's to everything still waiting for us."
    }
];


/* 2. GENERATE STAR BACKGROUND */

const starsContainer = document.getElementById("stars");

for (let i = 0; i < 150; i++) {

    const star = document.createElement("div");

    star.className = "star";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay = Math.random() * 4 + "s";
    star.style.animationDuration = (2 + Math.random() * 4) + "s";

    const size = Math.random() * 2 + 1;

    star.style.width = size + "px";
    star.style.height = size + "px";

    starsContainer.appendChild(star);
}


/* 3. SHOOTING STARS */

function createShootingStar() {

    const container = document.getElementById("shootingStars");

    const star = document.createElement("div");

    star.className = "shooting-star";

    star.style.left = (30 + Math.random() * 70) + "%";
    star.style.top = Math.random() * 50 + "%";

    container.appendChild(star);

    setTimeout(() => {
        star.remove();
    }, 3000);
}

setInterval(createShootingStar, 3500);


/* 4. SECTION NAVIGATION */

const sections = document.querySelectorAll(".page-section");

function showSection(sectionId) {

    sections.forEach(section => {
        section.classList.remove("active");
    });

    const target = document.getElementById(sectionId);

    if (!target) return;

    target.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    updateProgress();
}

document.querySelectorAll("[data-next]").forEach(button => {

    button.addEventListener("click", () => {

        const nextSection = button.dataset.next;

        showSection(nextSection);

    });

});


/* 5. BIRTHDAY WISH */

const wishButton = document.getElementById("wishButton");
const flame = document.getElementById("flame");
const wishText = document.getElementById("wishText");
const wishMessage = document.getElementById("wishMessage");

wishButton.addEventListener("click", () => {

    flame.classList.add("out");

    wishText.textContent = "Your wish has been sent to the universe ✨";

    wishMessage.textContent =
        "May every beautiful thing find its way to you. ❤️";

    wishButton.textContent = "Wish Made ✨";

    wishButton.disabled = true;

    createSparkles();
});


/* 6. SPARKLE EFFECT */

function createSparkles() {

    for (let i = 0; i < 35; i++) {

        const sparkle = document.createElement("div");

        sparkle.textContent = "✦";

        sparkle.style.position = "fixed";
        sparkle.style.left = Math.random() * 100 + "vw";
        sparkle.style.top = Math.random() * 100 + "vh";

        sparkle.style.color = "#f4d69b";
        sparkle.style.fontSize = (10 + Math.random() * 20) + "px";

        sparkle.style.pointerEvents = "none";
        sparkle.style.zIndex = "2500";

        sparkle.style.animation = "sparkleAnimation 2s ease forwards";

        document.body.appendChild(sparkle);

        setTimeout(() => sparkle.remove(), 2000);
    }
}

const sparkleStyle = document.createElement("style");

sparkleStyle.textContent = `
@keyframes sparkleAnimation {
    from {
        opacity: 1;
        transform: translateY(0) scale(0);
    }

    to {
        opacity: 0;
        transform: translateY(-100px) scale(1.5);
    }
}
`;

document.head.appendChild(sparkleStyle);


/* 7. CREATE PHOTO GALLERY */

const gallery = document.getElementById("gallery");

photos.forEach((photo, index) => {

    const card = document.createElement("div");

    card.className = "photo-card";

    card.style.setProperty(
        "--rotation",
        (Math.random() * 5 - 2.5) + "deg"
    );

    const image = document.createElement("img");

    image.src = photo.src;
    image.alt = photo.title;
    image.loading = "lazy";

    image.addEventListener("error", () => {

        image.alt = "Photo could not be loaded";

        card.classList.add("photo-error");

        image.style.background = "#d8c5d7";
        image.style.minHeight = "150px";

    });

    const title = document.createElement("h3");

    title.textContent = photo.title;

    const caption = document.createElement("p");

    caption.textContent = photo.caption;

    card.appendChild(image);
    card.appendChild(title);
    card.appendChild(caption);

    card.addEventListener("click", () => {
        openPhoto(index);
    });

    gallery.appendChild(card);

});


/* 8. PHOTO LIGHTBOX */

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCaption = document.getElementById("lightboxCaption");

let currentPhotoIndex = 0;

function openPhoto(index) {

    currentPhotoIndex = index;

    const photo = photos[index];

    lightboxImage.src = photo.src;
    lightboxTitle.textContent = photo.title;
    lightboxCaption.textContent = photo.caption;

    lightbox.classList.add("show");

    document.body.style.overflow = "hidden";
}

function closePhoto() {

    lightbox.classList.remove("show");

    document.body.style.overflow = "";
}

function changePhoto(direction) {

    currentPhotoIndex += direction;

    if (currentPhotoIndex < 0) {
        currentPhotoIndex = photos.length - 1;
    }

    if (currentPhotoIndex >= photos.length) {
        currentPhotoIndex = 0;
    }

    openPhoto(currentPhotoIndex);
}

document.getElementById("lightboxClose")
    .addEventListener("click", closePhoto);

document.getElementById("previousPhoto")
    .addEventListener("click", () => changePhoto(-1));

document.getElementById("nextPhoto")
    .addEventListener("click", () => changePhoto(1));

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
        closePhoto();
    }

});

document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("show")) return;

    if (event.key === "Escape") closePhoto();

    if (event.key === "ArrowRight") changePhoto(1);

    if (event.key === "ArrowLeft") changePhoto(-1);

});


/* 9. LOVE LETTER */

const envelope = document.getElementById("envelope");
const letterButton = document.getElementById("letterButton");
const letterHint = document.getElementById("letterHint");

let letterOpened = false;

letterButton.addEventListener("click", () => {

    letterOpened = !letterOpened;

    envelope.classList.toggle("open", letterOpened);

    if (letterOpened) {

        letterButton.textContent = "Close My Letter";

        letterHint.textContent =
            "Every word comes straight from my heart. ❤️";

    } else {

        letterButton.textContent = "Open My Letter 💌";

        letterHint.textContent =
            "A little message, written just for you.";

    }

});


/* 10. MUSIC PLAYER */

const backgroundMusic = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");
const musicText = document.getElementById("musicText");

let musicPlaying = false;
let fadeInterval = null;

async function playMusic() {

    try {

        clearInterval(fadeInterval);

        backgroundMusic.volume = 0;

        await backgroundMusic.play();

        musicPlaying = true;

        musicToggle.classList.add("playing");

        musicIcon.textContent = "♫";

        musicText.textContent = "Music playing";

        fadeInterval = setInterval(() => {

            if (backgroundMusic.volume < 0.65) {

                backgroundMusic.volume = Math.min(
                    0.65,
                    backgroundMusic.volume + 0.05
                );

            } else {

                clearInterval(fadeInterval);

            }

        }, 150);

    } catch (error) {

        console.error("Music playback failed:", error);

        musicText.textContent = "Tap to play music";

    }

}

function pauseMusic() {

    clearInterval(fadeInterval);

    backgroundMusic.pause();

    musicPlaying = false;

    musicToggle.classList.remove("playing");

    musicIcon.textContent = "♫";

    musicText.textContent = "Play our music";

}

musicToggle.addEventListener("click", () => {

    if (musicPlaying) {

        pauseMusic();

    } else {

        playMusic();

    }

});

backgroundMusic.addEventListener("ended", () => {

    musicPlaying = false;

    musicToggle.classList.remove("playing");

    musicText.textContent = "Play our music";

});


/* 11. SCROLL PROGRESS */

function updateProgress() {

    const activeSection = document.querySelector(".page-section.active");

    if (!activeSection) return;

    const progress = sections.length > 1
        ? (Array.from(sections).indexOf(activeSection) /
            (sections.length - 1)) * 100
        : 0;

    document.getElementById("scrollProgress").style.width =
        progress + "%";

}


/* 12. RESTART EXPERIENCE */

document.getElementById("restartButton").addEventListener("click", () => {

    showSection("intro");

});


/* 13. INITIALIZE */

showSection("intro");

console.log("Two Souls, One Universe is ready ❤️");
