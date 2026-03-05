// ===== DONNÉES DES BOISSONS =====
const DRINKS = [
    { id: 'beer', emoji: '\u{1F37A}', name: 'Bi\u00e8re', degree: 5, volume: 25, category: 'bi\u00e8re' },
    { id: 'beer-strong', emoji: '\u{1F37B}', name: 'Bi\u00e8re forte', degree: 8, volume: 25, category: 'bi\u00e8re' },
    { id: 'wine-red', emoji: '\u{1F377}', name: 'Vin rouge', degree: 13, volume: 15, category: 'vin' },
    { id: 'wine-white', emoji: '\u{1F37E}', name: 'Vin blanc', degree: 12, volume: 15, category: 'vin' },
    { id: 'rose', emoji: '\u{1F339}', name: 'Ros\u00e9', degree: 12.5, volume: 15, category: 'vin' },
    { id: 'champagne', emoji: '\u{1F942}', name: 'Champagne', degree: 12, volume: 12.5, category: 'vin' },
    { id: 'whisky', emoji: '\u{1F943}', name: 'Whisky', degree: 40, volume: 4, category: 'spirit' },
    { id: 'vodka', emoji: '\u{1FAD7}', name: 'Vodka', degree: 40, volume: 4, category: 'spirit' },
    { id: 'rum', emoji: '\u{1F3DD}\uFE0F', name: 'Rhum', degree: 40, volume: 4, category: 'spirit' },
    { id: 'gin', emoji: '\u{1F378}', name: 'Gin tonic', degree: 40, volume: 4, category: 'spirit' },
    { id: 'pastis', emoji: '\u2600\uFE0F', name: 'Pastis', degree: 45, volume: 2.5, category: 'spirit' },
    { id: 'cocktail', emoji: '\u{1F379}', name: 'Cocktail', degree: 15, volume: 20, category: 'cocktail' },
    { id: 'shot', emoji: '\u{1F525}', name: 'Shot', degree: 40, volume: 3, category: 'spirit' },
    { id: 'cidre', emoji: '\u{1F34E}', name: 'Cidre', degree: 5, volume: 25, category: 'bi\u00e8re' },
    { id: 'custom', emoji: '\u270F\uFE0F', name: 'Autre...', degree: 0, volume: 0, category: 'custom' },
];

