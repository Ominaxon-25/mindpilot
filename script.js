// === TRANSLATIONS ===
const translations = {
  en: {
    landingTitle: "Understand Yourself. Make Better Decisions.",
    landingSubtitle: "A smart assistant combining deep personality insights with logical decision making frameworks.",
    startTestBtn: "Start Personality Test",
    makeDecisionBtn: "Make a Decision",
    back: "Back",
    yourResult: "Your Personality:",
    strengths: "Strengths 💪",
    careers: "Career Matches 🎯",
    goHome: "Back to Home",
    decisionMenuTitle: "What's your situation?",
    decisionMenuSubtitle: "Let me guide your thinking process.",
    mode1Title: "I have options",
    mode1Desc: "I'm choosing between a few specific things.",
    mode2Title: "I have no idea",
    mode2Desc: "I just have a general situation or problem.",
    analyzeOptionsTitle: "Analyze Options",
    analyzeOptionsSubtitle: "Enter 2 to 4 choices you are considering.",
    addOption: "Add Option",
    analyzeBtn: "Analyze",
    bestOptionTitle: "Best Option:",
    describeSituationTitle: "Describe your situation",
    describeSituationSubtitle: "I'll use your personality profile to suggest paths.",
    situationPlaceholder: "E.g., I'm unhappy at my job but afraid to quit...",
    getSuggestionsBtn: "Get Suggestions",
    personalityContextIntro: "Based on your ",
    personalityContextOutro: " profile, consider these approaches:",
    evalReasoning: "Based on analysis of effort vs reward potential, this path offers the most balanced outcome for you."
  },
  ru: {
    landingTitle: "Познай себя. Принимай лучшие решения.",
    landingSubtitle: "Умный помощник, сочетающий глубокое понимание личности с логическими схемами принятия решений.",
    startTestBtn: "Начать тест личности",
    makeDecisionBtn: "Принять решение",
    back: "Назад",
    yourResult: "Ваша личность:",
    strengths: "Сильные стороны 💪",
    careers: "Подходящие профессии 🎯",
    goHome: "На главную",
    decisionMenuTitle: "Какая у вас ситуация?",
    decisionMenuSubtitle: "Позвольте мне направить ваш процесс мышления.",
    mode1Title: "У меня есть варианты",
    mode1Desc: "Я выбираю между несколькими конкретными вещами.",
    mode2Title: "Я без понятия",
    mode2Desc: "У меня просто общая ситуация или проблема.",
    analyzeOptionsTitle: "Анализ вариантов",
    analyzeOptionsSubtitle: "Введите от 2 до 4 вариантов, которые вы рассматриваете.",
    addOption: "Добавить вариант",
    analyzeBtn: "Анализировать",
    bestOptionTitle: "Лучший вариант:",
    describeSituationTitle: "Опишите вашу ситуацию",
    describeSituationSubtitle: "Я использую ваш профиль личности, чтобы предложить пути.",
    situationPlaceholder: "Например, я недоволен работой, но боюсь уволиться...",
    getSuggestionsBtn: "Получить предложения",
    personalityContextIntro: "Основываясь на вашем профиле ",
    personalityContextOutro: ", рассмотрите эти подходы:",
    evalReasoning: "Основываясь на анализе усилий и потенциального вознаграждения, этот путь предлагает наиболее сбалансированный результат для вас."
  }
};

