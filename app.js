/**
 * PrepMaster Pro - Exam Engine App Logic
 * Designed for computerized testing simulator with stream selection.
 */

// CONFIGURATION: Paste your deployed Google Apps Script Web App URL here.
// Example: "https://script.google.com/macros/s/AKfycb.../exec"
const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbzSrY2Lu9zKXmnBUVAjLn3nZIHeXlFarJYjLTKzZgij1PYXLMeNFXvUkWmCdX3Hbjg4LQ/exec";

document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const welcomeScreen = document.getElementById('welcome-screen');
  const examScreen = document.getElementById('exam-screen');
  const resultsScreen = document.getElementById('results-screen');
  
  // Registration & Selection
  const usernameInput = document.getElementById('username-input');
  const startExamBtn = document.getElementById('start-exam-btn');
  const candidateDisplayName = document.getElementById('candidate-display-name');
  
  const cardBba = document.getElementById('card-bba');
  const cardCs = document.getElementById('card-cs');
  
  // Header
  const timerCountdown = document.getElementById('timer-countdown');
  const triggerSubmitBtn = document.getElementById('trigger-submit-btn');
  
  // Question workspace
  const currentQNum = document.getElementById('current-q-num');
  const currentQCategory = document.getElementById('current-q-category');
  const bookmarkBtn = document.getElementById('bookmark-btn');
  const questionText = document.getElementById('question-text');
  const optionsContainer = document.getElementById('options-container');
  
  // Navigation
  const prevQuestionBtn = document.getElementById('prev-question-btn');
  const clearAnswerBtn = document.getElementById('clear-answer-btn');
  const nextQuestionBtn = document.getElementById('next-question-btn');
  
  // Sidebar Grid & Progress
  const questionsPaletteGrid = document.getElementById('questions-palette-grid');
  const toggleSidebarBtn = document.getElementById('toggle-sidebar-collapse');
  const examWorkspace = document.querySelector('.exam-workspace');
  const completionText = document.getElementById('completion-text');
  const completionBar = document.getElementById('completion-bar');
  
  // Modals
  const submitConfirmModal = document.getElementById('submit-confirm-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const cancelSubmitBtn = document.getElementById('cancel-submit-btn');
  const confirmSubmitBtn = document.getElementById('confirm-submit-btn');
  
  const modalAnsweredCount = document.getElementById('modal-answered-count');
  const modalFlaggedCount = document.getElementById('modal-flagged-count');
  const modalRemainingCount = document.getElementById('modal-remaining-count');
  
  const timeupModal = document.getElementById('timeup-modal');
  const timeupProceedBtn = document.getElementById('timeup-proceed-btn');
  
  // Results
  const resCandidateName = document.getElementById('res-candidate-name');
  const resDate = document.getElementById('res-date');
  const finalScoreValue = document.getElementById('final-score-value');
  const finalPercentageBadge = document.getElementById('final-percentage-badge');
  const scoreGreeting = document.getElementById('score-greeting');
  const scoreIcon = document.getElementById('score-icon');
  
  const metricCorrect = document.getElementById('metric-correct');
  const metricIncorrect = document.getElementById('metric-incorrect');
  const metricUnanswered = document.getElementById('metric-unanswered');
  const metricTimeTaken = document.getElementById('metric-time-taken');
  
  const toggleReviewBtn = document.getElementById('toggle-review-btn');
  const restartExamBtn = document.getElementById('restart-exam-btn');
  const reviewPanel = document.getElementById('review-panel');
  const reviewFilterBtns = document.querySelectorAll('.review-filter-btn');
  const reviewQuestionsList = document.getElementById('review-questions-list');

  // APPLICATION STATE
  let state = {
    candidateName: '',
    testType: 'BBA', // 'BBA' or 'CS'
    currentQuestionIndex: 0,
    userAnswers: Array(100).fill(null), // Holds index of selected option: 0,1,2,3 or null
    markedForReview: Array(100).fill(false), // true or false
    visitedQuestions: Array(100).fill(false), // true or false
    timeLeft: 7200, // 2 hours in seconds (7200)
    examStarted: false,
    examSubmitted: false,
    currentCategoryFilter: 'all',
    startTime: 0 // timestamp
  };

  let timerInterval = null;
  let selectedTestType = 'BBA'; // Welcome screen temp select variable
  const TOTAL_QUESTIONS_COUNT = 100;
  const TOTAL_TIME_ALLOWED = 7200; // 120 minutes

  // Active question pool (loaded dynamically from questions.js)
  let questions = [];

  // ==========================================
  // INITIALIZATION AND RECOVERY LOGIC
  // ==========================================
  init();

  function init() {
    // Check if result exists in storage to show directly
    const storedResult = localStorage.getItem('prepMasterResult');
    if (storedResult) {
      const resultObj = JSON.parse(storedResult);
      renderResultsScreen(resultObj);
      showScreen(resultsScreen);
      return;
    }

    // Check if there is an ongoing exam state
    const savedState = localStorage.getItem('prepMasterState');
    if (savedState) {
      state = JSON.parse(savedState);
      if (state.examStarted && !state.examSubmitted) {
        // Load active questions pool
        questions = state.testType === 'CS' ? csQuestions : bbaQuestions;
        // Resume test
        resumeExam();
        return;
      }
    }

    // Default: Show Welcome screen
    showScreen(welcomeScreen);
    setupTestStreamSelection();
    
    // Auto-focus username input
    setTimeout(() => usernameInput.focus(), 100);
  }

  function showScreen(screen) {
    welcomeScreen.classList.remove('active');
    examScreen.classList.remove('active');
    resultsScreen.classList.remove('active');
    
    screen.classList.add('active');
  }

  function setupTestStreamSelection() {
    if (cardBba && cardCs) {
      cardBba.addEventListener('click', () => {
        cardBba.classList.add('active');
        cardCs.classList.remove('active');
        selectedTestType = 'BBA';
        updateWelcomeScreenWeightage('BBA');
      });

      cardCs.addEventListener('click', () => {
        cardCs.classList.add('active');
        cardBba.classList.remove('active');
        selectedTestType = 'CS';
        updateWelcomeScreenWeightage('CS');
      });
    }
  }

  function updateWelcomeScreenWeightage(type) {
    const welcomeBarChart = document.querySelector('.weightage-chart-card .bar-chart-container');
    const welcomeLegend = document.querySelector('.weightage-chart-card .legend-grid');
    if (!welcomeBarChart || !welcomeLegend) return;

    if (type === 'BBA') {
      welcomeBarChart.innerHTML = `
        <div class="bar-segment verbal" style="width: 50%;" data-label="Verbal Ability (50%)"></div>
        <div class="bar-segment quant" style="width: 15%;" data-label="Quantitative (15%)"></div>
        <div class="bar-segment analytical" style="width: 15%;" data-label="Analytical (15%)"></div>
        <div class="bar-segment gk" style="width: 20%;" data-label="General Knowledge (20%)"></div>
      `;
      welcomeLegend.innerHTML = `
        <span class="legend-item"><span class="dot verbal"></span> Verbal Ability (50 Qs)</span>
        <span class="legend-item"><span class="dot quant"></span> Quantitative Reasoning (15 Qs)</span>
        <span class="legend-item"><span class="dot analytical"></span> Analytical Reasoning (15 Qs)</span>
        <span class="legend-item"><span class="dot gk"></span> General Knowledge (20 Qs)</span>
      `;
    } else {
      welcomeBarChart.innerHTML = `
        <div class="bar-segment verbal" style="width: 30%;" data-label="Verbal Ability (30%)"></div>
        <div class="bar-segment quant" style="width: 15%;" data-label="Quantitative (15%)"></div>
        <div class="bar-segment analytical" style="width: 15%;" data-label="Analytical (15%)"></div>
        <div class="bar-segment physics" style="width: 10%;" data-label="Physics (10%)"></div>
        <div class="bar-segment maths" style="width: 30%;" data-label="Maths (30%)"></div>
      `;
      welcomeLegend.innerHTML = `
        <span class="legend-item"><span class="dot verbal"></span> Verbal Ability (30 Qs)</span>
        <span class="legend-item"><span class="dot quant"></span> Quantitative Reasoning (15 Qs)</span>
        <span class="legend-item"><span class="dot analytical"></span> Analytical Reasoning (15 Qs)</span>
        <span class="legend-item"><span class="dot physics"></span> Physics (10 Qs)</span>
        <span class="legend-item"><span class="dot maths"></span> Maths (30 Qs)</span>
      `;
    }
  }

  // ==========================================
  // EVENT LISTENERS
  // ==========================================

  // Welcome Screen -> Start Exam
  startExamBtn.addEventListener('click', startExam);
  usernameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') startExam();
  });

  // Navigation Panel Controls
  prevQuestionBtn.addEventListener('click', navigateToPrev);
  nextQuestionBtn.addEventListener('click', navigateToNext);
  clearAnswerBtn.addEventListener('click', clearChoice);
  bookmarkBtn.addEventListener('click', toggleBookmark);

  // Sidebar Toggling
  toggleSidebarBtn.addEventListener('click', () => {
    examWorkspace.classList.toggle('collapsed');
    const isCollapsed = examWorkspace.classList.contains('collapsed');
    toggleSidebarBtn.innerHTML = isCollapsed 
      ? '<i class="fa-solid fa-chevron-left"></i>' 
      : '<i class="fa-solid fa-chevron-right"></i>';
    toggleSidebarBtn.title = isCollapsed ? "Expand Sidebar" : "Minimize Sidebar";
  });

  // Submission Dialog Triggering
  triggerSubmitBtn.addEventListener('click', openSubmitConfirmation);
  closeModalBtn.addEventListener('click', closeSubmitConfirmation);
  cancelSubmitBtn.addEventListener('click', closeSubmitConfirmation);
  confirmSubmitBtn.addEventListener('click', submitExamForcefully);
  timeupProceedBtn.addEventListener('click', proceedToResultsFromTimeup);

  // Results screen options
  toggleReviewBtn.addEventListener('click', () => {
    reviewPanel.classList.toggle('review-panel-active');
    if (reviewPanel.classList.contains('review-panel-active')) {
      reviewPanel.scrollIntoView({ behavior: 'smooth' });
    }
  });

  reviewFilterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      reviewFilterBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      const filter = e.target.getAttribute('data-filter');
      renderReviewList(filter);
    });
  });

  restartExamBtn.addEventListener('click', restartExam);

  // Listen for window resize to adjust layout
  window.addEventListener('resize', handleResponsiveLayout);

  // ==========================================
  // CORE FUNCTIONS
  // ==========================================

  function saveSessionState() {
    localStorage.setItem('prepMasterState', JSON.stringify(state));
  }

  function startExam() {
    const name = usernameInput.value.trim();
    if (!name) {
      alert("Please enter your name to start the examination.");
      usernameInput.focus();
      return;
    }

    state.candidateName = name;
    state.testType = selectedTestType;
    state.examStarted = true;
    state.examSubmitted = false;
    state.timeLeft = TOTAL_TIME_ALLOWED;
    state.currentQuestionIndex = 0;
    state.userAnswers = Array(TOTAL_QUESTIONS_COUNT).fill(null);
    state.markedForReview = Array(TOTAL_QUESTIONS_COUNT).fill(false);
    state.visitedQuestions = Array(TOTAL_QUESTIONS_COUNT).fill(false);
    state.visitedQuestions[0] = true; // First question visited immediately
    state.currentCategoryFilter = 'all';
    state.startTime = Date.now();

    // Assign active questions pool
    questions = state.testType === 'CS' ? csQuestions : bbaQuestions;

    saveSessionState();
    launchExamScreen();
  }

  function resumeExam() {
    launchExamScreen();
  }

  function launchExamScreen() {
    candidateDisplayName.textContent = state.candidateName;
    showScreen(examScreen);
    
    // Set active questions pool
    questions = state.testType === 'CS' ? csQuestions : bbaQuestions;

    // Update stream badge
    const streamBadge = document.getElementById('exam-stream-badge');
    if (streamBadge) {
      streamBadge.textContent = state.testType === 'CS' ? 'CS Stream' : 'BBA Stream';
      streamBadge.className = `exam-stream-badge ${state.testType === 'CS' ? 'cs-stream' : 'bba-stream'}`;
    }

    // Build Category Tabs dynamically
    buildCategoryTabs();

    // Initialize timer
    startTimer();
    
    // Build Question grid palette
    buildPaletteGrid();
    
    // Load active question
    loadQuestion(state.currentQuestionIndex);
    
    // Update progress details
    updateOverallProgress();
    
    handleResponsiveLayout();
  }

  function buildCategoryTabs() {
    const tabsBar = document.getElementById('category-tabs-bar');
    if (!tabsBar) return;

    if (state.testType === 'BBA') {
      tabsBar.innerHTML = `
        <button class="tab-btn active" data-category="all">All Questions (100)</button>
        <button class="tab-btn" data-category="Verbal Ability">Verbal Ability (50)</button>
        <button class="tab-btn" data-category="Quantitative Reasoning">Quantitative (15)</button>
        <button class="tab-btn" data-category="Analytical Reasoning">Analytical (15)</button>
        <button class="tab-btn" data-category="General Knowledge">General Knowledge (20)</button>
      `;
    } else {
      tabsBar.innerHTML = `
        <button class="tab-btn active" data-category="all">All Questions (100)</button>
        <button class="tab-btn" data-category="Verbal Ability">Verbal Ability (30)</button>
        <button class="tab-btn" data-category="Quantitative Reasoning">Quantitative (15)</button>
        <button class="tab-btn" data-category="Analytical Reasoning">Analytical (15)</button>
        <button class="tab-btn" data-category="Physics">Physics (10)</button>
        <button class="tab-btn" data-category="Maths">Maths (30)</button>
      `;
    }

    // Bind event listeners to new tabs
    const buttons = tabsBar.querySelectorAll('.tab-btn');
    buttons.forEach(button => {
      button.addEventListener('click', (e) => {
        buttons.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        const filter = e.target.getAttribute('data-category');
        changeCategoryFilter(filter);
      });
    });
  }

  // ==========================================
  // TIMER FUNCTIONS
  // ==========================================
  function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    
    updateTimerUI();
    
    timerInterval = setInterval(() => {
      state.timeLeft--;
      
      // Save state every 5 seconds to reduce write overhead
      if (state.timeLeft % 5 === 0) {
        saveSessionState();
      }

      updateTimerUI();

      if (state.timeLeft <= 0) {
        clearInterval(timerInterval);
        triggerTimeUpSubmission();
      }
    }, 1000);
  }

  function updateTimerUI() {
    const hours = Math.floor(state.timeLeft / 3600);
    const minutes = Math.floor((state.timeLeft % 3600) / 60);
    const seconds = state.timeLeft % 60;
    
    const formattedTime = 
      `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    
    timerCountdown.textContent = formattedTime;
    
    // Warning conditions
    const timerWrapper = document.getElementById('exam-timer-wrapper');
    if (state.timeLeft <= 300) { // under 5 minutes
      timerWrapper.classList.add('timer-danger');
    } else {
      timerWrapper.classList.remove('timer-danger');
    }
  }

  function triggerTimeUpSubmission() {
    timeupModal.classList.add('active');
    submitExam();
  }

  function proceedToResultsFromTimeup() {
    timeupModal.classList.remove('active');
    init(); // This will load result since prepMasterResult is set in submitExam
  }

  // ==========================================
  // QUESTION NAVIGATION & LOADING
  // ==========================================
  function loadQuestion(index) {
    state.currentQuestionIndex = index;
    state.visitedQuestions[index] = true;
    
    const question = questions[index];
    currentQNum.textContent = index + 1;
    currentQCategory.textContent = question.category;
    questionText.innerHTML = formatQuestionText(question.question);
    
    // Load Bookmark icon state
    if (state.markedForReview[index]) {
      bookmarkBtn.classList.add('active');
      bookmarkBtn.querySelector('i').className = 'fa-solid fa-bookmark';
    } else {
      bookmarkBtn.classList.remove('active');
      bookmarkBtn.querySelector('i').className = 'fa-regular fa-bookmark';
    }

    // Populate Option Cards
    optionsContainer.innerHTML = '';
    question.options.forEach((optionText, optIndex) => {
      const card = document.createElement('div');
      card.className = 'option-card';
      if (state.userAnswers[index] === optIndex) {
        card.classList.add('selected');
      }
      
      const char = String.fromCharCode(65 + optIndex); // A, B, C, D
      
      card.innerHTML = `
        <span class="option-marker">${char}</span>
        <span class="option-text">${optionText}</span>
      `;
      
      card.addEventListener('click', () => selectOption(optIndex));
      optionsContainer.appendChild(card);
    });

    // Update Palette Buttons Styling
    updatePaletteActiveState();

    // Enable/Disable navigation buttons based on overall index
    prevQuestionBtn.disabled = (index === 0);
    
    if (index === TOTAL_QUESTIONS_COUNT - 1) {
      nextQuestionBtn.innerHTML = `Finish Test <i class="fa-solid fa-flag-checkered"></i>`;
    } else {
      nextQuestionBtn.innerHTML = `Next <i class="fa-solid fa-chevron-right"></i>`;
    }

    saveSessionState();
  }

  function formatQuestionText(text) {
    // Replace **bold** with <strong>bold</strong>
    return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  }

  function selectOption(optionIndex) {
    const qIndex = state.currentQuestionIndex;
    
    // Toggle/set answer
    state.userAnswers[qIndex] = optionIndex;
    
    // Visually update the selection inside option cards
    const cards = optionsContainer.querySelectorAll('.option-card');
    cards.forEach((card, idx) => {
      if (idx === optionIndex) {
        card.classList.add('selected');
      } else {
        card.classList.remove('selected');
      }
    });

    // Update grid buttons
    updatePaletteButtonState(qIndex);
    updateOverallProgress();
    saveSessionState();
  }

  function clearChoice() {
    const qIndex = state.currentQuestionIndex;
    state.userAnswers[qIndex] = null;
    
    // Clear selection UI
    const cards = optionsContainer.querySelectorAll('.option-card');
    cards.forEach(card => card.classList.remove('selected'));
    
    updatePaletteButtonState(qIndex);
    updateOverallProgress();
    saveSessionState();
  }

  function toggleBookmark() {
    const qIndex = state.currentQuestionIndex;
    state.markedForReview[qIndex] = !state.markedForReview[qIndex];
    
    if (state.markedForReview[qIndex]) {
      bookmarkBtn.classList.add('active');
      bookmarkBtn.querySelector('i').className = 'fa-solid fa-bookmark';
    } else {
      bookmarkBtn.classList.remove('active');
      bookmarkBtn.querySelector('i').className = 'fa-regular fa-bookmark';
    }

    updatePaletteButtonState(qIndex);
    saveSessionState();
  }

  // Prev / Next Navigations
  function navigateToPrev() {
    if (state.currentQuestionIndex > 0) {
      // Find previous visible question in filter
      const prevIdx = getSiblingIndexByFilter(state.currentQuestionIndex, -1);
      if (prevIdx !== -1) {
        loadQuestion(prevIdx);
      }
    }
  }

  function navigateToNext() {
    if (state.currentQuestionIndex < TOTAL_QUESTIONS_COUNT - 1) {
      // Find next visible question in filter
      const nextIdx = getSiblingIndexByFilter(state.currentQuestionIndex, 1);
      if (nextIdx !== -1) {
        loadQuestion(nextIdx);
      }
    } else {
      // Last question clicked "Next/Finish" -> open confirmation modal
      openSubmitConfirmation();
    }
  }

  function getSiblingIndexByFilter(currentIndex, direction) {
    const filter = state.currentCategoryFilter;
    let idx = currentIndex + direction;
    
    while (idx >= 0 && idx < TOTAL_QUESTIONS_COUNT) {
      if (filter === 'all' || questions[idx].category === filter) {
        return idx;
      }
      idx += direction;
    }
    return -1; // Not found
  }

  function changeCategoryFilter(category) {
    state.currentCategoryFilter = category;
    
    // Check if the current question belongs to this filter, if not, jump to the first question matching the filter
    if (category !== 'all' && questions[state.currentQuestionIndex].category !== category) {
      const firstMatch = questions.findIndex(q => q.category === category);
      if (firstMatch !== -1) {
        loadQuestion(firstMatch);
      }
    } else {
      // Re-load current question
      loadQuestion(state.currentQuestionIndex);
    }

    // Refresh active tab highlighting
    const tabs = document.querySelectorAll('.category-tabs-bar .tab-btn');
    tabs.forEach(tab => {
      const tabCat = tab.getAttribute('data-category');
      if (tabCat === category) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    });

    // Update palette visibility states (dimming non-filtered categories to help focus)
    updatePaletteFilterStates();
  }

  // ==========================================
  // SIDEBAR NAVIGATION PALETTE GRID
  // ==========================================
  function buildPaletteGrid() {
    questionsPaletteGrid.innerHTML = '';
    
    for (let i = 0; i < TOTAL_QUESTIONS_COUNT; i++) {
      const btn = document.createElement('button');
      btn.className = 'palette-btn';
      btn.textContent = i + 1;
      btn.id = `palette-btn-${i}`;
      
      btn.addEventListener('click', () => {
        // If question doesn't match active filter, auto-switch filter to All to avoid confusing the user
        if (state.currentCategoryFilter !== 'all' && questions[i].category !== state.currentCategoryFilter) {
          changeCategoryFilter('all');
        }
        loadQuestion(i);
      });
      
      questionsPaletteGrid.appendChild(btn);
      updatePaletteButtonState(i);
    }
    
    updatePaletteActiveState();
  }

  function updatePaletteButtonState(index) {
    const btn = document.getElementById(`palette-btn-${index}`);
    if (!btn) return;

    // Reset status classes
    btn.classList.remove('answered', 'flagged', 'skipped');

    if (state.markedForReview[index]) {
      btn.classList.add('flagged');
    } else if (state.userAnswers[index] !== null) {
      btn.classList.add('answered');
    } else if (state.visitedQuestions[index]) {
      btn.classList.add('skipped');
    }
  }

  function updatePaletteActiveState() {
    for (let i = 0; i < TOTAL_QUESTIONS_COUNT; i++) {
      const btn = document.getElementById(`palette-btn-${i}`);
      if (btn) {
        if (i === state.currentQuestionIndex) {
          btn.classList.add('active-question');
        } else {
          btn.classList.remove('active-question');
        }
      }
    }
  }

  function updatePaletteFilterStates() {
    const filter = state.currentCategoryFilter;
    for (let i = 0; i < TOTAL_QUESTIONS_COUNT; i++) {
      const btn = document.getElementById(`palette-btn-${i}`);
      if (btn) {
        if (filter === 'all' || questions[i].category === filter) {
          btn.style.opacity = '1';
          btn.style.pointerEvents = 'auto';
        } else {
          btn.style.opacity = '0.25'; // dim out
        }
      }
    }
  }

  function updateOverallProgress() {
    const answeredCount = state.userAnswers.filter(ans => ans !== null).length;
    const completionPercent = Math.round((answeredCount / TOTAL_QUESTIONS_COUNT) * 100);
    
    completionText.textContent = `${completionPercent}%`;
    completionBar.style.width = `${completionPercent}%`;
  }

  // ==========================================
  // EXAM SUBMISSION MODAL AND CALCULATION
  // ==========================================
  function openSubmitConfirmation() {
    const answeredCount = state.userAnswers.filter(ans => ans !== null).length;
    const flaggedCount = state.markedForReview.filter(flg => flg === true).length;
    const remainingCount = TOTAL_QUESTIONS_COUNT - answeredCount;

    modalAnsweredCount.textContent = `${answeredCount} / 100`;
    modalFlaggedCount.textContent = flaggedCount;
    modalRemainingCount.textContent = remainingCount;

    submitConfirmModal.classList.add('active');
  }

  function closeSubmitConfirmation() {
    submitConfirmModal.classList.remove('active');
  }

  function submitExamForcefully() {
    closeSubmitConfirmation();
    submitExam();
    init(); // will transition to results screen
  }

  function submitExam() {
    if (timerInterval) clearInterval(timerInterval);
    
    state.examSubmitted = true;
    
    // Calculate final metrics
    let correctCount = 0;
    let incorrectCount = 0;
    let skippedCount = 0;
    
    // Generate category stats dynamically based on testType
    let categoryStats = {};
    if (state.testType === 'CS') {
      categoryStats = {
        "Verbal Ability": { correct: 0, total: 30 },
        "Quantitative Reasoning": { correct: 0, total: 15 },
        "Analytical Reasoning": { correct: 0, total: 15 },
        "Physics": { correct: 0, total: 10 },
        "Maths": { correct: 0, total: 30 }
      };
    } else {
      categoryStats = {
        "Verbal Ability": { correct: 0, total: 50 },
        "Quantitative Reasoning": { correct: 0, total: 15 },
        "Analytical Reasoning": { correct: 0, total: 15 },
        "General Knowledge": { correct: 0, total: 20 }
      };
    }

    const reviewQuestions = [];

    questions.forEach((q, idx) => {
      const selected = state.userAnswers[idx];
      const isCorrect = (selected === q.answer);
      const isSkipped = (selected === null);

      if (isSkipped) {
        skippedCount++;
      } else if (isCorrect) {
        correctCount++;
        if (categoryStats[q.category]) {
          categoryStats[q.category].correct++;
        }
      } else {
        incorrectCount++;
      }

      reviewQuestions.push({
        id: q.id,
        category: q.category,
        question: q.question,
        options: q.options,
        correctAnswerIdx: q.answer,
        userAnswerIdx: selected,
        isCorrect: isCorrect,
        isSkipped: isSkipped,
        explanation: q.explanation
      });
    });

    const timeSpentSeconds = TOTAL_TIME_ALLOWED - state.timeLeft;
    const formattedTimeSpent = formatTime(timeSpentSeconds);

    const result = {
      candidateName: state.candidateName,
      testType: state.testType,
      date: new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }),
      totalScore: correctCount,
      percentage: Math.round((correctCount / TOTAL_QUESTIONS_COUNT) * 100),
      correct: correctCount,
      incorrect: incorrectCount,
      skipped: skippedCount,
      timeTaken: formattedTimeSpent,
      categoryStats: categoryStats,
      reviewList: reviewQuestions
    };

    // Store in local storage as final result and clear state
    localStorage.setItem('prepMasterResult', JSON.stringify(result));
    localStorage.removeItem('prepMasterState');

    // Send to Google Sheets if configured
    submitToGoogleSheets(result);
  }

  function submitToGoogleSheets(result) {
    if (!GOOGLE_SHEET_URL) {
      console.log("Google Sheets URL not configured. Skipping automatic results submission.");
      return;
    }

    const payload = {
      timestamp: new Date().toLocaleString(),
      candidateName: result.candidateName,
      testType: result.testType,
      score: result.totalScore,
      percentage: result.percentage,
      correct: result.correct,
      incorrect: result.incorrect,
      skipped: result.skipped,
      timeTaken: result.timeTaken
    };

    fetch(GOOGLE_SHEET_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    })
    .then(() => console.log('Results successfully pushed to Google Sheets.'))
    .catch(err => console.error('Failed to submit results to Google Sheets:', err));
  }

  function formatTime(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  // ==========================================
  // RESULTS SCREEN RENDER
  // ==========================================
  function renderResultsScreen(result) {
    resCandidateName.textContent = result.candidateName;
    resDate.textContent = result.date;
    finalScoreValue.textContent = result.totalScore;
    finalPercentageBadge.textContent = `${result.percentage}%`;
    
    // Status text & theme adjusting
    if (result.percentage >= 50) {
      scoreGreeting.textContent = "Congratulations! You Passed.";
      scoreIcon.className = "fa-solid fa-trophy";
      scoreIcon.style.color = "var(--color-warning)";
    } else {
      scoreGreeting.textContent = "Keep Learning! Try Again.";
      scoreIcon.className = "fa-solid fa-circle-exclamation";
      scoreIcon.style.color = "var(--color-danger)";
    }

    metricCorrect.textContent = result.correct;
    metricIncorrect.textContent = result.incorrect;
    metricUnanswered.textContent = result.skipped;
    metricTimeTaken.textContent = result.timeTaken;

    // Set Subject progress bars dynamically
    const subjectPerformanceGrid = document.getElementById('subject-performance-grid');
    if (subjectPerformanceGrid) {
      subjectPerformanceGrid.innerHTML = '';
      
      const stats = result.categoryStats;
      Object.keys(stats).forEach(cat => {
        const catStats = stats[cat];
        const pct = Math.round((catStats.correct / catStats.total) * 100);
        
        let catClass = 'verbal';
        if (cat === 'Quantitative Reasoning') catClass = 'quant';
        else if (cat === 'Analytical Reasoning') catClass = 'analytical';
        else if (cat === 'General Knowledge') catClass = 'gk';
        else if (cat === 'Physics') catClass = 'physics';
        else if (cat === 'Maths') catClass = 'maths';

        const row = document.createElement('div');
        row.className = 'subject-progress-row';
        row.innerHTML = `
          <div class="subject-header-info">
            <span class="subject-name"><span class="dot ${catClass}"></span> ${cat}</span>
            <span class="subject-stats">${catStats.correct}/${catStats.total} (${pct}%)</span>
          </div>
          <div class="subject-bar-track">
            <div class="subject-bar-fill ${catClass}" style="width: ${pct}%;"></div>
          </div>
        `;
        subjectPerformanceGrid.appendChild(row);
      });
    }

    // Save review list globally to filter it dynamically
    window.currentReviewList = result.reviewList;

    // Render detailed questions list (default all)
    renderReviewList('all');
  }

  function renderReviewList(filter) {
    reviewQuestionsList.innerHTML = '';
    
    if (!window.currentReviewList) return;

    window.currentReviewList.forEach((q, index) => {
      // Filtering logic
      if (filter === 'correct' && !q.isCorrect) return;
      if (filter === 'incorrect' && (q.isCorrect || q.isSkipped)) return;
      if (filter === 'skipped' && !q.isSkipped) return;

      const card = document.createElement('div');
      
      let statusClass = 'skipped-card';
      let statusText = 'Skipped / Unanswered';
      
      if (!q.isSkipped) {
        if (q.isCorrect) {
          statusClass = 'correct-card';
          statusText = 'Correct';
        } else {
          statusClass = 'incorrect-card';
          statusText = 'Incorrect';
        }
      }

      card.className = `review-card ${statusClass}`;
      
      // Options list
      let optionsHTML = '';
      q.options.forEach((opt, optIdx) => {
        const optionLetter = String.fromCharCode(65 + optIdx);
        let optionClass = '';
        let iconHTML = '';

        if (optIdx === q.correctAnswerIdx) {
          optionClass = 'correct-choice';
          iconHTML = '<i class="fa-solid fa-circle-check"></i>';
        } else if (optIdx === q.userAnswerIdx && !q.isCorrect) {
          optionClass = 'user-selected';
          iconHTML = '<i class="fa-solid fa-circle-xmark"></i>';
        }

        optionsHTML += `
          <div class="review-option ${optionClass}">
            <span class="option-marker">${optionLetter}</span>
            <span class="option-text">${opt}</span>
            <span style="margin-left:auto;">${iconHTML}</span>
          </div>
        `;
      });

      card.innerHTML = `
        <div class="review-card-header">
          <span>Question ${index + 1} &bull; ${q.category}</span>
          <span class="status-indicator-badge">${statusText}</span>
        </div>
        <p class="review-q-text">${formatQuestionText(q.question)}</p>
        <div class="review-options-stack">
          ${optionsHTML}
        </div>
        <div class="review-explanation-box">
          <strong>Explanation:</strong>
          ${q.explanation}
        </div>
      `;
      
      reviewQuestionsList.appendChild(card);
    });
  }

  function restartExam() {
    if (confirm("Are you sure you want to take the exam again? This will clear your current score.")) {
      localStorage.removeItem('prepMasterResult');
      localStorage.removeItem('prepMasterState');
      
      // Reset state variables
      state = {
        candidateName: '',
        testType: 'BBA',
        currentQuestionIndex: 0,
        userAnswers: Array(100).fill(null),
        markedForReview: Array(100).fill(false),
        visitedQuestions: Array(100).fill(false),
        timeLeft: 7200,
        examStarted: false,
        examSubmitted: false,
        currentCategoryFilter: 'all',
        startTime: 0
      };

      // Reset review UI
      reviewPanel.classList.remove('review-panel-active');
      reviewFilterBtns.forEach(b => b.classList.remove('active'));
      document.querySelector('.review-filter-btn[data-filter="all"]').classList.add('active');

      // Go to home screen
      showScreen(welcomeScreen);
      usernameInput.value = '';
      
      // Reset cards active state
      selectedTestType = 'BBA';
      if (cardBba && cardCs) {
        cardBba.classList.add('active');
        cardCs.classList.remove('active');
      }
      updateWelcomeScreenWeightage('BBA');

      setTimeout(() => usernameInput.focus(), 100);
    }
  }

  // ==========================================
  // RESPONSIVE AND MISC
  // ==========================================
  function handleResponsiveLayout() {
    if (window.innerWidth <= 1024) {
      examWorkspace.classList.remove('collapsed');
      toggleSidebarBtn.style.display = 'none';
    } else {
      toggleSidebarBtn.style.display = 'flex';
    }
  }
});