// ===== SYMPTÔMES PAR NIVEAU =====
const SYMPTOMS = [
    {
        minBAC: 0, maxBAC: 0.09,
        level: 0,
        status: 'Sobre',
        statusColor: '#4ade80',
        symptoms: [
            { emoji: '\u{1F60A}', text: 'Sobre et en pleine forme !' }
        ]
    },
    {
        minBAC: 0.10, maxBAC: 0.29,
        level: 1,
        status: 'L\u00e9g\u00e8rement d\u00e9tendu',
        statusColor: '#4ade80',
        symptoms: [
            { emoji: '\u{1F60C}', text: 'L\u00e9g\u00e8re sensation de d\u00e9tente' },
            { emoji: '\u{1F5E3}\uFE0F', text: 'Plus bavard et sociable' },
            { emoji: '\u{1F60F}', text: 'L\u00e9g\u00e8re euphorie' },
            { emoji: '\u{1F493}', text: 'Rythme cardiaque l\u00e9g\u00e8rement acc\u00e9l\u00e9r\u00e9' },
        ]
    },
    {
        minBAC: 0.30, maxBAC: 0.49,
        level: 2,
        status: '\u00C9m\u00e9ch\u00e9',
        statusColor: '#facc15',
        symptoms: [
            { emoji: '\u{1F973}', text: 'Euphorie marquée, bonne humeur' },
            { emoji: '\u{1F92A}', text: 'D\u00e9sinhibition \u2013 tu oses plus' },
            { emoji: '\u{1F9D0}', text: 'Jugement l\u00e9g\u00e8rement alt\u00e9r\u00e9' },
            { emoji: '\u270B', text: 'Coordination motrice fine diminu\u00e9e' },
            { emoji: '\u{1F321}\uFE0F', text: 'Sensation de chaleur' },
        ]
    },
    {
        minBAC: 0.50, maxBAC: 0.79,
        level: 3,
        status: 'En zone orange',
        statusColor: '#f97316',
        symptoms: [
            { emoji: '\u26A0\uFE0F', text: 'INTERDIT de conduire (limite l\u00e9gale 0.5 g/L)' },
            { emoji: '\u{1F441}\uFE0F', text: 'Champ visuel r\u00e9duit (effet tunnel)' },
            { emoji: '\u{1F422}', text: 'Temps de r\u00e9action allong\u00e9' },
            { emoji: '\u{1F3AF}', text: 'Mauvaise estimation des distances' },
            { emoji: '\u{1F4A4}', text: 'Effet s\u00e9datif : vigilance en baisse' },
            { emoji: '\u{1F3A4}', text: 'Tu parles plus fort et tu gesticules' },
            { emoji: '\u{1F6A8}', text: 'Risque d\'accident x6' },
        ]
    },
    {
        minBAC: 0.80, maxBAC: 1.49,
        level: 4,
        status: '\u00C9bri\u00e9t\u00e9',
        statusColor: '#ef4444',
        symptoms: [
            { emoji: '\u{1F6A8}', text: 'Seuil d\u00e9lictuel : sanctions p\u00e9nales' },
            { emoji: '\u{1F974}', text: '\u00C9tat d\'\u00e9bri\u00e9t\u00e9 \u00e9vident pour l\'entourage' },
            { emoji: '\u{1F4AB}', text: 'Vision floue et troubles de la vue' },
            { emoji: '\u{1F5E3}\uFE0F', text: '\u00C9locution difficile, discours confus' },
            { emoji: '\u{1F6B6}', text: 'D\u00e9marche instable et d\u00e9s\u00e9quilibr\u00e9e' },
            { emoji: '\u{1F9E0}', text: 'M\u00e9moire perturb\u00e9e' },
            { emoji: '\u{1F440}', text: 'Nystagmus (yeux qui bougent tout seuls)' },
        ]
    },
    {
        minBAC: 1.50, maxBAC: 2.49,
        level: 5,
        status: 'Danger !',
        statusColor: '#991b1b',
        symptoms: [
            { emoji: '\u{1F198}', text: 'NE RESTE PAS SEUL \u2013 Fais-toi aider !' },
            { emoji: '\u{1F635}', text: 'Confusion et d\u00e9sorientation' },
            { emoji: '\u{1F92E}', text: 'Naus\u00e9es et vomissements' },
            { emoji: '\u{1F6B7}', text: 'Incapable de marcher sans aide' },
            { emoji: '\u{1F4A5}', text: 'Trous de m\u00e9moire (blackouts)' },
            { emoji: '\u{1F9CA}', text: 'Perception de la douleur alt\u00e9r\u00e9e' },
            { emoji: '\u26A0\uFE0F', text: 'Risque d\'accident x40' },
        ]
    },
    {
        minBAC: 2.50, maxBAC: 100,
        level: 6,
        status: 'URGENCE VITALE',
        statusColor: '#450a0a',
        symptoms: [
            { emoji: '\u{1F6D1}', text: 'APPELLE LE 15 (SAMU) IMME\u0301DIATEMENT' },
            { emoji: '\u{1F4A0}', text: 'Perte de conscience possible' },
            { emoji: '\u{1FAC1}', text: 'Respiration irr\u00e9guli\u00e8re / d\u00e9pression respiratoire' },
            { emoji: '\u{1F9CA}', text: 'Hypothermie' },
            { emoji: '\u2764\uFE0F\u200D\u{1FA79}', text: 'Coma \u00e9thylique' },
            { emoji: '\u2620\uFE0F', text: 'Risque de d\u00e9c\u00e8s' },
        ]
    },
];

