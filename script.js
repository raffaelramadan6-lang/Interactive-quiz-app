// Quiz questions database
const quizQuestions = {
    easy: [
        {
            question: "What is the capital of France?",
            answers: ["London", "Berlin", "Paris", "Madrid"],
            correct: 2
        },
        {
            question: "What is 2 + 2?",
            answers: ["3", "4", "5", "6"],
            correct: 1
        },
        {
            question: "Which planet is known as the Red Planet?",
            answers: ["Venus", "Mars", "Jupiter", "Saturn"],
            correct: 1
        },
        {
            question: "How many continents are there?",
            answers: ["5", "6", "7", "8"],
            correct: 2
        },
        {
            question: "What is the largest ocean on Earth?",
            answers: ["Atlantic", "Indian", "Arctic", "Pacific"],
            correct: 3
        },
        {
            question: "Who painted the Mona Lisa?",
            answers: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Donatello"],
            correct: 1
        },
        {
            question: "What is the smallest prime number?",
            answers: ["0", "1", "2", "3"],
            correct: 2
        },
        {
            question: "Which animal is the fastest on land?",
            answers: ["Lion", "Cheetah", "Horse", "Gazelle"],
            correct: 1
        },
        {
            question: "How many days are in a leap year?",
            answers: ["365", "366", "367", "364"],
            correct: 1
        },
        {
            question: "What is the chemical symbol for water?",
            answers: ["H2O", "O2", "CO2", "H2"],
            correct: 0
        }
    ],
    medium: [
        {
            question: "In what year did World War II end?",
            answers: ["1943", "1944", "1945", "1946"],
            correct: 2
        },
        {
            question: "What is the largest organ in the human body?",
            answers: ["Heart", "Brain", "Liver", "Skin"],
            correct: 3
        },
        {
            question: "Who wrote 'Romeo and Juliet'?",
            answers: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
            correct: 1
        },
        {
            question: "What is the speed of light?",
            answers: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "600,000 km/s"],
            correct: 0
        },
        {
            question: "Which programming language is known as the 'language of the web'?",
            answers: ["Python", "Java", "JavaScript", "C++"],
            correct: 2
        },
        {
            question: "What is the capital of Australia?",
            answers: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
            correct: 2
        },
        {
            question: "How many bones are in the adult human body?",
            answers: ["186", "206", "226", "246"],
            correct: 1
        },
        {
            question: "What is the smallest country in the world?",
            answers: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
            correct: 1
        },
        {
            question: "Who developed the theory of relativity?",
            answers: ["Isaac Newton", "Albert Einstein", "Stephen Hawking", "Niels Bohr"],
            correct: 1
        },
        {
            question: "What is the currency of Japan?",
            answers: ["Yuan", "Won", "Yen", "Ringgit"],
            correct: 2
        }
    ],
    hard: [
        {
            question: "What is the computational complexity of binary search?",
            answers: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
            correct: 1
        },
        {
            question: "In networking, what does TCP stand for?",
            answers: ["Transfer Control Protocol", "Transmission Control Protocol", "Transport Connection Protocol", "Technical Control Process"],
            correct: 1
        },
        {
            question: "What year was the Linux kernel first released?",
            answers: ["1989", "1991", "1993", "1995"],
            correct: 1
        },
        {
            question: "Which port does HTTPS use by default?",
            answers: ["80", "443", "8080", "22"],
            correct: 1
        },
        {
            question: "What does SQL stand for?",
            answers: ["Structured Query Language", "Simple Question Language", "System Query Logic", "Standard Question List"],
            correct: 0
        },
        {
            question: "In cybersecurity, what does AES stand for?",
            answers: ["Advanced Encryption Standard", "Automated Encryption System", "Advanced Electronic Security", "Applied Encryption Service"],
            correct: 0
        },
        {
            question: "What is the maximum IPv4 address?",
            answers: ["255.255.255.0", "255.255.255.255", "192.168.1.255", "127.0.0.1"],
            correct: 1
        },
        {
            question: "Which OSI layer handles routing?",
            answers: ["Layer 2 (Data Link)", "Layer 3 (Network)", "Layer 4 (Transport)", "Layer 7 (Application)"],
            correct: 1
        },
        {
            question: "What does RAM stand for?",
            answers: ["Random Access Memory", "Rapid Access Memory", "Read Access Module", "Remote Access Memory"],
            correct: 0
        },
        {
            question: "In CompTIA Network+, what is the default subnet mask for a Class C network?",
            answers: ["255.0.0.0", "255.255.0.0", "255.255.255.0", "255.255.255.255"],
            correct: 2
        }
    ]
};

