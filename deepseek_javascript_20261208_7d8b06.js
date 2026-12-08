const VARIANTS = [
    {
        title: "Вариант 1: Мой питомец и выходные",
        tasks: [
            {
                type: "listening",
                title: "Задание 1. Аудирование",
                instruction: "Прослушай диалог (текст ниже) и выбери правильный вариант ответа (1, 2 или 3) для каждого вопроса A–E.",
                audioText: "Tom: Hi, Mary! What time is it now? Mary: It's 3 o'clock, Tom. Why? Tom: I want to go to the pet shop. I want to buy food for my cat. Mary: Oh, you have a cat? What is its name? Tom: His name is Barsik. He is very big and grey. He likes to play with a ball. Mary: That's nice! And I have a dog. His name is Rex. He is black. He likes to run in the park. Tom: Let's go to the park together after the pet shop! The weather is warm today. Mary: Good idea! But I need to go home first. My dog is waiting for me. Tom: OK. See you at 4 o'clock near the park!",
                questions: [
                    { id: "1A", text: "A. What time is it?", options: ["1) It's 3 o'clock.", "2) It's 4 o'clock.", "3) It's 2 o'clock."], correct: 0 },
                    { id: "1B", text: "B. What pet has Tom got?", options: ["1) A dog.", "2) A cat.", "3) A parrot."], correct: 1 },
                    { id: "1C", text: "C. What colour is Tom's pet?", options: ["1) Black.", "2) White.", "3) Grey."], correct: 2 },
                    { id: "1D", text: "D. What does Mary's dog like to do?", options: ["1) Play with a ball.", "2) Run in the park.", "3) Sleep at home."], correct: 1 },
                    { id: "1E", text: "E. What is the weather like today?", options: ["1) It's cold.", "2) It's warm.", "3) It's rainy."], correct: 1 }
                ]
            },
            {
                type: "reading",
                title: "Задание 2. Чтение",
                instruction: "Прочитай текст и выбери правильный вариант ответа для каждого вопроса A–E.",
                readingText: "My Weekend. Hi! I am Alex. I am from London, England. On Saturdays, I usually go to the park with my dad. We play football there. The park is very big and green. There are many trees and flowers in it. My mum likes to cook on Saturdays. She makes a big apple pie. I help her. My sister Kate doesn't like to cook. She likes to read books. On Sundays, we visit my grandma. She lives in a small house near the river. We have lunch there. Grandma has got a big white cat. The cat's name is Snowy. Snowy likes to sleep on the sofa. I love my weekends!",
                questions: [
                    { id: "2A", text: "A. Where does Alex go on Saturdays?", options: ["1) To the cinema.", "2) To the park.", "3) To the school."], correct: 1 },
                    { id: "2B", text: "B. What does Alex do in the park?", options: ["1) Plays football.", "2) Reads books.", "3) Eats an apple pie."], correct: 0 },
                    { id: "2C", text: "C. What does Alex's mum make?", options: ["1) A cake.", "2) A pie.", "3) A salad."], correct: 1 },
                    { id: "2D", text: "D. What does Kate like to do?", options: ["1) Cook.", "2) Play football.", "3) Read books."], correct: 2 },
                    { id: "2E", text: "E. What pet has Alex's grandma got?", options: ["1) A dog.", "2) A cat.", "3) A bird."], correct: 1 }
                ]
            },
            {
                type: "grammar",
                title: "Задание 3. Грамматика",
                instruction: "Прочитай текст с пропусками. Вставь вместо каждого пропуска (A–E) нужную грамматическую форму, выбрав её из трёх предложенных вариантов.",
                readingText: "My Friend. I have got a good friend. His name A ______ Mike. He is ten years old. Mike B ______ in Moscow. He has got a big family. He lives with C ______ mum, dad and sister. On Sundays, Mike and his family usually D ______ to the zoo. They like to watch monkeys and tigers. Yesterday, Mike E ______ a new toy tiger at the shop. He was very happy!",
                questions: [
                    { id: "3A", text: "A", options: ["1) am", "2) is", "3) are"], correct: 1 },
                    { id: "3B", text: "B", options: ["1) live", "2) lives", "3) living"], correct: 1 },
                    { id: "3C", text: "C", options: ["1) he", "2) his", "3) him"], correct: 1 },
                    { id: "3D", text: "D", options: ["1) go", "2) goes", "3) going"], correct: 0 },
                    { id: "3E", text: "E", options: ["1) buy", "2) buys", "3) bought"], correct: 2 }
                ]
            },
            {
                type: "form",
                title: "Задание 4. Заполнение анкеты",
                instruction: "Прочитай текст и заполни анкету. Пиши только ОДНО слово (без артиклей). Числа запиши словами.",
                readingText: "Kate Ivanova. Kate is nine years old. She lives in Saint Petersburg, Russia. Kate has got a small grey cat. Her hobby is drawing. She draws very well. Kate is a good pupil. Her favourite school subject is Art. She doesn't like bananas. She loves oranges. Kate doesn't drink tea. She likes milk a lot.",
                fields: [
                    { id: "4.1", label: "Name", correct: ["kate"] },
                    { id: "4.2", label: "Age", correct: ["nine"] },
                    { id: "4.3", label: "City", correct: ["saint petersburg", "petersburg", "st. petersburg"] },
                    { id: "4.4", label: "Pet", correct: ["cat"] },
                    { id: "4.5", label: "Hobby", correct: ["drawing"] },
                    { id: "4.6", label: "Favourite subject", correct: ["art"] },
                    { id: "4.7", label: "Favourite fruit", correct: ["oranges", "orange"] },
                    { id: "4.8", label: "Favourite drink", correct: ["milk"] }
                ]
            }
        ]
    },
    {
        title: "Вариант 2: Школа и хобби",
        tasks: [
            {
                type: "listening",
                title: "Задание 1. Аудирование",
                instruction: "Прослушай диалог (текст ниже) и выбери правильный вариант ответа (1, 2 или 3) для каждого вопроса A–E.",
                audioText: "Ben: Hi, Lisa! How are you? Lisa: Hi, Ben! I am fine. What time is it? I have my Music lesson at 2 o'clock. Ben: It's half past one. Don't worry! You have time. Lisa: OK. What are you doing? Ben: I am drawing a picture for my Art lesson. It is a big blue elephant. Lisa: Wow! You draw very well. Do you like Art? Ben: Yes, I do. Art is my favourite subject. And what is your favourite subject? Lisa: My favourite subject is English. I like to read English books. And I like to sing songs. Ben: Great! Let's go to the library after school. It is near the park. Lisa: Good idea! See you at 3 o'clock.",
                questions: [
                    { id: "1A", text: "A. What time does Lisa have her Music lesson?", options: ["1) At 1 o'clock.", "2) At 3 o'clock.", "3) At 2 o'clock."], correct: 2 },
                    { id: "1B", text: "B. What is Ben drawing?", options: ["1) A big blue elephant.", "2) A small green frog.", "3) A funny monkey."], correct: 0 },
                    { id: "1C", text: "C. What is Ben's favourite subject?", options: ["1) Music.", "2) Art.", "3) English."], correct: 1 },
                    { id: "1D", text: "D. What does Lisa like to do?", options: ["1) Draw pictures.", "2) Sing songs.", "3) Play football."], correct: 1 },
                    { id: "1E", text: "E. Where do they want to go after school?", options: ["1) To the park.", "2) To the library.", "3) To the cafe."], correct: 1 }
                ]
            },
            {
                type: "reading",
                title: "Задание 2. Чтение",
                instruction: "Прочитай текст и выбери правильный вариант ответа для каждого вопроса A–E.",
                readingText: "My School. Hello! My name is Max. I am eight years old. I go to school every day. My school is very big and nice. It has got many classrooms, a library and a gym. My favourite place in the school is the gym. I like to run and play basketball there. My friend Peter likes the library. He likes to read funny stories. My teacher is Miss Green. She is very kind. She teaches us Maths and English. I like English lessons. We learn new words and play games. After school, I usually go home and do my homework. Then I play with my dog in the yard.",
                questions: [
                    { id: "2A", text: "A. How old is Max?", options: ["1) 9", "2) 8", "3) 7"], correct: 1 },
                    { id: "2B", text: "B. What is Max's favourite place in the school?", options: ["1) The library.", "2) The classroom.", "3) The gym."], correct: 2 },
                    { id: "2C", text: "C. What does Peter like to do?", options: ["1) Play basketball.", "2) Read stories.", "3) Learn new words."], correct: 1 },
                    { id: "2D", text: "D. What subjects does Miss Green teach?", options: ["1) Maths and English.", "2) Art and Music.", "3) Reading and Writing."], correct: 0 },
                    { id: "2E", text: "E. What does Max do after school?", options: ["1) Plays in the park.", "2) Does his homework.", "3) Reads books."], correct: 1 }
                ]
            },
            {
                type: "grammar",
                title: "Задание 3. Грамматика",
                instruction: "Прочитай текст с пропусками. Вставь вместо каждого пропуска (A–E) нужную грамматическую форму, выбрав её из трёх предложенных вариантов.",
                readingText: "My Family. My family is very friendly. We A ______ a lot of fun together. My dad B ______ a big car. He drives it to work every day. My mum is very kind. She C ______ tasty cakes on Sundays. I have got a little sister. D ______ name is Lily. She is three. Last summer, we E ______ to the sea. It was a wonderful holiday!",
                questions: [
                    { id: "3A", text: "A", options: ["1) have", "2) has", "3) having"], correct: 0 },
                    { id: "3B", text: "B", options: ["1) have", "2) has", "3) is"], correct: 1 },
                    { id: "3C", text: "C", options: ["1) cook", "2) cooks", "3) cooking"], correct: 1 },
                    { id: "3D", text: "D", options: ["1) She", "2) Her", "3) Hers"], correct: 1 },
                    { id: "3E", text: "E", options: ["1) go", "2) goes", "3) went"], correct: 2 }
                ]
            },
            {
                type: "form",
                title: "Задание 4. Заполнение анкеты",
                instruction: "Прочитай текст и заполни анкету. Пиши только ОДНО слово (без артиклей). Числа запиши словами.",
                readingText: "Mike Smirnov. Mike is ten years old. He lives in Kazan, Russia. Mike has got a big black dog. His hobby is swimming. He goes to the swimming pool three times a week. Mike's favourite school subject is PE. He doesn't like sweets. He loves ice cream. Mike doesn't drink coffee. He likes juice a lot.",
                fields: [
                    { id: "4.1", label: "Name", correct: ["mike"] },
                    { id: "4.2", label: "Age", correct: ["ten"] },
                    { id: "4.3", label: "City", correct: ["kazan"] },
                    { id: "4.4", label: "Pet", correct: ["dog"] },
                    { id: "4.5", label: "Hobby", correct: ["swimming"] },
                    { id: "4.6", label: "Favourite subject", correct: ["pe", "physical education"] },
                    { id: "4.7", label: "Favourite sweet", correct: ["ice cream", "icecream"] },
                    { id: "4.8", label: "Favourite drink", correct: ["juice"] }
                ]
            }
        ]
    }
];

