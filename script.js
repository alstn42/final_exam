// Lightbox
function openLightbox(src) {
    const lb = document.getElementById('lightbox');
    document.getElementById('lightbox-img').src = src;
    lb.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}
function closeLightbox() {
    document.getElementById('lightbox').style.display = 'none';
    document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

// Initialize Icons
lucide.createIcons();

// Tab Navigation Logic
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('.section');

function switchTab(targetId) {
    // Hide all sections
    sections.forEach(section => {
        section.style.display = 'none';
        section.classList.remove('active-section');
    });
    
    // Remove active class from all links
    navLinks.forEach(link => link.style.color = 'var(--text-primary)');
    
    // Show target section
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
        targetSection.style.display = 'flex';
        targetSection.classList.add('active-section');
        
        // Highlight active link
        const activeLink = document.querySelector(`.nav-links a[href="${targetId}"]`);
        if (activeLink) {
            activeLink.style.color = 'var(--orange-accent)';
        }
    }
}

navLinks.forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        history.pushState(null, null, targetId);
        switchTab(targetId);
        window.scrollTo(0, 0); // Reset scroll position to top
    });
});

document.querySelector('.logo').addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    history.pushState(null, null, targetId);
    switchTab(targetId);
    window.scrollTo(0, 0);
});

// Initialize first tab based on URL hash or default to #home
const initialTab = window.location.hash || '#home';
switchTab(initialTab);

// Section 1: Hero Interactions
const genAiBtn = document.getElementById('genAiBtn');
const phyAiBtn = document.getElementById('phyAiBtn');
const genAiVisual = document.getElementById('genAiVisual');
const phyAiVisual = document.getElementById('phyAiVisual');

genAiBtn.addEventListener('click', () => {
    genAiVisual.innerHTML = `
        <div style="text-align: center; color: var(--blue-main);">
            <i data-lucide="sparkles" style="width: 48px; height: 48px; animation: pulse 2s infinite;"></i>
            <p style="margin-top: 10px;">픽셀 렌더링 중...</p>
            <p style="font-size: 0.8rem; color: #aaa;">(가상의 플라스틱 병 생성)</p>
        </div>
    `;
    lucide.createIcons();
    
    setTimeout(() => {
        genAiVisual.innerHTML = `
            <div style="text-align: center; color: #00FF00; height: 100%; display: flex; flex-direction: column; justify-content: center; align-items: center;">
                <img src="assets/gen_bottle_1781601407389.png" style="height: 110px; border-radius: 8px; box-shadow: 0 0 15px rgba(0,255,0,0.5); object-fit: cover;" alt="생성된 병 이미지">
                <p style="margin-top: 10px; font-weight: bold;">렌더링 완료!</p>
                <p style="font-size: 0.8rem; color: #ddd;">(화면 속 완벽한 플라스틱 병 이미지)</p>
            </div>
        `;
    }, 2000);
});

phyAiBtn.addEventListener('click', () => {
    phyAiVisual.innerHTML = `
        <div style="text-align: center; color: var(--orange-accent);">
            <i data-lucide="grab" style="width: 48px; height: 48px; animation: float 1s infinite;"></i>
            <p style="margin-top: 10px;">로봇 팔 가동 중...</p>
            <p style="font-size: 0.8rem; color: #aaa;">(실제 플라스틱 병 집기 및 분리수거)</p>
        </div>
    `;
    lucide.createIcons();
    
    setTimeout(() => {
        phyAiVisual.innerHTML = `
            <div style="text-align: center; color: #00FF00; height: 100%; display: flex; flex-direction: column; justify-content: center; align-items: center;">
                <img src="assets/phy_bottle_1781601455640.png" style="height: 110px; border-radius: 8px; box-shadow: 0 0 15px rgba(0,255,0,0.5); object-fit: cover;" alt="실제 병 재활용">
                <p style="margin-top: 10px; font-weight: bold;">임무 완수!</p>
                <p style="font-size: 0.8rem; color: #ddd;">(실제 환경 속 플라스틱 재활용 성공)</p>
            </div>
        `;
    }, 2000);
});


