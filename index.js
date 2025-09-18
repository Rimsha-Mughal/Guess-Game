  var minRange, maxRange, secretNumber, attemptsLeft;
  var maxAttempts;

  var easyBtn = document.getElementById('easy-btn');
  var mediumBtn = document.getElementById('medium-btn');
  var hardBtn = document.getElementById('hard-btn');
  var gameArea = document.getElementById('game-area');
  var minSpan = document.getElementById('min-value');
  var maxSpan = document.getElementById('max-value');
  var guessInput = document.getElementById('guess-input');
  var submitBtn = document.getElementById('submit-btn');
  var messageDiv = document.getElementById('message');
  var restartBtn = document.getElementById('restart-btn');

  // Setup difficulty levels
  easyBtn.addEventListener('click', function() {
    startGame(1, 10, 5);
  });
  mediumBtn.addEventListener('click', function() {
    startGame(1, 50, 7);
  });
  hardBtn.addEventListener('click', function() {
    startGame(1, 100, 10);
  });

  // Restart game
  restartBtn.addEventListener('click', function() {
    resetGame();
  });

  // Handle guesses
  document.getElementById('submit-btn').addEventListener('click', function() {
    var guess = parseInt(guessInput.value, 10);
    if (isNaN(guess)) {
      showMessage('Please enter a valid number.', 'black');
      return;
    }
    processGuess(guess);
  });

  function startGame(min, max, attempts) {
    minRange = min;
    maxRange = max;
    maxAttempts = attempts;
    attemptsLeft = attempts;
    secretNumber = Math.floor(Math.random() * (maxRange - minRange + 1)) + minRange;

    // Show game area
    gameArea.style.display = 'flex';
    document.querySelector('.instructions').textContent = 'Guess the number!';
    minSpan.textContent = minRange;
    maxSpan.textContent = maxRange;
    messageDiv.innerHTML = '';
    guessInput.value = '';
    guessInput.focus();
    restartBtn.style.display = 'none';
  }

  function processGuess(guess) {
    attemptsLeft--;
    if (guess === secretNumber) {
      showMessage('Congratulations! You guessed it right!', 'black');
      endGame();
    } else if (attemptsLeft > 0) {
      if (guess < secretNumber) {
        showMessage('Try higher! Attempts left: ' + attemptsLeft, 'black');
      } else {
        showMessage('Try lower! Attempts left: ' + attemptsLeft, 'black');
      }
    } else {
      showMessage('Game Over! The number was ' + secretNumber + '.', 'black');
      endGame();
    }
    guessInput.value = '';
    guessInput.focus();
  }

  function showMessage(msg, color) {
    messageDiv.style.color = color;
    messageDiv.innerHTML = msg;
  }

  function endGame() {
    submitBtn.disabled = true;
    restartBtn.style.display = 'inline-block';
  }

  function resetGame() {
    submitBtn.disabled = false;
    messageDiv.innerHTML = '';
    guessInput.value = '';
    restartBtn.style.display = 'none';
  } 