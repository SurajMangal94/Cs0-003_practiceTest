// Practice Exam Application
class PracticeExam {
    constructor() {
        this.currentQuestion = 0;
        this.userAnswers = {};
        this.bookmarked = new Set();
        this.score = { correct: 0, total: 0 };
        this.mode = 'exam'; // 'exam' or 'review'
        this.loadProgress();
        this.init();
    }

    init() {
        // Check if there's saved progress
        const continueBtn = document.getElementById('continueBtn');
        if (this.currentQuestion > 0 || Object.keys(this.userAnswers).length > 0) {
            continueBtn.style.display = 'inline-block';
        } else {
            continueBtn.style.display = 'none';
        }
    }

    loadProgress() {
        try {
            const saved = localStorage.getItem('cs0003_progress');
            if (saved) {
                const data = JSON.parse(saved);
                this.currentQuestion = data.currentQuestion || 0;
                this.userAnswers = data.userAnswers || {};
                this.bookmarked = new Set(data.bookmarked || []);
                this.score = data.score || { correct: 0, total: 0 };
            }
        } catch (e) {
            console.error('Error loading progress:', e);
        }
    }

    saveProgress() {
        try {
            const data = {
                currentQuestion: this.currentQuestion,
                userAnswers: this.userAnswers,
                bookmarked: Array.from(this.bookmarked),
                score: this.score,
                lastSaved: new Date().toISOString()
            };
            localStorage.setItem('cs0003_progress', JSON.stringify(data));
        } catch (e) {
            console.error('Error saving progress:', e);
        }
    }

    startNew() {
        if (Object.keys(this.userAnswers).length > 0) {
            if (!confirm('This will reset your current progress. Are you sure?')) {
                return;
            }
        }
        this.currentQuestion = 0;
        this.userAnswers = {};
        this.bookmarked = new Set();
        this.score = { correct: 0, total: 0 };
        this.mode = 'exam';
        this.saveProgress();
        this.showExamScreen();
        this.displayQuestion();
    }

    continue() {
        this.mode = 'exam';
        this.showExamScreen();
        this.displayQuestion();
    }

    showExamScreen() {
        document.getElementById('welcomeScreen').style.display = 'none';
        document.getElementById('examScreen').style.display = 'block';
        this.buildQuestionNavigator();
        this.updateProgressBar();
    }

    displayQuestion() {
        const question = questions[this.currentQuestion];
        if (!question) {
            this.showResults();
            return;
        }

        // Update question title
        document.getElementById('questionTitle').textContent = `Question ${this.currentQuestion + 1}`;
        document.getElementById('currentQuestion').textContent = `Question ${this.currentQuestion + 1} of ${questions.length}`;

        // Update question text
        document.getElementById('questionText').textContent = question.question;

        // Update bookmark button
        const bookmarkBtn = document.getElementById('bookmarkBtn');
        const bookmarkIcon = document.getElementById('bookmarkIcon');
        if (this.bookmarked.has(question.id)) {
            bookmarkBtn.classList.add('bookmarked');
            bookmarkIcon.textContent = '★';
        } else {
            bookmarkBtn.classList.remove('bookmarked');
            bookmarkIcon.textContent = '☆';
        }

        // Display options
        const optionsContainer = document.getElementById('optionsContainer');
        optionsContainer.innerHTML = '';

        question.options.forEach((option, index) => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'option';

            const inputType = question.multipleAnswers ? 'checkbox' : 'radio';
            const input = document.createElement('input');
            input.type = inputType;
            input.name = 'answer';
            input.value = index;
            input.id = `option${index}`;

            // Check if previously answered
            const savedAnswer = this.userAnswers[question.id];
            if (savedAnswer !== undefined) {
                if (Array.isArray(savedAnswer)) {
                    input.checked = savedAnswer.includes(index);
                } else {
                    input.checked = savedAnswer === index;
                }
                optionDiv.classList.add('selected');
            }

            const label = document.createElement('label');
            label.className = 'option-label';
            label.htmlFor = `option${index}`;
            label.textContent = option;

            optionDiv.appendChild(input);
            optionDiv.appendChild(label);
            optionDiv.onclick = (e) => {
                if (e.target !== input) {
                    input.click();
                }
            };

            input.onchange = () => {
                // Update selected class
                document.querySelectorAll('.option').forEach(opt => {
                    const inp = opt.querySelector('input');
                    if (inp.checked) {
                        opt.classList.add('selected');
                    } else {
                        opt.classList.remove('selected');
                    }
                });
            };

            optionsContainer.appendChild(optionDiv);
        });

