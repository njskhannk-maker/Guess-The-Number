// Random number generate (1 to 10)
let randomNumber = 7; // For testing, you can change this to a random number generator like: Math.floor(Math.random() * 10) + 1;

function checkGuess() {

    let userGuess = document.getElementById("guess").value;
    userGuess = parseInt(userGuess);

    let result = document.getElementById("result");

    if (userGuess === randomNumber) {
        result.innerText = "🎉 Bingo! You guessed it!";
        result.style.color = "lightgreen";
    } 
    else if (userGuess > randomNumber) {
        result.innerText = "📈 Too High!";
        result.style.color = "red";
    } 
    else if (userGuess < randomNumber) {
        result.innerText = "📉 Too Low!";
        result.style.color = "orange";
    } 
    else {
        result.innerText = "❌ Please enter a valid number";
        result.style.color = "red";
    }
}