let currentVariant = 0;
let currentTaskIndex = 0;
let userAnswers = {};
let timerInterval;

document.addEventListener('DOMContentLoaded', () => {
    initTimer();
    renderGrid();
    renderTask();
    setupEventListeners();
});

function setupEventListeners() {
    document.getElementById('variantSelect').addEventListener('change', (e) => {
        currentVariant = parseInt(e.target.value);
        currentTaskIndex = 0;
        userAnswers = {};
        renderGrid();
        renderTask();
        updateProgress();
        document.getElementById('resultBox').classList.add('hidden');
    });

    document.getElementById('prevBtn').addEventListener('click', () => {
        if (currentTaskIndex > 0) {
            currentTaskIndex--;
            renderTask();
            renderGrid();
        }
    });

    document.getElementById('nextBtn').addEventListener('click', () => {
        if (currentTaskIndex < VARIANTS[currentVariant].tasks.length - 1) {
            currentTaskIndex++;
            renderTask();
            renderGrid();
        }
    });

    document.getElementById('saveBtn').addEventListener('click', saveCurrentAnswers);
    document.getElementById('checkBtn').addEventListener('click', checkAnswers);
    
    document.getElementById('resetBtn').addEventListener('click', () => {
        if (confirm("Сбросить все ответы?")) {
            userAnswers = {};
            renderTask();
            renderGrid();
            updateProgress();
            document.getElementById('resultBox').classList.add('hidden');
        }
    });

    document.getElementById('finishBtn').addEventListener('click', () => {
        alert(`Работа завершена! Вы ответили на ${countCompletedTasks()} из 4 заданий.`);
    });
}