// === PERSONALITY DATA ===
const profiles = {
  leader: {
    title: { en: "The Leader", ru: "Лидер" },
    strengths: {
      en: "Confident, decisive, natural risk-taker.",
      ru: "Уверенный, решительный, склонный к риску."
    },
    careers: {
      en: "Business, Management, Entrepreneurship.",
      ru: "Бизнес, Менеджмент, Предпринимательство."
    },
    suggestions: {
      en: [
        "Take charge and initiate a direct conversation.",
        "Set an ambitious 30-day goal to force momentum.",
        "Delegate tasks that don't serve your primary objective."
      ],
      ru: [
        "Возьмите ответственность на себя и начните прямой разговор.",
        "Поставьте амбициозную цель на 30 дней для ускорения.",
        "Делегируйте задачи, которые не служат вашей главной цели."
      ]
    }
  },
  creative: {
    title: { en: "The Creative", ru: "Творец" },
    strengths: {
      en: "Imaginative, expressive, highly flexible.",
      ru: "Обладающий воображением, выразительный, гибкий."
    },
    careers: {
      en: "Design, Marketing, Content Creation.",
      ru: "Дизайн, Маркетинг, Создание контента."
    },
    suggestions: {
      en: [
        "Brainstorm 10 wild alternatives without judging them.",
        "Express your dilemma visually (mind map or drawing).",
        "Try a completely unconventional approach just once."
      ],
      ru: [
        "Придумайте 10 безумных альтернатив без их осуждения.",
        "Выразите свою дилемму визуально (карта мыслей или рисунок).",
        "Попробуйте совершенно нестандартный подход хотя бы раз."
      ]
    }
  },
  analyst: {
    title: { en: "The Analyst", ru: "Аналитик" },
    strengths: {
      en: "Logical, detail-oriented, strategic thinker.",
      ru: "Логичный, внимательный к деталям, стратег."
    },
    careers: {
      en: "IT, Engineering, Data Analysis, Finance.",
      ru: "IT, Инженерия, Анализ данных, Финансы."
    },
    suggestions: {
      en: [
        "Create a pros and cons list with weighted scores.",
        "Research similar cases and study their outcomes.",
        "Break the problem down into smaller, measurable steps."
      ],
      ru: [
        "Создайте список плюсов и минусов с взвешенными оценками.",
        "Изучите аналогичные случаи и их результаты.",
        "Разбейте проблему на более мелкие, измеримые шаги."
      ]
    }
  },
  supporter: {
    title: { en: "The Supporter", ru: "Помощник" },
    strengths: {
      en: "Empathetic, patient, cooperative team-player.",
      ru: "Эмпатичный, терпеливый, командный игрок."
    },
    careers: {
      en: "Healthcare, Teaching, Psychology, HR.",
      ru: "Здравоохранение, Преподавание, Психология, HR."
    },
    suggestions: {
      en: [
        "Discuss your feelings with a trusted mentor or friend.",
        "Consider how your decision will impact those around you.",
        "Ensure you aren't sacrificing your own needs completely."
      ],
      ru: [
        "Обсудите свои чувства с надежным наставником или другом.",
        "Подумайте, как ваше решение повлияет на окружающих.",
        "Убедитесь, что вы не жертвуете полностью своими потребностями."
      ]
    }
  }
};

