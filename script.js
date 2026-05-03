// ============================================================
// Dashboard – Read-only Overview (no CRUD)
// ============================================================

// ── Constants ────────────────────────────────────────────────
const STORAGE_KEY = 'app_modules';
const MATERI_KEY  = 'app_materials';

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
    'vue.js':      { bg: 'bg-green-50',   text: 'text-green-500',   border: 'border-green-100' },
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
    'bash':        { bg: 'bg-gray-50',    text: 'text-gray-600',    border: 'border-gray-200' },
};
const DEFAULT_TECH_COLOR = { bg: 'bg-blush-50', text: 'text-blush-500', border: 'border-blush-100' };

// ── DOM References ───────────────────────────────────────────
const moduleList     = document.getElementById('module-list');
const statProjects   = document.getElementById('stat-total-projects');
const statCompleted  = document.getElementById('stat-completed');
const statInProgress = document.getElementById('stat-in-progress');

// ── Sidebar Toggle (Mobile) ─────────────────────────────────
const sidebar        = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebar-overlay');
const btnHamburger   = document.getElementById('btn-hamburger');
const btnSidebarClose = document.getElementById('btn-sidebar-close');

function openSidebar() {
    sidebar.classList.remove('-translate-x-full');
    sidebar.classList.add('translate-x-0');
    sidebarOverlay.classList.remove('opacity-0', 'pointer-events-none');
    sidebarOverlay.classList.add('opacity-100', 'pointer-events-auto');
}

function closeSidebar() {
    sidebar.classList.remove('translate-x-0');
    sidebar.classList.add('-translate-x-full');
    sidebarOverlay.classList.remove('opacity-100', 'pointer-events-auto');
    sidebarOverlay.classList.add('opacity-0', 'pointer-events-none');
}

btnHamburger.addEventListener('click', openSidebar);
btnSidebarClose.addEventListener('click', closeSidebar);
sidebarOverlay.addEventListener('click', closeSidebar);

// Close sidebar on Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !sidebar.classList.contains('-translate-x-full')) {
        closeSidebar();
    }
});

// ── Helpers ──────────────────────────────────────────────────

function generateId() {
    return 'mod_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
}

function getModules() {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
}

function saveModules(modules) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(modules));
}

function getMaterials() {
    const raw = localStorage.getItem(MATERI_KEY);
    return raw ? JSON.parse(raw) : [];
}

function countMaterials(moduleId) {
    return getMaterials().filter(m => m.modulId === moduleId).length;
}

function formatDate(dateStr) {
    const months = [
        'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
        'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'
    ];
    const d = new Date(dateStr);
    return `${String(d.getDate()).padStart(2, '0')} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function getTechColor(tech) {
    const key = tech.toLowerCase().trim();
    return TECH_COLORS[key] || DEFAULT_TECH_COLOR;
}

function renderTechBadges(techStack) {
    if (!techStack || techStack.length === 0) return '';
    const badges = techStack.map(tech => {
        const c = getTechColor(tech);
        return `<span class="inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-semibold uppercase tracking-wider border ${c.bg} ${c.text} ${c.border}">${escapeHtml(tech)}</span>`;
    }).join('');
    return `<div class="flex flex-wrap gap-1.5 mb-4">${badges}</div>`;
}

// ── Stats Update ─────────────────────────────────────────────
function updateStats() {
    const modules    = getModules();
    const total      = modules.length;
    const completed  = modules.filter(m => m.demo && m.demo.trim() !== '').length;
    const inProgress = total - completed;

    statProjects.textContent   = total;
    statCompleted.textContent  = completed;
    statInProgress.textContent = inProgress;
}

// ── Render Read-Only Cards ───────────────────────────────────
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
                <p class="text-gray-300 text-xs">Kunjungi <a href="modul.html" class="text-blush-400 font-semibold hover:underline">Modules</a> untuk menambahkan modul.</p>
            </div>
        `;
        updateStats();
        return;
    }

    modules.forEach((mod, index) => {
        const matCount = countMaterials(mod.id);

        const card = document.createElement('article');
        card.className = 'glass card-hover rounded-3xl p-6 shadow-md shadow-pink-50 flex flex-col justify-between animate-fade-in-up';
        card.style.animationDelay = `${index * 0.07}s`;

        card.innerHTML = `
            <div>
                <div class="flex items-center justify-between mb-3">
                    <div class="flex items-center gap-2">
                        <span class="w-2.5 h-2.5 rounded-full ${mod.demo ? 'bg-emerald-400' : 'bg-blush-400'}"></span>
                        <span class="text-[11px] font-medium ${mod.demo ? 'text-emerald-400' : 'text-blush-400'} uppercase tracking-wider">${mod.demo ? 'Completed' : 'In Progress'}</span>
                    </div>
                    <div class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-purple-50 border border-purple-100">
                        <svg class="w-3 h-3 text-purple-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"/></svg>
                        <span class="text-[10px] font-semibold text-purple-500">${matCount}</span>
                    </div>
                </div>
                <h3 class="text-base font-semibold text-gray-800 mb-2">${escapeHtml(mod.title)}</h3>
                <p class="text-sm text-gray-400 leading-relaxed mb-3 line-clamp-2">${escapeHtml(mod.description)}</p>
                ${renderTechBadges(mod.techStack)}
            </div>
            <div>
                <p class="text-[11px] text-gray-300 mb-3 font-medium">📅 ${formatDate(mod.date || mod.createdAt)}</p>
                <a href="materi.html?modul=${mod.id}"
                   class="btn-press w-full flex items-center justify-center gap-2 text-xs font-medium px-4 py-2.5 rounded-xl bg-gradient-to-r from-blush-400 to-blush-500 text-white hover:from-blush-500 hover:to-blush-600 shadow-sm shadow-blush-200/40 transition-all duration-200">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"/></svg>
                    Open Module
                </a>
            </div>
        `;

        moduleList.appendChild(card);
    });

    updateStats();
}