// Section 2: Anatomy Interactions
const nodes = document.querySelectorAll('.node');
const infoPanels = document.querySelectorAll('.info-panel');

nodes.forEach(node => {
    node.addEventListener('mouseenter', () => {
        // Hide all panels
        infoPanels.forEach(panel => panel.classList.remove('active'));
        // Show target panel
        const targetId = node.getAttribute('data-target');
        document.getElementById(targetId).classList.add('active');
    });
});


// Section 3: Challenge Interactions
const errorBtns = document.querySelectorAll('.error-btn');
const robotAvatar = document.getElementById('robot-avatar');
const simMessage = document.getElementById('sim-message');

errorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Reset classes
        robotAvatar.className = 'robot-avatar';
        
        const errorType = btn.getAttribute('data-error');
        
        setTimeout(() => {
            if (errorType === 'data') {
                robotAvatar.classList.add('fail-data');
                simMessage.innerText = "경고: 텍스트와 달리 물리 데이터 부족! (깡통 소리 발생)";
                simMessage.style.color = "#FF3333";
            } else if (errorType === 'sim2real') {
                robotAvatar.classList.add('fail-sim2real');
                simMessage.innerText = "물리적 환각 발생: 가상과 현실의 격차로 균형 상실!";
                simMessage.style.color = "#FF3333";
            } else if (errorType === 'latency') {
                robotAvatar.classList.add('fail-latency');
                simMessage.innerText = "연산 지연: 무거운 AI 모델로 인해 실시간 대처 실패!";
                simMessage.style.color = "#FF3333";
            }
        }, 50);
    });
});


// Section 4: Breakthrough Interactions
const keyCards = document.querySelectorAll('.key-card');
const statusDot = document.querySelector('.status-dot');
const statusText = document.querySelector('.status-text');
const repairedRobot = document.getElementById('repaired-robot');

let activatedKeys = 0;

keyCards.forEach(card => {
    const activateBtn = card.querySelector('.activate-btn');
    
    activateBtn.addEventListener('click', () => {
        if (!card.classList.contains('activated')) {
            card.classList.add('activated');
            activateBtn.innerText = "활성화됨";
            activatedKeys++;
            
            checkRepairs();
        }
    });
});

function checkRepairs() {
    if (activatedKeys > 0 && activatedKeys < 4) {
        statusText.innerText = `시스템 복구 중... (${activatedKeys}/4 완료)`;
        statusText.style.color = "var(--orange-accent)";
        statusDot.style.background = "var(--orange-accent)";
    } else if (activatedKeys === 4) {
        statusText.innerText = "모든 마스터 키 활성화 완료! 물리 기반 AI 복구 성공.";
        statusText.style.color = "#00FF00";
        statusDot.classList.add('active');
        
        setTimeout(() => {
            repairedRobot.classList.remove('hidden');
        }, 500);
    }
}

// Inner Sub-Tab Logic (Challenge merged section)
function switchInnerTab(tab) {
    document.getElementById('inner-wall').style.display = tab === 'wall' ? 'block' : 'none';
    document.getElementById('inner-key').style.display  = tab === 'key'  ? 'block' : 'none';
    document.getElementById('tab-wall').classList.toggle('active', tab === 'wall');
    document.getElementById('tab-key').classList.toggle('active', tab === 'key');
}

// Theme Toggle Logic
const themeToggle = document.getElementById('themeToggle');

// Restore saved theme on load
let isLightMode = localStorage.getItem('theme') === 'light';
if (isLightMode) {
    document.documentElement.setAttribute('data-theme', 'light');
    themeToggle.innerHTML = '<i data-lucide="moon"></i>';
    lucide.createIcons();
}

