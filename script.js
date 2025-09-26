// ================= Responsive Section (already handled in CSS) =================

// ================= Interactive Quiz =================
const quizData = [
  {
    question: "Which language is used for web styling?",
    options: ["HTML", "CSS", "Python", "Java"],
    answer: "CSS"
  },
  {
    question: "Which tag is used for JavaScript?",
    options: ["<script>", "<style>", "<js>", "<code>"],
    answer: "<script>"
  },
  {
    question: "What does API stand for?",
    options: ["Application Programming Interface", "Applied Program Internet", "App Programming Input", "Advanced Program Interaction"],
    answer: "Application Programming Interface"
  }
];

let currentQuiz = 0;
let score = 0;

const questionEl = document.getElementById("quiz-question");
const optionsEl = document.getElementById("quiz-options");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("quiz-result");

function loadQuiz() {
  const quiz = quizData[currentQuiz];
  questionEl.textContent = quiz.question;
  optionsEl.innerHTML = "";
  quiz.options.forEach(option => {
    const button = document.createElement("button");
    button.textContent = option;
    button.classList.add("option-btn");
    button.onclick = () => checkAnswer(option);
    optionsEl.appendChild(button);
  });
}

function checkAnswer(selected) {
  if (selected === quizData[currentQuiz].answer) {
    score++;
  }
  nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
  currentQuiz++;
  nextBtn.style.display = "none";
  if (currentQuiz < quizData.length) {
    loadQuiz();
  } else {
    questionEl.style.display = "none";
    optionsEl.style.display = "none";
    nextBtn.style.display = "none";
    resultEl.textContent = `Quiz Finished! Your Score: ${score}/${quizData.length}`;
  }
});

loadQuiz();

// ================= Fetch API (Random Joke) =================
const jokeBtn = document.getElementById("joke-btn");
const jokeEl = document.getElementById("joke");

jokeBtn.addEventListener("click", async () => {
  const response = await fetch("https://official-joke-api.appspot.com/random_joke");
  const data = await response.json();
  jokeEl.textContent = `${data.setup} - ${data.punchline}`;
});