// Game state
let currentDifficulty = 'medium';
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 30;
let timerInterval;
let questions = [];

// DOM elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const difficultyBtns = document.querySelectorAll('.difficulty-btn');

// Event listeners
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);

difficultyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        difficultyBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentDifficulty = btn.dataset.difficulty;
    });
});

function startQuiz() {
    // Get questions for selected difficulty
    questions = [...quizQuestions[currentDifficulty]];
    
    // Reset game state
    currentQuestionIndex = 0;
    score = 0;
    
    // Show quiz screen
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    
    // Load first question
    loadQuestion();
}

function loadQuestion() {
    // Reset timer
    clearInterval(timerInterval);
    timeLeft = 30;
    startTimer();
    
    // Update progress
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    document.getElementById('progress').style.width = progress + '%';
    document.getElementById('question-number').textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    
    // Load question
    const currentQuestion = questions[currentQuestionIndex];
    document.getElementById('question').textContent = currentQuestion.question;
    
    // Load answers
    const answersContainer = document.getElementById('answers');
    answersContainer.innerHTML = '';
    
    currentQuestion.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        button.textContent = answer;
        button.addEventListener('click', () => selectAnswer(index));
        answersContainer.appendChild(button);
    });
    
    nextBtn.classList.add('hidden');
}

function startTimer() {
    document.getElementById('timer').textContent = `Time: ${timeLeft}s`;
    
    timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById('timer').textContent = `Time: ${timeLeft}s`;
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            selectAnswer(-1); // Time's up - wrong answer
        }
    }, 1000);
}

function selectAnswer(selectedIndex) {
    clearInterval(timerInterval);
    
    const currentQuestion = questions[currentQuestionIndex];
    const answerButtons = document.querySelectorAll('.answer-btn');
    
    // Disable all buttons
    answerButtons.forEach(btn => btn.disabled = true);
    
    // Show correct/wrong answers
    answerButtons.forEach((btn, index) => {
        if (index === currentQuestion.correct) {
            btn.classList.add('correct');
        } else if (index === selectedIndex) {
            btn.classList.add('wrong');
        }
    });
    
    // Update score
    if (selectedIndex === currentQuestion.correct) {
        score++;
    }
    
    // Show next button
    nextBtn.classList.remove('hidden');
}

function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    clearInterval(timerInterval);
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    
    const wrongAnswers = questions.length - score;
    const accuracy = Math.round((score / questions.length) * 100);
    
    document.getElementById('final-score').textContent = score;
    document.getElementById('correct-count').textContent = score;
    document.getElementById('wrong-count').textContent = wrongAnswers;
    document.getElementById('accuracy').textContent = accuracy + '%';
    
    // Score message
    let message = '';
    if (accuracy === 100) {
        message = '🎉 Perfect score! You\'re a genius!';
    } else if (accuracy >= 80) {
        message = '🌟 Excellent! You did great!';
    } else if (accuracy >= 60) {
        message = '👍 Good job! Keep practicing!';
    } else if (accuracy >= 40) {
        message = '📚 Not bad, but there\'s room for improvement!';
    } else {
        message = '💪 Keep studying and try again!';
    }
    
    document.getElementById('score-message').textContent = message;
}

function restartQuiz() {
    resultScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
}
