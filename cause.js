const messages = [
    {
        text: "I don't just like you because you're beautiful...<br><br>I like you because there's something about you that I feel, even when I don't have the right words for it. Whenever I saw you, I start to muse at you.",
        emoji: '♡',
        gif: 'gif1.gif'
    },
    {
        text: "I like you not only because of your love and care.<br><br>Also the way you make me feel... it's something rare. In a world where everything feels uncertain, you feel like comfort, like peace.",
        emoji: '✨',
        gif: 'gif2.gif'
    },
    {
        text: "You're strong and bold.<br><br>You face things without fear, and even when things are hard, you don't give up. That strength in you... it's something I truly admire.<br><br>And more than all of this...",
        emoji: '✿',
        gif: 'gif1.gif'
    },
    {
        text: "I like you because you are you.<br><br>There's something so special about you that no one else could ever replace. It's not something I can measure or explain... it's just something I feel, deeply.",
        emoji: '★',
        gif: 'gif2.gif'
    }
];

let currentMessageIndex = 0;
let memoryButtonReady = false;
let perfectTimer;
const reasonsContainer = document.getElementById('reasons-container');
const shuffleButton = document.querySelector('.shuffle-button');
const reasonCounter = document.querySelector('.reason-counter');
const cursor = document.querySelector('.custom-cursor');
const perfectAudio = document.createElement('audio');
perfectAudio.src = 'perfect.mp3';
perfectAudio.preload = 'auto';
perfectAudio.loop = true;
document.body.appendChild(perfectAudio);

function savePerfectTime() {
    if (Number.isFinite(perfectAudio.currentTime)) {
        localStorage.setItem('perfectSongTime', String(perfectAudio.currentTime));
    }
}

function startPerfectSong() {
    perfectAudio.volume = 0.22;
    const savedTime = Number(localStorage.getItem('perfectSongTime') || 0);
    if (savedTime > 0 && Number.isFinite(savedTime)) {
        perfectAudio.currentTime = savedTime;
    }
    perfectAudio.play().catch(() => {});
    if (!perfectTimer) perfectTimer = setInterval(savePerfectTime, 1000);
}

function createMessageCard(message) {
    const card = document.createElement('div');
    card.className = 'reason-card';

    const text = document.createElement('div');
    text.className = 'reason-text';
    text.innerHTML = `${message.emoji} ${message.text}`;

    const gifOverlay = document.createElement('div');
    gifOverlay.className = 'gif-overlay';
    gifOverlay.innerHTML = `<img src="${message.gif}" alt="Sweet animated moment">`;

    card.appendChild(text);
    card.appendChild(gifOverlay);
    return card;
}

function createFloatingElement() {
    const elements = ['✿', '✨', '♡', '★', '💕'];
    const element = document.createElement('div');
    element.className = 'floating';
    element.textContent = elements[Math.floor(Math.random() * elements.length)];
    element.style.left = Math.random() * window.innerWidth + 'px';
    element.style.top = Math.random() * window.innerHeight + 'px';
    element.style.fontSize = (Math.random() * 20 + 10) + 'px';
    document.body.appendChild(element);

    element.animate([
        { opacity: 1, transform: 'translateY(0)' },
        { opacity: 0, transform: 'translateY(-500px)' }
    ], {
        duration: (Math.random() * 10 + 10) * 1000,
        easing: 'linear'
    }).onfinish = () => element.remove();
}

function goToMemories() {
    savePerfectTime();
    document.body.style.transition = 'opacity 1s ease';
    document.body.style.opacity = '0';
    setTimeout(() => {
        window.location.href = 'last.html';
    }, 1000);
}

function displayNewMessage() {
    startPerfectSong();
    if (memoryButtonReady) {
        goToMemories();
        return;
    }

    if (currentMessageIndex < messages.length) {
        const card = createMessageCard(messages[currentMessageIndex]);
        reasonsContainer.appendChild(card);
        currentMessageIndex++;
        reasonCounter.textContent = `${currentMessageIndex} / ${messages.length}`;

        if (currentMessageIndex === messages.length) {
            shuffleButton.textContent = 'See the memories';
            shuffleButton.classList.add('story-mode');
            memoryButtonReady = true;
        }

        createFloatingElement();
    }
}

shuffleButton.addEventListener('click', displayNewMessage);
document.addEventListener('click', startPerfectSong, { once: true });
document.addEventListener('touchstart', startPerfectSong, { once: true });

document.addEventListener('mousemove', (e) => {
    cursor.style.transform = `translate(${e.clientX - 15}px, ${e.clientY - 15}px)`;
});

setInterval(createFloatingElement, 2000);
