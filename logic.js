import { questions, archetypes } from './data.js';
import { renderResult } from './report_generator.js';

let currentQuestion = 0;
let scores = { S: 0, V: 0, A: 0 };
let uploadedPetImage = null;

document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    initApp();
});

function initApp() {
    const startBtn = document.getElementById('start-btn');
    const petUpload = document.getElementById('pet-upload');
    const petPreview = document.getElementById('pet-preview');
    const exportBtn = document.getElementById('export-btn');
    const closeExport = document.getElementById('close-export');

    startBtn.addEventListener('click', startQuiz);
    
    petUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                uploadedPetImage = event.target.result;
                petPreview.src = uploadedPetImage;
            };
            reader.readAsDataURL(file);
        }
    });

    exportBtn.addEventListener('click', exportToImage);
    closeExport.addEventListener('click', () => {
        document.getElementById('export-overlay').classList.add('hidden');
    });
}

function startQuiz() {
    switchSection('landing', 'quiz');
    showQuestion();
}

function showQuestion() {
    const question = questions[currentQuestion];
    const container = document.getElementById('question-container');
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    
    document.getElementById('progress-bar').style.width = `${progress}%`;
    document.getElementById('progress-text').innerText = `${currentQuestion + 1} / ${questions.length}`;

    container.innerHTML = `
        <div class="question-card">
            <h2 class="text-2xl font-bold mb-8 text-slate-700 leading-tight">${question.text}</h2>
            <div class="options-list">
                ${question.options.map((opt, idx) => `
                    <div class="quiz-option" onclick="handleSelect('${opt.dim}', ${opt.val})">
                        <div class="flex items-center gap-4">
                            <span class="w-8 h-8 rounded-full bg-cream border-2 border-slate-100 flex items-center justify-center text-sm font-bold">${String.fromCharCode(65 + idx)}</span>
                            <span class="text-slate-600 font-medium">${opt.text}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    gsap.from(".question-card", { opacity: 0, y: 20, duration: 0.5 });
}

window.handleSelect = (dim, val) => {
    scores[dim] += val;
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        gsap.to(".question-card", { opacity: 0, x: -20, duration: 0.3, onComplete: showQuestion });
    } else {
        processResult();
    }
};

function processResult() {
    switchSection('quiz', 'transition');
    const texts = ["解析胡须的颤动...", "读取它的梦境信号...", "计算爱的引力场..."];
    let i = 0;
    const interval = setInterval(() => {
        document.getElementById('loading-text').innerText = texts[i % texts.length];
        i++;
    }, 1200);

    setTimeout(() => {
        clearInterval(interval);
        generateFinalReport();
    }, 3600);
}

function generateFinalReport() {
    const sBit = scores.S >= 3 ? "1" : "0";
    const vBit = scores.V >= 3 ? "1" : "0";
    const aBit = scores.A >= 3 ? "1" : "0";
    const archetypeKey = `${sBit}${vBit}${aBit}`;
    const result = archetypes[archetypeKey];
    
    renderResult(result, scores, uploadedPetImage);
    switchSection('transition', 'result');
}

async function exportToImage() {
    const btn = document.getElementById('export-btn');
    const captureArea = document.getElementById('capture-area');
    const overlay = document.getElementById('export-overlay');
    const container = document.getElementById('export-image-container');

    btn.innerHTML = '<i class="animate-spin" data-lucide="loader-2"></i> 正在生成高清海报...';
    lucide.createIcons();

    try {

        document.getElementById('result-scroll-area').scrollTop = 0;
        
        const canvas = await html2canvas(captureArea, {
            useCORS: true,
            scale: 2, // Retinal display quality
            backgroundColor: '#F9F5F0',
            windowWidth: captureArea.scrollWidth,
            windowHeight: captureArea.scrollHeight
        });

        const img = new Image();
        img.src = canvas.toDataURL('image/png');
        img.className = 'w-full h-auto';
        
        container.innerHTML = '';
        container.appendChild(img);
        overlay.classList.remove('hidden');
    } catch (err) {
        console.error("Export failed:", err);
        alert("海报生成失败，请截图保存");
    } finally {
        btn.innerHTML = '<i data-lucide="download"></i> 保存高清报告到相册';
        lucide.createIcons();
    }
}

function switchSection(fromId, toId) {
    document.getElementById(fromId).classList.add('hidden');
    document.getElementById(toId).classList.remove('hidden');
    gsap.from(`#${toId}`, { opacity: 0, duration: 0.6 });
}