function initTimer() {
    let timeLeft = 45 * 60;
    const timerEl = document.getElementById('timer');
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        const m = Math.floor(timeLeft / 60);
        const s = timeLeft % 60;
        timerEl.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
        if (timeLeft > 0) timeLeft--;
        else clearInterval(timerInterval);
    }, 1000);
}

function renderGrid() {
    const grid = document.getElementById('questionGrid');
    grid.innerHTML = '';
    const tasks = VARIANTS[currentVariant].tasks;
    tasks.forEach((_, i) => {
        const btn = document.createElement('button');
        btn.className = 'q-btn' + (i === currentTaskIndex ? ' active' : '');
        btn.textContent = i + 1;
        if (isTaskCompleted(i)) btn.classList.add('filled');
        btn.addEventListener('click', () => {
            currentTaskIndex = i;
            renderTask();
            renderGrid();
        });
        grid.appendChild(btn);
    });
}

function renderTask() {
    const task = VARIANTS[currentVariant].tasks[currentTaskIndex];
    const container = document.getElementById('taskContent');
    document.getElementById('taskCounter').textContent = `Задание ${currentTaskIndex + 1} из 4`;
    document.getElementById('resultBox').classList.add('hidden');
    
    const saved = userAnswers[`v${currentVariant}_t${currentTaskIndex}`] || {};

    let html = `<h2>${task.title}</h2>`;
    html += `<p class="task-type" style="margin-bottom:15px; color:#666;">${task.instruction}</p>`;

    if (task.audioText) {
        html += `<div class="audio-box"><strong>🎧 Текст для аудирования:</strong><br>${task.audioText}</div>`;
    }
    if (task.readingText) {
        html += `<div class="reading-text">${task.readingText}</div>`;
    }

    if (task.questions) {
        task.questions.forEach(q => {
            html += `<div style="margin-bottom:20px; padding-bottom:10px; border-bottom:1px solid #eee;">`;
            html += `<p style="font-weight:600; margin-bottom:10px;">${q.text}</p>`;
            html += `<ul class="option-list">`;
            q.options.forEach((opt, idx) => {
                const checked = saved[q.id] === idx ? 'checked' : '';
                html += `<li><label><input type="radio" name="${q.id}" value="${idx}" data-qid="${q.id}" ${checked}> ${opt}</label></li>`;
            });
            html += `</ul></div>`;
        });
    }

    if (task.type === 'form') {
        html += `<div class="fill-form">`;
        task.fields.forEach(f => {
            const val = saved[f.id] || '';
            html += `<div class="form-group">
                <label>${f.id}. ${f.label}</label>
                <input type="text" id="${f.id}" data-field="${f.id}" value="${val}" placeholder="Введите слово...">
            </div>`;
        });
        html += `</div>`;
    }

    container.innerHTML = html;

    container.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            if (!userAnswers[`v${currentVariant}_t${currentTaskIndex}`]) userAnswers[`v${currentVariant}_t${currentTaskIndex}`] = {};
            userAnswers[`v${currentVariant}_t${currentTaskIndex}`][e.target.dataset.qid] = parseInt(e.target.value);
        });
    });
    
    container.querySelectorAll('input[type="text"]').forEach(input => {
        input.addEventListener('input', (e) => {
            if (!userAnswers[`v${currentVariant}_t${currentTaskIndex}`]) userAnswers[`v${currentVariant}_t${currentTaskIndex}`] = {};
            userAnswers[`v${currentVariant}_t${currentTaskIndex}`][e.target.dataset.field] = e.target.value;
        });
    });
}

