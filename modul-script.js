// ============================================================
// Modules Page – Full CRUD Management with localStorage
// ============================================================

// ── Constants ────────────────────────────────────────────────
const MODULES_KEY  = 'app_modules';
const MATERI_KEY   = 'app_materials';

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

// Stats
const statTotal     = document.getElementById('stat-total');
const statMaterials = document.getElementById('stat-materials');
const statRecent    = document.getElementById('stat-recent');
const statAvg       = document.getElementById('stat-avg');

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

// ── Helpers ──────────────────────────────────────────────────

function generateId() {
    return 'mod_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
}

function getModules() {
    const raw = localStorage.getItem(MODULES_KEY);
    return raw ? JSON.parse(raw) : [];
}

function saveModules(modules) {
    localStorage.setItem(MODULES_KEY, JSON.stringify(modules));
}

function getMaterials() {
    const raw = localStorage.getItem(MATERI_KEY);
    return raw ? JSON.parse(raw) : [];
}

/** Count materials for a given module id */
function countMaterials(moduleId) {
    const materials = getMaterials();
    return materials.filter(m => m.modulId === moduleId).length;
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function formatDate(dateStr) {
    const months = [
        'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ];
    const d = new Date(dateStr);
    return `${String(d.getDate()).padStart(2, '0')} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

function timeAgo(dateStr) {
    const now = new Date();
    const d   = new Date(dateStr);
    const diffMs  = now - d;
    const diffMin = Math.floor(diffMs / 60000);
    if (diffMin < 1) return 'Just now';
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffH = Math.floor(diffMin / 60);
    if (diffH < 24) return `${diffH}h ago`;
    const diffD = Math.floor(diffH / 24);
    if (diffD < 30) return `${diffD}d ago`;
    return formatDate(dateStr);
}

function getTechColor(tech) {
    const key = tech.toLowerCase().trim();
    return TECH_COLORS[key] || DEFAULT_TECH_COLOR;
}

function renderTechBadges(techStack) {
    if (!techStack || techStack.length === 0) return '';
    const badges = techStack.map(tech => {
        const c = getTechColor(tech);
        return `<span class="inline-flex items-center px-2 py-0.5 rounded-lg text-[9px] font-semibold uppercase tracking-wider border ${c.bg} ${c.text} ${c.border}">${escapeHtml(tech)}</span>`;
    }).join('');
    return `<div class="flex flex-wrap gap-1.5 mb-3">${badges}</div>`;
}

// ── Toast ────────────────────────────────────────────────────
let toastTimer = null;
function showToast(message, color = 'bg-blush-500') {
    toastEl.className = 'toast ' + color;
    toastEl.textContent = message;
    void toastEl.offsetWidth;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2500);
}

// ── Modal ────────────────────────────────────────────────────
function openModal(editModule = null) {
    moduleForm.reset();
    inputId.value = '';

    if (editModule) {
        modalTitle.textContent = '✏️ Edit Module';
        btnSubmit.textContent  = '💾 Update Module';
        inputId.value      = editModule.id;
        inputTitle.value   = editModule.title;
        inputDesc.value    = editModule.description;
        inputTech.value    = (editModule.techStack || []).join(', ');
        inputDate.value    = editModule.date || '';
        inputGithub.value  = editModule.github || '';
        inputDemo.value    = editModule.demo || '';
    } else {
        modalTitle.textContent = '📚 Add New Module';
        btnSubmit.textContent  = '💾 Save Module';
        inputDate.value = new Date().toISOString().slice(0, 10);
    }

    modalOverlay.classList.add('active');
    setTimeout(() => inputTitle.focus(), 350);
}

function closeModal() {
    modalOverlay.classList.remove('active');
}

// ── Stats ────────────────────────────────────────────────────
function updateStats() {
    const modules   = getModules();
    const materials = getMaterials();
    const total     = modules.length;

    // Total materials across all modules
    const totalMats = materials.length;

    // Modules updated this month
    const now = new Date();
    const thisMonth = modules.filter(m => {
        const d = new Date(m.updatedAt || m.createdAt);
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    }).length;

    // Average materials per module
    const avg = total > 0 ? Math.round(totalMats / total) : 0;

    statTotal.textContent     = total;
    statMaterials.textContent = totalMats;
    statRecent.textContent    = thisMonth;
    statAvg.textContent       = avg;
}

// ── Render ───────────────────────────────────────────────────
function renderModules() {
    const modules = getModules();
    moduleList.innerHTML = '';

    if (modules.length === 0) {
        moduleList.innerHTML = `
            <div class="col-span-full flex flex-col items-center py-20 animate-fade-in-up">
                <div class="w-24 h-24 rounded-full bg-blush-50 flex items-center justify-center mb-6">
                    <span class="text-5xl">📭</span>
                </div>
                <p class="text-gray-400 text-sm font-medium mb-1">No modules yet</p>
                <p class="text-gray-300 text-xs">Click <span class="text-blush-400 font-semibold">+ Add Module</span> to create your first one!</p>
            </div>
        `;
        updateStats();
        return;
    }

    modules.forEach((mod, index) => {
        const matCount   = countMaterials(mod.id);
        const updatedStr = timeAgo(mod.updatedAt || mod.createdAt);

        const card = document.createElement('article');
        card.className = 'glass card-hover rounded-3xl p-6 shadow-md shadow-pink-50 flex flex-col justify-between animate-fade-in-up';
        card.style.animationDelay = `${index * 0.06}s`;

        card.innerHTML = `
            <div>
                <!-- Header badge -->
                <div class="flex items-center justify-between mb-3">
                    <div class="flex items-center gap-2">
                        <div class="w-8 h-8 rounded-xl bg-gradient-to-br from-blush-300 to-blush-500 flex items-center justify-center">
                            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"/></svg>
                        </div>
                        <span class="text-[10px] font-semibold text-blush-400 uppercase tracking-wider">Module</span>
                    </div>
                    <span class="text-[10px] text-gray-300 font-medium">${updatedStr}</span>
                </div>

                <!-- Title & description -->
                <h3 class="text-base font-semibold text-gray-800 mb-2 line-clamp-1">${escapeHtml(mod.title)}</h3>
                <p class="text-sm text-gray-400 leading-relaxed mb-3 line-clamp-2">${escapeHtml(mod.description)}</p>

                <!-- Tech Stack -->
                ${renderTechBadges(mod.techStack)}

                <!-- Date & Materials count -->
                <div class="flex items-center gap-3 mb-4">
                    <div class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50 border border-purple-100">
                        <svg class="w-3.5 h-3.5 text-purple-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"/></svg>
                        <span class="text-[11px] font-semibold text-purple-500">${matCount} Materials</span>
                    </div>
                    <span class="text-[11px] text-gray-300 font-medium">📅 ${formatDate(mod.date || mod.createdAt)}</span>
                </div>
            </div>

            <!-- Actions -->
            <div class="flex flex-col gap-2">
                <a href="materi.html?modul=${mod.id}"
                   class="btn-press w-full text-center text-xs font-medium px-4 py-2.5 rounded-xl bg-gradient-to-r from-blush-400 to-blush-500 text-white hover:from-blush-500 hover:to-blush-600 shadow-sm shadow-blush-200/40 transition-all duration-200">
                    📄 View Materials
                </a>
                <div class="flex gap-2">
                    <button data-action="edit" data-id="${mod.id}"
                            class="btn-press flex-1 text-center text-xs font-medium px-4 py-2.5 rounded-xl bg-purple-50 text-purple-500 hover:bg-purple-100 transition-colors cursor-pointer">
                        ✏️ Edit
                    </button>
                    <button data-action="delete" data-id="${mod.id}"
                            class="btn-press flex-1 text-center text-xs font-medium px-4 py-2.5 rounded-xl bg-blush-50 text-blush-500 hover:bg-blush-100 transition-colors cursor-pointer">
                        🗑️ Delete
                    </button>
                </div>
            </div>
        `;

        moduleList.appendChild(card);
    });

    updateStats();
}

// ── CRUD ─────────────────────────────────────────────────────

function addModule(title, description, techStack, date, github, demo) {
    const modules = getModules();
    const now = new Date().toISOString();
    modules.push({
        id: generateId(),
        title,
        description,
        techStack,
        date,
        github,
        demo,
        createdAt: now,
        updatedAt: now
    });
    saveModules(modules);
    renderModules();
    showToast('✅ Module added successfully!');
}

function updateModule(id, title, description, techStack, date, github, demo) {
    const modules = getModules();
    const idx = modules.findIndex(m => m.id === id);
    if (idx === -1) return;

    modules[idx] = {
        ...modules[idx],
        title,
        description,
        techStack,
        date,
        github,
        demo,
        updatedAt: new Date().toISOString()
    };
    saveModules(modules);
    renderModules();
    showToast('✅ Module updated!');
}

function deleteModule(id) {
    let modules = getModules();
    modules = modules.filter(m => m.id !== id);
    saveModules(modules);

    // Also delete associated materials
    let materials = getMaterials();
    materials = materials.filter(m => m.modulId !== id);
    localStorage.setItem(MATERI_KEY, JSON.stringify(materials));

    renderModules();
    showToast('🗑️ Module deleted!', 'bg-red-400');
}

// ── Seed Defaults ────────────────────────────────────────────
// Seeds if the user visits modul.html first (before dashboard).
function seedDefaultModules() {
    if (localStorage.getItem(MODULES_KEY) !== null) return;

    const defaults = [
        {
            id: generateId(),
            title: 'Web Development Basics',
            description: 'Fundamental concepts of HTML, CSS, and JavaScript for modern web development.',
            techStack: ['HTML', 'CSS', 'JavaScript'],
            date: '2026-01-12',
            github: 'https://github.com/user/web-dasar',
            demo: 'https://web-dasar-demo.vercel.app',
            createdAt: '2026-01-12T08:00:00Z',
            updatedAt: '2026-04-28T10:30:00Z'
        },
        {
            id: generateId(),
            title: 'Database & SQL',
            description: 'Relational databases, SQL queries, and efficient data management techniques.',
            techStack: ['MySQL', 'PHP', 'Laravel'],
            date: '2026-02-28',
            github: 'https://github.com/user/basis-data-sql',
            demo: '',
            createdAt: '2026-02-28T08:00:00Z',
            updatedAt: '2026-04-20T14:00:00Z'
        },
        {
            id: generateId(),
            title: 'UI/UX Design',
            description: 'Interface design principles, wireframing, prototyping, and UX research methods.',
            techStack: ['Figma', 'TailwindCSS', 'HTML'],
            date: '2026-03-05',
            github: 'https://github.com/user/ui-ux-modern',
            demo: 'https://ui-ux-portfolio.vercel.app',
            createdAt: '2026-03-05T08:00:00Z',
            updatedAt: '2026-05-01T09:00:00Z'
        },
        {
            id: generateId(),
            title: 'Computer Networking',
            description: 'Networking concepts, TCP/IP protocols, router configuration, and security.',
            techStack: ['Linux', 'Python'],
            date: '2026-03-18',
            github: 'https://github.com/user/jaringan-komputer',
            demo: '',
            createdAt: '2026-03-18T08:00:00Z',
            updatedAt: '2026-04-15T11:00:00Z'
        }
    ];

    saveModules(defaults);
}

// ── Event Listeners ──────────────────────────────────────────

btnAdd.addEventListener('click', () => openModal());
modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (modalOverlay.classList.contains('active')) closeModal();
        if (!sidebar.classList.contains('-translate-x-full')) closeSidebar();
    }
});

moduleForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const title       = inputTitle.value.trim();
    const description = inputDesc.value.trim();
    const techStack   = inputTech.value.trim()
                            ? inputTech.value.split(',').map(t => t.trim()).filter(Boolean)
                            : [];
    const date        = inputDate.value;
    const github      = inputGithub.value.trim();
    const demo        = inputDemo.value.trim();
    const editId      = inputId.value;

    if (!title || !description) return;

    if (editId) {
        updateModule(editId, title, description, techStack, date, github, demo);
    } else {
        addModule(title, description, techStack, date, github, demo);
    }

    closeModal();
});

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
        if (confirm('Are you sure you want to delete this module? All associated materials will also be removed.')) {
            deleteModule(id);
        }
    }
});

// ── Init ─────────────────────────────────────────────────────
seedDefaultModules();
renderModules();
