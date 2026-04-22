// DOM elements

const startScreen = document.querySelector('#start-screen');
const quizScreen= document.querySelector('#quiz-screen');
const resultScreen = document.querySelector('#result-screen');
const startButton = document.querySelector('#start-btn');
const questionText= document.querySelector('#question-text');
const answersContainer = document.querySelector('#answers-container');
const currentQuestionSpan = document.querySelector('#current-question');
const totalQuestionSpan = document.querySelector('#total-questions');
const scoreSpan = document.querySelector('#score');
const finalScoreSpan = document.querySelector('#final-score');
const maxScoreSpan = document.querySelector('#max-score');
const resultMessage = document.querySelector('#result-message');
const restartButton = document.querySelector('#restart-btn');
const progressBar = document.querySelector('#progress');

const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];

let currentQuestionIndex = 0
let score = 0
let answersDisabled = false 

totalQuestionSpan.textContent = quizQuestions.length 
maxScoreSpan.textContent = quizQuestions.length 


startButton.addEventListener('click', startQuiz)
restartButton.addEventListener('click', restartQuiz)

function startQuiz() {
  currentQuestionIndex = 0
  score = 0 
  scoreSpan.textContent = score

  startScreen.classList.remove('active')
  quizScreen.classList.add('active')

  showQuestions()
}

function showQuestions() {
  answersDisabled = false 

  const currentQuestion = quizQuestions[currentQuestionIndex]
  currentQuestionSpan.textContent = currentQuestionIndex + 1 

  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100
  progressBar.style.width = progressPercent + "%"

  questionText.textContent = currentQuestion.question

  answersContainer.innerHTML = ''

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    button.dataset.correct = answer.correct;

    button.addEventListener("click", selectAnswer);

    answersContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  if(answersDisabled) return 

  answersDisabled = true

  const selectedButton = event.target

  Array.from(answersContainer.children).forEach(button => {
    if(button.dataset.correct === 'true') {
      button.classList.add('correct')
    } else {
      button.classList.add('incorrect')
    }
  })

  const isCorrect = selectedButton.dataset.correct === 'true'

  if (isCorrect) {
    score++
    scoreSpan.textContent = score
  }

  setTimeout (() => {
    currentQuestionIndex++

    if(currentQuestionIndex < quizQuestions.length) {
      showQuestions()
    } else {
      showResults()
    }
  },1000)
}

function showResults() {
  quizScreen.classList.remove('active')
  resultScreen.classList.add('active')

  finalScoreSpan.textContent = score

  const percentage = (score/quizQuestions.length) * 100 

  if(percentage === 100) {
    resultMessage.textContent = "Perfect! You're a genius!"
  } else if (percentage === 80) {
    resultMessage.textContent = "Great job! You know your stuff!"
  } else if (percentage === 60) {
    resultMessage.textContent = "Good effort! Keep learning!"
  } else if (percentage === 40) {
    resultMessage.textContent = "Not bad! Try again to improve!"
  } else {
    resultMessage.textContent = "Keep studying! You'll get better!"
  }
}

function restartQuiz() {
  resultScreen.classList.remove('active') 

  startQuiz()
}