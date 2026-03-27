
function showResult() {

  questionPage.style.display = "none";
  resultPage.style.display = "block";

  let percentage = (score / questions.length) * 100;

  let message = "";

  if (percentage === 100) {
    message = "Excellent 🎉";
  } 
  else if (percentage >= 70) {
    message = "Great Job 👍";
  } 
  else if (percentage >= 40) {
    message = "Good Try 🙂";
  } 
  else {
    message = "Keep Practicing 💪";
  }

  resultText.innerHTML =
    "<h2>Your Quiz Result</h2>" +
    "<p>Your scored <b>" + score + "</b> out of <b>" + questions.length + "</b></p>" +
    "<p>Percentage: <b>" + percentage + "%</b></p>" +
    "<h3>" + message + "</h3>";
}
restartBtn.onclick = function() {

  currentQuestion = 0;   
  score = 0;           

  resultPage.style.display = "none";  
  questionPage.style.display = "block"; 

  showQuestion();
};