// ===== STATE =====
let state = {
    weight: 70,
    sex: 'homme',
    stomach: 'plein',
    entries: [],       // { id, drink, name, emoji, degree, volume, qty, gramsAlcohol, timestamp }
    quantity: 1,
    selectedDrink: null,
    activeSymptoms: new Set(), // symptômes cochés par l'utilisateur
};

// ===== ÉLÉMENTS DOM =====
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const els = {
    weight: $('#weight'),
    btnHomme: $('#btnHomme'),
    btnFemme: $('#btnFemme'),
    btnVide: $('#btnVide'),
    btnPlein: $('#btnPlein'),
    drinksGrid: $('#drinksGrid'),
    customSection: $('#customDrinkSection'),
    customTitle: $('#customDrinkTitle'),
    customName: $('#customName'),
    customDegree: $('#customDegree'),
    customVolume: $('#customVolume'),
    qtyDisplay: $('#qtyDisplay'),
    qtyMinus: $('#qtyMinus'),
    qtyPlus: $('#qtyPlus'),
    btnAddDrink: $('#btnAddDrink'),
    btnCancelDrink: $('#btnCancelDrink'),
    gaugeArc: $('#gaugeArc'),
    gaugeNeedle: $('#gaugeNeedle'),
    bacDisplay: $('#bacDisplay'),
    bacStatus: $('#bacStatus'),
    legalInfo: $('#legalInfo'),
    legalText: $('#legalText'),
    symptomsList: $('#symptomsList'),
    totalDrinks: $('#totalDrinks'),
    totalAlcohol: $('#totalAlcohol'),
    soberTime: $('#soberTime'),
    historyList: $('#historyList'),
    btnReset: $('#btnReset'),
    dailyList: $('#dailyList'),
};

// ===== INIT =====
function init() {
    loadState();
    renderDrinks();
    bindEvents();
    updateUI();
    renderDailyHistory();

    // Update every minute for time-based BAC decay
    setInterval(updateUI, 60000);
}

// ===== LOCAL STORAGE =====
function saveState() {
    const toSave = {
        weight: state.weight,
        sex: state.sex,
        stomach: state.stomach,
        entries: state.entries,
    };
    localStorage.setItem('maconso_session', JSON.stringify(toSave));
}

function loadState() {
    const saved = localStorage.getItem('maconso_session');
    if (saved) {
        try {
            const data = JSON.parse(saved);
            state.weight = data.weight || 70;
            state.sex = data.sex || 'homme';
            state.stomach = data.stomach || 'plein';
            state.entries = data.entries || [];
        } catch (e) {
            console.error('Erreur chargement:', e);
        }
    }

    // Update UI toggles
    els.weight.value = state.weight;
    updateToggle('sex', state.sex);
    updateToggle('stomach', state.stomach);
}

function saveDailyHistory() {
    const history = JSON.parse(localStorage.getItem('maconso_history') || '[]');
    const today = new Date().toISOString().slice(0, 10);

    const todayEntry = {
        date: today,
        entries: state.entries.map(e => ({
            name: e.name,
            emoji: e.emoji,
            qty: e.qty,
            gramsAlcohol: e.gramsAlcohol,
        })),
        totalDrinks: state.entries.reduce((s, e) => s + e.qty, 0),
        totalGrams: Math.round(state.entries.reduce((s, e) => s + e.gramsAlcohol, 0)),
    };

    const idx = history.findIndex(h => h.date === today);
    if (idx >= 0) {
        history[idx] = todayEntry;
    } else {
        history.unshift(todayEntry);
    }

    // Keep last 30 days
    if (history.length > 30) history.length = 30;

    localStorage.setItem('maconso_history', JSON.stringify(history));
}

// ===== CALCULS =====
function calcAlcoholGrams(degree, volumeCl) {
    // Volume cl → mL (*10), puis × degré% × densité éthanol (0.8)
    return (volumeCl * 10) * (degree / 100) * 0.8;
}

