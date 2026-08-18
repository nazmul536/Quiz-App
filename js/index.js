// ===============================
// Questions
// ===============================

const questions = [

    {
        question: "What does HTML stand for?",

        answers: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Mark Language",
            "Home Tool Markup Language"
        ],

        correct: 0
    },

    {
        question: "What does CSS stand for?",

        answers: [
            "Creative Style Sheets",
            "Cascading Style Sheets",
            "Computer Style Sheets",
            "Colorful Style Sheets"
        ],

        correct: 1
    },

    {
        question: "Which language is used to make a webpage interactive?",

        answers: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],

        correct: 2
    },

    {
        question: "Which symbol is used for an ID selector in CSS?",

        answers: [
            ".",
            "#",
            "*",
            "@"
        ],

        correct: 1
    },

    {
        question: "Which method is used to select an element by ID?",

        answers: [
            "getElementByClass()",
            "queryElement()",
            "getElementById()",
            "selectById()"
        ],

        correct: 2
    }

];


// ===============================
// Variables
// ===============================

let currentQuestion = 0;

let score = 0;

let answered = false;


// ===============================
// DOM Elements
// ===============================

const questionNumber =
    document.getElementById("questionNumber");

const totalQuestions =
    document.getElementById("totalQuestions");

const question =
    document.getElementById("question");

const answers =
    document.getElementById("answers");

const nextBtn =
    document.getElementById("nextBtn");

const scoreDisplay =
    document.getElementById("score");

const progressBar =
    document.getElementById("progressBar");

const quizArea =
    document.getElementById("quizArea");

const resultArea =
    document.getElementById("resultArea");

const finalScore =
    document.getElementById("finalScore");

const restartBtn =
    document.getElementById("restartBtn");


// ===============================
// Total Questions
// ===============================

totalQuestions.textContent = questions.length;


// ===============================
// Load Question
// ===============================

function loadQuestion() {

    answered = false;

    const current =
        questions[currentQuestion];


    // ===========================
    // Question Number
    // ===========================

    questionNumber.textContent =
        currentQuestion + 1;


    // ===========================
    // Question Text
    // ===========================

    question.textContent =
        current.question;


    // ===========================
    // Progress Bar
    // ===========================

    const progress =
        ((currentQuestion + 1) / questions.length) * 100;

    progressBar.style.width =
        `${progress}%`;


    // ===========================
    // Clear Old Answers
    // ===========================

    answers.innerHTML = "";


    // ===========================
    // Create Answer Buttons
    // ===========================

    current.answers.forEach((answer, index) => {

        const button =
            document.createElement("button");


        button.textContent =
            answer;


        button.classList.add(
            "answer-btn"
        );


        button.addEventListener(
            "click",
            () => {

                checkAnswer(
                    button,
                    index
                );

            }
        );


        answers.appendChild(button);

    });


    // ===========================
    // Disable Next Button
    // ===========================

    nextBtn.disabled = true;

    nextBtn.style.opacity = "0.5";

}


// ===============================
// Check Answer
// ===============================

function checkAnswer(
    button,
    selectedIndex
) {

    // Prevent Multiple Clicks

    if (answered) {
        return;
    }


    answered = true;


    // ===========================
    // Correct Answer Index
    // ===========================

    const correctIndex =
        questions[currentQuestion].correct;


    // ===========================
    // All Answer Buttons
    // ===========================

    const allButtons =
        document.querySelectorAll(
            ".answer-btn"
        );


    // ===========================
    // Disable All Buttons
    // ===========================

    allButtons.forEach(btn => {

        btn.disabled = true;

    });


    // ===========================
    // Correct Answer
    // ===========================

    if (selectedIndex === correctIndex) {

        button.classList.add(
            "correct"
        );


        score++;


        // Only Number

        scoreDisplay.textContent =
            score;

    }


    // ===========================
    // Wrong Answer
    // ===========================

    else {

        button.classList.add(
            "wrong"
        );


        // Show Correct Answer

        allButtons[correctIndex]
            .classList.add("correct");

    }


    // ===========================
    // Enable Next Button
    // ===========================

    nextBtn.disabled = false;

    nextBtn.style.opacity = "1";

}


// ===============================
// Next Question
// ===============================

nextBtn.addEventListener(
    "click",
    () => {

        // Don't continue without answer

        if (!answered) {
            return;
        }


        currentQuestion++;


        // =========================
        // Quiz Finished
        // =========================

        if (
            currentQuestion >=
            questions.length
        ) {

            showResult();

            return;

        }


        // =========================
        // Load Next Question
        // =========================

        loadQuestion();

    }
);


// ===============================
// Show Result
// ===============================

function showResult() {

    quizArea.classList.add(
        "hidden"
    );


    resultArea.classList.remove(
        "hidden"
    );


    // ===========================
    // Final Question Number
    // ===========================

    questionNumber.textContent =
        questions.length;


    totalQuestions.textContent =
        questions.length;


    // ===========================
    // Progress Complete
    // ===========================

    progressBar.style.width =
        "100%";


    // ===========================
    // Final Score
    // ===========================

    finalScore.textContent =
        `Your Final Score: ${score} / ${questions.length}`;

}


// ===============================
// Restart Quiz
// ===============================

restartBtn.addEventListener(
    "click",
    () => {

        currentQuestion = 0;

        score = 0;

        answered = false;


        // Reset Score

        scoreDisplay.textContent =
            "0";


        // Show Quiz

        quizArea.classList.remove(
            "hidden"
        );


        // Hide Result

        resultArea.classList.add(
            "hidden"
        );


        // Reset Progress

        progressBar.style.width =
            "20%";


        // Load First Question

        loadQuestion();

    }
);


// ===============================
// Start Quiz
// ===============================

loadQuestion();