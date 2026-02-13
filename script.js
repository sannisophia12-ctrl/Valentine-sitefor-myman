// Typewriter
const text = "Happy Valentine’s Day 🤍";
let i = 0;

function typeWriter() {
    if (i < text.length) {
        document.getElementById("typewriter").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
    }
}

typeWriter();

function startExperience() {
    document.querySelector(".intro").style.display = "none";
    document.getElementById("mainContent").style.display = "block";

    const music = document.getElementById("bg-music");
    music.volume = 0;
    music.play();

    let fadeAudio = setInterval(() => {
        if (music.volume < 0.5) {
            music.volume += 0.02;
        } else {
            clearInterval(fadeAudio);
        }
    }, 200);

    typeLetter(); // 👈 this starts typing
}
// Countdown since Dec 8 2025
const startDate = new Date("December 8, 2025 00:00:00").getTime();

setInterval(function() {
    const now = new Date().getTime();
    const distance = now - startDate;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    document.getElementById("timer").innerHTML = days + " days together 🤍";
}, 1000);

function showSecret() {
    document.getElementById("secretMessage").innerHTML =
    "I don’t know what the future holds, but I know I am grateful you are part of my present. And that alone feels like a blessing 🤍";
}
const letterText = `December 8th, 2025 🤍
The day something soft quietly began.
You messaged me… and I gave you attitude 😌.
If I’m being honest, I didn’t expect anything serious. I didn’t expect you. I didn’t expect the patience. I didn’t expect the consistency. And I definitely didn’t expect my heart to soften the way it did.
But here we are.
Somewhere between my stubborn replies and your calm persistence, something beautiful started growing 🌷.
What I admire most about you is how you care. Not loudly. Not for show. Just genuinely. You care without a fault. The kind of care that doesn’t keep score. The kind that stays. The kind that makes a girl feel safe without even trying.
You’ve helped me through insecurities I don’t always talk about. You never made me feel dramatic. You never made me feel small. You never made me feel like I was “too much.” Instead, you made me feel understood. And that means more than you will ever truly know 🤍.
I admire everything about you — your heart, your patience, your effort, your steadiness. In a world where so many things are temporary, you are intentional. You show up. You try. You mean what you say.
And that is rare.
I don’t take that lightly.
My prayer for you is that Allah protects you in ways you cannot see 🕊. May your heart always remain soft but strong. May your steps be guided. May your efforts be rewarded. May peace surround you. May you never doubt your worth. May everything you are working towards align beautifully for you.
And if I am meant to continue walking beside you, I pray I do so gently — as someone who adds light to your life, not weight.
From attitude… to affection 🤭🤍
From “who is this boy?” to “thank You, Allah.”
Happy Valentine’s Day 💌✨`;

let letterIndex = 0;

const typeSound = document.getElementById("type-sound");

function typeLetter() {
    if (letterIndex < letterText.length) {
        const char = letterText.charAt(letterIndex);
        document.getElementById("typedLetter").innerHTML += char;
        letterIndex++;

        // play sound for each character (optional: skip spaces)
        if (char !== " " && char !== "\n") {
            typeSound.currentTime = 0;
            typeSound.play();
        }

        // pause slightly after paragraphs
        let delay = 15; // fast typing
        if (char === "\n") delay = 150; 

        setTimeout(typeLetter, delay);
    } else {
        const gallery = document.getElementById("gallery");
        gallery.style.display = "block";
        setTimeout(() => gallery.classList.add("show"), 100);
    }
}
// Floating hearts
function createHearts() {
    const heartsContainer = document.getElementById("hearts");
    for (let i = 0; i < 15; i++) { // number of hearts
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.style.left = Math.random() * 100 + "vw"; // random horizontal
        heart.style.animationDuration = 5 + Math.random() * 5 + "s"; // speed variation
        heart.style.width = 15 + Math.random() * 15 + "px";
        heart.style.height = heart.style.width;
        heartsContainer.appendChild(heart);
    }
}

createHearts();