        // Show/hide community voting info based on whether question was answered
        const communityInfo = document.getElementById('communityInfo');
        if (this.userAnswers[question.id] !== undefined) {
            communityInfo.innerHTML = `<strong>Community Votes:</strong> ${question.communityVotes}`;
            communityInfo.style.display = 'block';
        } else {
            communityInfo.style.display = 'none';
        }

        // Hide/show feedback based on whether question was answered
        const feedbackDiv = document.getElementById('answerFeedback');
        const submitBtn = document.getElementById('submitBtn');
        const nextBtn = document.getElementById('nextBtn');

        if (this.userAnswers[question.id] !== undefined) {
            this.showFeedback(question);
            submitBtn.style.display = 'none';
            nextBtn.style.display = 'inline-block';
        } else {
            feedbackDiv.style.display = 'none';
            submitBtn.style.display = 'inline-block';
            nextBtn.style.display = 'none';
        }

        // Update navigation buttons
        document.getElementById('prevBtn').disabled = this.currentQuestion === 0;

        this.updateProgressBar();
        this.updateQuestionNavigator();
    }

    submitAnswer() {
        const question = questions[this.currentQuestion];
        const selected = [];

        document.querySelectorAll('input[name="answer"]:checked').forEach(input => {
            selected.push(parseInt(input.value));
        });

        if (selected.length === 0) {
            alert('Please select an answer before submitting.');
            return;
        }

        // Save answer
        if (question.multipleAnswers) {
            this.userAnswers[question.id] = selected;
        } else {
            this.userAnswers[question.id] = selected[0];
        }

        // Calculate if correct
        let isCorrect = false;
        if (question.multipleAnswers) {
            const correctAnswers = Array.isArray(question.correctAnswer)
                ? question.correctAnswer
                : [question.correctAnswer];
            isCorrect = selected.length === correctAnswers.length &&
                        selected.every(ans => correctAnswers.includes(ans));
        } else {
            isCorrect = selected[0] === question.correctAnswer;
        }

        if (isCorrect) {
            this.score.correct++;
        }
        this.score.total++;

        this.saveProgress();
        this.showFeedback(question);

        // Update buttons
        document.getElementById('submitBtn').style.display = 'none';
        document.getElementById('nextBtn').style.display = 'inline-block';

        this.updateProgressBar();
        this.updateQuestionNavigator();
    }

    showFeedback(question) {
        const feedbackDiv = document.getElementById('answerFeedback');
        const userAnswer = this.userAnswers[question.id];

        let isCorrect = false;
        if (question.multipleAnswers) {
            const correctAnswers = Array.isArray(question.correctAnswer)
                ? question.correctAnswer
                : [question.correctAnswer];
            const userAnswerArray = Array.isArray(userAnswer) ? userAnswer : [userAnswer];
            isCorrect = userAnswerArray.length === correctAnswers.length &&
                        userAnswerArray.every(ans => correctAnswers.includes(ans));
        } else {
            isCorrect = userAnswer === question.correctAnswer;
        }

        feedbackDiv.className = 'answer-feedback ' + (isCorrect ? 'correct' : 'incorrect');
        feedbackDiv.style.display = 'block';

        let feedbackHTML = isCorrect
            ? '<strong>✓ Correct!</strong><br>'
            : '<strong>✗ Incorrect</strong><br>';

        if (!isCorrect) {
            if (question.multipleAnswers) {
                const correctAnswers = Array.isArray(question.correctAnswer)
                    ? question.correctAnswer
                    : [question.correctAnswer];
                const correctOptions = correctAnswers.map(idx => question.options[idx]);
                feedbackHTML += `<br><strong>Correct answer:</strong> ${correctOptions.join(', ')}<br>`;
            } else {
                feedbackHTML += `<br><strong>Correct answer:</strong> ${question.options[question.correctAnswer]}<br>`;
            }
        }

        feedbackHTML += `<br><strong>Explanation:</strong> ${question.explanation}`;
        feedbackDiv.innerHTML = feedbackHTML;

        // Highlight correct/incorrect options
        document.querySelectorAll('.option').forEach((optionDiv, index) => {
            const correctAnswers = Array.isArray(question.correctAnswer)
                ? question.correctAnswer
                : [question.correctAnswer];

            if (correctAnswers.includes(index)) {
                optionDiv.classList.add('correct');
            } else {
                const input = optionDiv.querySelector('input');
                if (input.checked) {
                    optionDiv.classList.add('incorrect');
                }
            }
        });
    }

    nextQuestion() {
        if (this.currentQuestion < questions.length - 1) {
            this.currentQuestion++;
            this.saveProgress();
            this.displayQuestion();
        } else {
            this.showResults();
        }
    }

    previousQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.saveProgress();
            this.displayQuestion();
        }
    }

    jumpToQuestion(index) {
        this.currentQuestion = index;
        this.saveProgress();
        this.displayQuestion();
    }

    toggleBookmark() {
        const question = questions[this.currentQuestion];
        if (this.bookmarked.has(question.id)) {
            this.bookmarked.delete(question.id);
        } else {
            this.bookmarked.add(question.id);
        }
        this.saveProgress();
        this.displayQuestion();
        this.updateQuestionNavigator();
    }

    buildQuestionNavigator() {
        const grid = document.getElementById('questionGrid');
        grid.innerHTML = '';

        questions.forEach((q, index) => {
            const btn = document.createElement('button');
            btn.className = 'question-number';
            btn.textContent = index + 1;
            btn.onclick = () => this.jumpToQuestion(index);
            grid.appendChild(btn);
        });
    }

    updateQuestionNavigator() {
        const buttons = document.querySelectorAll('.question-number');
        buttons.forEach((btn, index) => {
            const question = questions[index];
            btn.className = 'question-number';

            if (index === this.currentQuestion) {
                btn.classList.add('current');
            }
            if (this.userAnswers[question.id] !== undefined) {
                const userAnswer = this.userAnswers[question.id];
                let isCorrect = false;

                if (question.multipleAnswers) {
                    const correctAnswers = Array.isArray(question.correctAnswer)
                        ? question.correctAnswer
                        : [question.correctAnswer];
                    const userAnswerArray = Array.isArray(userAnswer) ? userAnswer : [userAnswer];
                    isCorrect = userAnswerArray.length === correctAnswers.length &&
                                userAnswerArray.every(ans => correctAnswers.includes(ans));
                } else {
                    isCorrect = userAnswer === question.correctAnswer;
                }

                btn.classList.add(isCorrect ? 'correct' : 'incorrect');
            }
            if (this.bookmarked.has(question.id)) {
                btn.classList.add('bookmarked');
            }
        });
    }

    updateProgressBar() {
        const answered = Object.keys(this.userAnswers).length;
        const progress = (answered / questions.length) * 100;
        document.getElementById('progressFill').style.width = progress + '%';

        const percentage = this.score.total > 0
            ? Math.round((this.score.correct / this.score.total) * 100)
            : 0;
        document.getElementById('score').textContent =
            `Score: ${this.score.correct}/${this.score.total} (${percentage}%)`;
    }

    showResults() {
        const percentage = Math.round((this.score.correct / this.score.total) * 100);
        alert(`Exam Complete!\n\nYour Score: ${this.score.correct}/${this.score.total} (${percentage}%)\n\nClick OK to review your answers.`);
    }

    reset() {
        if (!confirm('This will delete all your progress. Are you sure?')) {
            return;
        }
        localStorage.removeItem('cs0003_progress');
        location.reload();
    }

    backToMenu() {
        if (confirm('Return to main menu? Your progress will be saved.')) {
            this.saveProgress();
            document.getElementById('examScreen').style.display = 'none';
            document.getElementById('welcomeScreen').style.display = 'block';
            this.init();
        }
    }
}

// Global instance
let exam;

// Initialize when page loads
window.onload = () => {
    exam = new PracticeExam();
};

// Global functions for buttons
function startExam(mode) {
    if (mode === 'new') {
        exam.startNew();
    } else {
        exam.continue();
    }
}

function reviewMode() {
    exam.mode = 'review';
    exam.currentQuestion = 0;
    exam.showExamScreen();
    exam.displayQuestion();
}

function submitAnswer() {
    exam.submitAnswer();
}

function nextQuestion() {
    exam.nextQuestion();
}

function previousQuestion() {
    exam.previousQuestion();
}

function toggleBookmark() {
    exam.toggleBookmark();
}

function resetProgress() {
    exam.reset();
}

function backToMenu() {
    exam.backToMenu();
}