function checkAnswers() {
    const container = document.getElementById('taskContent');
    if (!userAnswers[`v${currentVariant}_t${currentTaskIndex}`]) userAnswers[`v${currentVariant}_t${currentTaskIndex}`] = {};
    
    container.querySelectorAll('input[type="radio"]:checked').forEach(radio => {
        userAnswers[`v${currentVariant}_t${currentTaskIndex}`][radio.dataset.qid] = parseInt(radio.value);
    });
    container.querySelectorAll('input[type="text"]').forEach(input => {
        userAnswers[`v${currentVariant}_t${currentTaskIndex}`][input.dataset.field] = input.value;
    });

    const task = VARIANTS[currentVariant].tasks[currentTaskIndex];
    const saved = userAnswers[`v${currentVariant}_t${currentTaskIndex}`] || {};
    let correctCount = 0;
    let total = 0;
    let details = "";

    if (task.questions) {
        total = task.questions.length;
        task.questions.forEach(q => {
            if (saved[q.id] === q.correct) correctCount++;
            else details += `<li style="color:#c62828;">${q.id}: Правильно — <b>${q.options[q.correct]}</b></li>`;
        });
    } else if (task.type === 'form') {
        total = task.fields.length;
        task.fields.forEach(f => {
            const userVal = (saved[f.id] || "").trim().toLowerCase();
            if (f.correct.includes(userVal)) correctCount++;
            else details += `<li style="color:#c62828;">${f.id} (${f.label}): Правильно — <b>${f.correct[0]}</b></li>`;
        });
    }

    const resultBox = document.getElementById('resultBox');
    resultBox.classList.remove('hidden', 'correct', 'incorrect');
    
    if (correctCount === total) {
        resultBox.classList.add('correct');
        resultBox.innerHTML = `<h4>✅ Отлично! Задание выполнено верно (${correctCount}/${total}).</h4>`;
    } else {
        resultBox.classList.add('incorrect');
        resultBox.innerHTML = `<h4>❌ Есть ошибки: ${correctCount} из ${total}.</h4><p>Верные ответы:</p><ul>${details || '<li>Все верно!</li>'}</ul>`;
    }
    updateProgress();
}

