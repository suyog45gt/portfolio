const words = ["Data Scientist", "Data Enthusiast", "Problem Solver"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingDelay = 150;
const erasingDelay = 100;
const newWordDelay = 2000;
const typingTextSpan = document.getElementById("typing-text");

function type() {
    if(!typingTextSpan) return;
    
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        typingTextSpan.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingTextSpan.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? erasingDelay : typingDelay;

    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = newWordDelay;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex++;
        if (wordIndex >= words.length) wordIndex = 0;
        typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
}

document.addEventListener("DOMContentLoaded", () => {
    if(words.length) setTimeout(type, newWordDelay);
});