function calcBAC() {
    if (state.entries.length === 0) return 0;

    const r = state.sex === 'homme' ? 0.68 : 0.55;
    const eliminationRate = 0.15; // g/L per hour
    const now = Date.now();

    let totalBAC = 0;

    for (const entry of state.entries) {
        const hoursElapsed = (now - entry.timestamp) / (1000 * 60 * 60);
        // Absorption delay: account for stomach content
        const absorptionDelay = state.stomach === 'plein' ? 0.5 : 0.15;
        const effectiveHours = Math.max(0, hoursElapsed - absorptionDelay);

        const peakBAC = entry.gramsAlcohol / (state.weight * r);
        const currentBAC = Math.max(0, peakBAC - (eliminationRate * effectiveHours));

        totalBAC += currentBAC;
    }

    return Math.max(0, totalBAC);
}

function getSymptomLevel(bac) {
    for (const level of SYMPTOMS) {
        if (bac >= level.minBAC && bac <= level.maxBAC) return level;
    }
    return SYMPTOMS[0];
}

function calcSoberTime() {
    const bac = calcBAC();
    if (bac <= 0) return null;
    const hoursToSober = bac / 0.15;
    const soberDate = new Date(Date.now() + hoursToSober * 60 * 60 * 1000);
    return soberDate;
}

// ===== RENDER =====
function renderDrinks() {
    els.drinksGrid.innerHTML = DRINKS.map(d => `
        <div class="drink-card" data-drink-id="${d.id}">
            <span class="drink-emoji">${d.emoji}</span>
            <span class="drink-name">${d.name}</span>
            ${d.id !== 'custom' ? `<span class="drink-info">${d.degree}% \u00B7 ${d.volume}cl</span>` : '<span class="drink-info">Personnalis\u00e9</span>'}
        </div>
    `).join('');
}

function updateUI() {
    const bac = calcBAC();
    const level = getSymptomLevel(bac);

    // BAC display
    els.bacDisplay.textContent = bac.toFixed(2);
    els.bacStatus.textContent = level.status;
    els.bacStatus.style.color = level.statusColor;

    // Gauge
    updateGauge(bac);

    // Legal info
    updateLegalInfo(bac);

    // Symptoms
    renderSymptoms(level);

    // Session stats
    const totalDrinks = state.entries.reduce((s, e) => s + e.qty, 0);
    const totalGrams = state.entries.reduce((s, e) => s + e.gramsAlcohol, 0);
    els.totalDrinks.textContent = totalDrinks;
    els.totalAlcohol.textContent = Math.round(totalGrams);

    const soberTime = calcSoberTime();
    els.soberTime.textContent = soberTime
        ? soberTime.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
        : '-';

    // History list
    renderHistory();

    // Show/hide reset button
    els.btnReset.style.display = state.entries.length > 0 ? 'block' : 'none';

    // Save
    saveState();
    if (state.entries.length > 0) saveDailyHistory();
}

function updateGauge(bac) {
    const maxBAC = 4.0;
    const ratio = Math.min(bac / maxBAC, 1);
    const totalLength = 251.2;
    const offset = totalLength * (1 - ratio);
    els.gaugeArc.setAttribute('stroke-dashoffset', offset);

    // Needle rotation: -90 (left) to +90 (right)
    const angle = -90 + (ratio * 180);
    els.gaugeNeedle.setAttribute('transform', `rotate(${angle}, 100, 100)`);
}

function updateLegalInfo(bac) {
    const info = els.legalInfo;
    if (bac < 0.50) {
        info.className = 'legal-info';
        els.legalText.textContent = 'Tu peux conduire';
        info.style.color = '#4ade80';
    } else if (bac < 0.80) {
        info.className = 'legal-info warning';
        els.legalText.textContent = 'Interdit de conduire ! Contravention : 135\u20AC + 6 points';
    } else {
        info.className = 'legal-info danger';
        els.legalText.textContent = 'D\u00E9lit p\u00E9nal ! Jusqu\'\u00E0 4500\u20AC + prison';
    }
}