themeToggle.addEventListener('click', () => {
    isLightMode = !isLightMode;
    if (isLightMode) {
        document.documentElement.setAttribute('data-theme', 'light');
        themeToggle.innerHTML = '<i data-lucide="moon"></i>';
        localStorage.setItem('theme', 'light');
    } else {
        document.documentElement.removeAttribute('data-theme');
        themeToggle.innerHTML = '<i data-lucide="sun"></i>';
        localStorage.setItem('theme', 'dark');
    }
    lucide.createIcons();
});


// Quiz Logic
let quizScore = 0;

function showQuizResult() {
    // Hide all quiz cards and result screen toggle
    document.getElementById('quiz-result').style.display = 'block';
    const isPerfect = quizScore === 3;
    document.getElementById('result-icon').textContent = isPerfect ? '🏆' : '📝';
    document.getElementById('result-title').textContent = isPerfect
        ? '완벽합니다! 마스터 연구원 인증 획득!'
        : `${quizScore}문제 정답! 조금 더 공부해볼까요?`;
    document.getElementById('result-score').textContent = `3문제 중 ${quizScore}문제 정답`;

    const certBtn = document.getElementById('cert-btn');
    certBtn.style.display = isPerfect ? 'inline-flex' : 'none';

    // Save completion state to localStorage
    localStorage.setItem('quizCompleted', 'true');
    localStorage.setItem('quizScore', quizScore);
}

function checkQuiz(questionNumber, btnElement) {
    const isCorrect = btnElement.getAttribute('data-correct') === 'true';
    if (isCorrect) quizScore++;

    // Color code buttons
    const allBtns = btnElement.parentElement.querySelectorAll('.quiz-btn');
    allBtns.forEach(b => {
        b.disabled = true;
        b.style.pointerEvents = 'none';
        if (b.getAttribute('data-correct') === 'true') {
            b.style.borderColor = '#00FF00';
            b.style.color = '#00FF00';
            b.style.background = 'rgba(0, 255, 0, 0.1)';
        }
    });

    if (!isCorrect) {
        btnElement.style.borderColor = 'red';
        btnElement.style.color = 'red';
        btnElement.style.background = 'rgba(255, 0, 0, 0.1)';
    }

    // Show explanation
    document.getElementById('feedback-' + questionNumber).style.display = 'block';
}

function nextQuiz(questionNumber) {
    document.getElementById('q' + questionNumber).style.display = 'none';
    if (questionNumber < 3) {
        document.getElementById('q' + (questionNumber + 1)).style.display = 'block';
    } else {
        showQuizResult();
    }
}

function retryQuiz() {
    // Clear saved state
    localStorage.removeItem('quizCompleted');
    localStorage.removeItem('quizScore');
    quizScore = 0;

    document.getElementById('certificate-modal').style.display = 'none';
    document.getElementById('quiz-result').style.display = 'none';

    for (let i = 1; i <= 3; i++) {
        document.getElementById('feedback-' + i).style.display = 'none';
        const btns = document.getElementById('q' + i).querySelectorAll('.quiz-btn');
        btns.forEach(b => {
            b.style.borderColor = '';
            b.style.background = '';
            b.style.color = '';
            b.disabled = false;
            b.style.pointerEvents = 'auto';
        });
    }
    document.getElementById('q1').style.display = 'block';
    document.getElementById('q2').style.display = 'none';
    document.getElementById('q3').style.display = 'none';
}

// Restore quiz completion state on load
(function restoreQuizState() {
    if (localStorage.getItem('quizCompleted') === 'true') {
        const savedScore = parseInt(localStorage.getItem('quizScore')) || 0;
        quizScore = savedScore;
        // Hide all quiz cards
        document.getElementById('q1').style.display = 'none';
        document.getElementById('q2').style.display = 'none';
        document.getElementById('q3').style.display = 'none';
        showQuizResult();
    }
})();