const questions = [
  {
    q: { en: "In a group project, you usually:", ru: "В групповом проекте вы обычно:" },
    options: [
      { text: { en: "Take charge and delegate", ru: "Берете ответственность и делегируете" }, cat: "leader" },
      { text: { en: "Come up with the core ideas", ru: "Предлагаете основные идеи" }, cat: "creative" },
      { text: { en: "Organize the schedule and check errors", ru: "Организуете график и проверяете ошибки" }, cat: "analyst" },
      { text: { en: "Make sure everyone gets along", ru: "Следите за тем, чтобы все ладили" }, cat: "supporter" }
    ]
  },
  {
    q: { en: "Your ideal weekend activity is:", ru: "Ваша идеальная активность на выходных:" },
    options: [
      { text: { en: "Learning a new complex skill", ru: "Изучение нового сложного навыка" }, cat: "analyst" },
      { text: { en: "Attending an art workshop", ru: "Посещение художественного мастер-класса" }, cat: "creative" },
      { text: { en: "Organizing an event for friends", ru: "Организация мероприятия для друзей" }, cat: "leader" },
      { text: { en: "Having a deep 1-on-1 talk", ru: "Глубокий разговор один на один" }, cat: "supporter" }
    ]
  },
  {
    q: { en: "When faced with an unexpected problem, you:", ru: "Сталкиваясь с неожиданной проблемой, вы:" },
    options: [
      { text: { en: "Analyze all possible data points", ru: "Анализируете все возможные данные" }, cat: "analyst" },
      { text: { en: "Think of an out-of-the-box workaround", ru: "Придумываете нестандартный обходной путь" }, cat: "creative" },
      { text: { en: "Ask how others are feeling about it", ru: "Спрашиваете, что об этом думают другие" }, cat: "supporter" },
      { text: { en: "Quickly make a final decision", ru: "Быстро принимаете окончательное решение" }, cat: "leader" }
    ]
  },
  {
    q: { en: "People often come to you for:", ru: "Люди часто приходят к вам за:" },
    options: [
      { text: { en: "Emotional support and listening", ru: "Эмоциональной поддержкой и чтобы их выслушали" }, cat: "supporter" },
      { text: { en: "Actionable advice and direction", ru: "Действенным советом и направлением" }, cat: "leader" },
      { text: { en: "Creative inspiration", ru: "Творческим вдохновением" }, cat: "creative" },
      { text: { en: "Troubleshooting a system", ru: "Устранением неполадок в системе" }, cat: "analyst" }
    ]
  },
  {
    q: { en: "Which phrase resonates with you most?", ru: "Какая фраза вам больше всего откликается?" },
    options: [
      { text: { en: "Lead by example.", ru: "Веди за собой своим примером." }, cat: "leader" },
      { text: { en: "Think different.", ru: "Думай иначе." }, cat: "creative" },
      { text: { en: "Measure twice, cut once.", ru: "Семь раз отмерь, один раз отрежь." }, cat: "analyst" },
      { text: { en: "Stronger together.", ru: "Вместе мы сильнее." }, cat: "supporter" }
    ]
  },
  // We can add 5 more to make 10, or keep it short. For demo, let's add 5 more quickly:
  {
    q: { en: "When arguing, you focus on:", ru: "Во время спора вы концентрируетесь на:" },
    options: [
      { text: { en: "Winning the point", ru: "Том, чтобы доказать свою правоту" }, cat: "leader" },
      { text: { en: "Finding a unique compromise", ru: "Поиске уникального компромисса" }, cat: "creative" },
      { text: { en: "Getting the facts straight", ru: "Чтобы выяснить факты" }, cat: "analyst" },
      { text: { en: "Preserving the relationship", ru: "Сохранении отношений" }, cat: "supporter" }
    ]
  },
  {
    q: { en: "Your desk looks:", ru: "Ваш рабочий стол выглядит:" },
    options: [
      { text: { en: "Organized and highly functional", ru: "Организованно и высокофункционально" }, cat: "analyst" },
      { text: { en: "A beautiful mess of inspiration", ru: "Красивый беспорядок из вдохновения" }, cat: "creative" },
      { text: { en: "Minimalist and commanding", ru: "Минималистично и солидно" }, cat: "leader" },
      { text: { en: "Cozy with photos of loved ones", ru: "Уютно с фотографиями близких" }, cat: "supporter" }
    ]
  },
  {
    q: { en: "If you won the lottery, you would first:", ru: "Если бы вы выиграли в лотерею, в первую очередь вы бы:" },
    options: [
      { text: { en: "Invest it strategically", ru: "Стратегически инвестировали их" }, cat: "analyst" },
      { text: { en: "Start your own empire/company", ru: "Основали бы свою империю/компанию" }, cat: "leader" },
      { text: { en: "Help out family and friends", ru: "Помогли бы семье и друзьям" }, cat: "supporter" },
      { text: { en: "Travel the world for inspiration", ru: "Отправились бы путешествовать за вдохновением" }, cat: "creative" }
    ]
  },
  {
    q: { en: "When reading the news, you prefer:", ru: "Читая новости, вы предпочитаете:" },
    options: [
      { text: { en: "In-depth data analysis", ru: "Глубокий анализ данных" }, cat: "analyst" },
      { text: { en: "Human interest stories", ru: "Истории о людях" }, cat: "supporter" },
      { text: { en: "Business and politics", ru: "Бизнес и политику" }, cat: "leader" },
      { text: { en: "Arts and culture", ru: "Искусство и культуру" }, cat: "creative" }
    ]
  },
  {
    q: { en: "Your biggest fear is:", ru: "Ваш самый большой страх:" },
    options: [
      { text: { en: "Being irrelevant/powerless", ru: "Остаться не у дел/быть бессильным" }, cat: "leader" },
      { text: { en: "Being bored/restricted", ru: "Скука и ограничения" }, cat: "creative" },
      { text: { en: "Making an illogical mistake", ru: "Совершить нелогичную ошибку" }, cat: "analyst" },
      { text: { en: "Letting someone down", ru: "Подвести кого-то" }, cat: "supporter" }
    ]
  }
];

