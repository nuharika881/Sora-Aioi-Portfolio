const video = document.getElementById("background-video");
const music = document.getElementById("background-audio");
const musicButton = document.getElementById("music-toggle");

if (video) {
    video.muted = true;
    video.loop = true;

    video.play().catch(error => {
        console.log("Video playback error:", error);
    });
}

if (music && musicButton) {
    music.volume = 0.35;
    music.pause();

    function updateMusicButton() {
        if (music.paused) {
            musicButton.textContent = "UNMUTE";
            musicButton.title = "Unmute Music";
        } else {
            musicButton.textContent = "MUTE";
            musicButton.title = "Mute Music";
        }
    }

    musicButton.addEventListener("click", () => {
        if (music.paused) {
            music.play().then(() => {
                updateMusicButton();
            }).catch(error => {
                console.log("Music playback error:", error);
            });
        } else {
            music.pause();
            updateMusicButton();
        }
    });

    updateMusicButton();
}

const artworks = [
    { src: "./Art/Digital/1.jpg", category: "DIGITAL ART" },
    { src: "./Art/Digital/2.png", category: "DIGITAL ART" },
    { src: "./Art/Digital/3.png", category: "DIGITAL ART" },
    { src: "./Art/Digital/4.png", category: "DIGITAL ART" },
    { src: "./Art/Digital/5.png", category: "DIGITAL ART" },
    { src: "./Art/Traditional/One.jpg", category: "TRADITIONAL ART" },
    { src: "./Art/Traditional/Two.jpg", category: "TRADITIONAL ART" },
    { src: "./Art/Traditional/Three.jpg", category: "TRADITIONAL ART" },
    { src: "./Art/Traditional/Four.jpg", category: "TRADITIONAL ART" },
    { src: "./Art/Traditional/Five.jpg", category: "TRADITIONAL ART" }
];

let currentArtwork = 0;
let slideshowTimer;

const artImage = document.getElementById("art-image");
const artCategory = document.getElementById("art-category");
const artCurrent = document.getElementById("art-current");
const artTotal = document.getElementById("art-total");
const artProgress = document.getElementById("art-progress-fill");

function showArtwork(index) {
    if (!artImage || !artCategory || !artCurrent || !artTotal || !artProgress) {
        return;
    }

    currentArtwork = (index + artworks.length) % artworks.length;

    const artwork = artworks[currentArtwork];
    const newImage = new Image();

    artImage.style.opacity = "0";

    newImage.onload = () => {
        artImage.src = artwork.src;
        artCategory.textContent = artwork.category;
        artCurrent.textContent = String(currentArtwork + 1).padStart(2, "0");
        artTotal.textContent = String(artworks.length).padStart(2, "0");
        artProgress.style.width =
            ((currentArtwork + 1) / artworks.length * 100) + "%";
        artImage.style.opacity = "1";
    };

    newImage.onerror = () => {
        console.error("Image not found:", artwork.src);
        artImage.style.opacity = "1";
    };

    newImage.src = artwork.src;
}

function startSlideshow() {
    clearInterval(slideshowTimer);

    slideshowTimer = setInterval(() => {
        showArtwork(currentArtwork + 1);
    }, 2000);
}

const previousButton = document.getElementById("art-prev");
const nextButton = document.getElementById("art-next");

if (previousButton) {
    previousButton.addEventListener("click", () => {
        showArtwork(currentArtwork - 1);
        startSlideshow();
    });
}

if (nextButton) {
    nextButton.addEventListener("click", () => {
        showArtwork(currentArtwork + 1);
        startSlideshow();
    });
}

showArtwork(0);
startSlideshow();

/* 3D MODEL IMAGE ZOOM */

const imageZoom = document.getElementById("image-zoom");
const zoomedImage = document.getElementById("zoomed-image");

document.querySelectorAll(".model-images img").forEach(img => {
    img.addEventListener("click", () => {
        zoomedImage.src = img.src;
        zoomedImage.alt = img.alt;

        imageZoom.classList.add("active");
        document.body.classList.add("zoom-open");
    });
});

function closeImageZoom() {
    imageZoom.classList.remove("active");
    document.body.classList.remove("zoom-open");

    setTimeout(() => {
        zoomedImage.src = "";
    }, 300);
}

imageZoom.addEventListener("click", closeImageZoom);

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && imageZoom.classList.contains("active")) {
        closeImageZoom();
    }
});
