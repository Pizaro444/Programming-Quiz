document.addEventListener("DOMContentLoaded", () => {
    const questions = [
        {
            question: "What does HTML stand for?",
            options: [
                "Hyper Text Markup Language",
                "High Text Machine Language",
                "Hyperlinks Text Mark Language",
                "None"
            ],
            answer: 0
        },
        {
            question: "Which keyword is used to declare a variable in JavaScript?",
            options: ["var", "int", "string", "float"],
            answer: 0
        },
        {
            question: "Which language is used for styling web pages?",
            options: ["HTML", "Python", "CSS", "Java"],
            answer: 2
        },
        {
            question: "What symbol is used for single-line comments in JavaScript?",
            options: ["<!-- -->", "//", "/* */", "#"],
            answer: 1
        },
        {
            question: "Which of these is NOT a programming language?",
            options: ["Java", "Python", "HTML", "C++"],
            answer: 2
        }
    ];

    let currentIndex = 0;
    let score = 0;

    const startBtn         = document.getElementById("start-btn");
    const nextBtn          = document.getElementById("next-btn");
    const backBtn          = document.getElementById("back-btn");
    const restartBtn       = document.getElementById("restart-btn");
    const questionEl       = document.getElementById("question");
    const optionsEl        = document.getElementById("options");
    const feedbackEl       = document.getElementById("feedback");
    const questionNumberEl = document.getElementById("question-number");
    const finalScoreEl     = document.getElementById("final-score");

    function showScreen(screenId) {
        document.querySelectorAll(".screen").forEach(screen => {
            screen.classList.remove("active");
        });
        document.getElementById(screenId).classList.add("active");
    }

    function resetQuiz() {
        currentIndex = 0;
        score = 0;
        localStorage.removeItem("quiz-currentIndex");
        localStorage.removeItem("quiz-score");
        showScreen("start-page");
    }

    function saveProgress() {
        localStorage.setItem("quiz-currentIndex", currentIndex);
        localStorage.setItem("quiz-score", score);
    }

    function loadQuestion() {
        if (currentIndex >= questions.length) {
            showScreen("result-page");
            finalScoreEl.textContent = `You scored ${score} out of ${questions.length}`;
            return;
        }

        const q = questions[currentIndex];

        questionEl.textContent = q.question;
        questionNumberEl.textContent = `Question ${currentIndex + 1} / ${questions.length}`;
        feedbackEl.textContent = "";
        optionsEl.innerHTML = "";

        backBtn.disabled = (currentIndex === 0);
        nextBtn.disabled = true;

        q.options.forEach((text, index) => {
            const optionDiv = document.createElement("div");
            optionDiv.className = "option";
            optionDiv.textContent = text;

            optionDiv.addEventListener("click", () => {
                selectAnswer(optionDiv, index);
            });

            optionsEl.appendChild(optionDiv);
        });
    }

    function selectAnswer(selectedOption, selectedIndex) {
        const correctIndex = questions[currentIndex].answer;
        const allOptions = optionsEl.querySelectorAll(".option");

        allOptions.forEach(opt => {
            opt.style.pointerEvents = "none";
        });

        if (selectedIndex === correctIndex) {
            selectedOption.classList.add("correct");
            score++;
            feedbackEl.textContent = "Correct ✔";
            feedbackEl.style.color = "#2ecc71";
        } else {
            selectedOption.classList.add("wrong");
            allOptions[correctIndex].classList.add("correct");
            feedbackEl.textContent = "Wrong ❌";
            feedbackEl.style.color = "#e74c3c";
        }

        saveProgress();
        nextBtn.disabled = false;
    }

    startBtn.addEventListener("click", () => {
        resetQuiz();
        showScreen("quiz-page");
        loadQuestion();
    });

    nextBtn.addEventListener("click", () => {
        currentIndex++;
        saveProgress();
        loadQuestion();
    });

    backBtn.addEventListener("click", () => {
        if (currentIndex > 0) {
            currentIndex--;
            saveProgress();
            loadQuestion();
            nextBtn.disabled = false;
        }
    });

    restartBtn.addEventListener("click", () => {
        resetQuiz();
    });

    localStorage.removeItem("quiz-currentIndex");
    localStorage.removeItem("quiz-score");
    showScreen("start-page");
});