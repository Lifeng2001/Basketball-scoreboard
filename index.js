function addteam1(points) {
    let scoreElement = document.getElementById("team1-score");
    let currentScore = parseInt(scoreElement.innerText);
    scoreElement.innerText = currentScore + points;
}

function addteam2(points) {
    let scoreElement = document.getElementById("team2-score");
    let currentScore = parseInt(scoreElement.innerText); // Convert the score text to an integer
    scoreElement.innerText = currentScore + points;
}