
// ==================================
// SARMISTHA & SUDIP WEDDING WEBSITE
// ==================================


// WEDDING DATE & TIME
// 26 January 2027 at 7:00 PM (India)

const weddingDate = new Date(
    2027, 0, 26, 19, 0, 0
).getTime();


function updateCountdown() {

    const now = Date.now();
    const distance = weddingDate - now;

    if (distance <= 0) {

        document.querySelector(".countdown").innerHTML =
            '<p>THE WEDDING DAY IS HERE! ♥</p>';

        return;
    }

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (distance / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (distance / 1000) % 60
    );

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateCountdown();

setInterval(updateCountdown, 1000);


// 2. BACKGROUND MUSIC

const bgMusic = document.getElementById("bgMusic");

bgMusic.volume = 0.65;

let musicStarted = false;

function startMusicOnce() {

    if (musicStarted) return;

    bgMusic.play().then(() => {

        musicStarted = true;

    }).catch(error => {

        console.log("Music playback error:", error);

    });
}

// Browser autoplay restriction:
// Music starts on first visitor interaction.
// No Play/Pause button.

["pointerdown", "keydown"].forEach(eventName => {

    document.addEventListener(
        eventName,
        startMusicOnce,
        { once: true }
    );

});


// 3. PHOTO GALLERY

const galleryButtons = [
    ...document.querySelectorAll(".gallery-item")
];

const gallerySources = galleryButtons.map(button => {

    return button.querySelector("img").getAttribute("src");

});

const lightbox = document.getElementById("lightbox");

const lightboxImage =
    document.getElementById("lightboxImage");

const lightboxCount =
    document.getElementById("lightboxCount");

let activePhoto = 0;


function showPhoto(index) {

    activePhoto =
        (index + gallerySources.length) %
        gallerySources.length;

    lightboxImage.src = gallerySources[activePhoto];

    lightboxCount.textContent =
        `${activePhoto + 1} / ${gallerySources.length}`;

    lightbox.classList.add("open");

}


function closeLightbox() {

    lightbox.classList.remove("open");

}


galleryButtons.forEach((button, index) => {

    button.addEventListener("click", () => {

        showPhoto(index);

    });

});


document.getElementById("lightboxClose")
.addEventListener("click", closeLightbox);


document.getElementById("lightboxPrev")
.addEventListener("click", () => {

    showPhoto(activePhoto - 1);

});


document.getElementById("lightboxNext")
.addEventListener("click", () => {

    showPhoto(activePhoto + 1);

});


lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


// 4. KEYBOARD PHOTO CONTROL

document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("open")) return;

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowLeft") {
        showPhoto(activePhoto - 1);
    }

    if (event.key === "ArrowRight") {
        showPhoto(activePhoto + 1);
    }

});


// 5. FALLING ROSE PETALS

const petalLayer = document.querySelector(".petals");

for (let i = 0; i < 18; i++) {

    const petal = document.createElement("span");

    petal.className = "petal";

    petal.style.left =
        `${Math.random() * 100}%`;

    petal.style.animationDuration =
        `${8 + Math.random() * 10}s`;

    petal.style.animationDelay =
        `${Math.random() * -15}s`;

    petalLayer.appendChild(petal);

}