function saveCurrentAnswers() {
    const container = document.getElementById('taskContent');
    if (!userAnswers[`v${currentVariant}_t${currentTaskIndex}`]) userAnswers[`v${currentVariant}_t${currentTaskIndex}`] = {};
    
    container.querySelectorAll('input[type="radio"]:checked').forEach(radio => {
        userAnswers[`v${currentVariant}_t${currentTaskIndex}`][radio.dataset.qid] = parseInt(radio.value);
    });
    container.querySelectorAll('input[type="text"]').forEach(input => {
        userAnswers[`v${currentVariant}_t${currentTaskIndex}`][input.dataset.field] = input.value;
    });

    const btn = document.getElementById('saveBtn');
    const originalText = btn.textContent;
    btn.textContent = "Сохранено ✓";
    btn.style.backgroundColor = "#388e3c";
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.backgroundColor = "#4CAF50";
    }, 1500);
    renderGrid();
    updateProgress();
}

function isTaskCompleted(index) {
    const data = userAnswers[`v${currentVariant}_t${index}`];
    if (!data) return false;
    return Object.keys(data).length > 0;
}

function countCompletedTasks() {
    let count = 0;
    for (let i = 0; i < 4; i++) {
        if (isTaskCompleted(i)) count++;
    }
    return count;
}

function updateProgress() {
    const count = countCompletedTasks();
    document.getElementById('answeredCount').textContent = count;
    document.getElementById('progressFill').style.width = `${(count / 4) * 100}%`;
}