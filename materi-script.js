// ============================================================
// Materials Page – CRUD with localStorage
// ============================================================

// ── Constants ────────────────────────────────────────────────
const MODULES_KEY  = 'app_modules';
const MATERI_KEY   = 'app_materials';

// ── Get Module ID from URL ──────────────────────────────────
const urlParams = new URLSearchParams(window.location.search);
const currentModulId = urlParams.get('modul');

// ── DOM References ───────────────────────────────────────────
const materialList   = document.getElementById('material-list');
const btnAdd         = document.getElementById('btn-add-material');
const modalOverlay   = document.getElementById('modal-overlay');
const modalBackdrop  = document.getElementById('modal-backdrop');
const modalClose     = document.getElementById('modal-close');
const modalTitle     = document.getElementById('modal-title');
const materialForm   = document.getElementById('material-form');
const inputId        = document.getElementById('material-id');
const inputTitle     = document.getElementById('material-title');
const inputType      = document.getElementById('material-type');
const inputUrl       = document.getElementById('material-url');
const btnSubmit      = document.getElementById('btn-submit');
const toastEl        = document.getElementById('toast');
const moduleLabel    = document.getElementById('module-name-label');

// Stats
const statTotal = document.getElementById('stat-total');
const statLinks = document.getElementById('stat-links');
const statFiles = document.getElementById('stat-files');

// ── Sidebar Toggle (Mobile) ─────────────────────────────────
const sidebar         = document.getElementById('sidebar');
const sidebarOverlay  = document.getElementById('sidebar-overlay');
const btnHamburger    = document.getElementById('btn-hamburger');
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
    return 'mat_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
}

function getModules() {
    const raw = localStorage.getItem(MODULES_KEY);
    return raw ? JSON.parse(raw) : [];
}

function getMaterials() {
    const raw = localStorage.getItem(MATERI_KEY);
    return raw ? JSON.parse(raw) : [];
}

function saveMaterials(materials) {
    localStorage.setItem(MATERI_KEY, JSON.stringify(materials));
}

