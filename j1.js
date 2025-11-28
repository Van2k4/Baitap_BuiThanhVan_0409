let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
    const userGuess = parseInt(document.getElementById('guessInput').value);
    const feedback = document.getElementById('feedback');
    const attemptsText = document.getElementById('attempts');

    attempts++;

    if (userGuess === secretNumber) {
        feedback.textContent = `Chúc mừng, bạn đã đoán đúng! Số lần thử: ${attempts}`;
        showConfetti();
        resetGame();
    } else if (userGuess < secretNumber) {
        feedback.textContent = "Số bạn đoán quá thấp!";
    } else if (userGuess > secretNumber) {
        feedback.textContent = "Số bạn đoán quá cao!";
    } else {
        feedback.textContent = "Vui lòng nhập số hợp lệ!";
    }

    attemptsText.textContent = `Số lần thử: ${attempts}`;
}

function showConfetti() {
    const confetti = document.getElementById('confetti');
    confetti.style.display = 'block';
    setTimeout(() => confetti.style.display = 'none', 2000);
}

function resetGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
}