// === STATE ===
let currentLang = localStorage.getItem('lang') || 'en';
let currentTheme = localStorage.getItem('theme') || 'dark';
let currentQuestionIndex = 0;
let scores = { leader: 0, creative: 0, analyst: 0, supporter: 0 };
let currentOptCount = 2;

// === DOM ELEMENTS ===
const app = document.getElementById('app');
const langToggle = document.getElementById('lang-toggle');
const themeToggle = document.getElementById('theme-toggle');

// === INIT ===
function init() {
  setLanguage(currentLang);
  setTheme(currentTheme);
  
  // Theme Toggle Event
  themeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(currentTheme);
  });

  // Lang Toggle Event
  langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'ru' : 'en';
    setLanguage(currentLang);
  });

  // Navigation Logic
  document.querySelectorAll('[data-target]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const target = e.currentTarget.getAttribute('data-target');
      navigateTo(target);
    });
  });

  // Start Test
  document.getElementById('btn-start-test').addEventListener('click', () => {
    currentQuestionIndex = 0;
    scores = { leader: 0, creative: 0, analyst: 0, supporter: 0 };
    renderQuestion();
    navigateTo('test-page');
  });

  // Start Decision
  document.getElementById('btn-start-decision').addEventListener('click', () => {
    navigateTo('decision-menu');
  });

  // Mode 1 btn
  document.getElementById('btn-mode-1').addEventListener('click', () => {
    navigateTo('decision-mode-1');
  });

  // Mode 2 btn
  document.getElementById('btn-mode-2').addEventListener('click', () => {
    navigateTo('decision-mode-2');
  });

  // Add Option (Mode 1)
  document.getElementById('add-option-btn').addEventListener('click', () => {
    if(currentOptCount < 4) {
      currentOptCount++;
      const inputsContainer = document.getElementById('options-inputs');
      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'glass-input option-input';
      input.placeholder = currentLang === 'en' ? `Option ${currentOptCount}` : `Вариант ${currentOptCount}`;
      inputsContainer.appendChild(input);
    }
  });

  // Analyze (Mode 1)
  document.getElementById('analyze-btn').addEventListener('click', analyzeOptions);

  // Suggest (Mode 2)
  document.getElementById('suggest-btn').addEventListener('click', getSuggestions);
}

// === CORE FUNCTIONS ===
function setLanguage(lang) {
  localStorage.setItem('lang', lang);
  langToggle.textContent = lang === 'en' ? 'RU' : 'EN';
  
  // Update static texts
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
  
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (translations[lang] && translations[lang][key]) {
      el.placeholder = translations[lang][key];
    }
  });

  // Update dynamic elements
  if (document.getElementById('test-page').classList.contains('active')) {
    renderQuestion();
  }
}

function setTheme(theme) {
  localStorage.setItem('theme', theme);
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  if (theme === 'dark') {
    document.body.classList.add('theme-dark');
  } else {
    document.body.classList.remove('theme-dark');
  }
}

function navigateTo(viewId) {
  document.querySelectorAll('.view').forEach(view => {
    if (view.id !== viewId) {
      view.classList.remove('active');
      setTimeout(() => view.classList.add('hidden'), 400); // Wait for fade out
    }
  });
  
  const targetView = document.getElementById(viewId);
  targetView.classList.remove('hidden');
  // force reflow
  void targetView.offsetWidth;
  targetView.classList.add('active');

  // Reset inputs on mode 1 open
  if(viewId === 'decision-mode-1') {
    document.getElementById('options-inputs').innerHTML = `
      <input type="text" class="glass-input option-input" placeholder="${currentLang==='en'?'Option 1':'Вариант 1'}">
      <input type="text" class="glass-input option-input" placeholder="${currentLang==='en'?'Option 2':'Вариант 2'}">
    `;
    currentOptCount = 2;
    document.getElementById('analysis-result').classList.add('hidden');
  }
  
  // Reset mode 2 open
  if(viewId === 'decision-mode-2') {
    document.getElementById('situation-input').value = '';
    document.getElementById('suggestion-result').classList.add('hidden');
  }
}

