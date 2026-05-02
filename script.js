// ============================================================
// Dashboard Modul – CRUD with localStorage + GitHub Integration
// ============================================================

// ── Constants ────────────────────────────────────────────────
const STORAGE_KEY = 'dashboard_modules';

// ── SVG Icons ────────────────────────────────────────────────
const GITHUB_ICON = `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`;
const DEMO_ICON = `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"/></svg>`;

// ── Tech Stack Color Map ─────────────────────────────────────
const TECH_COLORS = {
    'html':        { bg: 'bg-orange-50',  text: 'text-orange-500',  border: 'border-orange-100' },
    'css':         { bg: 'bg-blue-50',    text: 'text-blue-500',    border: 'border-blue-100' },
    'javascript':  { bg: 'bg-yellow-50',  text: 'text-yellow-600',  border: 'border-yellow-100' },
    'js':          { bg: 'bg-yellow-50',  text: 'text-yellow-600',  border: 'border-yellow-100' },
    'php':         { bg: 'bg-indigo-50',  text: 'text-indigo-500',  border: 'border-indigo-100' },
    'python':      { bg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-100' },
    'laravel':     { bg: 'bg-red-50',     text: 'text-red-500',     border: 'border-red-100' },
    'react':       { bg: 'bg-cyan-50',    text: 'text-cyan-500',    border: 'border-cyan-100' },
    'vue.js':         { bg: 'bg-green-50',   text: 'text-green-500',   border: 'border-green-100' },
    'tailwind':    { bg: 'bg-sky-50',     text: 'text-sky-500',     border: 'border-sky-100' },
    'tailwindcss': { bg: 'bg-sky-50',     text: 'text-sky-500',     border: 'border-sky-100' },
    'mysql':       { bg: 'bg-blue-50',    text: 'text-blue-600',    border: 'border-blue-100' },
    'sql':         { bg: 'bg-blue-50',    text: 'text-blue-600',    border: 'border-blue-100' },
    'figma':       { bg: 'bg-purple-50',  text: 'text-purple-500',  border: 'border-purple-100' },
    'node.js':     { bg: 'bg-lime-50',    text: 'text-lime-600',    border: 'border-lime-100' },
    'nodejs':      { bg: 'bg-lime-50',    text: 'text-lime-600',    border: 'border-lime-100' },
    'bootstrap':   { bg: 'bg-violet-50',  text: 'text-violet-500',  border: 'border-violet-100' },
    'typescript':  { bg: 'bg-blue-50',    text: 'text-blue-500',    border: 'border-blue-100' },
    'linux':       { bg: 'bg-gray-50',    text: 'text-gray-600',    border: 'border-gray-200' },
    'c++':         { bg: 'bg-pink-50',    text: 'text-pink-500',    border: 'border-pink-100' },
    'java':        { bg: 'bg-amber-50',   text: 'text-amber-600',   border: 'border-amber-100' },
};
const DEFAULT_TECH_COLOR = { bg: 'bg-blush-50', text: 'text-blush-500', border: 'border-blush-100' };

// ── DOM References ───────────────────────────────────────────
const moduleList    = document.getElementById('module-list');
const btnAdd        = document.getElementById('btn-add-module');
const modalOverlay  = document.getElementById('modal-overlay');
const modalBackdrop = document.getElementById('modal-backdrop');
const modalClose    = document.getElementById('modal-close');
const modalTitle    = document.getElementById('modal-title');
const moduleForm    = document.getElementById('module-form');
const inputId       = document.getElementById('module-id');
const inputTitle    = document.getElementById('module-title');
const inputDesc     = document.getElementById('module-desc');
const inputTech     = document.getElementById('module-tech');
const inputDate     = document.getElementById('module-date');
const inputGithub   = document.getElementById('module-github');
const inputDemo     = document.getElementById('module-demo');
const btnSubmit     = document.getElementById('btn-submit');
const toastEl       = document.getElementById('toast');
const statModul     = document.getElementById('stat-total-modul');
const statMateri    = document.getElementById('stat-total-materi');

// ── Helpers ──────────────────────────────────────────────────

/** Generate a unique ID */
function generateId() {
    return 'mod_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
}

/** Get all modules from localStorage */
function getModules() {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
}

/** Save modules array to localStorage */
function saveModules(modules) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(modules));
}