function renderSymptoms(level) {
    // Collecter tous les symptômes de tous les niveaux jusqu'au niveau actuel
    const allSymptoms = [];
    for (const lvl of SYMPTOMS) {
        if (lvl.level === 0) continue; // skip "sobre"
        for (const s of lvl.symptoms) {
            allSymptoms.push({ ...s, level: lvl.level });
        }
    }

    if (level.level === 0 && state.activeSymptoms.size === 0) {
        els.symptomsList.innerHTML = `
            <div class="symptom-card level-0">
                <span class="symptom-emoji">\u{1F60A}</span>
                <span class="symptom-text">Sobre et en pleine forme !</span>
            </div>
            <p class="symptom-hint">Clique sur un sympt\u00f4me si tu le ressens</p>
        `;
    } else if (level.level === 0) {
        // Sobre mais avec des symptômes cochés
        els.symptomsList.innerHTML = '<p class="symptom-hint">Tes sympt\u00f4mes ressentis :</p>';
    } else {
        els.symptomsList.innerHTML = '<p class="symptom-hint">Clique sur ceux que tu ressens</p>';
    }

    // Symptômes théoriques du niveau actuel
    if (level.level > 0) {
        const theoreticalHTML = level.symptoms.map(s => {
            const key = s.text;
            const isActive = state.activeSymptoms.has(key);
            return `
                <div class="symptom-card level-${level.level} clickable ${isActive ? 'active' : ''}" data-symptom="${encodeURIComponent(key)}">
                    <span class="symptom-emoji">${s.emoji}</span>
                    <span class="symptom-text">${s.text}</span>
                    <span class="symptom-check">${isActive ? '\u2705' : ''}</span>
                </div>
            `;
        }).join('');
        els.symptomsList.innerHTML += theoreticalHTML;
    }

    // Symptômes cochés qui ne sont pas dans le niveau actuel
    const currentTexts = new Set(level.symptoms.map(s => s.text));
    const extraActive = allSymptoms.filter(s => state.activeSymptoms.has(s.text) && !currentTexts.has(s.text));
    if (extraActive.length > 0) {
        const extraHTML = extraActive.map(s => `
            <div class="symptom-card level-${s.level} clickable active" data-symptom="${encodeURIComponent(s.text)}">
                <span class="symptom-emoji">${s.emoji}</span>
                <span class="symptom-text">${s.text}</span>
                <span class="symptom-check">\u2705</span>
            </div>
        `).join('');
        els.symptomsList.innerHTML += extraHTML;
    }

    // Bouton pour voir tous les symptômes possibles
    if (level.level > 0 || state.activeSymptoms.size > 0) {
        els.symptomsList.innerHTML += `
            <button class="btn-show-all-symptoms" id="btnShowAllSymptoms">Voir tous les sympt\u00f4mes possibles</button>
        `;
    }
}

function showAllSymptoms() {
    const allSymptoms = [];
    for (const lvl of SYMPTOMS) {
        if (lvl.level === 0) continue;
        for (const s of lvl.symptoms) {
            allSymptoms.push({ ...s, level: lvl.level });
        }
    }

    els.symptomsList.innerHTML = '<p class="symptom-hint">Tous les sympt\u00f4mes \u2013 clique sur ceux que tu ressens</p>';
    els.symptomsList.innerHTML += allSymptoms.map(s => {
        const isActive = state.activeSymptoms.has(s.text);
        return `
            <div class="symptom-card level-${s.level} clickable ${isActive ? 'active' : ''}" data-symptom="${encodeURIComponent(s.text)}">
                <span class="symptom-emoji">${s.emoji}</span>
                <span class="symptom-text">${s.text}</span>
                <span class="symptom-check">${isActive ? '\u2705' : ''}</span>
            </div>
        `;
    }).join('');
    els.symptomsList.innerHTML += `
        <button class="btn-show-all-symptoms" id="btnHideAllSymptoms">Masquer</button>
    `;
}