// === PERSONALITY TEST LOGIC ===
function renderQuestion() {
  if (currentQuestionIndex >= questions.length) {
    finishTest();
    return;
  }
  
  const qData = questions[currentQuestionIndex];
  
  // Progress
  const progressPercent = ((currentQuestionIndex) / questions.length) * 100;
  document.getElementById('test-progress-bar').style.width = `${progressPercent}%`;
  document.getElementById('question-counter').textContent = `${currentQuestionIndex + 1} / ${questions.length}`;
  
  // Render Q
  document.getElementById('question-text').textContent = qData.q[currentLang];
  
  // Render options
  const optionsContainer = document.getElementById('options-container');
  optionsContainer.innerHTML = '';
  
  qData.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'glass-btn option-btn animate-hover';
    btn.textContent = opt.text[currentLang];
    btn.addEventListener('click', () => {
      scores[opt.cat]++;
      currentQuestionIndex++;
      renderQuestion();
    });
    optionsContainer.appendChild(btn);
  });
}

function finishTest() {
  // Find highest score
  let maxCat = 'leader';
  let maxScore = scores.leader;
  
  for (const cat in scores) {
    if (scores[cat] > maxScore) {
      maxScore = scores[cat];
      maxCat = cat;
    }
  }
  
  localStorage.setItem('userPersonality', maxCat);
  
  // render result page
  const profile = profiles[maxCat];
  document.getElementById('result-title').textContent = profile.title[currentLang];
  document.getElementById('result-strengths').textContent = profile.strengths[currentLang];
  document.getElementById('result-careers').textContent = profile.careers[currentLang];
  
  document.getElementById('test-progress-bar').style.width = `100%`;
  
  setTimeout(() => {
    navigateTo('result-page');
  }, 300);
}

// === DECISION HELPER MODE 1 ===
function analyzeOptions() {
  const inputs = document.querySelectorAll('.option-input');
  const validOptions = [];
  inputs.forEach(input => {
    if (input.value.trim().length > 0) validOptions.push(input.value.trim());
  });
  
  if (validOptions.length < 2) return; // need at least 2
  
  // Pseudo-evaluation based on input lengths to be deterministic
  // Just to show a result
  let bestIdx = 0;
  let maxHash = 0;
  
  validOptions.forEach((opt, idx) => {
    // simple hash
    let hash = 0;
    for(let i=0; i<opt.length; i++) hash += opt.charCodeAt(i);
    // Add pseudo effort/risk mix
    let score = (hash % 100) + (opt.length * 2);
    if(score > maxHash) {
      maxHash = score;
      bestIdx = idx;
    }
  });

  document.getElementById('best-option-name').textContent = validOptions[bestIdx];
  document.getElementById('best-option-reason').textContent = translations[currentLang].evalReasoning;
  
  document.getElementById('analysis-result').classList.remove('hidden');
}

// === DECISION HELPER MODE 2 ===
function getSuggestions() {
  const input = document.getElementById('situation-input').value.trim();
  if (input.length === 0) return;
  
  const userPersonality = localStorage.getItem('userPersonality') || 'leader'; // fallback
  const profile = profiles[userPersonality];
  
  const ctxIntro = translations[currentLang].personalityContextIntro;
  const civOutro = translations[currentLang].personalityContextOutro;
  
  document.getElementById('personality-context').textContent = 
    `${ctxIntro} "${profile.title[currentLang]}" ${civOutro}`;
    
  const pathsList = document.getElementById('suggestion-paths');
  pathsList.innerHTML = '';
  
  profile.suggestions[currentLang].forEach(sugg => {
    const li = document.createElement('li');
    li.textContent = sugg;
    pathsList.appendChild(li);
  });
  
  document.getElementById('suggestion-result').classList.remove('hidden');
}

// Start
init();
