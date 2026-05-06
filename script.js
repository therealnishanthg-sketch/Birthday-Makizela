const cursor = document.querySelector('.cursor');
const greetingText = 'Do you want to see it?';
const greetingElement = document.querySelector('.greeting');
const yesButton = document.querySelector('.yes-button');
const noButton = document.querySelector('.no-button');
const perfectAudio = document.getElementById('perfectAudio');
let charIndex = 0;
let noClicks = 0;
let perfectTimer;

function moveCursor(e) {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
}

document.addEventListener('mousemove', moveCursor);

function savePerfectTime() {
    if (perfectAudio && Number.isFinite(perfectAudio.currentTime)) {
        localStorage.setItem('perfectSongTime', String(perfectAudio.currentTime));
    }
}

function startPerfectSong() {
    if (!perfectAudio) return;
    perfectAudio.volume = 0.22;
    const savedTime = Number(localStorage.getItem('perfectSongTime') || 0);
    if (savedTime > 0 && Number.isFinite(savedTime)) {
        perfectAudio.currentTime = savedTime;
    }
    perfectAudio.play().catch(() => {});
    if (!perfectTimer) perfectTimer = setInterval(savePerfectTime, 1000);
}

function typeGreeting() {
    if (charIndex < greetingText.length) {
        greetingElement.textContent += greetingText.charAt(charIndex);
        charIndex++;
        setTimeout(typeGreeting, 85);
    }
}

function createFloating() {
    const floatingElements = ['♡', '✨', '✿', '★', '💕'];
    const element = document.createElement('div');
    element.className = 'floating';
    element.textContent = floatingElements[Math.floor(Math.random() * floatingElements.length)];
    element.style.left = Math.random() * 100 + 'vw';
    element.style.top = Math.random() * 100 + 'vh';
    element.style.fontSize = (Math.random() * 22 + 22) + 'px';
    document.body.appendChild(element);

    const driftX = Math.random() * 120 - 60;
    element.animate([
        { opacity: 0, transform: 'translate(0, 0) rotate(0deg)' },
        { opacity: 1, offset: 0.15 },
        { opacity: 0, transform: `translate(${driftX}px, -500px) rotate(${Math.random() * 360}deg)` }
    ], {
        duration: (Math.random() * 5 + 5) * 1000,
        easing: 'linear'
    }).onfinish = () => element.remove();
}

window.addEventListener('load', () => {
    typeGreeting();
    setInterval(createFloating, 1000);
});

document.addEventListener('click', startPerfectSong, { once: true });
document.addEventListener('touchstart', startPerfectSong, { once: true });

yesButton.addEventListener('click', (event) => {
    event.stopPropagation();
    startPerfectSong();
    savePerfectTime();
    yesButton.textContent = 'A hui hou';
    document.body.style.transition = 'opacity 0.8s ease';
    document.body.style.opacity = '0';
    setTimeout(() => {
        window.location.href = 'tree.html';
    }, 800);
});

noButton.addEventListener('click', () => {
    noClicks = Math.min(noClicks + 1, 8);
    greetingElement.textContent = noClicks < 5
        ? 'No problem... but Yes is getting harder to ignore.'
        : 'Okay, now Yes really wants the whole page.';
    yesButton.classList.add('growing');

    if (noClicks >= 5) {
        yesButton.classList.add('takeover');
        yesButton.style.transform = 'none';
        yesButton.textContent = 'Yes';
    } else {
        const scale = 1 + noClicks * 1.25;
        yesButton.style.transform = `scale(${scale})`;
        yesButton.style.borderRadius = noClicks >= 4 ? '28px' : '999px';
    }

    noButton.classList.add('running-away');
    noButton.style.left = Math.random() * Math.max(window.innerWidth - noButton.offsetWidth, 0) + 'px';
    noButton.style.top = Math.random() * Math.max(window.innerHeight - noButton.offsetHeight, 0) + 'px';
    noButton.style.transform = `rotate(${Math.random() * 24 - 12}deg)`;
});