/** Format a date string (YYYY-MM-DD) to a nice display */
function formatDate(dateStr) {
    const months = [
        'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
        'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'
    ];
    const d = new Date(dateStr);
    return `${String(d.getDate()).padStart(2, '0')} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

/** Escape HTML to prevent XSS when rendering user input */
function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

/** Parse comma-separated tech stack string into trimmed array */
function parseTechStack(str) {
    if (!str) return [];
    return str.split(',').map(t => t.trim()).filter(t => t.length > 0);
}

/** Get color classes for a tech name */
function getTechColor(tech) {
    const key = tech.toLowerCase().trim();
    return TECH_COLORS[key] || DEFAULT_TECH_COLOR;
}

/** Build tech badge HTML */
function renderTechBadges(techStack) {
    if (!techStack || techStack.length === 0) return '';
    const badges = techStack.map(tech => {
        const c = getTechColor(tech);
        return `<span class="inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-semibold uppercase tracking-wider border ${c.bg} ${c.text} ${c.border}">${escapeHtml(tech)}</span>`;
    }).join('');
    return `<div class="flex flex-wrap gap-1.5 mb-4">${badges}</div>`;
}

/** Build GitHub + Demo link buttons */
function renderLinkButtons(mod) {
    const buttons = [];

    if (mod.github) {
        buttons.push(`
            <a href="${escapeHtml(mod.github)}" target="_blank" rel="noopener noreferrer"
               class="btn-press inline-flex items-center gap-1.5 text-xs font-medium px-3.5 py-2 rounded-xl bg-gray-800 text-white hover:bg-gray-700 shadow-sm shadow-gray-300/30 transition-all duration-200">
                ${GITHUB_ICON}
                View Code
            </a>
        `);
    }

    if (mod.demo) {
        buttons.push(`
            <a href="${escapeHtml(mod.demo)}" target="_blank" rel="noopener noreferrer"
               class="btn-press inline-flex items-center gap-1.5 text-xs font-medium px-3.5 py-2 rounded-xl bg-gradient-to-r from-pink-400 to-pink-500 text-white hover:from-pink-500 hover:to-pink-600 shadow-sm shadow-pink-200/40 transition-all duration-200">
                ${DEMO_ICON}
                Live Demo
            </a>
        `);
    }

    if (buttons.length === 0) return '';
    return `<div class="flex flex-wrap gap-2 mb-3">${buttons.join('')}</div>`;
}

// ── Toast Notification ───────────────────────────────────────
let toastTimer = null;
function showToast(message, color = 'bg-blush-500') {
    // Reset classes
    toastEl.className = 'toast ' + color;
    toastEl.textContent = message;

    // Trigger reflow then show
    void toastEl.offsetWidth;
    toastEl.classList.add('show');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toastEl.classList.remove('show');
    }, 2500);
}

// ── Modal Open / Close ───────────────────────────────────────
function openModal(editModule = null) {
    moduleForm.reset();
    inputId.value = '';

    if (editModule) {
        // Edit mode
        modalTitle.textContent = '✏️ Edit Modul';
        btnSubmit.textContent  = '💾 Update Modul';
        inputId.value      = editModule.id;
        inputTitle.value   = editModule.title;
        inputDesc.value    = editModule.description;
        inputTech.value    = (editModule.techStack || []).join(', ');
        inputDate.value    = editModule.date;
        inputGithub.value  = editModule.github || '';
        inputDemo.value    = editModule.demo || '';
    } else {
        // Add mode
        modalTitle.textContent = '📚 Tambah Modul Baru';
        btnSubmit.textContent  = '💾 Simpan Modul';
        // Default date to today
        inputDate.value = new Date().toISOString().slice(0, 10);
    }

    modalOverlay.classList.add('active');
    // Focus the title field after animation
    setTimeout(() => inputTitle.focus(), 350);
}

function closeModal() {
    modalOverlay.classList.remove('active');
}

// ── Stats Update ─────────────────────────────────────────────
function updateStats() {
    const modules = getModules();
    statModul.textContent  = modules.length;
    // Simulated materi count: each module has ~4 materi
    statMateri.textContent = modules.length * 4;
}

// ── Render Cards ─────────────────────────────────────────────
function renderModules() {
    const modules = getModules();
    moduleList.innerHTML = '';

    if (modules.length === 0) {
        moduleList.innerHTML = `
            <div class="col-span-full flex flex-col items-center py-16 animate-fade-in-up">
                <div class="w-24 h-24 rounded-full bg-blush-50 flex items-center justify-center mb-6">
                    <span class="text-5xl">📭</span>
                </div>
                <p class="text-gray-400 text-sm font-medium mb-1">Belum ada modul</p>
                <p class="text-gray-300 text-xs">Klik <span class="text-blush-400 font-semibold">+ Tambah Modul</span> untuk mulai!</p>
            </div>
        `;
        updateStats();
        return;
    }

    modules.forEach((mod, index) => {
        const card = document.createElement('article');
        card.className = 'glass card-hover rounded-3xl p-6 shadow-md shadow-pink-50 flex flex-col justify-between animate-fade-in-up';
        card.style.animationDelay = `${index * 0.07}s`;
        card.dataset.id = mod.id;

        card.innerHTML = `
            <div>
                <div class="flex items-center gap-2 mb-3">
                    <span class="w-2.5 h-2.5 rounded-full bg-blush-400"></span>
                    <span class="text-[11px] font-medium text-blush-400 uppercase tracking-wider">Aktif</span>
                </div>
                <h3 class="text-base font-semibold text-gray-800 mb-2">${escapeHtml(mod.title)}</h3>
                <p class="text-sm text-gray-400 leading-relaxed mb-3">${escapeHtml(mod.description)}</p>
                ${renderTechBadges(mod.techStack)}
            </div>
            <div>
                <p class="text-[11px] text-gray-300 mb-3 font-medium">📅 ${formatDate(mod.date)}</p>
                ${renderLinkButtons(mod)}
                <div class="flex gap-2">
                    <button data-action="edit" data-id="${mod.id}"
                            class="btn-press flex-1 text-center text-xs font-medium px-4 py-2.5 rounded-xl bg-purple-50 text-purple-500 hover:bg-purple-100 transition-colors cursor-pointer">
                        ✏️ Edit
                    </button>
                    <button data-action="delete" data-id="${mod.id}"
                            class="btn-press flex-1 text-center text-xs font-medium px-4 py-2.5 rounded-xl bg-blush-50 text-blush-500 hover:bg-blush-100 transition-colors cursor-pointer">
                        🗑️ Hapus
                    </button>
                </div>
            </div>
        `;

        moduleList.appendChild(card);
    });

    updateStats();
}

// ── CRUD Operations ──────────────────────────────────────────

/** Add a new module */
function addModule(title, description, techStack, date, github, demo) {
    const modules = getModules();
    modules.push({
        id: generateId(),
        title,
        description,
        techStack,
        date,
        github,
        demo
    });
    saveModules(modules);
    renderModules();
    showToast('✅ Modul berhasil ditambahkan!');
}

/** Update an existing module */
function updateModule(id, title, description, techStack, date, github, demo) {
    const modules = getModules();
    const idx = modules.findIndex(m => m.id === id);
    if (idx === -1) return;

    modules[idx] = { ...modules[idx], title, description, techStack, date, github, demo };
    saveModules(modules);
    renderModules();
    showToast('✅ Modul berhasil diperbarui!');
}

/** Delete a module by ID */
function deleteModule(id) {
    let modules = getModules();
    modules = modules.filter(m => m.id !== id);
    saveModules(modules);
    renderModules();
    showToast('🗑️ Modul berhasil dihapus!', 'bg-red-400');
}

// ── Seed Default Data ────────────────────────────────────────
function seedDefaultModules() {
    // Only seed if localStorage is completely empty for this key
    if (localStorage.getItem(STORAGE_KEY) !== null) return;

    const defaults = [
        {
            id: generateId(),
            title: 'Pemrograman Web Dasar',
            description: 'Dasar-dasar HTML, CSS, dan JavaScript untuk pengembangan web modern.',
            techStack: ['HTML', 'CSS', 'JavaScript'],
            date: '2026-01-12',
            github: 'https://github.com/user/web-dasar',
            demo: 'https://web-dasar-demo.vercel.app'
        },
        {
            id: generateId(),
            title: 'Basis Data & SQL',
            description: 'Database relasional, query SQL, dan pengelolaan data secara efisien.',
            techStack: ['MySQL', 'PHP', 'Laravel'],
            date: '2026-02-28',
            github: 'https://github.com/user/basis-data-sql',
            demo: ''
        },
        {
            id: generateId(),
            title: 'Desain UI/UX Modern',
            description: 'Prinsip desain antarmuka, wireframing, prototyping, dan UX research.',
            techStack: ['Figma', 'TailwindCSS', 'HTML'],
            date: '2026-03-05',
            github: 'https://github.com/user/ui-ux-modern',
            demo: 'https://ui-ux-portfolio.vercel.app'
        },
        {
            id: generateId(),
            title: 'Jaringan Komputer',
            description: 'Konsep jaringan, protokol TCP/IP, konfigurasi router, dan keamanan.',
            techStack: ['Linux', 'Python'],
            date: '2026-03-18',
            github: 'https://github.com/user/jaringan-komputer',
            demo: ''
        },
        {
            id: generateId(),
            title: 'Algoritma & Struktur Data',
            description: 'Logika pemrograman, sorting, searching, dan struktur data fundamental.',
            techStack: ['C++', 'Java', 'Python'],
            date: '2026-04-02',
            github: 'https://github.com/user/algoritma-struktur-data',
            demo: ''
        },
        {
            id: generateId(),
            title: 'Sistem Operasi',
            description: 'Manajemen proses, memori, file system, dan pengenalan Linux server.',
            techStack: ['Linux', 'Python', 'Bash'],
            date: '2026-04-20',
            github: 'https://github.com/user/sistem-operasi',
            demo: ''
        }
    ];

    saveModules(defaults);
}

// ── Event Listeners ──────────────────────────────────────────

// Open modal: "+ Tambah Modul" button
btnAdd.addEventListener('click', () => openModal());

// Close modal: X button
modalClose.addEventListener('click', closeModal);

// Close modal: clicking on backdrop
modalBackdrop.addEventListener('click', closeModal);

// Close modal: Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
        closeModal();
    }
});

// Form submit → Add or Update
moduleForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const title       = inputTitle.value.trim();
    const description = inputDesc.value.trim();
    const techStack   = parseTechStack(inputTech.value);
    const date        = inputDate.value;
    const github      = inputGithub.value.trim();
    const demo        = inputDemo.value.trim();
    const editId      = inputId.value;

    if (!title || !description || !date) return;

    if (editId) {
        updateModule(editId, title, description, techStack, date, github, demo);
    } else {
        addModule(title, description, techStack, date, github, demo);
    }

    closeModal();
});

// Delegated click handler for Edit & Delete buttons
moduleList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;

    const action = btn.dataset.action;
    const id     = btn.dataset.id;

    if (action === 'edit') {
        const modules = getModules();
        const mod = modules.find(m => m.id === id);
        if (mod) openModal(mod);
    }

    if (action === 'delete') {
        // Custom confirm dialog could be added here;
        // using native confirm to keep it dependency-free
        if (confirm('Yakin ingin menghapus modul ini?')) {
            deleteModule(id);
        }
    }
});

// ── Initialise ───────────────────────────────────────────────
seedDefaultModules();
renderModules();