// ── Seed Default Data ────────────────────────────────────────
function seedDefaultModules() {
    if (localStorage.getItem(STORAGE_KEY) !== null) return;

    const defaults = [
        {
            id: generateId(),
            title: 'Pemrograman Web Dasar',
            description: 'Dasar-dasar HTML, CSS, dan JavaScript untuk pengembangan web modern.',
            techStack: ['HTML', 'CSS', 'JavaScript'],
            date: '2026-01-12',
            github: 'https://github.com/user/web-dasar',
            demo: 'https://web-dasar-demo.vercel.app',
            createdAt: '2026-01-12T08:00:00Z',
            updatedAt: '2026-04-28T10:30:00Z'
        },
        {
            id: generateId(),
            title: 'Basis Data & SQL',
            description: 'Database relasional, query SQL, dan pengelolaan data secara efisien.',
            techStack: ['MySQL', 'PHP', 'Laravel'],
            date: '2026-02-28',
            github: 'https://github.com/user/basis-data-sql',
            demo: '',
            createdAt: '2026-02-28T08:00:00Z',
            updatedAt: '2026-04-20T14:00:00Z'
        },
        {
            id: generateId(),
            title: 'Desain UI/UX Modern',
            description: 'Prinsip desain antarmuka, wireframing, prototyping, dan UX research.',
            techStack: ['Figma', 'TailwindCSS', 'HTML'],
            date: '2026-03-05',
            github: 'https://github.com/user/ui-ux-modern',
            demo: 'https://ui-ux-portfolio.vercel.app',
            createdAt: '2026-03-05T08:00:00Z',
            updatedAt: '2026-05-01T09:00:00Z'
        },
        {
            id: generateId(),
            title: 'Jaringan Komputer',
            description: 'Konsep jaringan, protokol TCP/IP, konfigurasi router, dan keamanan.',
            techStack: ['Linux', 'Python'],
            date: '2026-03-18',
            github: 'https://github.com/user/jaringan-komputer',
            demo: '',
            createdAt: '2026-03-18T08:00:00Z',
            updatedAt: '2026-04-15T11:00:00Z'
        },
        {
            id: generateId(),
            title: 'Algoritma & Struktur Data',
            description: 'Logika pemrograman, sorting, searching, dan struktur data fundamental.',
            techStack: ['C++', 'Java', 'Python'],
            date: '2026-04-02',
            github: 'https://github.com/user/algoritma-struktur-data',
            demo: '',
            createdAt: '2026-04-02T08:00:00Z',
            updatedAt: '2026-04-25T16:00:00Z'
        },
        {
            id: generateId(),
            title: 'Sistem Operasi',
            description: 'Manajemen proses, memori, file system, dan pengenalan Linux server.',
            techStack: ['Linux', 'Python', 'Bash'],
            date: '2026-04-20',
            github: 'https://github.com/user/sistem-operasi',
            demo: '',
            createdAt: '2026-04-20T08:00:00Z',
            updatedAt: '2026-04-30T12:00:00Z'
        }
    ];

    saveModules(defaults);
}

// ── Initialise ───────────────────────────────────────────────
seedDefaultModules();
renderModules();