function renderHistory() {
    if (state.entries.length === 0) {
        els.historyList.innerHTML = '<p class="empty-history">Aucune conso pour le moment</p>';
        return;
    }

    els.historyList.innerHTML = state.entries.map((e, i) => {
        const time = new Date(e.timestamp).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
        return `
            <div class="history-item">
                <span class="hi-emoji">${e.emoji}</span>
                <div class="hi-details">
                    <div class="hi-name">${e.name}</div>
                    <div class="hi-meta">${time} \u00B7 ${e.degree}% \u00B7 ${e.volume}cl \u00B7 ${e.gramsAlcohol.toFixed(1)}g</div>
                </div>
                <span class="hi-qty">x${e.qty}</span>
                <button class="hi-delete" data-index="${i}" title="Supprimer">\u00D7</button>
            </div>
        `;
    }).join('');
}

function renderDailyHistory() {
    const history = JSON.parse(localStorage.getItem('maconso_history') || '[]');

    if (history.length === 0) {
        els.dailyList.innerHTML = '<p class="empty-history">Aucun historique</p>';
        return;
    }

    const today = new Date().toISOString().slice(0, 10);

    els.dailyList.innerHTML = history.map(day => {
        const isToday = day.date === today;
        const dateLabel = isToday ? "Aujourd'hui" : new Date(day.date + 'T12:00:00').toLocaleDateString('fr-FR', {
            weekday: 'short', day: 'numeric', month: 'short'
        });

        const drinkSummary = day.entries.map(e => `${e.emoji} x${e.qty}`).join('  ');

        return `
            <div class="daily-card">
                <div>
                    <div class="dc-date">${dateLabel}</div>
                    <div class="dc-drinks">${drinkSummary}</div>
                </div>
                <div class="dc-stats">
                    <div class="dc-count">${day.totalDrinks} verre${day.totalDrinks > 1 ? 's' : ''}</div>
                    <div class="dc-grams">${day.totalGrams}g d'alcool</div>
                </div>
            </div>
        `;
    }).join('');
}

// ===== EVENTS =====
function bindEvents() {
    // Weight
    els.weight.addEventListener('change', () => {
        state.weight = Math.max(30, Math.min(200, parseInt(els.weight.value) || 70));
        els.weight.value = state.weight;
        updateUI();
    });

    // Sex toggles
    els.btnHomme.addEventListener('click', () => {
        state.sex = 'homme';
        updateToggle('sex', 'homme');
        updateUI();
    });
    els.btnFemme.addEventListener('click', () => {
        state.sex = 'femme';
        updateToggle('sex', 'femme');
        updateUI();
    });

    // Stomach toggles
    els.btnVide.addEventListener('click', () => {
        state.stomach = 'vide';
        updateToggle('stomach', 'vide');
        updateUI();
    });
    els.btnPlein.addEventListener('click', () => {
        state.stomach = 'plein';
        updateToggle('stomach', 'plein');
        updateUI();
    });

    // Drink cards
    els.drinksGrid.addEventListener('click', (e) => {
        const card = e.target.closest('.drink-card');
        if (!card) return;
        const drinkId = card.dataset.drinkId;
        const drink = DRINKS.find(d => d.id === drinkId);
        if (!drink) return;

        if (drink.id === 'custom') {
            openCustomForm(null);
        } else {
            openCustomForm(drink);
        }
    });

    // Quantity
    els.qtyMinus.addEventListener('click', () => {
        state.quantity = Math.max(1, state.quantity - 1);
        els.qtyDisplay.textContent = state.quantity;
    });
    els.qtyPlus.addEventListener('click', () => {
        state.quantity = Math.min(20, state.quantity + 1);
        els.qtyDisplay.textContent = state.quantity;
    });

    // Add drink
    els.btnAddDrink.addEventListener('click', addDrink);

    // Cancel
    els.btnCancelDrink.addEventListener('click', () => {
        els.customSection.style.display = 'none';
        state.selectedDrink = null;
    });

    // Symptoms click (toggle)
    els.symptomsList.addEventListener('click', (e) => {
        const card = e.target.closest('.symptom-card.clickable');
        if (card) {
            const symptomKey = decodeURIComponent(card.dataset.symptom);
            if (state.activeSymptoms.has(symptomKey)) {
                state.activeSymptoms.delete(symptomKey);
            } else {
                state.activeSymptoms.add(symptomKey);
            }
            const bac = calcBAC();
            const level = getSymptomLevel(bac);
            renderSymptoms(level);
            return;
        }
        // Show all symptoms button
        const showBtn = e.target.closest('#btnShowAllSymptoms');
        if (showBtn) {
            showAllSymptoms();
            return;
        }
        const hideBtn = e.target.closest('#btnHideAllSymptoms');
        if (hideBtn) {
            const bac = calcBAC();
            const level = getSymptomLevel(bac);
            renderSymptoms(level);
            return;
        }
    });

    // Delete history item
    els.historyList.addEventListener('click', (e) => {
        const btn = e.target.closest('.hi-delete');
        if (!btn) return;
        const index = parseInt(btn.dataset.index);
        state.entries.splice(index, 1);
        updateUI();
        renderDailyHistory();
    });

    // Reset
    els.btnReset.addEventListener('click', () => {
        if (confirm('Commencer une nouvelle session ?')) {
            state.entries = [];
            updateUI();
            renderDailyHistory();
        }
    });
}

