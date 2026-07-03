const authPanel = document.getElementById("authPanel");
const appPanel = document.getElementById("appPanel");
const authForm = document.getElementById("authForm");
const authTitle = document.getElementById("authTitle");
const authSubmit = document.getElementById("authSubmit");
const authToggle = document.getElementById("authToggle");
const nameField = document.getElementById("nameField");
const authMessage = document.getElementById("authMessage");
const userName = document.getElementById("userName");
const homeSettingsControl = document.getElementById("homeSettingsControl");
const homeSettingsToggle = document.getElementById("homeSettingsToggle");
const homeSettingsMenu = document.getElementById("homeSettingsMenu");

let authMode = "login";
let homeSettingsOpen = false;

function setAuthMode(mode) {
    authMode = mode;
    const isRegister = mode === "register";
    authTitle.innerText = isRegister ? "Criar conta" : "Entrar";
    authSubmit.innerText = isRegister ? "Cadastrar" : "Entrar";
    authToggle.innerText = isRegister ? "Já tenho conta" : "Criar nova conta";
    nameField.style.display = isRegister ? "block" : "none";
    authMessage.innerText = "";
}

async function refreshAuth() {
    try {
        const { user } = await HomewrksAPI.me();
        if (user) {
            authPanel.style.display = "none";
            appPanel.style.display = "block";
            userName.innerText = user.name;
            await renderLanguageProgress();
            return;
        }

        authPanel.style.display = "block";
        appPanel.style.display = "none";
    } catch (error) {
        authPanel.style.display = "block";
        appPanel.style.display = "block";
        userName.innerText = "modo demo";
        authMessage.innerText = "Não consegui conectar ao servidor de login. Você ainda pode abrir as atividades, mas o progresso não será salvo.";
    }
}

async function renderLanguageProgress() {
    const cards = [...document.querySelectorAll(".language-card[data-language]")];
    if (!cards.length) return;

    try {
        const [{ progress }, { activities }] = await Promise.all([
            HomewrksAPI.progress(),
            HomewrksAPI.activities()
        ]);
        const byLanguage = {};
        (activities || []).forEach(activity => {
            byLanguage[activity.language] ||= { total: 0, done: 0 };
            byLanguage[activity.language].total++;
        });
        (progress || []).forEach(item => {
            if (!item.completed) return;
            byLanguage[item.language] ||= { total: 0, done: 0 };
            byLanguage[item.language].done++;
        });

        cards.forEach(card => {
            const language = card.dataset.language;
            const summary = byLanguage[language] || { total: 0, done: 0 };
            const percent = summary.total ? Math.round((summary.done / summary.total) * 100) : 0;
            const bar = card.querySelector(".language-progress span");
            const label = card.querySelector(".language-progress-label");
            if (bar) bar.style.width = `${percent}%`;
            if (label) label.innerText = `${percent}% · ${summary.done}/${summary.total}`;
        });
    } catch (error) {
        console.warn(error.message);
    }
}

authToggle.onclick = () => {
    setAuthMode(authMode === "login" ? "register" : "login");
};

authForm.onsubmit = async event => {
    event.preventDefault();
    authMessage.innerText = "";
    authSubmit.disabled = true;

    const form = new FormData(authForm);
    const payload = {
        name: form.get("name"),
        email: form.get("email"),
        password: form.get("password")
    };

    try {
        if (authMode === "register") {
            await HomewrksAPI.register(payload);
        } else {
            await HomewrksAPI.login(payload);
        }
        authForm.reset();
        await refreshAuth();
    } catch (error) {
        authMessage.innerText = error.message;
    } finally {
        authSubmit.disabled = false;
    }
};

async function logout() {
    try {
        await HomewrksAPI.logout();
    } finally {
        homeSettingsOpen = false;
        renderHomeSettings();
        await refreshAuth();
    }
}

function renderHomeSettings() {
    if (!homeSettingsToggle || !homeSettingsMenu) return;
    homeSettingsMenu.hidden = !homeSettingsOpen;
    homeSettingsToggle.classList.toggle("active", homeSettingsOpen);
    homeSettingsToggle.setAttribute("aria-expanded", homeSettingsOpen ? "true" : "false");
}

homeSettingsToggle?.addEventListener("click", event => {
    event.stopPropagation();
    homeSettingsOpen = !homeSettingsOpen;
    renderHomeSettings();
});

homeSettingsMenu?.querySelector("[data-settings-action='logout']")?.addEventListener("click", logout);

document.addEventListener("click", event => {
    if (!homeSettingsOpen || homeSettingsControl?.contains(event.target)) return;
    homeSettingsOpen = false;
    renderHomeSettings();
});

document.addEventListener("keydown", event => {
    if (event.key !== "Escape" || !homeSettingsOpen) return;
    homeSettingsOpen = false;
    renderHomeSettings();
});

setAuthMode("login");
refreshAuth();
