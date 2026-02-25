// Funkcja pokazująca niespodziankę
function showSurprise() {
    const surprise = document.getElementById('surprise');
    surprise.classList.remove('hidden');
    surprise.style.display = 'block';
    setTimeout(() => {
        surprise.style.opacity = '1';
        surprise.style.transform = 'scale(1)';
    }, 10);
    
    // Uruchom konfetti
    createConfetti();
}

// Funkcja tworząca konfetti
function createConfetti() {
    const confettiContainer = document.getElementById('confetti');
    const colors = ['#0066ff', '#3399ff', '#66b3ff', '#0099ff', '#00ccff', '#3366ff', '#0080ff', '#4da6ff'];
    
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-piece';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 2 + 's';
            confettiContainer.appendChild(confetti);
            
            // Usuń konfetti po animacji
            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }, i * 30);
    }
}

// Automatyczne konfetti przy załadowaniu strony
window.addEventListener('load', () => {
    setTimeout(() => {
        createConfetti();
    }, 1000);
});
