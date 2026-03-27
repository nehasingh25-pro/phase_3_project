const questions = [
  {
    question: "JavaScript kis type ki language hai?",
    options: ["Programming", "Cooking", "Sports","markup"],
    answer: "Programming"
  }, 
  {
    question: "CSS ka use kis liye hota hai?",
    options: ["Design", "Database", "Server", "coding"],
    answer: "Design"
  },
  {
question: "How many types css?",
options : ["5type", "3type", "2type", "4type"],
answer : "3type"
  },
  {
    question: "Which tag is used to create a hyperlink in HTML?",
    options: ["link", "href","a","ol" ] ,
    answer : "a"
  }

];

let currentQuestion = 0;
let score = 0;

// const startBtn = document.getElementById("startBtn");
// const startPage = document.getElementById("startPage");
// const questionPage = document.getElementById("questionPage");
// const resultPage = document.getElementById("resultPage");



startBtn.onclick = function() {
  startPage.style.display = "none";
  questionPage.style.display = "block";
  showQuestion()};

function showQuestion() {
   const question = questions[currentQuestion];
   questionText.textContent = question.question;
  optionsBox.innerHTML = "";

  question.options.forEach(function(option) {
    const div = document.createElement("div");
    div.className = "option";

    div.innerHTML = `
      <input type="radio" name="option" value="${option}">
      ${option}
    `;

    optionsBox.appendChild(div);
  });
}

nextBtn.onclick = function() {
  const selected = document.querySelector('input[name="option"]:checked');

  if (!selected) {
    alert("Please select an answer");
    return;
  }

  if (selected.value === questions[currentQuestion].answer) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
};
