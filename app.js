

var container = document.querySelector('.container');
var questionBox = document.querySelector('.question');
var choicesBox = document.querySelector('.choices');
var nextBtn = document.querySelector('.nextBtn');
var timerBox = document.querySelector('.timer');
var heading = document.querySelector('.heading');

var quiz = [
    { question: "Q. Which Ocean is the largest in the world?",
      choices: ["Atlantic Ocean","Indian Ocean","Arctic Ocean","Pacific Ocean"],
      answer: "Pacific Ocean" },
    { question: "Q. Which tag is used to create a link in HTML?",
      choices: ["<link>","<href>","<a>","<url>"],
      answer: "<a>" },
    { question: "Q. Which operator is used to assign a value to a variable?",
      choices: ["==","=","===",";="],
      answer: "=" },
    { question: "Q. Pakistan got independence on?",
      choices: ["15 August 1947","14 August 1947","13 August 1947","16 August 1948"],
      answer: "14 August 1947" },
    { question: "Q.HTML stand for?",
      choices: ["hyper text markup language","hyper text markiting language","hyper text main language","hyper trainer markup language"],
      answer: "hyper text markup language" },
    { question: "Q.who was the founder of pakistan?",
      choices: ["Allama iqbal","Quad-azam","Liuaqat Ali khan","Fatima Jinaah"],
      answer: "Quad-azam" },
    { question: "Q.what is the capital of turkey?",
      choices: ["Istanbul","Ankara","izmir","Bursa"],
      answer: "Ankara" },
    { question: "Q.which property is used in CSS to change text color?",
      choices: ["background","text-color","color","font-color"],
      answer: "color" },
    { question: "Q.which language is used to design web page?",
      choices: ["HTML","python","java","C++"],
      answer: "HTML" },
    { question: "Q.Pakistan national flower is?",
      choices: ["lily","Jasmin","sunflower","Rose"],
      answer: "jasmin" },
    { question: "Q.<h1> tag is used for?",
      choices: ["paraghraph","image","Heading","link"],
      answer: "Heading" },
];

var currentQuestionIndex = 0;
var score = 0;
var timeLeft = 15;
var timer;


function showQuestion() {
    heading.textContent = "start the quiz Game";
    var q = quiz[currentQuestionIndex];
    questionBox.textContent = q.question;
    choicesBox.innerHTML = "";
    timerBox.textContent = "Time Left: " + timeLeft + "s";

    q.choices.forEach(choice => {
        var choiceDiv = document.createElement('div');
        choiceDiv.textContent = choice;
        choiceDiv.classList.add('choice');
        choicesBox.appendChild(choiceDiv);

        choiceDiv.addEventListener('click', function() {
            document.querySelectorAll('.choice').forEach(c => c.classList.remove('selected'));
            this.classList.add('selected');
        });
    });

    startTimer();
}


function startTimer() {
    clearInterval(timer);
    timeLeft = 15;
    timerBox.textContent = "Time Left: " + timeLeft + "s";
    timer = setInterval(() => {
        timeLeft--;
        timerBox.textContent = "Time Left: " + timeLeft + "s";
        if (timeLeft <= 0) {
            clearInterval(timer);
            goNext();
        }
    }, 1000);
}


nextBtn.addEventListener('click', goNext);

function goNext() {
    checkAnswer();
    if (currentQuestionIndex < quiz.length - 1) {
        currentQuestionIndex++;
        showQuestion();
    } else {
        endQuiz();
    }
}


function checkAnswer() {
    var selected = document.querySelector('.choice.selected');
    if (selected && selected.textContent === quiz[currentQuestionIndex].answer) {
        score++;
    }
}

function endQuiz() {
    clearInterval(timer);
    var rawPercentage = (score / quiz.length) * 100;
    var roundedPercentage = Math.round(rawPercentage); 
    heading.textContent = "Quiz Finished";
    container.innerHTML = `
        <h2>Quiz Finished!</h2>
        <p>Your Score: ${score} / ${quiz.length}</p>
        <p>Percentage: ${roundedPercentage}%</p>
    `;
}

showQuestion();
