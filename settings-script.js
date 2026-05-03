// ============================================================
// Settings Page – Profile, Data Management, About
// ============================================================

const PROFILE_KEY  = 'app_profile';
const MODULES_KEY  = 'app_modules';
const MATERI_KEY   = 'app_materials';
const ABOUT_KEY    = 'app_about';

const ABOUT_DEFAULTS = { appName: 'Modul App', version: '1.0.0', developer: 'Gokil', github: 'https://github.com/gokil' };

// ── DOM ──────────────────────────────────────────────────────
const profileForm   = document.getElementById('profile-form');
const inputName     = document.getElementById('input-name');
const inputEmail    = document.getElementById('input-email');
const btnExport     = document.getElementById('btn-export');
const btnImport     = document.getElementById('btn-import');
const btnReset      = document.getElementById('btn-reset');
const toastEl       = document.getElementById('toast');
const sidebarName   = document.getElementById('profile-sidebar-name');
const sidebarEmail  = document.getElementById('profile-sidebar-email');
const sidebarAvatar = document.getElementById('profile-avatar');

// About DOM
const aboutView       = document.getElementById('about-view');
const aboutEdit       = document.getElementById('about-edit');
const btnAboutEdit    = document.getElementById('btn-about-edit');
const btnAboutSave    = document.getElementById('btn-about-save');
const btnAboutCancel  = document.getElementById('btn-about-cancel');
const aboutAppname    = document.getElementById('about-appname');
const aboutVersion    = document.getElementById('about-version');
const aboutDeveloper  = document.getElementById('about-developer');
const aboutGithub     = document.getElementById('about-github');
const aboutAppnameD   = document.getElementById('about-appname-display');
const aboutVersionD   = document.getElementById('about-version-display');
const aboutDeveloperD = document.getElementById('about-developer-display');
const aboutGithubD    = document.getElementById('about-github-display');

// ── Sidebar Toggle ──────────────────────────────────────────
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
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !sidebar.classList.contains('-translate-x-full')) closeSidebar();
});

// ── Toast ────────────────────────────────────────────────────
let toastTimer = null;
function showToast(msg, color = 'bg-blush-500') {
    toastEl.className = 'toast ' + color;
    toastEl.textContent = msg;
    void toastEl.offsetWidth;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2500);
}

// ── Profile ──────────────────────────────────────────────────
function loadProfile() {
    const raw = localStorage.getItem(PROFILE_KEY);
    const profile = raw ? JSON.parse(raw) : { name: 'Gokil', email: 'admin@modul.app' };
    inputName.value  = profile.name || '';
    inputEmail.value = profile.email || '';
    updateSidebarProfile(profile);
}

function updateSidebarProfile(profile) {
    const name = profile.name || 'User';
    sidebarName.textContent  = name;
    sidebarEmail.textContent = profile.email || '';
    sidebarAvatar.textContent = name.charAt(0).toUpperCase();
}

profileForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const profile = { name: inputName.value.trim(), email: inputEmail.value.trim() };
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    updateSidebarProfile(profile);
    showToast('✅ Profile saved!');
});

// ── About ────────────────────────────────────────────────────
function getAbout() {
    const raw = localStorage.getItem(ABOUT_KEY);
    return raw ? JSON.parse(raw) : { ...ABOUT_DEFAULTS };
}

function renderAboutView() {
    const about = getAbout();
    aboutAppnameD.textContent  = about.appName || ABOUT_DEFAULTS.appName;
    aboutVersionD.textContent  = about.version || ABOUT_DEFAULTS.version;
    aboutDeveloperD.textContent = about.developer || ABOUT_DEFAULTS.developer;

    const gh = about.github || ABOUT_DEFAULTS.github;
    aboutGithubD.href = gh;
    aboutGithubD.textContent = gh.replace(/^https?:\/\//, '');
}

function enterAboutEdit() {
    const about = getAbout();
    aboutAppname.value   = about.appName || '';
    aboutVersion.value   = about.version || '';
    aboutDeveloper.value = about.developer || '';
    aboutGithub.value    = about.github || '';

    aboutView.classList.add('hidden');
    aboutEdit.classList.remove('hidden');
    btnAboutEdit.classList.add('hidden');
}

function exitAboutEdit() {
    aboutView.classList.remove('hidden');
    aboutEdit.classList.add('hidden');
    btnAboutEdit.classList.remove('hidden');
}

btnAboutEdit.addEventListener('click', enterAboutEdit);
btnAboutCancel.addEventListener('click', exitAboutEdit);

btnAboutSave.addEventListener('click', () => {
    const about = {
        appName:   aboutAppname.value.trim()   || ABOUT_DEFAULTS.appName,
        version:   aboutVersion.value.trim()   || ABOUT_DEFAULTS.version,
        developer: aboutDeveloper.value.trim() || ABOUT_DEFAULTS.developer,
        github:    aboutGithub.value.trim()    || ABOUT_DEFAULTS.github,
    };
    localStorage.setItem(ABOUT_KEY, JSON.stringify(about));
    renderAboutView();
    exitAboutEdit();
    showToast('✅ About info saved!');
});

// ── Export ────────────────────────────────────────────────────
btnExport.addEventListener('click', () => {
    const data = {
        app_modules:   JSON.parse(localStorage.getItem(MODULES_KEY) || '[]'),
        app_materials: JSON.parse(localStorage.getItem(MATERI_KEY)  || '[]'),
        app_profile:   JSON.parse(localStorage.getItem(PROFILE_KEY) || '{}'),
        app_about:     JSON.parse(localStorage.getItem(ABOUT_KEY)   || '{}'),
        exportedAt:    new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = `modul-app-backup-${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('📦 Data exported!', 'bg-emerald-500');
});

// ── Import ───────────────────────────────────────────────────
btnImport.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
        try {
            const data = JSON.parse(ev.target.result);
            if (data.app_modules)   localStorage.setItem(MODULES_KEY, JSON.stringify(data.app_modules));
            if (data.app_materials) localStorage.setItem(MATERI_KEY,  JSON.stringify(data.app_materials));
            if (data.app_profile) {
                localStorage.setItem(PROFILE_KEY, JSON.stringify(data.app_profile));
                loadProfile();
            }
            if (data.app_about) {
                localStorage.setItem(ABOUT_KEY, JSON.stringify(data.app_about));
                renderAboutView();
            }
            showToast('✅ Data imported successfully!', 'bg-blue-500');
        } catch {
            showToast('❌ Invalid JSON file!', 'bg-red-400');
        }
    };
    reader.readAsText(file);
    e.target.value = '';
});

// ── Reset ────────────────────────────────────────────────────
btnReset.addEventListener('click', () => {
    if (!confirm('⚠️ Are you sure? This will delete ALL modules, materials, profile, and about data. This cannot be undone.')) return;
    localStorage.removeItem(MODULES_KEY);
    localStorage.removeItem(MATERI_KEY);
    localStorage.removeItem(PROFILE_KEY);
    localStorage.removeItem(ABOUT_KEY);
    loadProfile();
    renderAboutView();
    showToast('🗑️ All data has been reset!', 'bg-red-400');
});

// ── Init ─────────────────────────────────────────────────────
loadProfile();
renderAboutView();