function updateToggle(type, value) {
    if (type === 'sex') {
        els.btnHomme.classList.toggle('active', value === 'homme');
        els.btnFemme.classList.toggle('active', value === 'femme');
    } else if (type === 'stomach') {
        els.btnVide.classList.toggle('active', value === 'vide');
        els.btnPlein.classList.toggle('active', value === 'plein');
    }
}

function openCustomForm(drink) {
    state.quantity = 1;
    els.qtyDisplay.textContent = 1;
    els.customSection.style.display = 'block';

    if (drink) {
        state.selectedDrink = drink;
        els.customTitle.textContent = `${drink.emoji} ${drink.name}`;
        els.customName.value = drink.name;
        els.customDegree.value = drink.degree;
        els.customVolume.value = drink.volume;
    } else {
        state.selectedDrink = null;
        els.customTitle.textContent = 'Boisson personnalis\u00E9e';
        els.customName.value = '';
        els.customDegree.value = '';
        els.customVolume.value = '';
        els.customName.focus();
    }

    // Scroll to form
    els.customSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function addDrink() {
    const name = els.customName.value.trim() || 'Boisson';
    const degree = parseFloat(els.customDegree.value);
    const volume = parseFloat(els.customVolume.value);
    const qty = state.quantity;

    if (isNaN(degree) || isNaN(volume) || degree <= 0 || volume <= 0) {
        alert('Remplis le degr\u00E9 et le volume !');
        return;
    }

    const gramsPerDrink = calcAlcoholGrams(degree, volume);
    const totalGrams = gramsPerDrink * qty;

    const entry = {
        id: Date.now(),
        drink: state.selectedDrink ? state.selectedDrink.id : 'custom',
        name: name,
        emoji: state.selectedDrink ? state.selectedDrink.emoji : '\u{1F378}',
        degree: degree,
        volume: volume,
        qty: qty,
        gramsAlcohol: totalGrams,
        timestamp: Date.now(),
    };

    state.entries.push(entry);
    els.customSection.style.display = 'none';
    state.selectedDrink = null;

    // Pulse animation on gauge
    els.bacDisplay.parentElement.classList.add('pulse');
    setTimeout(() => els.bacDisplay.parentElement.classList.remove('pulse'), 300);

    updateUI();
    renderDailyHistory();

    // Scroll to gauge
    document.querySelector('.bac-section').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ===== START =====
document.addEventListener('DOMContentLoaded', init);
