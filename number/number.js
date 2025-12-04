let secretNumber;
let attempts = 0;
let minRange, maxRange, maxAttempts;

// START GAME WITH CUSTOM VALUES
document.getElementById("startGame").addEventListener("click", function () {

    minRange = Number(document.getElementById("minRange").value);
    maxRange = Number(document.getElementById("maxRange").value);
    maxAttempts = Number(document.getElementById("maxAttempts").value);

    if (minRange >= maxRange || minRange < 0 || maxAttempts <= 0) {
        alert("Enter valid range and attempts!");
        return;
    }

    // Generate random number
    secretNumber = Math.floor(Math.random() * (maxRange - minRange + 1)) + minRange;
    attempts = 0;

    document.getElementById("gameSection").classList.remove("hidden");
    document.getElementById("restartBtn").classList.add("hidden");

    document.getElementById("message").textContent = "";
    document.getElementById("hint").textContent = `Hint: Number lies between ${minRange} and ${maxRange}`;
    document.getElementById("attempts").textContent = `Attempts left: ${maxAttempts}`;

    console.log("Secret Number:", secretNumber); // For testing
});

// SUBMIT GUESS
document.getElementById("submitGuess").addEventListener("click", function () {
    const guess = Number(document.getElementById("guessInput").value);

    if (guess < minRange || guess > maxRange || isNaN(guess)) {
        document.getElementById("message").textContent = "Enter a valid number in range!";
        return;
    }

    attempts++;
    let attemptsLeft = maxAttempts - attempts;

    // Check guess
    if (guess === secretNumber) {
        document.getElementById("message").textContent = "🎉 Correct! You guessed it!";
        document.getElementById("restartBtn").classList.remove("hidden");
        return;
    }

    if (guess < secretNumber) {
        document.getElementById("message").textContent = "Too Low!";
    } else {
        document.getElementById("message").textContent = "Too High!";
    }

    // Update attempts
    document.getElementById("attempts").textContent = `Attempts left: ${attemptsLeft}`;

    // Game Over
    if (attempts >= maxAttempts) {
        document.getElementById("message").textContent = `❌ Game Over! The number was ${secretNumber}`;
        document.getElementById("restartBtn").classList.remove("hidden");
    }
});

// RESTART BUTTON
document.getElementById("restartBtn").addEventListener("click", function () {
    document.getElementById("gameSection").classList.add("hidden");

    document.getElementById("minRange").value = "";
    document.getElementById("maxRange").value = "";
    document.getElementById("maxAttempts").value = "";
});
