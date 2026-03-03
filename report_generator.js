export function renderResult(archetype, rawScores, petImage) {
    const container = document.getElementById('capture-area');
    const displayImg = petImage || archetype.img;
    
    container.innerHTML = `
        <div class="relative w-full aspect-[4/5] overflow-hidden bg-slate-200">
            <img src="${displayImg}" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-gradient-to-t from-cream via-transparent to-black/30"></div>
            <div class="absolute top-6 left-6">
                <div class="bg-white/95 backdrop-blur px-3 py-1 rounded-full shadow-sm">
                    <span class="text-[10px] font-black tracking-widest text-deep-blue uppercase italic">Pet Psychology Insight</span>
                </div>
            </div>
        </div>
        
        <div class="px-6 -mt-20 relative z-10">
            <!-- Main Archetype Card -->
            <div class="glass-card p-6 shadow-clay mb-6 bg-white border-b-4 border-sun-yellow">
                <div class="flex items-end justify-between mb-4">
                    <div>
                        <h1 class="text-5xl font-black text-deep-blue mb-1">${archetype.name}</h1>
                        <div class="flex items-center gap-2">
                            <span class="text-sun-yellow font-black italic tracking-wider text-lg uppercase">${archetype.en}</span>
                            <span class="h-0.5 w-8 bg-slate-100"></span>
                        </div>
                    </div>
                    <div class="text-right">
                        <p class="text-[9px] text-slate-400 font-bold uppercase tracking-tighter">Match Factor</p>
                        <p class="text-3xl font-black text-deep-blue">98.5%</p>
                    </div>
                </div>
                
                <div class="flex flex-wrap gap-2 mb-6">
                    ${archetype.tags.map(t => `<span class="tag bg-deep-blue/5 text-deep-blue border border-deep-blue/10">#${t}</span>`).join('')}
                </div>
                
                <div class="bg-slate-50 p-5 rounded-2xl relative">
                    <i data-lucide="quote" class="absolute top-2 left-2 w-4 h-4 text-sun-yellow/40"></i>
                    <p class="text-slate-600 leading-relaxed text-sm font-medium pl-4 italic">“${archetype.desc}”</p>
                </div>
            </div>

            <!-- Analysis Grid -->
            <div class="grid grid-cols-2 gap-4 mb-6">
                <div class="glass-card p-4 flex flex-col items-center justify-center bg-white">
                    <canvas id="radarChart" class="w-full h-32"></canvas>
                    <span class="text-[9px] font-bold text-slate-400 mt-2 uppercase tracking-widest">维度分析图谱</span>
                </div>
                <div class="glass-card p-5 bg-white flex flex-col justify-between border-l-4 border-soft-pink">
                    <div>
                        <h4 class="text-xs font-black text-deep-blue mb-2 flex items-center gap-1">
                            <i data-lucide="sparkles" class="w-3 h-3 text-sun-yellow"></i> 成长建议
                        </h4>
                        <p class="text-[11px] text-slate-500 leading-snug font-medium">${archetype.tips}</p>
                    </div>
                    <div class="mt-4 pt-3 border-t border-slate-100">
                        <h4 class="text-[10px] font-bold text-slate-400 uppercase mb-1">爱的寄语</h4>
                        <p class="text-[11px] text-deep-blue italic font-bold">“${archetype.quote}”</p>
                    </div>
                </div>
            </div>

            <!-- Deep Psychological Report -->
            <div class="glass-card p-6 mb-8 bg-white/70 backdrop-blur-sm border-t-2 border-slate-50">
                <h3 class="font-black text-deep-blue mb-5 flex items-center gap-2 text-sm uppercase tracking-wider">
                    <span class="w-1.5 h-4 bg-sun-yellow rounded-full"></span> 深度心理行为解析
                </h3>
                <div class="space-y-6">
                    <section class="border-l-2 border-slate-100 pl-4">
                        <h5 class="font-bold text-deep-blue text-xs mb-1 flex items-center gap-2">
                            社交倾向（Extraversion）
                        </h5>
                        <p class="text-xs text-slate-500 leading-relaxed">该原型表现出极强的 ${archetype.tags[0]} 性。它在陌生环境中的探索阈值较高，不仅能识别主人的情绪微表情，还能通过特定的肢体语言建立“社交壁垒”或“欢迎通道”。</p>
                    </section>
                    <section class="border-l-2 border-slate-100 pl-4">
                        <h5 class="font-bold text-deep-blue text-xs mb-1 flex items-center gap-2">
                            依恋模式（Attachment）
                        </h5>
                        <p class="text-xs text-slate-500 leading-relaxed">基于其得分，它与你建立了“高信任安全依恋”。即便在它表现独立时，内心深处也将你视为唯一的避风港。建议保持日常的互动仪式（如特定的梳毛或游戏时间）。</p>
                    </section>
                </div>
            </div>

            <!-- Share Footer -->
            <div class="flex items-center justify-between py-10 border-t-2 border-dashed border-slate-200 mt-4 px-2">
                <div class="flex items-center gap-3">
                    <div class="w-12 h-12 bg-deep-blue rounded-2xl flex items-center justify-center text-white shadow-lg">
                        <i data-lucide="paw-print" class="w-6 h-6"></i>
                    </div>
                    <div>
                        <p class="text-xs font-black text-deep-blue uppercase tracking-tighter">Pet Archetype</p>
                        <p class="text-[9px] text-slate-400 font-bold tracking-[0.2em]">BY PSYCHOLOGY LAB</p>
                    </div>
                </div>
                <div class="text-right">
                    <p class="text-[9px] font-bold text-slate-400 mb-2 uppercase italic">Scan to test yours</p>
                    <div class="inline-block p-1 bg-white border border-slate-100 rounded-lg shadow-sm">
                        <i data-lucide="qr-code" class="w-10 h-10 text-deep-blue"></i>
                    </div>
                </div>
            </div>
        </div>
    `;

    lucide.createIcons();
    initChart(rawScores);
}

function initChart(scores) {
    const ctx = document.getElementById('radarChart').getContext('2d');
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['社交', '情绪', '依附'],
            datasets: [{
                data: [scores.S, scores.V, scores.A],
                backgroundColor: 'rgba(255, 210, 125, 0.4)',
                borderColor: '#FFD27D',
                borderWidth: 3,
                pointRadius: 4,
                pointBackgroundColor: '#fff',
                pointBorderColor: '#FFD27D',
                pointBorderWidth: 2
            }]
        },
        options: {
            scales: {
                r: {
                    min: 0,
                    max: 4,
                    ticks: { display: false },
                    grid: { color: 'rgba(0,0,0,0.03)' },
                    angleLines: { color: 'rgba(0,0,0,0.03)' },
                    pointLabels: {
                        font: { size: 10, weight: 'bold' },
                        color: '#4E598C'
                    }
                }
            },
            plugins: { legend: { display: false } }
        }
    });
}
