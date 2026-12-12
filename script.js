
/* PAGE NAVIGATION */

function goToPage(page) {
    window.location.href = page;
}


/* FLOATING HEART ANIMATION */

function createHeart() {

    const heart = document.createElement("span");

    const heartBox = document.querySelector(".floating-hearts");

    if (!heartBox) return;

    heart.className = "floating-heart";

    heart.innerHTML = ["❤️", "💗", "💕", "💖"][
        Math.floor(Math.random() * 4)
    ];

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize = (15 + Math.random() * 25) + "px";

    heart.style.animationDuration = (4 + Math.random() * 4) + "s";

    heartBox.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}


/* START HEARTS */

setInterval(createHeart, 500);


/* FINAL GIFT SURPRISE */

function openGift() {

    const gift = document.getElementById("gift-message");

    gift.style.display = "block";

    gift.innerHTML = `
        💖 HAPPY BIRTHDAY MATHUMITHA! 💖
        <br><br>
        You are truly one of a kind!
        <br>
        May your smile never fade.
        <br>
        May your dreams become reality.
        <br><br>
        Keep shining, birthday girl! 👑
        <br><br>
        Lots of love! ❤️
    `;

    /* Create extra hearts */

    for (let i = 0; i < 30; i++) {

        createHeart();

    }

    gift.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}



/* BACKGROUND BIRTHDAY MUSIC */

const music = new Audio("images/music.mp3");

music.loop = true;
music.volume = 0.5;

function startMusic() {
    music.play().catch(() => {
        console.log("Music needs a user interaction.");
    });
}

window.addEventListener("load", () => {
    startMusic();
});

document.addEventListener("click", function startAfterClick() {
    if (music.paused) {
        startMusic();
    }
}, { once: true });

function toggleMusic() {
    if (music.paused) {
        startMusic();
    } else {
        music.pause();
    }
}