/** Get materials for the current module */
function getModuleMaterials() {
    if (!currentModulId) return getMaterials();
    return getMaterials().filter(m => m.modulId === currentModulId);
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

/** Get type icon and color */
function getTypeStyle(type) {
    const styles = {
        'Link':   { icon: '🔗', bg: 'bg-blue-50',    text: 'text-blue-500',    border: 'border-blue-100' },
        'PDF':    { icon: '📕', bg: 'bg-red-50',     text: 'text-red-500',     border: 'border-red-100' },
        'GitHub': { icon: '🐙', bg: 'bg-gray-50',    text: 'text-gray-600',    border: 'border-gray-200' },
        'Video':  { icon: '🎬', bg: 'bg-purple-50',  text: 'text-purple-500',  border: 'border-purple-100' },
        'Other':  { icon: '📁', bg: 'bg-amber-50',   text: 'text-amber-500',   border: 'border-amber-100' },
    };
    return styles[type] || styles['Other'];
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
function openModal(editMaterial = null) {
    materialForm.reset();
    inputId.value = '';

    if (editMaterial) {
        modalTitle.textContent = '✏️ Edit Material';
        btnSubmit.textContent  = '💾 Update Material';
        inputId.value    = editMaterial.id;
        inputTitle.value = editMaterial.title;
        inputType.value  = editMaterial.type || 'Link';
        inputUrl.value   = editMaterial.url || '';
    } else {
        modalTitle.textContent = '📄 Add New Material';
        btnSubmit.textContent  = '💾 Save Material';
    }

    modalOverlay.classList.add('active');
    setTimeout(() => inputTitle.focus(), 350);
}

function closeModal() {
    modalOverlay.classList.remove('active');
}

// ── Set Module Name in Header ────────────────────────────────
function setModuleHeader() {
    if (!currentModulId) {
        moduleLabel.textContent = 'Showing all materials across modules.';
        return;
    }

    const modules = getModules();
    const mod = modules.find(m => m.id === currentModulId);
    if (mod) {
        moduleLabel.innerHTML = `Module: <span class="text-blush-500 font-medium">${escapeHtml(mod.title)}</span>`;
    } else {
        moduleLabel.textContent = 'Module not found.';
    }
}

// ── Stats ────────────────────────────────────────────────────
function updateStats() {
    const materials = getModuleMaterials();
    const total = materials.length;
    const links = materials.filter(m => m.type === 'Link' || m.type === 'GitHub' || m.type === 'Video').length;
    const files = materials.filter(m => m.type === 'PDF' || m.type === 'Other').length;

    statTotal.textContent = total;
    statLinks.textContent = links;
    statFiles.textContent = files;
}

// ── Render ───────────────────────────────────────────────────
function renderMaterials() {
    const materials = getModuleMaterials();
    materialList.innerHTML = '';

    if (materials.length === 0) {
        materialList.innerHTML = `
            <div class="col-span-full flex flex-col items-center py-20 animate-fade-in-up">
                <div class="w-24 h-24 rounded-full bg-blush-50 flex items-center justify-center mb-6">
                    <span class="text-5xl">📭</span>
                </div>
                <p class="text-gray-400 text-sm font-medium mb-1">No materials yet</p>
                <p class="text-gray-300 text-xs">Click <span class="text-blush-400 font-semibold">+ Add Material</span> to get started!</p>
            </div>
        `;
        updateStats();
        return;
    }

    materials.forEach((mat, index) => {
        const style = getTypeStyle(mat.type);
        const card = document.createElement('article');
        card.className = 'glass card-hover rounded-2xl p-5 shadow-md shadow-pink-50 flex flex-col sm:flex-row sm:items-center gap-4 animate-fade-in-up';
        card.style.animationDelay = `${index * 0.05}s`;

        const hasUrl = mat.url && mat.url.trim() !== '';

        card.innerHTML = `
            <!-- Type icon -->
            <div class="flex-shrink-0 w-12 h-12 rounded-2xl ${style.bg} border ${style.border} flex items-center justify-center text-xl">
                ${style.icon}
            </div>

            <!-- Info -->
            <div class="flex-1 min-w-0">
                <h3 class="text-sm font-semibold text-gray-800 truncate">${escapeHtml(mat.title)}</h3>
                <div class="flex flex-wrap items-center gap-2 mt-1.5">
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-lg text-[10px] font-semibold uppercase tracking-wider border ${style.bg} ${style.text} ${style.border}">${escapeHtml(mat.type)}</span>
                    <span class="text-[11px] text-gray-300 font-medium">📅 ${formatDate(mat.createdAt)}</span>
                </div>
                ${hasUrl ? `<p class="text-[11px] text-gray-300 mt-1 truncate max-w-xs">${escapeHtml(mat.url)}</p>` : ''}
            </div>

            <!-- Actions -->
            <div class="flex items-center gap-2 flex-shrink-0">
                ${hasUrl ? `
                <a href="${escapeHtml(mat.url)}" target="_blank" rel="noopener noreferrer"
                   class="btn-press inline-flex items-center gap-1 text-xs font-medium px-3.5 py-2 rounded-xl bg-gradient-to-r from-blush-400 to-blush-500 text-white hover:from-blush-500 hover:to-blush-600 shadow-sm shadow-blush-200/40 transition-all duration-200">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"/></svg>
                    Open
                </a>` : ''}
                <button data-action="edit" data-id="${mat.id}"
                        class="btn-press text-xs font-medium px-3 py-2 rounded-xl bg-purple-50 text-purple-500 hover:bg-purple-100 transition-colors cursor-pointer">
                    ✏️
                </button>
                <button data-action="delete" data-id="${mat.id}"
                        class="btn-press text-xs font-medium px-3 py-2 rounded-xl bg-blush-50 text-blush-500 hover:bg-blush-100 transition-colors cursor-pointer">
                    🗑️
                </button>
            </div>
        `;

        materialList.appendChild(card);
    });

    updateStats();
}

// ── CRUD ─────────────────────────────────────────────────────

function addMaterial(title, type, url) {
    const materials = getMaterials();
    const now = new Date().toISOString();
    materials.push({
        id: generateId(),
        modulId: currentModulId || '',
        title,
        type,
        url,
        createdAt: now,
        updatedAt: now
    });
    saveMaterials(materials);
    renderMaterials();
    showToast('✅ Material added successfully!');
}

function updateMaterial(id, title, type, url) {
    const materials = getMaterials();
    const idx = materials.findIndex(m => m.id === id);
    if (idx === -1) return;

    materials[idx] = {
        ...materials[idx],
        title,
        type,
        url,
        updatedAt: new Date().toISOString()
    };
    saveMaterials(materials);
    renderMaterials();
    showToast('✅ Material updated!');
}

function deleteMaterial(id) {
    let materials = getMaterials();
    materials = materials.filter(m => m.id !== id);
    saveMaterials(materials);
    renderMaterials();
    showToast('🗑️ Material deleted!', 'bg-red-400');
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

materialForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const title  = inputTitle.value.trim();
    const type   = inputType.value;
    const url    = inputUrl.value.trim();
    const editId = inputId.value;

    if (!title) return;

    if (editId) {
        updateMaterial(editId, title, type, url);
    } else {
        addMaterial(title, type, url);
    }

    closeModal();
});

materialList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;

    const action = btn.dataset.action;
    const id     = btn.dataset.id;

    if (action === 'edit') {
        const materials = getMaterials();
        const mat = materials.find(m => m.id === id);
        if (mat) openModal(mat);
    }

    if (action === 'delete') {
        if (confirm('Are you sure you want to delete this material?')) {
            deleteMaterial(id);
        }
    }
});

// ── Init ─────────────────────────────────────────────────────
setModuleHeader();
renderMaterials();
