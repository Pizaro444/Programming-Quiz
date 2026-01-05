// Elements
const startPage    = document.getElementById('start-page');
const quizPage     = document.getElementById('quiz-page');
const resultPage   = document.getElementById('result-page');

const startBtn     = document.getElementById('start-btn');
const nextBtn      = document.getElementById('next-btn');

const questionEl   = document.getElementById('question');
const optionsEl    = document.getElementById('options');
const feedbackEl   = document.getElementById('feedback');
const scoreEl      = document.getElementById('score');
const qNumberEl    = document.getElementById('question-number');
const finalScoreEl = document.getElementById('final-score');

let currentQuestionIndex = 0;
let score = 0;

const questions = [
    {
    question: "What does HTML stand for?",
    options: [
        "Hyper Text Markup Language",
        "High Text Machine Language",
        "Hyperlinks Text Mark Language",
        "None of the above"
    ],
    answer: 0
},
    {
    question: "Which keyword is used to declare variables in modern JavaScript?",
    options: ["var", "let / const", "int", "define"],
    answer: 1
},
    {
    question: "Which language is mainly used for styling web pages?",
    options: ["HTML", "Python", "CSS", "Java"],
    answer: 2
},
    {
    question: "What symbol starts a single-line comment in JavaScript?",
    options: ["<!-- -->", "//", "/* */", "#"],
    answer: 1
},
    {
    question: "Which of these is NOT a programming language?",
    options: ["Java", "Python", "HTML", "Rust"],
    answer: 2
}
];

questions.sort(() => Math.random() - 0.5);

function showPage(pageToShow) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    pageToShow.classList.add('active');
}

function loadQuestion() {
    const q = questions[currentQuestionIndex];

    nextBtn.disabled = true;
    feedbackEl.textContent = '';
    feedbackEl.className = '';
    optionsEl.innerHTML = '';

    questionEl.textContent = q.question;
    qNumberEl.textContent = `Question ${currentQuestionIndex + 1}/${questions.length}`;

    q.options.forEach((text, index) => {
    const btn = document.createElement('div');
    btn.className = 'option';
    btn.textContent = text;

    btn.addEventListener('click', () => selectAnswer(index, btn));
    optionsEl.appendChild(btn);
});
}

function selectAnswer(selectedIndex, selectedElement) {
    const correctIndex = questions[currentQuestionIndex].answer;
    const allOptions = [...optionsEl.children];

    allOptions.forEach(el => el.style.pointerEvents = 'none');

    allOptions[correctIndex].classList.add('correct');

    if (selectedIndex === correctIndex) {
    selectedElement.classList.add('correct');
    feedbackEl.textContent = 'Correct! ✔';
    feedbackEl.className = 'correct';
    score++;
} else {
    selectedElement.classList.add('wrong');
    feedbackEl.textContent = 'Wrong ✗';
    feedbackEl.className = 'wrong';
}

    scoreEl.textContent = `Score: ${score}`;
    nextBtn.disabled = false;
}

startBtn.addEventListener('click', () => {
    showPage(quizPage);
    loadQuestion();
});

nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
    loadQuestion();
} else {
    finalScoreEl.innerHTML = `You scored <strong>${score}</strong> out of ${questions.length}!`;
    showPage(resultPage);
}
});