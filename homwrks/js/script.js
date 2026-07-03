let atual = [];
let indice = 0;
let selecionado = null;
let acertos = 0;
let respondida = false;
let atividadeAtual = "";
let atividadeMeta = null;
let atividadeEntry = null;
let idioma = "en";
let dragResposta = null;
let bancoResposta = null;
let ordemResposta = [];
let paresResposta = {};
let paresFila = [];
let paresVisiveis = [];
let parSelecionado = null;
let classificarSelecionado = null;
let classificarResposta = {};
let pronunciaResposta = null;
let reconhecimentoAtual = null;
let gravadorPronuncia = null;
let streamPronuncia = null;
let partesAudioPronuncia = [];
let audioPronunciaUrl = "";
let inicioPronuncia = 0;
let fimPronuncia = 0;
let feedbackPronunciaAtual = null;
let dicasUsadas = 0;
let progressoPorAtividade = {};
let progressoAtual = null;
let maiorQuestaoRespondida = 0;
let questoesErradas = new Map();
let favoritosPorChave = new Map();
let puloLiberado = false;
let progressoCarregado = false;
let bloqueiosAtivos = false;
let desbloqueioAlvo = null;
let bancoFocadoCache = null;
const entradasIdiomaCache = {};
const entradasDicionarioCache = {};
let varianteVoz = "";
let velocidadeAudio = "normal";
try {
    varianteVoz = localStorage.getItem("homewrks_voice_variant") || "";
    velocidadeAudio = localStorage.getItem("homewrks_speech_rate") || "normal";
} catch (error) {
    varianteVoz = "";
    velocidadeAudio = "normal";
}

const perguntaEl = document.getElementById("pergunta");
const opcoesEl = document.getElementById("opcoes");
const feedbackEl = document.getElementById("feedback");
const barraEl = document.getElementById("barra");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
let skipBtn = document.getElementById("skipBtn");
const contadorEl = document.getElementById("contador");
const placarEl = document.getElementById("placar");
const tituloAtividadeEl = document.getElementById("tituloAtividade");
const checkBtn = document.getElementById("btn");
const hintBtn = document.getElementById("hintBtn");
const mediaBox = document.getElementById("mediaBox");
const studentLine = document.getElementById("studentLine");
const menuEl = document.getElementById("menu");
const quizEl = document.getElementById("quiz");
let activityListEl = document.getElementById("activityList");
let activityFiltersEl = document.getElementById("activityFilters");
let dictionaryToolEl = document.getElementById("dictionaryTool");
let translatorDirection = "pt-target";
let dictionaryOpen = false;
let filtrosAbertos = false;
let resetMenuOpen = false;
let abaMenuAtual = "trilha";

const niveisDisponiveis = ["A1", "A2", "B1", "B2"];
const modosDisponiveis = [
    { key: "todos", label: "Todos" },
    { key: "match", label: "Match" },
    { key: "escrita", label: "Escrita" },
    { key: "escuta", label: "Escuta" },
    { key: "multipla", label: "Múltipla escolha" },
    { key: "revisao", label: "Revisar erros" },
    { key: "memoria", label: "Memória" },
    { key: "favoritos", label: "Favoritos" },
    { key: "flashcards", label: "Flashcards" },
    { key: "ditado", label: "Ditado" },
    { key: "imagem", label: "Imagem" },
    { key: "ordenar", label: "Ordenar" },
    { key: "banco", label: "Banco de palavras" },
    { key: "classificar", label: "Classificar" },
    { key: "pronuncia", label: "Pronúncia" },
    { key: "prova", label: "Prova" },
    { key: "audio", label: "Áudio" }
];
let filtroNivelAtual = "A1";
let filtroModoAtual = "todos";

const textos = {
    en: {
        select: "Select an option.",
        write: "Write your answer.",
        drag: "Drag or tap an option first.",
        wordBank: "Choose a word from the bank.",
        order: "Build the sentence first.",
        pairs: "Match all pairs first.",
        classify: "Classify every word first.",
        correct: "Correct!",
        wrong: "Not quite.",
        review: "Review the rule and try the next one.",
        finished: "Finished!",
        final: score => `Great job! You got ${score.acertos} out of ${score.total}.`,
        count: (n, total) => `Question ${n} of ${total}`,
        score: (n, streak) => `${n} correct${streak > 1 ? ` · ${streak} streak` : ""}`,
        resume: n => `Continuing from question ${n}.`,
        hint: "Hint",
        noHint: "No hint for this one yet.",
        audio: "🔊",
        loading: "Loading activity...",
        pronunciation: "Pronunciation",
        say: "Speak",
        heard: value => `I heard: ${value}`,
        micUnsupported: "Speech recognition is not available in this browser.",
        micStart: "Speak now...",
        filterLevel: "Level",
        filterMode: "Mode",
        filterEmpty: "No activity in this filter yet.",
        dictionaryTitle: "Tradutor",
        dictionaryIntro: "Traduza frases e, quando quiser, veja o significado das palavras.",
        dictionaryPlaceholder: "Digite uma palavra ou frase",
        dictionarySearch: "Buscar significado",
        dictionaryTranslate: "Traduzir frase",
        dictionaryNotFound: "Ainda não encontrei essa palavra no banco local.",
        approximateTranslation: "Tradução aproximada",
        exactTranslation: "Tradução encontrada",
        examples: "Exemplos rápidos"
        ,
        toolsDictionary: "Tradutor",
        closeDictionary: "Fechar tradutor",
        filters: "Filtros",
        hideFilters: "Ocultar filtros",
        activeFilters: (level, mode) => `${level} · ${mode}`,
        settings: "Settings",
        openSettings: "Open settings",
        signOut: "Sign out",
        resetProgress: "Resetar progresso",
        resetAll: "Resetar tudo",
        resetEnglish: "Resetar inglês",
        resetSpanish: "Resetar espanhol",
        resetFrench: "Resetar francês",
        resetConfirm: label => `Tem certeza que deseja resetar ${label}?`,
        resetDone: "Progresso resetado.",
        favorite: "Favoritar",
        unfavorite: "Remover favorito",
        favoriteSaved: "Adicionado aos favoritos.",
        favoriteRemoved: "Removido dos favoritos.",
        noReview: "Nenhum erro salvo ainda. Complete atividades e seus erros aparecerão aqui.",
        noFavorites: "Marque frases com ☆ para estudar seus favoritos aqui.",
        flip: "Virar",
        showAnswer: "Mostrar resposta",
        examHint: "Modo prova",
        finalExam: score => `Nota final: ${Math.round((score.acertos / score.total) * 100)}% · ${score.acertos}/${score.total}`,
        audioLibrary: "Biblioteca de áudio",
        listenRepeat: "Ouça, repita e avance quando estiver pronto.",
        dashboardTabs: { trilha: "Trail", habilidades: "Skills", revisao: "Review", biblioteca: "Library" },
        dashboardSubtitle: "Choose what you want to practice now.",
        dashboardStats: { progress: "Progress", completed: "Completed", review: "Errors", favorites: "Favorites", progressCount: (done, total) => `${done} of ${total} activities` },
        dashboardActions: { review: "Review errors", favorites: "Open favorites" },
        sectionTitles: {
            trilha: "Level path",
            habilidades: "Practice by skill",
            revisao: "Personal review",
            biblioteca: "Study library"
        },
        sectionDescriptions: {
            trilha: "Regular activities organized by level.",
            habilidades: "Choose one specific skill and practice it deeply.",
            revisao: "Use your saved mistakes and difficult phrases.",
            biblioteca: "Audio, flashcards and study tools."
        },
        startActivity: "Start",
        continueActivity: "Continue",
        lockedShort: "Locked",
        lockedBy: title => `Complete ${title} to unlock this activity.`,
        unlockChallenge: "Unlock with 3 correct answers",
        unlockChallengeTitle: title => `Unlock: ${title}`,
        unlockChallengeIntro: title => `Answer 3 quick questions about ${title} to unlock this activity.`,
        unlockChallengeSuccess: title => `${title} unlocked.`,
        unlockChallengeFail: "You need 3 correct answers to unlock it. Try again.",
        skipBlock: "Skip to next block",
        skipUnlocked: (streak, needed) => `${streak}/${needed} correct in a row. You can skip this block.`,
        skipDone: "Next block unlocked.",
        noNextBlock: "There is no next block yet.",
        memoryTitle: "Sistema de memória",
        memoryDescription: "Revise no tempo certo: hoje, amanhã, em 3 dias e em 1 semana.",
        memoryEmpty: "Ainda não há itens na memória. Erros e favoritos entram aqui automaticamente.",
        memoryBuckets: { today: "Hoje", tomorrow: "Amanhã", threeDays: "Em 3 dias", week: "Em 1 semana" },
        vocabThemeTitle: theme => `Vocabulário: ${theme}`,
        voice: "Voz",
        speechSpeed: "Velocidade",
        voiceProfiles: { us: "Inglês EUA", uk: "Inglês UK", fr: "Francês", latam: "Espanhol LATAM", spain: "Espanhol Espanha" },
        speedLabels: { slow: "Lento", normal: "Normal", fast: "Rápido" },
        playRecording: "Ouvir minha voz",
        recordingUnavailable: "Gravação indisponível neste navegador.",
        pronunciationGood: "Boa pronúncia. Continue nesse ritmo.",
        pronunciationSlow: "Tente falar mais devagar e separar melhor as palavras.",
        pronunciationWeakWord: word => `Essa palavra precisa melhorar: ${word}.`
    },
    fr: {
        select: "Choisissez une option.",
        write: "Écrivez votre réponse.",
        drag: "Glissez ou touchez une option.",
        wordBank: "Choisissez un mot dans la banque.",
        order: "Construisez d'abord la phrase.",
        pairs: "Associez toutes les paires.",
        classify: "Classez tous les mots.",
        correct: "Correct !",
        wrong: "Pas tout à fait.",
        review: "Relisez la règle et essayez la suivante.",
        finished: "Terminé !",
        final: score => `Bravo ! Vous avez ${score.acertos} bonne(s) réponse(s) sur ${score.total}.`,
        count: (n, total) => `Question ${n} sur ${total}`,
        score: (n, streak) => `${n} correcte(s)${streak > 1 ? ` · série ${streak}` : ""}`,
        resume: n => `Reprise à la question ${n}.`,
        hint: "Indice",
        noHint: "Pas encore d'indice pour cette question.",
        audio: "🔊",
        loading: "Chargement de l'activité...",
        pronunciation: "Prononciation",
        say: "Parler",
        heard: value => `J'ai entendu : ${value}`,
        micUnsupported: "La reconnaissance vocale n'est pas disponible dans ce navigateur.",
        micStart: "Parlez maintenant...",
        filterLevel: "Niveau",
        filterMode: "Mode",
        filterEmpty: "Aucune activité dans ce filtre pour le moment.",
        dictionaryTitle: "Traducteur",
        dictionaryIntro: "Traduisez des phrases et consultez le sens des mots quand vous voulez.",
        dictionaryPlaceholder: "Tapez un mot ou une phrase",
        dictionarySearch: "Chercher le sens",
        dictionaryTranslate: "Traduire la phrase",
        dictionaryNotFound: "Je n'ai pas encore trouvé ce mot dans la base locale.",
        approximateTranslation: "Traduction approximative",
        exactTranslation: "Traduction trouvée",
        examples: "Exemples rapides"
        ,
        toolsDictionary: "Traducteur",
        closeDictionary: "Fermer le traducteur",
        filters: "Filtres",
        hideFilters: "Masquer les filtres",
        activeFilters: (level, mode) => `${level} · ${mode}`,
        settings: "Réglages",
        openSettings: "Ouvrir les réglages",
        signOut: "Sortir",
        resetProgress: "Réinitialiser",
        resetAll: "Tout réinitialiser",
        resetEnglish: "Réinitialiser anglais",
        resetSpanish: "Réinitialiser espagnol",
        resetFrench: "Réinitialiser français",
        resetConfirm: label => `Voulez-vous réinitialiser ${label} ?`,
        resetDone: "Progression réinitialisée.",
        favorite: "Ajouter aux favoris",
        unfavorite: "Retirer des favoris",
        favoriteSaved: "Ajouté aux favoris.",
        favoriteRemoved: "Retiré des favoris.",
        noReview: "Aucune erreur sauvegardée pour le moment. Terminez des activités et elles apparaîtront ici.",
        noFavorites: "Marquez des phrases avec ☆ pour les revoir ici.",
        flip: "Retourner",
        showAnswer: "Voir la réponse",
        examHint: "Mode examen",
        finalExam: score => `Note finale : ${Math.round((score.acertos / score.total) * 100)}% · ${score.acertos}/${score.total}`,
        audioLibrary: "Bibliothèque audio",
        listenRepeat: "Écoutez, répétez et avancez quand vous êtes prêt.",
        dashboardTabs: { trilha: "Parcours", habilidades: "Compétences", revisao: "Révision", biblioteca: "Bibliothèque" },
        dashboardSubtitle: "Choisissez ce que vous voulez pratiquer maintenant.",
        dashboardStats: { progress: "Progression", completed: "Terminées", review: "Erreurs", favorites: "Favoris", progressCount: (done, total) => `${done} sur ${total} activités` },
        dashboardActions: { review: "Réviser les erreurs", favorites: "Ouvrir les favoris" },
        sectionTitles: {
            trilha: "Parcours par niveau",
            habilidades: "Pratique par compétence",
            revisao: "Révision personnelle",
            biblioteca: "Bibliothèque d'étude"
        },
        sectionDescriptions: {
            trilha: "Activités régulières organisées par niveau.",
            habilidades: "Choisissez une compétence précise et entraînez-vous.",
            revisao: "Utilisez vos erreurs sauvegardées et phrases difficiles.",
            biblioteca: "Audio, flashcards et outils d'étude."
        },
        startActivity: "Commencer",
        continueActivity: "Continuer",
        lockedShort: "Bloqué",
        lockedBy: title => `Terminez ${title} pour débloquer cette activité.`,
        unlockChallenge: "Débloquer avec 3 réponses",
        unlockChallengeTitle: title => `Débloquer : ${title}`,
        unlockChallengeIntro: title => `Répondez à 3 questions rapides sur ${title} pour débloquer cette activité.`,
        unlockChallengeSuccess: title => `${title} est débloquée.`,
        unlockChallengeFail: "Il faut 3 bonnes réponses pour débloquer. Réessayez.",
        skipBlock: "Passer au bloc suivant",
        skipUnlocked: (streak, needed) => `${streak}/${needed} bonnes réponses de suite. Vous pouvez passer ce bloc.`,
        skipDone: "Bloc suivant débloqué.",
        noNextBlock: "Il n'y a pas encore de bloc suivant.",
        memoryTitle: "Système de mémoire",
        memoryDescription: "Révisez au bon moment : aujourd'hui, demain, dans 3 jours et dans 1 semaine.",
        memoryEmpty: "Il n'y a pas encore d'items en mémoire. Les erreurs et favoris arrivent ici automatiquement.",
        memoryBuckets: { today: "Aujourd'hui", tomorrow: "Demain", threeDays: "Dans 3 jours", week: "Dans 1 semaine" },
        vocabThemeTitle: theme => `Vocabulaire : ${theme}`,
        voice: "Voix",
        speechSpeed: "Vitesse",
        voiceProfiles: { us: "Anglais USA", uk: "Anglais UK", fr: "Français", latam: "Espagnol LATAM", spain: "Espagnol Espagne" },
        speedLabels: { slow: "Lent", normal: "Normal", fast: "Rapide" },
        playRecording: "Écouter ma voix",
        recordingUnavailable: "Enregistrement indisponible dans ce navigateur.",
        pronunciationGood: "Bonne prononciation. Continuez comme ça.",
        pronunciationSlow: "Essayez de parler plus lentement et de mieux séparer les mots.",
        pronunciationWeakWord: word => `Ce mot doit être amélioré : ${word}.`
    },
    es: {
        select: "Elige una opción.",
        write: "Escribe tu respuesta.",
        drag: "Arrastra o toca una opción primero.",
        wordBank: "Elige una palabra del banco.",
        order: "Construye la frase primero.",
        pairs: "Une todas las parejas primero.",
        classify: "Clasifica todas las palabras primero.",
        correct: "Correcto.",
        wrong: "Casi.",
        review: "Revisa la regla y prueba la siguiente.",
        finished: "Terminado.",
        final: score => `Muy bien. Tienes ${score.acertos} respuesta(s) correcta(s) de ${score.total}.`,
        count: (n, total) => `Pregunta ${n} de ${total}`,
        score: (n, streak) => `${n} correctas${streak > 1 ? ` · racha ${streak}` : ""}`,
        resume: n => `Continuando desde la pregunta ${n}.`,
        hint: "Pista",
        noHint: "Todavía no hay pista para esta pregunta.",
        audio: "🔊",
        loading: "Cargando actividad...",
        pronunciation: "Pronunciación",
        say: "Hablar",
        heard: value => `Escuché: ${value}`,
        micUnsupported: "El reconocimiento de voz no está disponible en este navegador.",
        micStart: "Habla ahora...",
        filterLevel: "Nivel",
        filterMode: "Modo",
        filterEmpty: "Todavía no hay actividad en este filtro.",
        dictionaryTitle: "Traductor",
        dictionaryIntro: "Traduce frases y consulta el significado de las palabras cuando quieras.",
        dictionaryPlaceholder: "Escribe una palabra o frase",
        dictionarySearch: "Buscar significado",
        dictionaryTranslate: "Traducir frase",
        dictionaryNotFound: "Todavía no encontré esa palabra en la base local.",
        approximateTranslation: "Traducción aproximada",
        exactTranslation: "Traducción encontrada",
        examples: "Ejemplos rápidos"
        ,
        toolsDictionary: "Traductor",
        closeDictionary: "Cerrar traductor",
        filters: "Filtros",
        hideFilters: "Ocultar filtros",
        activeFilters: (level, mode) => `${level} · ${mode}`,
        settings: "Configuración",
        openSettings: "Abrir configuración",
        signOut: "Salir",
        resetProgress: "Reiniciar progreso",
        resetAll: "Reiniciar todo",
        resetEnglish: "Reiniciar inglés",
        resetSpanish: "Reiniciar español",
        resetFrench: "Reiniciar francés",
        resetConfirm: label => `¿Seguro que quieres reiniciar ${label}?`,
        resetDone: "Progreso reiniciado.",
        favorite: "Marcar favorito",
        unfavorite: "Quitar favorito",
        favoriteSaved: "Agregado a favoritos.",
        favoriteRemoved: "Quitado de favoritos.",
        noReview: "Todavía no hay errores guardados. Completa actividades y aparecerán aquí.",
        noFavorites: "Marca frases con ☆ para repasarlas aquí.",
        flip: "Girar",
        showAnswer: "Ver respuesta",
        examHint: "Modo prueba",
        finalExam: score => `Nota final: ${Math.round((score.acertos / score.total) * 100)}% · ${score.acertos}/${score.total}`,
        audioLibrary: "Biblioteca de audio",
        listenRepeat: "Escucha, repite y avanza cuando estés listo.",
        dashboardTabs: { trilha: "Ruta", habilidades: "Habilidades", revisao: "Repaso", biblioteca: "Biblioteca" },
        dashboardSubtitle: "Elige qué quieres practicar ahora.",
        dashboardStats: { progress: "Progreso", completed: "Terminadas", review: "Errores", favorites: "Favoritos", progressCount: (done, total) => `${done} de ${total} actividades` },
        dashboardActions: { review: "Repasar errores", favorites: "Abrir favoritos" },
        sectionTitles: {
            trilha: "Ruta por nivel",
            habilidades: "Práctica por habilidad",
            revisao: "Repaso personal",
            biblioteca: "Biblioteca de estudio"
        },
        sectionDescriptions: {
            trilha: "Actividades regulares organizadas por nivel.",
            habilidades: "Elige una habilidad específica y practícala.",
            revisao: "Usa tus errores guardados y frases difíciles.",
            biblioteca: "Audio, flashcards y herramientas de estudio."
        },
        startActivity: "Empezar",
        continueActivity: "Continuar",
        lockedShort: "Bloqueada",
        lockedBy: title => `Completa ${title} para desbloquear esta actividad.`,
        unlockChallenge: "Desbloquear con 3 aciertos",
        unlockChallengeTitle: title => `Desbloquear: ${title}`,
        unlockChallengeIntro: title => `Responde 3 preguntas rápidas sobre ${title} para desbloquear esta actividad.`,
        unlockChallengeSuccess: title => `${title} desbloqueada.`,
        unlockChallengeFail: "Necesitas 3 respuestas correctas para desbloquear. Inténtalo otra vez.",
        skipBlock: "Saltar al siguiente bloque",
        skipUnlocked: (streak, needed) => `${streak}/${needed} correctas seguidas. Puedes saltar este bloque.`,
        skipDone: "Siguiente bloque desbloqueado.",
        noNextBlock: "Todavía no hay un siguiente bloque.",
        memoryTitle: "Sistema de memoria",
        memoryDescription: "Repasa en el momento justo: hoy, mañana, en 3 días y en 1 semana.",
        memoryEmpty: "Todavía no hay elementos en la memoria. Errores y favoritos entran aquí automáticamente.",
        memoryBuckets: { today: "Hoy", tomorrow: "Mañana", threeDays: "En 3 días", week: "En 1 semana" },
        vocabThemeTitle: theme => `Vocabulario: ${theme}`,
        voice: "Voz",
        speechSpeed: "Velocidad",
        voiceProfiles: { us: "Inglés EUA", uk: "Inglés UK", fr: "Francés", latam: "Español LATAM", spain: "Español España" },
        speedLabels: { slow: "Lento", normal: "Normal", fast: "Rápido" },
        playRecording: "Escuchar mi voz",
        recordingUnavailable: "La grabación no está disponible en este navegador.",
        pronunciationGood: "Buena pronunciación. Sigue así.",
        pronunciationSlow: "Intenta hablar más despacio y separar mejor las palabras.",
        pronunciationWeakWord: word => `Esta palabra necesita mejorar: ${word}.`
    }
};

let streak = 0;
const QUESTOES_FOCADAS = 14;
const QUESTOES_TRILHA = 18;

function detectarIdioma() {
    if (window.location.href.includes("french")) return "fr";
    if (window.location.href.includes("spanish")) return "es";
    return "en";
}

function entradasDoIdioma(lang = idioma) {
    if (entradasIdiomaCache[lang]) return entradasIdiomaCache[lang];
    const catalogo = window.HomewrksCatalog || {};
    const entradas = catalogo[lang] || [];
    const base = Array.isArray(entradas) ? entradas : [];
    entradasIdiomaCache[lang] = [...base, ...gerarEntradasDaTrilha(lang), ...gerarEntradasFocadas(lang)];
    return entradasIdiomaCache[lang];
}

function capitalizarTema(tema) {
    const texto = String(tema || "").trim();
    return texto ? texto.charAt(0).toUpperCase() + texto.slice(1) : "Practice";
}

function gerarEntradasDaTrilha(lang) {
    const banco = bancoFocado();
    const dados = banco[lang] || banco.en;
    const descricoes = {
        en: tema => `Mixed path with listening, match, writing and quiz for ${tema}.`,
        fr: tema => `Parcours mixte avec écoute, match, écriture et quiz: ${tema}.`,
        es: tema => `Ruta mixta con escucha, match, escritura y prueba: ${tema}.`
    };

    return niveisDisponiveis.filter(level => level !== "A1").map(level => {
        const nivel = dados.levels[level] || dados.levels.A1;
        const titulo = `${level} · ${capitalizarTema(nivel.tema)}`;
        return {
            key: `path_${lang}_${level.toLowerCase()}`,
            title: titulo,
            description: (descricoes[lang] || descricoes.en)(nivel.tema),
            level,
            question_count: QUESTOES_TRILHA,
            loader: () => ({
                titulo,
                nivel: level,
                atividades: gerarAtividadesDaTrilha(dados, nivel, lang, level)
            })
        };
    });
}

function getActivityEntry(tipo) {
    return entradasDoIdioma().find(item => item.key === tipo);
}

function chaveDeProgresso(lang, level, key) {
    return `${lang}:${level || "A1"}:${key}`;
}

function chaveDaEntrada(entry) {
    return chaveDeProgresso(idioma, entry.level || "A1", entry.key);
}

function valorBooleano(valor) {
    if (valor === true) return true;
    if (valor === false || valor === null || valor === undefined) return false;
    if (typeof valor === "number") return valor === 1;
    const texto = String(valor).trim().toLowerCase();
    return ["1", "true", "yes", "sim"].includes(texto);
}

function normalizarProgresso(progress) {
    if (!progress) return null;
    let wrong = [];
    try {
        wrong = JSON.parse(progress.wrong_items || "[]");
    } catch (error) {
        wrong = [];
    }

    return {
        ...progress,
        current_index: Number(progress.current_index || 0),
        answered_count: Number(progress.answered_count || progress.current_index || 0),
        correct: Number(progress.correct || 0),
        total: Number(progress.total || 0),
        completed: valorBooleano(progress.completed),
        wrong_items: Array.isArray(wrong) ? wrong : []
    };
}

const sequenciasA1 = {
    en: [
        { key: "verb", title: "Verb To Be" },
        { key: "wh", title: "WH Questions" },
        { key: "negative", title: "Negative Sentences" },
        { key: "questions", title: "Questions with To Be" },
        { key: "pronouns", title: "Pronouns" },
        { key: "thisthat", title: "This / That" },
        { key: "articles", title: "A / An / The" },
        { key: "plurals", title: "Singular / Plural" },
        { key: "numbers_en", title: "Numbers 1-20" },
        { key: "family_en", title: "Family" },
        { key: "classroom_en", title: "Classroom Objects" },
        { key: "prepositions_en", title: "Prepositions" },
        { key: "days_en", title: "Days of the Week" },
        { key: "present_simple_en", title: "Present Simple" },
        { key: "food_en", title: "Food" },
        { key: "sentence_builder_en", title: "Sentence Builder" },
        { key: "listening_lab_en", title: "Listening Lab" },
        { key: "mini_dialogues_en", title: "Mini Dialogues" },
        { key: "word_families_en", title: "Word Families" },
        { key: "smart_review_en", title: "Smart Review" },
        { key: "translation_match_en", title: "Portuguese Match Game" }
    ],
    fr: [
        { key: "verb_fr", title: "Verbe être" },
        { key: "neg_fr", title: "Négation" },
        { key: "q_fr", title: "Questions" },
        { key: "articles_fr", title: "Articles" },
        { key: "possessifs_fr", title: "Adjectifs possessifs" },
        { key: "couleurs_fr", title: "Couleurs" },
        { key: "nombres_fr", title: "Nombres 1-20" },
        { key: "famille_fr", title: "Famille" },
        { key: "classe_fr", title: "Objets de classe" },
        { key: "prepositions_fr", title: "Prépositions" },
        { key: "jours_fr", title: "Jours de la semaine" },
        { key: "present_fr", title: "Présent régulier" },
        { key: "nourriture_fr", title: "Nourriture" },
        { key: "salutations_fr", title: "Salutations" },
        { key: "professions_fr", title: "Professions" },
        { key: "phrase_builder_fr", title: "Atelier de phrases" },
        { key: "listening_lab_fr", title: "Laboratoire d'écoute" },
        { key: "mini_dialogues_fr", title: "Mini dialogues" },
        { key: "word_families_fr", title: "Familles de mots" },
        { key: "smart_review_fr", title: "Révision active" },
        { key: "translation_match_fr", title: "Jeu Português-Français" }
    ],
    es: [
        { key: "saludos_es", title: "Saludos" },
        { key: "ser_es", title: "Verbo ser" },
        { key: "colores_es", title: "Colores" },
        { key: "numeros_es", title: "Números 1-20" },
        { key: "familia_es", title: "Familia" },
        { key: "aula_es", title: "Objetos del aula" },
        { key: "articulos_es", title: "Artículos" },
        { key: "pronombres_es", title: "Pronombres" },
        { key: "estar_es", title: "Verbo estar" },
        { key: "dias_es", title: "Días de la semana" },
        { key: "comida_es", title: "Comida" },
        { key: "preposiciones_es", title: "Preposiciones" },
        { key: "presente_es", title: "Presente regular" },
        { key: "profesiones_es", title: "Profesiones" },
        { key: "preguntas_es", title: "Preguntas" },
        { key: "sentence_builder_es", title: "Constructor de frases" },
        { key: "listening_lab_es", title: "Laboratorio de escucha" },
        { key: "mini_dialogues_es", title: "Mini diálogos" },
        { key: "word_families_es", title: "Familias de palabras" },
        { key: "smart_review_es", title: "Repaso activo" },
        { key: "translation_match_es", title: "Juego Português-Español" }
    ]
};

const prerequisitosDiretosA1 = {
    en: {
        wh: "verb",
        negative: "verb"
    }
};

const modosDesbloqueio = ["match", "escrita", "escuta", "multipla", "ditado", "imagem", "ordenar", "banco", "classificar", "pronuncia", "prova"];

function limparTituloDaAtividade(title) {
    return String(title || "").replace(/^[AB][12]\s*·\s*/i, "");
}

function itemDaSequenciaA1(lang, key) {
    return (sequenciasA1[lang] || sequenciasA1.en).find(item => item.key === key) || null;
}

function tituloDaEntrada(lang, key, fallback) {
    const entrada = entradasDoIdioma(lang).find(item => item.key === key);
    const title = entrada?.title || fallback || itemDaSequenciaA1(lang, key)?.title || key;
    return limparTituloDaAtividade(title);
}

function regraComTitulo(lang, regra) {
    if (!regra) return null;
    return {
        ...regra,
        title: tituloDaEntrada(lang, regra.key, regra.title)
    };
}

function progressoPorReferencia(lang, level, key) {
    const nivel = level || "A1";
    const chave = chaveDeProgresso(lang, nivel, key);
    const exato = progressoPorAtividade[chave];
    if (exato) return exato;

    const titulo = normalizar(tituloDaEntrada(lang, key));
    if (!titulo) return null;

    return Object.values(progressoPorAtividade).find(item => (
        item.language === lang &&
        (item.level || "A1") === nivel &&
        normalizar(item.activity_title) === titulo
    )) || null;
}

function progressoConcluido(lang, level, key) {
    return Boolean(progressoPorReferencia(lang, level, key)?.completed);
}

function itemDeDesbloqueio(item) {
    return Boolean(item?.unlock_override);
}

function progressoDesbloqueado(progress) {
    return Array.isArray(progress?.wrong_items) && progress.wrong_items.some(itemDeDesbloqueio);
}

function atividadeDesbloqueadaManualmente(entry) {
    if (!entry) return false;
    return progressoDesbloqueado(progressoDaEntrada(entry));
}

function prerequisitoA1(lang, key) {
    const sequencia = sequenciasA1[lang] || sequenciasA1.en;
    const index = sequencia.findIndex(item => item.key === key);
    if (index < 0) return null;

    const direto = prerequisitosDiretosA1[lang]?.[key];
    if (direto) {
        const itemDireto = itemDaSequenciaA1(lang, direto);
        return regraComTitulo(lang, { key: direto, level: "A1", title: itemDireto?.title });
    }

    if (index === 0) return null;
    const anterior = sequencia[index - 1];
    return regraComTitulo(lang, { key: anterior.key, level: "A1", title: anterior.title });
}

function prerequisitoDaTrilha(entry, lang) {
    const match = String(entry.key || "").match(new RegExp(`^path_${lang}_(a2|b1|b2)$`));
    if (!match) return null;
    return null;
}

function prerequisitoDaHabilidade(entry, lang) {
    const match = String(entry.key || "").match(new RegExp(`^focus_${lang}_(a1|a2|b1|b2)_(.+)$`));
    if (!match) return null;

    const level = match[1].toUpperCase();
    const mode = match[2];
    const modeIndex = modosDesbloqueio.indexOf(mode);
    const dados = bancoFocado()[lang] || bancoFocado().en;

    if (modeIndex > 0) {
        const previousMode = modosDesbloqueio[modeIndex - 1];
        return regraComTitulo(lang, {
            key: `focus_${lang}_${level.toLowerCase()}_${previousMode}`,
            level,
            title: `${level} · ${dados.labels.cards[previousMode] || previousMode}`
        });
    }

    if (level === "A1") {
        const primeiraBase = (sequenciasA1[lang] || sequenciasA1.en)[0];
        return regraComTitulo(lang, { key: primeiraBase.key, level: "A1", title: primeiraBase.title });
    }

    return regraComTitulo(lang, {
        key: `path_${lang}_${level.toLowerCase()}`,
        level,
        title: `${level} · ${capitalizarTema(dados.levels[level]?.tema || "")}`
    });
}

function prerequisitoDaEntrada(entry, lang = idioma) {
    if (!entry?.key) return null;
    return prerequisitoA1(lang, entry.key) || prerequisitoDaTrilha(entry, lang) || prerequisitoDaHabilidade(entry, lang);
}

function entradaSempreDisponivel(entry) {
    return ["revisao", "memoria", "favoritos", "flashcards", "audio"].includes(entry?.mode);
}

function estadoDesbloqueio(entry) {
    if (!bloqueiosAtivos) {
        return { locked: false, prerequisite: null, message: "" };
    }

    if (!entry || entradaSempreDisponivel(entry) || progressoDaEntrada(entry)?.completed || atividadeDesbloqueadaManualmente(entry)) {
        return { locked: false, prerequisite: null, message: "" };
    }

    const prerequisito = prerequisitoDaEntrada(entry, idioma);
    if (!prerequisito || progressoConcluido(idioma, prerequisito.level, prerequisito.key)) {
        return { locked: false, prerequisite: prerequisito, message: "" };
    }

    const textosAtuais = textos[idioma] || textos.en;
    return {
        locked: true,
        prerequisite: prerequisito,
        message: textosAtuais.lockedBy(prerequisito.title)
    };
}

function gerarEntradasFocadas(lang) {
    const banco = bancoFocado();
    const dados = banco[lang] || banco.en;
    const modos = ["match", "escrita", "escuta", "multipla", "ditado", "imagem", "ordenar", "banco", "classificar", "pronuncia", "prova"];

    const entradasNivel = niveisDisponiveis.flatMap(level => modos.map(mode => {
        const labels = dados.labels;
        const nivel = dados.levels[level] || dados.levels.A1;
        return {
            key: `focus_${lang}_${level.toLowerCase()}_${mode}`,
            title: `${level} · ${labels.cards[mode]}`,
            description: labels.descriptions[mode](nivel.tema),
            level,
            mode,
            focused: true,
            showInTrail: level !== "A1",
            question_count: QUESTOES_FOCADAS,
            loader: () => ({
                titulo: `${level} · ${labels.cards[mode]}`,
                nivel: level,
                atividades: gerarAtividadesFocadas(lang, level, mode)
            })
        };
    }));

    return [...gerarEntradasEspeciais(lang), ...entradasNivel];
}

function gerarAtividadesFocadas(lang, level, mode) {
    const banco = bancoFocado();
    const dados = banco[lang] || banco.en;
    const nivel = dados.levels[level] || dados.levels.A1;
    if (mode === "match") return gerarAtividadesDeMatch(dados, nivel, lang, level);
    if (mode === "escrita") return gerarAtividadesDeEscrita(dados, nivel, lang, level);
    if (mode === "escuta") return gerarAtividadesDeEscuta(dados, nivel, lang, level);
    if (mode === "ditado") return gerarAtividadesDeDitado(dados, nivel, lang, level);
    if (mode === "imagem") return gerarAtividadesDeImagem(dados, nivel, lang, level);
    if (mode === "ordenar") return gerarAtividadesDeOrdenar(dados, nivel, lang, level);
    if (mode === "banco") return gerarAtividadesDeBanco(dados, nivel, lang, level);
    if (mode === "classificar") return gerarAtividadesDeClassificar(dados, nivel, lang, level);
    if (mode === "pronuncia") return gerarAtividadesDePronuncia(dados, nivel, lang, level);
    if (mode === "prova") return gerarAtividadesDeProva(dados, nivel, lang, level);
    return gerarAtividadesDeMultipla(dados, nivel, lang, level);
}

function gerarAtividadesDaTrilha(dados, nivel, lang, level) {
    const frasePronuncia = nivel.frases[4 % nivel.frases.length]?.[1] || nivel.frases[0]?.[1] || "";
    const perguntasPronuncia = {
        en: "Say this sentence.",
        fr: "Prononcez cette phrase.",
        es: "Di esta frase."
    };
    const questoes = [
        ...gerarAtividadesDeMatch(dados, nivel, lang, level).slice(0, 2),
        ...gerarAtividadesDeEscuta(dados, nivel, lang, level).slice(0, 5),
        ...gerarAtividadesDeEscrita(dados, nivel, lang, level).slice(0, 2),
        ...gerarAtividadesDeMultipla(dados, nivel, lang, level).slice(0, 2),
        ...gerarAtividadesDeImagem(dados, nivel, lang, level).slice(0, 2),
        ...gerarAtividadesDeDitado(dados, nivel, lang, level).slice(0, 2),
        ...gerarAtividadesDeOrdenar(dados, nivel, lang, level).slice(0, 1),
        ...gerarAtividadesDeBanco(dados, nivel, lang, level).slice(0, 1),
        {
            id: `path-${lang}-${level}-pronunciation`,
            tipo: "pronuncia",
            pergunta: perguntasPronuncia[lang] || perguntasPronuncia.en,
            audio: frasePronuncia,
            texto: frasePronuncia,
            respostas: [frasePronuncia],
            placeholder: dados.labels.placeholder
        }
    ];

    return questoes.map((questao, index) => ({
        ...questao,
        id: `path-${lang}-${level}-${index + 1}`
    }));
}

function gerarEntradasEspeciais(lang) {
    const dados = (bancoFocado()[lang] || bancoFocado().en);
    return [
        {
            key: `review_${lang}`,
            title: dados.labels.cards.revisao,
            description: dados.labels.descriptions.revisao(),
            level: "A1",
            mode: "revisao",
            focused: true,
            question_count: 1,
            loader: () => ({
                titulo: dados.labels.cards.revisao,
                nivel: "A1",
                atividades: gerarAtividadesDeRevisao(lang)
            })
        },
        {
            key: `memory_${lang}`,
            title: (textos[lang] || textos.en).memoryTitle,
            description: (textos[lang] || textos.en).memoryDescription,
            level: "A1",
            mode: "memoria",
            focused: true,
            question_count: 1,
            loader: () => ({
                titulo: (textos[lang] || textos.en).memoryTitle,
                nivel: "A1",
                atividades: gerarAtividadesMemoria(lang)
            })
        },
        {
            key: `favorites_${lang}`,
            title: dados.labels.cards.favoritos,
            description: dados.labels.descriptions.favoritos(),
            level: "A1",
            mode: "favoritos",
            focused: true,
            question_count: 1,
            loader: () => ({
                titulo: dados.labels.cards.favoritos,
                nivel: "A1",
                atividades: gerarAtividadesDeFavoritos(lang)
            })
        },
        {
            key: `flashcards_${lang}`,
            title: dados.labels.cards.flashcards,
            description: dados.labels.descriptions.flashcards(),
            level: "A1",
            mode: "flashcards",
            focused: true,
            question_count: 80,
            loader: () => ({
                titulo: dados.labels.cards.flashcards,
                nivel: "A1",
                atividades: gerarFlashcards(lang)
            })
        },
        ...gerarEntradasVocabulario(lang),
        {
            key: `audio_library_${lang}`,
            title: dados.labels.cards.audio,
            description: dados.labels.descriptions.audio(),
            level: "A1",
            mode: "audio",
            focused: true,
            question_count: 60,
            loader: () => ({
                titulo: dados.labels.cards.audio,
                nivel: "A1",
                atividades: gerarBibliotecaAudio(lang)
            })
        }
    ];
}

function gerarAtividadesDeMatch(dados, nivel, lang, level) {
    return Array.from({ length: QUESTOES_FOCADAS }, (_, index) => ({
        id: `focus-${lang}-${level}-match-${index + 1}`,
        tipo: "pares",
        modo: "game",
        visiveis: 4,
        pergunta: dados.labels.matchPrompt(nivel.tema),
        colunas: dados.colunas,
        pares: selecionarCircular(nivel.pares, index, 6),
        dica: dados.labels.matchHint
    }));
}

function gerarAtividadesDeEscrita(dados, nivel, lang, level) {
    return Array.from({ length: QUESTOES_FOCADAS }, (_, index) => {
        const [pt, alvo] = nivel.frases[index % nivel.frases.length];
        return {
            id: `focus-${lang}-${level}-write-${index + 1}`,
            tipo: "escrita",
            pergunta: dados.labels.writePrompt(pt),
            resposta: alvo,
            respostas: [alvo],
            placeholder: dados.labels.placeholder,
            dica: dados.labels.writeHint(alvo)
        };
    });
}

function gerarAtividadesDeEscuta(dados, nivel, lang, level) {
    const alvos = nivel.frases.map(([, alvo]) => alvo);
    const palavras = palavrasDasFrases(nivel.frases);

    return Array.from({ length: QUESTOES_FOCADAS }, (_, index) => {
        const [, alvo] = nivel.frases[index % nivel.frases.length];
        const variante = index % 4;

        if (variante === 0) {
            const opcoes = criarOpcoes(alvo, alvos, index);
            return {
                id: `focus-${lang}-${level}-listen-choice-${index + 1}`,
                tipo: "multipla",
                pergunta: dados.labels.listenChoice,
                audio: alvo,
                opcoes,
                correta: opcoes.findIndex(opcao => normalizar(opcao) === normalizar(alvo)),
                explicacao: dados.labels.listenAgain
            };
        }

        if (variante === 1) {
            return {
                id: `focus-${lang}-${level}-listen-write-${index + 1}`,
                tipo: "escrita",
                pergunta: dados.labels.listenWrite,
                audio: alvo,
                resposta: alvo,
                respostas: [alvo],
                placeholder: dados.labels.placeholder
            };
        }

        if (variante === 2) {
            const lacuna = criarLacuna(alvo, index);
            const opcoes = criarOpcoes(lacuna.resposta, palavras, index).slice(0, 4);
            return {
                id: `focus-${lang}-${level}-listen-bank-${index + 1}`,
                tipo: "banco",
                pergunta: dados.labels.listenBank,
                audio: alvo,
                frase: lacuna.partes,
                opcoes,
                resposta: lacuna.resposta
            };
        }

        const resposta = alvo.split(" ");
        return {
            id: `focus-${lang}-${level}-listen-order-${index + 1}`,
            tipo: "ordenar",
            pergunta: dados.labels.listenOrder,
            audio: alvo,
            palavras: embaralhar([...resposta]),
            resposta
        };
    });
}

function gerarAtividadesDeMultipla(dados, nivel, lang, level) {
    const alvos = nivel.pares.map(([, alvo]) => alvo);
    return Array.from({ length: QUESTOES_FOCADAS }, (_, index) => {
        const [pt, alvo] = nivel.pares[index % nivel.pares.length];
        const opcoes = criarOpcoes(alvo, alvos, index);
        return {
            id: `focus-${lang}-${level}-choice-${index + 1}`,
            tipo: "multipla",
            pergunta: dados.labels.choicePrompt(pt),
            opcoes,
            correta: opcoes.findIndex(opcao => normalizar(opcao) === normalizar(alvo)),
            explicacao: dados.labels.choiceHint(alvo)
        };
    });
}

function gerarAtividadesDeDitado(dados, nivel, lang, level) {
    return Array.from({ length: QUESTOES_FOCADAS }, (_, index) => {
        const [pt, alvo] = nivel.frases[index % nivel.frases.length];
        return {
            id: `focus-${lang}-${level}-dictation-${index + 1}`,
            tipo: "escrita",
            pergunta: dados.labels.dictationPrompt,
            instrucao: dados.labels.dictationInstruction,
            audio: alvo,
            resposta: alvo,
            respostas: [alvo],
            placeholder: dados.labels.placeholder,
            explicacao: pt
        };
    });
}

function gerarAtividadesDeImagem(dados, nivel, lang, level) {
    return Array.from({ length: QUESTOES_FOCADAS }, (_, index) => {
        const [pt, alvo] = nivel.pares[index % nivel.pares.length];
        const imagem = imagemDaPalavra({ pt, target: alvo, level });
        const variante = index % 2;

        if (variante === 0) {
            return {
                id: `focus-${lang}-${level}-image-write-${index + 1}`,
                tipo: "escrita",
                pergunta: dados.labels.imagePrompt(pt),
                instrucao: dados.labels.imageInstruction,
                imagem,
                resposta: alvo,
                respostas: [alvo],
                placeholder: dados.labels.placeholder,
                explicacao: dados.labels.choiceHint(alvo)
            };
        }

        const opcoes = criarOpcoes(alvo, nivel.pares.map(([, item]) => item), index);
        return {
            id: `focus-${lang}-${level}-image-choice-${index + 1}`,
            tipo: "multipla",
            pergunta: dados.labels.imageChoice(pt),
            imagem,
            opcoes,
            correta: opcoes.findIndex(opcao => normalizar(opcao) === normalizar(alvo)),
            explicacao: dados.labels.choiceHint(alvo)
        };
    });
}

function gerarAtividadesDeOrdenar(dados, nivel, lang, level) {
    return Array.from({ length: QUESTOES_FOCADAS }, (_, index) => {
        const [pt, alvo] = nivel.frases[index % nivel.frases.length];
        const resposta = alvo.split(" ");
        return {
            id: `focus-${lang}-${level}-order-${index + 1}`,
            tipo: "ordenar",
            pergunta: dados.labels.orderPrompt(pt),
            audio: alvo,
            palavras: embaralhar([...resposta]),
            resposta,
            caixa: dados.labels.orderBox
        };
    });
}

function gerarAtividadesDeBanco(dados, nivel, lang, level) {
    const palavras = palavrasDasFrases(nivel.frases);
    return Array.from({ length: QUESTOES_FOCADAS }, (_, index) => {
        const [pt, alvo] = nivel.frases[index % nivel.frases.length];
        const lacuna = criarLacuna(alvo, index);
        return {
            id: `focus-${lang}-${level}-bank-${index + 1}`,
            tipo: "banco",
            pergunta: dados.labels.bankPrompt(pt),
            audio: alvo,
            frase: lacuna.partes,
            opcoes: criarOpcoes(lacuna.resposta, palavras, index).slice(0, 5),
            resposta: lacuna.resposta,
            explicacao: alvo
        };
    });
}

function gerarAtividadesDeClassificar(dados, nivel, lang, level) {
    const grupos = gruposDeClassificacao(nivel);
    return Array.from({ length: QUESTOES_FOCADAS }, (_, index) => {
        const inicio = index % Math.max(1, grupos.vocabulario.length);
        const vocabulario = selecionarCircular(grupos.vocabulario, inicio, 4).map(item => item[1]);
        const conectores = selecionarCircular(grupos.conectores, index, 4).map(item => item[1]);
        return {
            id: `focus-${lang}-${level}-classify-${index + 1}`,
            tipo: "classificar",
            pergunta: dados.labels.classifyPrompt(nivel.tema),
            opcoes: embaralhar([...vocabulario, ...conectores]),
            categorias: [
                { nome: dados.labels.classifyVocabulary, itens: vocabulario },
                { nome: dados.labels.classifyConnectors, itens: conectores }
            ]
        };
    });
}

function gerarAtividadesDePronuncia(dados, nivel, lang, level) {
    return Array.from({ length: QUESTOES_FOCADAS }, (_, index) => {
        const [, alvo] = nivel.frases[index % nivel.frases.length];
        return {
            id: `focus-${lang}-${level}-pronunciation-${index + 1}`,
            tipo: "pronuncia",
            pergunta: dados.labels.pronunciationPrompt,
            audio: alvo,
            texto: alvo,
            respostas: [alvo],
            placeholder: dados.labels.placeholder
        };
    });
}

function gruposDeClassificacao(nivel) {
    const conectoresPt = ["porque", "antes", "depois", "embora", "porém", "no entanto", "geralmente", "às vezes", "se", "quando", "portanto", "além disso", "apesar de", "enquanto", "desde que"];
    const vocabulario = nivel.pares.filter(([pt]) => !conectoresPt.some(conector => normalizar(pt) === normalizar(conector)));
    const conectores = nivel.pares.filter(([pt]) => conectoresPt.some(conector => normalizar(pt) === normalizar(conector)));
    return {
        vocabulario: vocabulario.length >= 4 ? vocabulario : nivel.pares,
        conectores: conectores.length >= 4 ? conectores : nivel.pares.slice(-8)
    };
}

function gerarAtividadesDeProva(dados, nivel, lang, level) {
    const multipla = gerarAtividadesDeMultipla(dados, nivel, lang, level).slice(0, 5);
    const escrita = gerarAtividadesDeEscrita(dados, nivel, lang, level).slice(0, 3);
    const ditado = gerarAtividadesDeDitado(dados, nivel, lang, level).slice(0, 3);
    const imagem = gerarAtividadesDeImagem(dados, nivel, lang, level).slice(0, 2);
    const ordenar = gerarAtividadesDeOrdenar(dados, nivel, lang, level).slice(0, 2);
    const banco = gerarAtividadesDeBanco(dados, nivel, lang, level).slice(0, 2);
    return embaralhar([...multipla, ...escrita, ...ditado, ...imagem, ...ordenar, ...banco]).map((q, index) => ({
        ...q,
        id: `focus-${lang}-${level}-exam-${index + 1}`,
        dica: "",
        explicacao: q.explicacao || respostaEsperada(q)
    }));
}

function coletarErrosDoIdioma(lang) {
    return Object.values(progressoPorAtividade)
        .filter(item => item.language === lang && Array.isArray(item.wrong_items) && !progressoDeEstudoPessoal(item))
        .flatMap(item => item.wrong_items
            .filter(wrong => !itemDeDesbloqueio(wrong))
            .map(wrong => ({
                ...wrong,
                activity_title: item.activity_title,
                level: item.level || "A1"
            })))
        .sort((a, b) => Number(b.updated_at || 0) - Number(a.updated_at || 0));
}

function progressoDeEstudoPessoal(item) {
    const key = String(item?.activity_key || "");
    return [":review_", ":memory_", ":favorites_", ":flashcards_", ":audio_library_", ":vocab_"].some(prefix => key.includes(prefix));
}

function erroMemorizavel(erro) {
    const tipo = erro?.type || "";
    const esperado = String(erro?.expected || "").trim();
    if (!esperado || esperado.length > 140) return false;
    return !["pares", "classificar"].includes(tipo);
}

function gerarAtividadesDeRevisao(lang) {
    const dados = bancoFocado()[lang] || bancoFocado().en;
    const erros = coletarErrosDoIdioma(lang).filter(erroMemorizavel).slice(0, 20);
    if (!erros.length) {
        return [{
            id: `review-empty-${lang}`,
            tipo: "flashcard",
            pt: (textos[lang] || textos.en).noReview,
            target: dados.levels.A1.frases[0][1],
            audio: dados.levels.A1.frases[0][1],
            tema: dados.labels.cards.revisao,
            bloqueiaFavorito: true
        }];
    }

    return erros.map((erro, index) => ({
        id: `review-${lang}-${index + 1}`,
        tipo: "escrita",
        pergunta: `${dados.labels.reviewPrompt}: ${erro.question || erro.activity_title}`,
        instrucao: dados.labels.reviewInstruction(erro.activity_title || ""),
        resposta: erro.expected || "",
        respostas: [erro.expected || ""],
        placeholder: dados.labels.placeholder,
        explicacao: erro.expected || ""
    }));
}

function timestampMs(valor) {
    const numero = Number(valor || 0);
    if (!numero) return 0;
    return numero < 1000000000000 ? numero * 1000 : numero;
}

function bucketMemoria(updatedAt, index = 0, preferirHoje = false) {
    const textosAtuais = textos[idioma] || textos.en;
    const ordem = ["today", "tomorrow", "threeDays", "week"];
    if (preferirHoje || !updatedAt) {
        const key = ordem[index % ordem.length];
        return { key, label: textosAtuais.memoryBuckets[key], ordem: ordem.indexOf(key) };
    }

    const dias = Math.floor((Date.now() - timestampMs(updatedAt)) / 86400000);
    const key = dias >= 7 ? "today" : dias >= 3 ? "week" : dias >= 1 ? "threeDays" : "tomorrow";
    return { key, label: textosAtuais.memoryBuckets[key], ordem: ordem.indexOf(key) };
}

function textoFonteFavorito(item) {
    if (item?.source_text) return item.source_text;
    const traducao = obterTraducaoAlvo(item?.target_text || "");
    return traducao?.texto || "";
}

function opcoesParaFavorito(alvo, index = 0) {
    const candidatos = obterEntradasDicionario()
        .map(entry => entry.target)
        .filter(Boolean);
    return criarOpcoes(alvo, candidatos, index);
}

function flashcardDoFavorito(item, index, tema = "") {
    const fonte = textoFonteFavorito(item);
    return {
        id: `favorite-card-${item.favorite_key || index}`,
        tipo: "flashcard",
        pt: fonte || item.note || "",
        target: item.target_text,
        audio: item.target_text,
        tema: tema || (item.kind === "word" ? "favorito · palavra" : "favorito · frase"),
        significado: item.note || "",
        favoritoKey: item.favorite_key
    };
}

function atividadesAtivasDoFavorito(item, index, lang, prefix = "favorite") {
    const dados = bancoFocado()[lang] || bancoFocado().en;
    const fonte = textoFonteFavorito(item);
    const alvo = item.target_text || "";
    if (!alvo) return [];
    const opcoes = opcoesParaFavorito(alvo, index);

    const atividades = [
        flashcardDoFavorito(item, index),
        {
            id: `${prefix}-${lang}-${index + 1}-choice`,
            tipo: "multipla",
            pergunta: fonte ? dados.labels.choicePrompt(fonte) : dados.labels.listenChoice,
            opcoes,
            correta: opcoes.findIndex(opcao => normalizar(opcao) === normalizar(alvo)),
            explicacao: fonte || alvo,
            favoriteKey: item.favorite_key
        }
    ];

    if (fonte) {
        atividades.push({
            id: `${prefix}-${lang}-${index + 1}-write`,
            tipo: "escrita",
            pergunta: dados.labels.writePrompt(fonte),
            resposta: alvo,
            respostas: [alvo],
            placeholder: dados.labels.placeholder,
            explicacao: alvo,
            favoriteKey: item.favorite_key
        });
    }

    if (item.kind !== "word" && alvo.split(/\s+/).length > 2) {
        atividades.push({
            id: `${prefix}-${lang}-${index + 1}-dictation`,
            tipo: "escrita",
            pergunta: dados.labels.dictationPrompt,
            instrucao: dados.labels.dictationInstruction,
            audio: alvo,
            resposta: alvo,
            respostas: [alvo],
            placeholder: dados.labels.placeholder,
            explicacao: fonte || alvo,
            favoriteKey: item.favorite_key
        });
    }

    return atividades;
}

function gerarAtividadesMemoria(lang) {
    const textosAtuais = textos[lang] || textos.en;
    const dados = bancoFocado()[lang] || bancoFocado().en;
    const erros = coletarErrosDoIdioma(lang).filter(erroMemorizavel).slice(0, 24);
    const favoritos = favoritosDoIdioma(lang).slice(0, 16);

    const itensErro = erros.map((erro, index) => {
        const bucket = bucketMemoria(erro.updated_at, index);
        const alvo = erro.expected || "";
        return {
            id: `memory-error-${lang}-${index + 1}`,
            tipo: "escrita",
            pergunta: `${bucket.label} · ${erro.activity_title || textosAtuais.memoryTitle}`,
            instrucao: erro.question || dados.labels.reviewInstruction(erro.activity_title || ""),
            resposta: alvo,
            respostas: [alvo],
            placeholder: dados.labels.placeholder,
            explicacao: alvo,
            tema: `${bucket.label} · ${erro.type || "erro"}`,
            significado: erro.activity_title || textosAtuais.review,
            memoryBucket: bucket.key,
            memoryOrder: bucket.ordem
        };
    });

    const itensFavoritos = favoritos.flatMap((item, index) => {
        const bucket = bucketMemoria(item.created_at, index, true);
        return atividadesAtivasDoFavorito(item, index, lang, "memory")
            .filter(atividade => atividade.tipo !== "flashcard")
            .slice(0, 2)
            .map(atividade => ({
                ...atividade,
                id: `memory-favorite-${lang}-${index + 1}-${atividade.tipo}`,
                pergunta: atividade.pergunta ? `${bucket.label} · ${atividade.pergunta}` : atividade.pergunta,
                tema: `${bucket.label} · favorito`,
                significado: textosAtuais.favorite,
                memoryBucket: bucket.key,
                memoryOrder: bucket.ordem
            }));
    });

    const atividades = [...itensErro, ...itensFavoritos]
        .filter(item => item.resposta || item.target || item.tipo === "multipla")
        .sort((a, b) => a.memoryOrder - b.memoryOrder)
        .slice(0, 40);

    if (atividades.length) return atividades;

    return [{
        id: `memory-empty-${lang}`,
        tipo: "flashcard",
        pt: textosAtuais.memoryEmpty,
        target: dados.levels.A1.frases[0][1],
        audio: dados.levels.A1.frases[0][1],
        tema: textosAtuais.memoryTitle,
        bloqueiaFavorito: true
    }];
}

function contarItensMemoria(lang) {
    const erros = Math.min(coletarErrosDoIdioma(lang).filter(erroMemorizavel).length, 24);
    const favoritos = Math.min(favoritosDoIdioma(lang).length * 2, 32);
    return Math.max(1, erros + favoritos);
}

function favoritosDoIdioma(lang) {
    return [...favoritosPorChave.values()].filter(item => item.language === lang);
}

function gerarAtividadesDeFavoritos(lang) {
    const dados = bancoFocado()[lang] || bancoFocado().en;
    const favoritos = favoritosDoIdioma(lang);
    if (!favoritos.length) {
        return [{
            id: `favorites-empty-${lang}`,
            tipo: "flashcard",
            pt: (textos[lang] || textos.en).noFavorites,
            target: dados.levels.A1.frases[1][1],
            audio: dados.levels.A1.frases[1][1],
            tema: dados.labels.cards.favoritos,
            bloqueiaFavorito: true
        }];
    }

    return favoritos
        .flatMap((item, index) => atividadesAtivasDoFavorito(item, index, lang))
        .slice(0, 48);
}

function contarAtividadesFavoritos(lang) {
    const total = favoritosDoIdioma(lang).reduce((sum, item, index) => sum + atividadesAtivasDoFavorito(item, index, lang).length, 0);
    return Math.max(1, Math.min(total, 48));
}

function gerarFlashcards(lang) {
    const favoritos = favoritosDoIdioma(lang).map((item, index) => flashcardDoFavorito(item, index, "favorito"));
    const entradas = obterEntradasDicionario()
        .filter(entry => entry.kind === "word" && entry.target && entry.pt)
        .slice(0, 80)
        .map((entry, index) => ({
            id: `flashcard-${lang}-${index + 1}`,
            tipo: "flashcard",
            pt: entry.pt,
            target: entry.target,
            audio: entry.target,
            tema: `${entry.level || "A1"} · ${entry.classe || "vocabulário"}`,
            imagem: imagemDaPalavra(entry),
            significado: entry.meaning || "",
            classe: entry.classe || "vocabulário",
            level: entry.level || "A1"
        }));
    return [...favoritos, ...entradas].slice(0, 90);
}

function temasVocabulario() {
    return [
        { key: "comida", nomes: { en: "comida", fr: "nourriture", es: "comida" }, palavras: ["agua", "pao", "maca", "banana", "cafe", "leite", "ovo", "arroz", "comida", "receita", "mercado", "supermercado", "cozinhar", "cardapio", "prato", "almoco", "jantar"] },
        { key: "casa", nomes: { en: "casa", fr: "maison", es: "casa" }, palavras: ["casa", "porta", "janela", "mesa", "cadeira", "banheiro", "quarto", "cozinha", "vizinho", "fim de semana"] },
        { key: "escola", nomes: { en: "escola", fr: "école", es: "escuela" }, palavras: ["escola", "livro", "lapis", "caderno", "mochila", "professor", "estudante", "aula", "pergunta", "resposta"] },
        { key: "viagem", nomes: { en: "viagem", fr: "voyage", es: "viaje" }, palavras: ["direcao", "cruzamento", "passagem", "estacao", "hotel", "endereco", "viajar", "amanha", "rua", "cidade", "aeroporto", "onibus", "metro", "bagagem", "reserva", "recibo"] },
        { key: "trabalho", nomes: { en: "trabalho", fr: "travail", es: "trabajo" }, palavras: ["trabalho", "equipe", "reuniao", "relatorio", "pesquisa", "treinamento", "carreira", "salario", "entrevista", "candidatura", "prazo", "projeto", "desempenho", "colaboracao", "autonomia", "processo", "qualidade", "contexto", "causa", "efeito"] },
        { key: "sentimentos", nomes: { en: "sentimentos", fr: "sentiments", es: "sentimientos" }, palavras: ["feliz", "ocupado", "atrasado", "confianca", "desafio", "oportunidade", "responsabilidade", "experiencia"] },
        { key: "verbos", nomes: { en: "verbos", fr: "verbes", es: "verbos" }, palavras: ["melhorar", "concordar", "discordar", "apoiar", "negociar", "reconhecer", "enfatizar", "avaliar", "implementar", "desenvolver", "participar", "explicar", "provar", "otimizar", "mitigar", "justificar", "comparar", "prever"] },
        { key: "conectores", nomes: { en: "conectores", fr: "connecteurs", es: "conectores" }, palavras: ["porque", "antes", "depois", "embora", "porem", "no entanto", "geralmente", "as vezes", "se", "quando", "portanto", "alem disso", "apesar de", "enquanto", "desde que"] }
    ];
}

function temaVocabularioDaEntrada(entry) {
    const valor = normalizar(entry.pt);
    const classe = normalizar(entry.classe);
    const temas = temasVocabulario();
    const conector = temas.find(tema => tema.key === "conectores");
    if (conector.palavras.some(item => valor === item || valor.includes(item))) return "conectores";
    const verbos = temas.find(tema => tema.key === "verbos");
    if (verbos.palavras.some(item => valor === item || valor.includes(item))) return "verbos";
    if (classe.includes("verbo")) return "verbos";
    const encontrado = temas.find(tema => tema.key !== "conectores" && tema.key !== "verbos" && tema.palavras.some(item => valor === item || valor.includes(item)));
    if (encontrado) return encontrado.key;
    return "";
}

function nomeTemaVocabulario(key, lang = idioma) {
    return temasVocabulario().find(tema => tema.key === key)?.nomes?.[lang] || key;
}

function flashcardDaEntradaDicionario(entry, lang, index, temaExtra = "") {
    return {
        id: `flashcard-${lang}-${temaExtra || "all"}-${index + 1}`,
        tipo: "flashcard",
        pt: entry.pt,
        target: entry.target,
        audio: entry.target,
        tema: temaExtra ? `${entry.level || "A1"} · ${nomeTemaVocabulario(temaExtra, lang)}` : `${entry.level || "A1"} · ${entry.classe || "vocabulário"}`,
        imagem: imagemDaPalavra(entry),
        significado: entry.meaning || "",
        classe: entry.classe || "vocabulário",
        level: entry.level || "A1"
    };
}

function gerarFlashcardsTema(lang, temaKey) {
    return obterEntradasDicionario()
        .filter(entry => entry.kind === "word" && entry.target && entry.pt && temaVocabularioDaEntrada(entry) === temaKey)
        .slice(0, 48)
        .map((entry, index) => flashcardDaEntradaDicionario(entry, lang, index, temaKey));
}

function contarFlashcardsTema(temaKey) {
    return obterEntradasDicionario()
        .filter(entry => entry.kind === "word" && entry.target && entry.pt && temaVocabularioDaEntrada(entry) === temaKey)
        .slice(0, 48)
        .length;
}

function gerarEntradasVocabulario(lang) {
    const textosAtuais = textos[lang] || textos.en;
    return temasVocabulario().map(tema => {
        const total = contarFlashcardsTema(tema.key);
        const nome = nomeTemaVocabulario(tema.key, lang);
        return {
            key: `vocab_${lang}_${tema.key}`,
            title: textosAtuais.vocabThemeTitle(nome),
            description: `${total} palavras para estudar e relembrar.`,
            level: "A1",
            mode: "flashcards",
            focused: true,
            question_count: Math.max(1, total),
            loader: () => ({
                titulo: textosAtuais.vocabThemeTitle(nome),
                nivel: "A1",
                atividades: gerarFlashcardsTema(lang, tema.key)
            })
        };
    });
}

function gerarBibliotecaAudio(lang) {
    const temas = temasDeAudio()[lang] || temasDeAudio().en;
    return temas.flatMap(tema => tema.items.map((item, index) => ({
        id: `audio-${lang}-${tema.key}-${index + 1}`,
        tipo: "audioBiblioteca",
        tema: tema.label,
        pt: item.pt,
        target: item.target,
        audio: item.target,
        pergunta: tema.label
    })));
}

function imagensPorTema() {
    return {
        basics: { src: "imagens/basics.svg", alt: "vocabulário básico", legenda: "Basics" },
        food: { src: "imagens/food.svg", alt: "comida", legenda: "Food" },
        family: { src: "imagens/family.svg", alt: "família", legenda: "Family" },
        school: { src: "imagens/classroom.svg", alt: "sala de aula", legenda: "Classroom" },
        phrases: { src: "imagens/phrases.svg", alt: "frases", legenda: "Phrases" }
    };
}

function temaDaPalavra(palavra) {
    const valor = normalizar(palavra);
    if (["pao", "agua", "leite", "maca", "ovo", "comida", "bread", "apple", "pan"].some(item => valor.includes(item))) return "food";
    if (["mae", "pai", "amigo", "irma", "irmao", "mother", "father", "familia"].some(item => valor.includes(item))) return "family";
    if (["livro", "escola", "lapis", "mesa", "cadeira", "book", "school"].some(item => valor.includes(item))) return "school";
    return "basics";
}

function imagemDaPalavra(entry) {
    const pt = typeof entry === "string" ? entry : entry?.pt;
    const target = typeof entry === "string" ? "" : entry?.target;
    const visual = visualDaPalavra(pt);
    return {
        src: svgDeVocabulario(pt || target || "vocabulário", target || "", visual),
        alt: `Imagem de ${pt || target || "vocabulário"}`,
        legenda: pt || target || ""
    };
}

function visualDaPalavra(palavra) {
    const valor = normalizar(palavra);
    const mapa = {
        ola: ["👋", "#ffe8a3", "#fff8dc"],
        tchau: ["👋", "#ffd3bf", "#fff1eb"],
        agua: ["💧", "#a9dcff", "#eef8ff"],
        pao: ["🥖", "#f6c074", "#fff2d6"],
        livro: ["📘", "#b7d3ff", "#eff6ff"],
        escola: ["🏫", "#c9e8d5", "#f1fbf4"],
        casa: ["🏠", "#ffd7b8", "#fff3e8"],
        mae: ["👩‍👧", "#ffd2e1", "#fff0f5"],
        pai: ["👨‍👧", "#cfe2ff", "#f0f6ff"],
        amigo: ["🤝", "#d8efe0", "#f2fbf5"],
        estudante: ["🎒", "#b9d8ff", "#eef6ff"],
        feliz: ["😊", "#ffe98a", "#fff9d8"],
        manha: ["🌅", "#ffd086", "#fff2d8"],
        noite: ["🌙", "#b9c6ff", "#eef1ff"],
        cachorro: ["🐶", "#f2c48d", "#fff1de"],
        lapis: ["✏️", "#ffe177", "#fff8d8"],
        porta: ["🚪", "#ffd6aa", "#fff3e6"],
        janela: ["🪟", "#c9e2ff", "#f2f8ff"],
        rua: ["🛣️", "#d9e3d2", "#f5faf1"],
        cidade: ["🏙️", "#cfe2ff", "#f2f7ff"],
        professor: ["🧑‍🏫", "#d7e5ff", "#f2f7ff"],
        mochila: ["🎒", "#b9d8ff", "#eef6ff"],
        caderno: ["📓", "#dbe5ff", "#f3f6ff"],
        pergunta: ["❔", "#ffe5a8", "#fff5df"],
        resposta: ["✅", "#c7efcf", "#f0fbf2"],
        banheiro: ["🚿", "#c9e2ff", "#f2f8ff"],
        quarto: ["🛏️", "#d7e5ff", "#f2f7ff"],
        cozinha: ["🍳", "#ffd9a8", "#fff4e3"],
        mesa: ["🪑", "#d4b18a", "#fff3e2"],
        cadeira: ["🪑", "#d4b18a", "#fff3e2"],
        maca: ["🍎", "#ffb2a6", "#fff1ef"],
        banana: ["🍌", "#ffe177", "#fff8d8"],
        cafe: ["☕", "#d7b58d", "#fff2e3"],
        leite: ["🥛", "#d9efff", "#f6fbff"],
        ovo: ["🥚", "#f8e6b8", "#fff8e5"],
        arroz: ["🍚", "#edf2ff", "#f8fbff"],
        comida: ["🍽️", "#ffd9a8", "#fff4e3"],
        familia: ["👨‍👩‍👧", "#ffd0de", "#fff0f5"],
        irmao: ["🧑‍🤝‍🧑", "#d7eeff", "#f0f8ff"],
        irma: ["🧑‍🤝‍🧑", "#d7eeff", "#f0f8ff"],
        geralmente: ["🔁", "#cfe8ff", "#f0f8ff"],
        "as vezes": ["🎲", "#e4d7ff", "#f7f2ff"],
        porque: ["❔", "#ffe5a8", "#fff5df"],
        antes: ["⏪", "#d7e5ff", "#f2f7ff"],
        depois: ["⏩", "#d7e5ff", "#f2f7ff"],
        ontem: ["📅", "#d8e5ff", "#f2f7ff"],
        amanha: ["🌄", "#ffd29c", "#fff2e0"],
        "fim de semana": ["🏖️", "#bfeee6", "#effbf8"],
        vizinho: ["🏘️", "#d8eecf", "#f5fbf0"],
        compromisso: ["📌", "#ffc4c4", "#fff0f0"],
        "mais barato": ["🏷️", "#ffe098", "#fff7df"],
        clima: ["🌦️", "#c7e5ff", "#f1f8ff"],
        direcao: ["🧭", "#c9e2ff", "#f2f8ff"],
        cruzamento: ["🚦", "#ffd6b4", "#fff3e9"],
        mercado: ["🛍️", "#cdeed9", "#f1fbf4"],
        supermercado: ["🛒", "#cdeed9", "#f1fbf4"],
        farmacia: ["⚕️", "#c9f0e2", "#effbf6"],
        receita: ["🧾", "#ffe5b5", "#fff6e5"],
        conta: ["🧾", "#ffe5b5", "#fff6e5"],
        troco: ["🪙", "#f4d27b", "#fff7d9"],
        desconto: ["🏷️", "#ffdfa0", "#fff6e3"],
        tamanho: ["📏", "#d7e2ff", "#f3f6ff"],
        provar: ["👕", "#bfe4ff", "#f0f8ff"],
        atrasado: ["⏰", "#ffc6b8", "#fff1ed"],
        ocupado: ["📵", "#ffd0bc", "#fff1ea"],
        passagem: ["🎫", "#ffe4a3", "#fff7df"],
        estacao: ["🚉", "#d7e5ff", "#f2f7ff"],
        aeroporto: ["✈️", "#c9e2ff", "#f2f8ff"],
        onibus: ["🚌", "#ffe177", "#fff8d8"],
        metro: ["🚇", "#d7e5ff", "#f2f7ff"],
        bagagem: ["🧳", "#ffd6aa", "#fff3e6"],
        reserva: ["📌", "#ffc4c4", "#fff0f0"],
        hotel: ["🏨", "#ffd4c8", "#fff1ee"],
        endereco: ["📍", "#ffc4c4", "#fff0f0"],
        remedio: ["💊", "#c9f0e2", "#effbf6"],
        consulta: ["🩺", "#c9f0e2", "#effbf6"],
        "consulta medica": ["🩺", "#c9f0e2", "#effbf6"],
        mensagem: ["💬", "#d7e5ff", "#f2f7ff"],
        convite: ["✉️", "#ffe2ae", "#fff6e4"],
        cardapio: ["📋", "#ffe2ae", "#fff6e4"],
        prato: ["🍽️", "#ffd9a8", "#fff4e3"],
        almoco: ["🍽️", "#ffd9a8", "#fff4e3"],
        jantar: ["🍽️", "#ffd9a8", "#fff4e3"],
        dor: ["🤕", "#ffc9c9", "#fff0f0"],
        recibo: ["🧾", "#ffe5b5", "#fff6e5"],
        caro: ["💸", "#d9efc8", "#f4fbef"],
        se: ["🔀", "#ddd4ff", "#f6f3ff"],
        quando: ["⏱️", "#d7e5ff", "#f2f7ff"],
        portanto: ["➡️", "#d9ebff", "#f2f8ff"],
        "alem disso": ["➕", "#d8efd7", "#f3fbf2"],
        enquanto: ["⏳", "#ffe3aa", "#fff6e4"],
        "desde que": ["🔐", "#d7e5ff", "#f2f7ff"],
        embora: ["🌦️", "#c7e5ff", "#f1f8ff"],
        porem: ["↪️", "#d7e2ff", "#f3f6ff"],
        melhorar: ["📈", "#c8efd8", "#f1fbf4"],
        objetivo: ["🎯", "#ffd1d1", "#fff0f0"],
        experiencia: ["🧭", "#c9e2ff", "#f2f8ff"],
        conselho: ["💡", "#ffe68f", "#fff9df"],
        "meio ambiente": ["🌿", "#bfe6c4", "#f1fbf2"],
        concordar: ["🤝", "#d8efe0", "#f2fbf5"],
        decisao: ["⚖️", "#e3d7ff", "#f7f2ff"],
        desafio: ["🧗", "#ffd3a9", "#fff1e3"],
        oportunidade: ["🚪", "#ffd6aa", "#fff3e6"],
        responsabilidade: ["✅", "#c7efcf", "#f0fbf2"],
        resultado: ["📊", "#cfe2ff", "#f2f7ff"],
        relatorio: ["📋", "#dbe5ff", "#f3f6ff"],
        pesquisa: ["🔬", "#c9f0ec", "#effbf9"],
        treinamento: ["🏋️", "#ffd2c0", "#fff1eb"],
        carreira: ["💼", "#d4c4aa", "#f7f0e6"],
        salario: ["💵", "#c8efca", "#f1fbf2"],
        equipe: ["👥", "#d8efe0", "#f2fbf5"],
        reuniao: ["🗓️", "#d7e5ff", "#f2f7ff"],
        meta: ["🎯", "#ffd1d1", "#fff0f0"],
        "resultado final": ["🏁", "#cfe2ff", "#f2f7ff"],
        "prazo curto": ["⏰", "#ffc6b8", "#fff1ed"],
        feedback: ["💬", "#d7e5ff", "#f2f7ff"],
        desempenho: ["📈", "#c8efd8", "#f1fbf4"],
        colaboracao: ["🤝", "#d8efe0", "#f2fbf5"],
        autonomia: ["🧭", "#c9e2ff", "#f2f8ff"],
        processo: ["⚙️", "#d8e5ff", "#f2f7ff"],
        qualidade: ["⭐", "#ffe98a", "#fff9d8"],
        contexto: ["🧩", "#d8e5ff", "#f2f7ff"],
        causa: ["🎯", "#ffd1d1", "#fff0f0"],
        efeito: ["➡️", "#d9ebff", "#f2f8ff"],
        entrevista: ["🗣️", "#d7e5ff", "#f2f7ff"],
        candidatura: ["📝", "#ffe2ae", "#fff6e4"],
        solucao: ["🧩", "#d8e5ff", "#f2f7ff"],
        habilidade: ["🛠️", "#ffd6aa", "#fff3e6"],
        confianca: ["🛡️", "#c9e2ff", "#f2f8ff"],
        escolha: ["🔀", "#ddd4ff", "#f6f3ff"],
        mudanca: ["🔄", "#d8e5ff", "#f2f7ff"],
        desenvolver: ["🌱", "#c7efcf", "#f0fbf2"],
        participar: ["🙋", "#d7e5ff", "#f2f7ff"],
        explicar: ["🧑‍🏫", "#d7e5ff", "#f2f7ff"],
        planejamento: ["🗓️", "#d7e5ff", "#f2f7ff"],
        impacto: ["💥", "#ffd0bc", "#fff1ea"],
        negociacao: ["🤝", "#d8efe0", "#f2fbf5"],
        vantagem: ["👍", "#c8efca", "#f1fbf2"],
        desvantagem: ["⚠️", "#ffd2b8", "#fff1e9"],
        apoiar: ["🙌", "#d8efe0", "#f2fbf5"],
        discordar: ["🙅", "#ffc9c9", "#fff0f0"],
        "apesar de": ["☔", "#c8defa", "#f1f7ff"],
        evidencia: ["🔎", "#d8e5ff", "#f2f7ff"],
        suposicao: ["❓", "#ffe6a6", "#fff6df"],
        confiavel: ["🛡️", "#c9e2ff", "#f2f8ff"],
        negociar: ["🤝", "#d8efe0", "#f2fbf5"],
        sustentavel: ["♻️", "#bfe6c4", "#f1fbf2"],
        reconhecer: ["👁️", "#d7e5ff", "#f2f7ff"],
        enfatizar: ["🔊", "#ffe0ad", "#fff6e4"],
        prazo: ["⏰", "#ffc6b8", "#fff1ed"],
        perspectiva: ["👁️", "#d7e5ff", "#f2f7ff"],
        "no entanto": ["↪️", "#d7e2ff", "#f3f6ff"],
        viabilidade: ["🧩", "#d8e5ff", "#f2f7ff"],
        abordagem: ["🧭", "#c9e2ff", "#f2f8ff"],
        criterio: ["📏", "#d7e2ff", "#f3f6ff"],
        previsao: ["🔮", "#e4d7ff", "#f7f2ff"],
        consequencia: ["➡️", "#d9ebff", "#f2f8ff"],
        privacidade: ["🔒", "#d7e5ff", "#f2f7ff"],
        regulamento: ["📜", "#ffe4b2", "#fff6e4"],
        inovacao: ["💡", "#ffe68f", "#fff9df"],
        eficiencia: ["⚙️", "#d8e5ff", "#f2f7ff"],
        transparencia: ["🔍", "#d8e5ff", "#f2f7ff"],
        vies: ["⚖️", "#e3d7ff", "#f7f2ff"],
        recursos: ["🧰", "#ffd6aa", "#fff3e6"],
        sustentabilidade: ["♻️", "#bfe6c4", "#f1fbf2"],
        legislacao: ["📜", "#ffe4b2", "#fff6e4"],
        conformidade: ["✅", "#c7efcf", "#f0fbf2"],
        indicador: ["📊", "#cfe2ff", "#f2f7ff"],
        estimativa: ["🔮", "#e4d7ff", "#f7f2ff"],
        otimizar: ["⚙️", "#d8e5ff", "#f2f7ff"],
        mitigar: ["🛡️", "#c9e2ff", "#f2f8ff"],
        justificar: ["⚖️", "#e3d7ff", "#f7f2ff"],
        comparar: ["⚖️", "#e3d7ff", "#f7f2ff"],
        prever: ["🔮", "#e4d7ff", "#f7f2ff"],
        abrangente: ["🧩", "#d8e5ff", "#f2f7ff"],
        gradual: ["📈", "#c8efd8", "#f1fbf4"],
        analise: ["📊", "#cfe2ff", "#f2f7ff"],
        comunicacao: ["💬", "#d7e5ff", "#f2f7ff"],
        prioridade: ["⭐", "#ffe98a", "#fff9d8"],
        estrategia: ["♟️", "#ded6ff", "#f7f4ff"],
        argumento: ["💬", "#d7e5ff", "#f2f7ff"],
        tendencia: ["📈", "#c8efd8", "#f1fbf4"],
        requisito: ["📋", "#dbe5ff", "#f3f6ff"],
        requisitos: ["📋", "#dbe5ff", "#f3f6ff"],
        avaliar: ["🧪", "#c9f0ec", "#effbf9"],
        implementar: ["🛠️", "#ffd6aa", "#fff3e6"],
        complexo: ["🧩", "#d8e5ff", "#f2f7ff"],
        consistente: ["🔗", "#d8efe0", "#f2fbf5"]
    };

    if (mapa[valor]) return mapa[valor];
    if (valor.includes("ambiente") || valor.includes("sustent")) return mapa.sustentavel;
    if (valor.includes("tempo") || valor.includes("prazo")) return mapa.prazo;
    if (valor.includes("estudo") || valor.includes("escola")) return mapa.escola;
    if (valor.includes("trabalho") || valor.includes("carreira")) return mapa.carreira;
    if (valor.includes("famil")) return mapa.familia;
    if (valor.includes("pesquis") || valor.includes("evid")) return mapa.evidencia;
    if (valor.includes("preco") || valor.includes("barato") || valor.includes("desconto")) return mapa.desconto;
    if (valor.includes("projeto") || valor.includes("processo")) return mapa.recursos;
    return ["✨", "#e9ddff", "#f8f3ff"];
}

function svgDeVocabulario(pt, target, visual) {
    const [icone, cor, fundo] = visual;
    const label = limitarTextoVisual(pt, 26);
    const sublabel = limitarTextoVisual(target, 30);
    const labelSize = tamanhoTextoVisual(label, 34);
    const sublabelSize = tamanhoTextoVisual(sublabel, 24);
    const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" role="img" aria-label="${escaparSvg(`Imagem de ${pt}`)}">
  <rect width="640" height="400" rx="34" fill="${fundo}"/>
  <circle cx="104" cy="86" r="48" fill="${cor}" opacity=".55"/>
  <circle cx="548" cy="110" r="58" fill="${cor}" opacity=".32"/>
  <circle cx="520" cy="314" r="78" fill="${cor}" opacity=".22"/>
  <rect x="70" y="48" width="500" height="238" rx="34" fill="#fff" stroke="#1b2232" stroke-opacity=".16" stroke-width="4"/>
  <text x="320" y="191" text-anchor="middle" dominant-baseline="middle" font-family="Arial, Helvetica, sans-serif" font-size="112">${escaparSvg(icone)}</text>
  <rect x="98" y="306" width="444" height="56" rx="22" fill="#fff" stroke="#1b2232" stroke-opacity=".12" stroke-width="3"/>
  <text x="320" y="332" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="${labelSize}" font-weight="800" fill="#1b2232">${escaparSvg(label)}</text>
  ${sublabel ? `<text x="320" y="354" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="${sublabelSize}" font-weight="700" fill="#697080">${escaparSvg(sublabel)}</text>` : ""}
</svg>`.trim();
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function limitarTextoVisual(texto, limite) {
    const valor = String(texto || "").trim();
    if (valor.length <= limite) return valor;
    return `${valor.slice(0, limite - 1).trim()}…`;
}

function tamanhoTextoVisual(texto, base) {
    const length = String(texto || "").length;
    if (length > 24) return Math.max(18, base - 12);
    if (length > 18) return Math.max(20, base - 8);
    if (length > 13) return Math.max(22, base - 5);
    return base;
}

function escaparSvg(valor) {
    return String(valor || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function temasDeAudio() {
    return enriquecerTemasAudio({
        en: [
            { key: "food", label: "Food", items: [
                { pt: "Eu quero pão", target: "I want bread" },
                { pt: "Ela bebe água", target: "She drinks water" },
                { pt: "Nós comemos maçãs", target: "We eat apples" },
                { pt: "O leite está frio", target: "The milk is cold" },
                { pt: "Eu gosto de cozinhar", target: "I like to cook" }
            ] },
            { key: "family", label: "Family", items: [
                { pt: "Minha mãe está em casa", target: "My mother is at home" },
                { pt: "Ele é meu irmão", target: "He is my brother" },
                { pt: "Nós visitamos nossos avós", target: "We visit our grandparents" },
                { pt: "Ela fala com a irmã", target: "She talks to her sister" },
                { pt: "Minha família é grande", target: "My family is big" }
            ] },
            { key: "school", label: "School", items: [
                { pt: "O livro está na mesa", target: "The book is on the table" },
                { pt: "Eu estudo inglês na escola", target: "I study English at school" },
                { pt: "A professora escreve no quadro", target: "The teacher writes on the board" },
                { pt: "Meu lápis está na mochila", target: "My pencil is in the backpack" },
                { pt: "A aula começa cedo", target: "The class starts early" }
            ] },
            { key: "travel", label: "Travel", items: [
                { pt: "Eu tenho uma passagem", target: "I have a ticket" },
                { pt: "Onde fica a estação?", target: "Where is the station?" },
                { pt: "Nós vamos viajar amanhã", target: "We are going to travel tomorrow" },
                { pt: "O hotel fica perto daqui", target: "The hotel is near here" },
                { pt: "Preciso do meu passaporte", target: "I need my passport" }
            ] },
            { key: "work", label: "Work", items: [
                { pt: "A reunião começa às nove", target: "The meeting starts at nine" },
                { pt: "Eu preciso enviar um email", target: "I need to send an email" },
                { pt: "O prazo é sexta-feira", target: "The deadline is Friday" },
                { pt: "Ela trabalha em equipe", target: "She works in a team" },
                { pt: "Nós terminamos o projeto", target: "We finished the project" }
            ] }
        ],
        fr: [
            { key: "food", label: "Nourriture", items: [
                { pt: "Eu quero pão", target: "Je veux du pain" },
                { pt: "Ela bebe água", target: "Elle boit de l'eau" },
                { pt: "Nós comemos maçãs", target: "Nous mangeons des pommes" },
                { pt: "O leite está frio", target: "Le lait est froid" },
                { pt: "Eu gosto de cozinhar", target: "J'aime cuisiner" }
            ] },
            { key: "family", label: "Famille", items: [
                { pt: "Minha mãe está em casa", target: "Ma mère est à la maison" },
                { pt: "Ele é meu irmão", target: "Il est mon frère" },
                { pt: "Nós visitamos nossos avós", target: "Nous rendons visite à nos grands-parents" },
                { pt: "Ela fala com a irmã", target: "Elle parle avec sa sœur" },
                { pt: "Minha família é grande", target: "Ma famille est grande" }
            ] },
            { key: "school", label: "École", items: [
                { pt: "O livro está na mesa", target: "Le livre est sur la table" },
                { pt: "Eu estudo francês na escola", target: "J'étudie le français à l'école" },
                { pt: "A professora escreve no quadro", target: "La professeure écrit au tableau" },
                { pt: "Meu lápis está na mochila", target: "Mon crayon est dans le sac" },
                { pt: "A aula começa cedo", target: "Le cours commence tôt" }
            ] },
            { key: "travel", label: "Voyage", items: [
                { pt: "Eu tenho uma passagem", target: "J'ai un billet" },
                { pt: "Onde fica a estação?", target: "Où est la gare ?" },
                { pt: "Nós vamos viajar amanhã", target: "Nous allons voyager demain" },
                { pt: "O hotel fica perto daqui", target: "L'hôtel est près d'ici" },
                { pt: "Preciso do meu passaporte", target: "J'ai besoin de mon passeport" }
            ] },
            { key: "work", label: "Travail", items: [
                { pt: "A reunião começa às nove", target: "La réunion commence à neuf heures" },
                { pt: "Eu preciso enviar um email", target: "Je dois envoyer un e-mail" },
                { pt: "O prazo é sexta-feira", target: "La date limite est vendredi" },
                { pt: "Ela trabalha em equipe", target: "Elle travaille en équipe" },
                { pt: "Nós terminamos o projeto", target: "Nous avons terminé le projet" }
            ] }
        ],
        es: [
            { key: "food", label: "Comida", items: [
                { pt: "Eu quero pão", target: "Quiero pan" },
                { pt: "Ela bebe água", target: "Ella bebe agua" },
                { pt: "Nós comemos maçãs", target: "Comemos manzanas" },
                { pt: "O leite está frio", target: "La leche está fría" },
                { pt: "Eu gosto de cozinhar", target: "Me gusta cocinar" }
            ] },
            { key: "family", label: "Familia", items: [
                { pt: "Minha mãe está em casa", target: "Mi madre está en casa" },
                { pt: "Ele é meu irmão", target: "Él es mi hermano" },
                { pt: "Nós visitamos nossos avós", target: "Visitamos a nuestros abuelos" },
                { pt: "Ela fala com a irmã", target: "Ella habla con su hermana" },
                { pt: "Minha família é grande", target: "Mi familia es grande" }
            ] },
            { key: "school", label: "Escuela", items: [
                { pt: "O livro está na mesa", target: "El libro está en la mesa" },
                { pt: "Eu estudo espanhol na escola", target: "Estudio español en la escuela" },
                { pt: "A professora escreve no quadro", target: "La profesora escribe en la pizarra" },
                { pt: "Meu lápis está na mochila", target: "Mi lápiz está en la mochila" },
                { pt: "A aula começa cedo", target: "La clase empieza temprano" }
            ] },
            { key: "travel", label: "Viaje", items: [
                { pt: "Eu tenho uma passagem", target: "Tengo un boleto" },
                { pt: "Onde fica a estação?", target: "¿Dónde está la estación?" },
                { pt: "Nós vamos viajar amanhã", target: "Vamos a viajar mañana" },
                { pt: "O hotel fica perto daqui", target: "El hotel está cerca de aquí" },
                { pt: "Preciso do meu passaporte", target: "Necesito mi pasaporte" }
            ] },
            { key: "work", label: "Trabajo", items: [
                { pt: "A reunião começa às nove", target: "La reunión empieza a las nueve" },
                { pt: "Eu preciso enviar um email", target: "Necesito enviar un correo" },
                { pt: "O prazo é sexta-feira", target: "El plazo es el viernes" },
                { pt: "Ela trabalha em equipe", target: "Ella trabaja en equipo" },
                { pt: "Nós terminamos o projeto", target: "Terminamos el proyecto" }
            ] }
        ]
    });
}

function enriquecerTemasAudio(temas) {
    const novosTemas = {
        en: [
            { key: "home", label: "Home", items: [
                { pt: "A porta está aberta", target: "The door is open" },
                { pt: "A janela fica perto da mesa", target: "The window is near the table" },
                { pt: "Minha casa tem dois quartos", target: "My house has two bedrooms" },
                { pt: "A cadeira está na cozinha", target: "The chair is in the kitchen" },
                { pt: "Eu limpo a casa no sábado", target: "I clean the house on Saturday" }
            ] },
            { key: "feelings", label: "Feelings", items: [
                { pt: "Eu estou feliz hoje", target: "I am happy today" },
                { pt: "Ela está ocupada agora", target: "She is busy now" },
                { pt: "Ele chegou atrasado", target: "He arrived late" },
                { pt: "Eu me sinto confiante", target: "I feel confident" },
                { pt: "Esse desafio parece difícil", target: "This challenge seems difficult" }
            ] },
            { key: "verbs", label: "Verbs", items: [
                { pt: "Eu quero melhorar", target: "I want to improve" },
                { pt: "Nós precisamos explicar a ideia", target: "We need to explain the idea" },
                { pt: "Eles vão negociar amanhã", target: "They will negotiate tomorrow" },
                { pt: "Ela decidiu participar", target: "She decided to participate" },
                { pt: "Você pode avaliar o resultado", target: "You can evaluate the result" }
            ] },
            { key: "connectors", label: "Connectors", items: [
                { pt: "Eu estudo porque quero melhorar", target: "I study because I want to improve" },
                { pt: "Antes de sair, feche a porta", target: "Before leaving, close the door" },
                { pt: "Depois da reunião, envie a mensagem", target: "After the meeting, send the message" },
                { pt: "Embora seja difícil, eu consigo", target: "Although it is difficult, I can do it" },
                { pt: "Portanto, vamos revisar agora", target: "Therefore, let's review now" }
            ] }
        ],
        fr: [
            { key: "home", label: "Maison", items: [
                { pt: "A porta está aberta", target: "La porte est ouverte" },
                { pt: "A janela fica perto da mesa", target: "La fenêtre est près de la table" },
                { pt: "Minha casa tem dois quartos", target: "Ma maison a deux chambres" },
                { pt: "A cadeira está na cozinha", target: "La chaise est dans la cuisine" },
                { pt: "Eu limpo a casa no sábado", target: "Je nettoie la maison le samedi" }
            ] },
            { key: "feelings", label: "Sentiments", items: [
                { pt: "Eu estou feliz hoje", target: "Je suis content aujourd'hui" },
                { pt: "Ela está ocupada agora", target: "Elle est occupée maintenant" },
                { pt: "Ele chegou atrasado", target: "Il est arrivé en retard" },
                { pt: "Eu me sinto confiante", target: "Je me sens confiant" },
                { pt: "Esse desafio parece difícil", target: "Ce défi semble difficile" }
            ] },
            { key: "verbs", label: "Verbes", items: [
                { pt: "Eu quero melhorar", target: "Je veux améliorer" },
                { pt: "Nós precisamos explicar a ideia", target: "Nous devons expliquer l'idée" },
                { pt: "Eles vão negociar amanhã", target: "Ils vont négocier demain" },
                { pt: "Ela decidiu participar", target: "Elle a décidé de participer" },
                { pt: "Você pode avaliar o resultado", target: "Tu peux évaluer le résultat" }
            ] },
            { key: "connectors", label: "Connecteurs", items: [
                { pt: "Eu estudo porque quero melhorar", target: "J'étudie parce que je veux m'améliorer" },
                { pt: "Antes de sair, feche a porta", target: "Avant de sortir, ferme la porte" },
                { pt: "Depois da reunião, envie a mensagem", target: "Après la réunion, envoie le message" },
                { pt: "Embora seja difícil, eu consigo", target: "Bien que ce soit difficile, je peux le faire" },
                { pt: "Portanto, vamos revisar agora", target: "Donc, révisons maintenant" }
            ] }
        ],
        es: [
            { key: "home", label: "Casa", items: [
                { pt: "A porta está aberta", target: "La puerta está abierta" },
                { pt: "A janela fica perto da mesa", target: "La ventana está cerca de la mesa" },
                { pt: "Minha casa tem dois quartos", target: "Mi casa tiene dos habitaciones" },
                { pt: "A cadeira está na cozinha", target: "La silla está en la cocina" },
                { pt: "Eu limpo a casa no sábado", target: "Limpio la casa el sábado" }
            ] },
            { key: "feelings", label: "Sentimientos", items: [
                { pt: "Eu estou feliz hoje", target: "Estoy feliz hoy" },
                { pt: "Ela está ocupada agora", target: "Ella está ocupada ahora" },
                { pt: "Ele chegou atrasado", target: "Él llegó tarde" },
                { pt: "Eu me sinto confiante", target: "Me siento confiado" },
                { pt: "Esse desafio parece difícil", target: "Este desafío parece difícil" }
            ] },
            { key: "verbs", label: "Verbos", items: [
                { pt: "Eu quero melhorar", target: "Quiero mejorar" },
                { pt: "Nós precisamos explicar a ideia", target: "Necesitamos explicar la idea" },
                { pt: "Eles vão negociar amanhã", target: "Van a negociar mañana" },
                { pt: "Ela decidiu participar", target: "Ella decidió participar" },
                { pt: "Você pode avaliar o resultado", target: "Puedes evaluar el resultado" }
            ] },
            { key: "connectors", label: "Conectores", items: [
                { pt: "Eu estudo porque quero melhorar", target: "Estudio porque quiero mejorar" },
                { pt: "Antes de sair, feche a porta", target: "Antes de salir, cierra la puerta" },
                { pt: "Depois da reunião, envie a mensagem", target: "Después de la reunión, envía el mensaje" },
                { pt: "Embora seja difícil, eu consigo", target: "Aunque sea difícil, puedo hacerlo" },
                { pt: "Portanto, vamos revisar agora", target: "Por lo tanto, vamos a repasar ahora" }
            ] }
        ]
    };

    Object.entries(novosTemas).forEach(([lang, grupos]) => {
        if (!temas[lang]) temas[lang] = [];
        grupos.forEach(grupo => {
            if (!temas[lang].some(item => item.key === grupo.key)) temas[lang].push(grupo);
        });
    });

    const extras = {
        en: {
            food: [
                { pt: "O café está quente", target: "The coffee is hot" },
                { pt: "Quero uma salada pequena", target: "I want a small salad" },
                { pt: "O jantar está pronto", target: "Dinner is ready" }
            ],
            family: [
                { pt: "Meu primo mora longe", target: "My cousin lives far away" },
                { pt: "Ela ajuda os pais", target: "She helps her parents" },
                { pt: "Nós almoçamos com a família", target: "We have lunch with the family" }
            ],
            school: [
                { pt: "Eu entreguei a tarefa", target: "I handed in the assignment" },
                { pt: "A prova começa agora", target: "The test starts now" },
                { pt: "O aluno fez uma pergunta", target: "The student asked a question" }
            ],
            travel: [
                { pt: "Meu voo sai à noite", target: "My flight leaves at night" },
                { pt: "A mala está no quarto", target: "The suitcase is in the room" },
                { pt: "Gostaria de um mapa da cidade", target: "I would like a city map" }
            ],
            work: [
                { pt: "A equipe revisou o relatório", target: "The team reviewed the report" },
                { pt: "Meu chefe pediu uma atualização", target: "My boss asked for an update" },
                { pt: "Precisamos confirmar a reunião", target: "We need to confirm the meeting" }
            ]
        },
        fr: {
            food: [
                { pt: "O café está quente", target: "Le café est chaud" },
                { pt: "Quero uma salada pequena", target: "Je veux une petite salade" },
                { pt: "O jantar está pronto", target: "Le dîner est prêt" }
            ],
            family: [
                { pt: "Meu primo mora longe", target: "Mon cousin habite loin" },
                { pt: "Ela ajuda os pais", target: "Elle aide ses parents" },
                { pt: "Nós almoçamos com a família", target: "Nous déjeunons avec la famille" }
            ],
            school: [
                { pt: "Eu entreguei a tarefa", target: "J'ai rendu le devoir" },
                { pt: "A prova começa agora", target: "L'examen commence maintenant" },
                { pt: "O aluno fez uma pergunta", target: "L'élève a posé une question" }
            ],
            travel: [
                { pt: "Meu voo sai à noite", target: "Mon vol part le soir" },
                { pt: "A mala está no quarto", target: "La valise est dans la chambre" },
                { pt: "Gostaria de um mapa da cidade", target: "Je voudrais un plan de la ville" }
            ],
            work: [
                { pt: "A equipe revisou o relatório", target: "L'équipe a révisé le rapport" },
                { pt: "Meu chefe pediu uma atualização", target: "Mon chef a demandé une mise à jour" },
                { pt: "Precisamos confirmar a reunião", target: "Nous devons confirmer la réunion" }
            ]
        },
        es: {
            food: [
                { pt: "O café está quente", target: "El café está caliente" },
                { pt: "Quero uma salada pequena", target: "Quiero una ensalada pequeña" },
                { pt: "O jantar está pronto", target: "La cena está lista" }
            ],
            family: [
                { pt: "Meu primo mora longe", target: "Mi primo vive lejos" },
                { pt: "Ela ajuda os pais", target: "Ella ayuda a sus padres" },
                { pt: "Nós almoçamos com a família", target: "Almorzamos con la familia" }
            ],
            school: [
                { pt: "Eu entreguei a tarefa", target: "Entregué la tarea" },
                { pt: "A prova começa agora", target: "La prueba empieza ahora" },
                { pt: "O aluno fez uma pergunta", target: "El alumno hizo una pregunta" }
            ],
            travel: [
                { pt: "Meu voo sai à noite", target: "Mi vuelo sale por la noche" },
                { pt: "A mala está no quarto", target: "La maleta está en la habitación" },
                { pt: "Gostaria de um mapa da cidade", target: "Quisiera un mapa de la ciudad" }
            ],
            work: [
                { pt: "A equipe revisou o relatório", target: "El equipo revisó el informe" },
                { pt: "Meu chefe pediu uma atualização", target: "Mi jefe pidió una actualización" },
                { pt: "Precisamos confirmar a reunião", target: "Necesitamos confirmar la reunión" }
            ]
        }
    };

    Object.entries(extras).forEach(([lang, grupos]) => {
        Object.entries(grupos).forEach(([key, items]) => {
            const tema = (temas[lang] || []).find(grupo => grupo.key === key);
            if (!tema) return;
            adicionarObjetosUnicos(tema.items, items);
        });
    });

    return temas;
}

function adicionarObjetosUnicos(lista, itens) {
    const vistos = new Set(lista.map(item => `${normalizar(item.pt)}::${normalizar(item.target)}`));
    itens.forEach(item => {
        const chave = `${normalizar(item.pt)}::${normalizar(item.target)}`;
        if (vistos.has(chave)) return;
        lista.push(item);
        vistos.add(chave);
    });
}

function selecionarCircular(lista, inicio, quantidade) {
    if (!lista.length) return [];
    return Array.from({ length: quantidade }, (_, index) => lista[(inicio + index) % lista.length]);
}

function criarOpcoes(correta, candidatos, inicio = 0) {
    const alternativas = candidatos.filter(item => normalizar(item) !== normalizar(correta));
    const opcoes = [correta, ...selecionarCircular(alternativas, inicio, 8)];
    const unicas = [];
    opcoes.forEach(opcao => {
        if (!opcao || unicas.some(item => normalizar(item) === normalizar(opcao))) return;
        unicas.push(opcao);
    });
    return embaralhar(unicas.slice(0, 4));
}

function palavrasDasFrases(frases) {
    return frases.flatMap(([, alvo]) => alvo.split(" ").map(limparToken).filter(token => token.length > 2));
}

function limparToken(token) {
    return String(token || "")
        .replace(/[.,;:!?¿¡"“”]/g, "")
        .replace(/[()]/g, "")
        .trim();
}

function criarLacuna(frase, offset = 0) {
    const palavras = frase.split(" ");
    const candidatas = palavras
        .map((palavra, index) => ({ palavra, index, limpa: limparToken(palavra) }))
        .filter(item => item.limpa.length > 2 && !/[']/u.test(item.limpa));
    const escolhida = candidatas[offset % candidatas.length] || { index: palavras.length - 1, limpa: limparToken(palavras[palavras.length - 1]) };
    return {
        partes: palavras.map((palavra, index) => index === escolhida.index ? "___" : palavra),
        resposta: escolhida.limpa
    };
}

function bancoFocado() {
    if (bancoFocadoCache) return bancoFocadoCache;

    bancoFocadoCache = enriquecerBancoFocado({
        en: {
            colunas: ["Português", "English"],
            labels: {
                cards: { match: "Match", escrita: "Writing", escuta: "Listening", multipla: "Multiple choice", revisao: "Review mistakes", favoritos: "Favorites", flashcards: "Flashcards", ditado: "Dictation", imagem: "Image + vocabulary", ordenar: "Sentence order", banco: "Word bank", classificar: "Classify", pronuncia: "Pronunciation", prova: "Exam mode", audio: "Audio library" },
                descriptions: {
                    match: tema => `Connect Portuguese and English in ${tema}.`,
                    escrita: tema => `Write full answers for ${tema}.`,
                    escuta: tema => `Listen and answer with ${tema}.`,
                    multipla: tema => `Choose the right answer in ${tema}.`,
                    revisao: () => "Practice the exact questions you missed before.",
                    favoritos: () => "Review the words and phrases you marked as difficult.",
                    flashcards: () => "Flip Portuguese and English cards with audio.",
                    ditado: tema => `Listen and type full sentences in ${tema}.`,
                    imagem: tema => `Use images to remember vocabulary in ${tema}.`,
                    ordenar: tema => `Build full sentences in the right order for ${tema}.`,
                    banco: tema => `Complete phrases using a word bank for ${tema}.`,
                    classificar: tema => `Sort vocabulary and connectors for ${tema}.`,
                    pronuncia: tema => `Speak full sentences aloud for ${tema}.`,
                    prova: tema => `Take a no-hint exam with a final grade in ${tema}.`,
                    audio: () => "Listen by theme: food, family, school, travel and work."
                },
                placeholder: "answer",
                matchPrompt: tema => `Match the pairs: ${tema}.`,
                matchHint: "Choose one card from each column.",
                writePrompt: pt => `Write this in English: ${pt}`,
                writeHint: alvo => `Target answer: ${alvo}`,
                listenChoice: "Listen and choose what you hear.",
                listenWrite: "Listen and type the full sentence.",
                listenBank: "Listen and complete the sentence.",
                listenOrder: "Listen and put the words in order.",
                listenAgain: "Use the audio button and compare the sound.",
                choicePrompt: pt => `Choose the English translation of "${pt}".`,
                choiceHint: alvo => `Correct answer: ${alvo}`,
                dictationPrompt: "🔊 Dictation: listen and type the full sentence.",
                dictationInstruction: "Type exactly what you hear.",
                imagePrompt: pt => `Look at the image and write in English: ${pt}`,
                imageChoice: pt => `Look at the image and choose the English word for "${pt}".`,
                imageInstruction: "Use the image and vocabulary clue.",
                orderPrompt: pt => `Put this English sentence in order: ${pt}`,
                orderBox: "Build the sentence here",
                bankPrompt: pt => `Complete the English sentence: ${pt}`,
                classifyPrompt: tema => `Classify the words from ${tema}.`,
                classifyVocabulary: "Vocabulary",
                classifyConnectors: "Connectors",
                pronunciationPrompt: "Say the sentence aloud.",
                reviewPrompt: "Review this mistake",
                reviewInstruction: title => `Write the correct answer${title ? ` from ${title}` : ""}.`
            },
            levels: {
                A1: {
                    tema: "everyday basics",
                    pares: [["olá", "hello"], ["tchau", "goodbye"], ["água", "water"], ["pão", "bread"], ["livro", "book"], ["escola", "school"], ["casa", "house"], ["mãe", "mother"], ["pai", "father"], ["amigo", "friend"], ["manhã", "morning"], ["noite", "night"]],
                    frases: [["Eu sou estudante", "I am a student"], ["Ela é minha amiga", "She is my friend"], ["O livro está na mesa", "The book is on the table"], ["Eu gosto de água", "I like water"], ["Nós estamos em casa", "We are at home"], ["Ele tem um cachorro", "He has a dog"], ["Hoje é segunda-feira", "Today is Monday"], ["Este é meu lápis", "This is my pencil"], ["Eu quero pão", "I want bread"], ["Você está feliz", "You are happy"]]
                },
                A2: {
                    tema: "daily routines",
                    pares: [["geralmente", "usually"], ["às vezes", "sometimes"], ["porque", "because"], ["antes", "before"], ["depois", "after"], ["ontem", "yesterday"], ["amanhã", "tomorrow"], ["fim de semana", "weekend"], ["vizinho", "neighbor"], ["compromisso", "appointment"], ["mais barato", "cheaper"], ["clima", "weather"]],
                    frases: [["Eu geralmente estudo depois do almoço", "I usually study after lunch"], ["Ela visitou a avó ontem", "She visited her grandmother yesterday"], ["Nós vamos viajar amanhã cedo", "We are going to travel tomorrow morning"], ["O mercado é mais barato hoje", "The market is cheaper today"], ["Eu não posso ir porque tenho um compromisso", "I cannot go because I have an appointment"], ["Ele caminha antes do trabalho", "He walks before work"], ["Nós limpamos a casa no fim de semana", "We clean the house on the weekend"], ["Minha vizinha fala inglês bem", "My neighbor speaks English well"], ["O clima está melhor agora", "The weather is better now"], ["Eu às vezes cozinho para minha família", "I sometimes cook for my family"]]
                },
                B1: {
                    tema: "opinions and experiences",
                    pares: [["embora", "although"], ["porém", "however"], ["melhorar", "improve"], ["objetivo", "goal"], ["experiência", "experience"], ["conselho", "advice"], ["meio ambiente", "environment"], ["concordar", "agree"], ["decisão", "decision"], ["desafio", "challenge"], ["oportunidade", "opportunity"], ["responsabilidade", "responsibility"]],
                    frases: [["Embora eu esteja ocupado, posso ajudar", "Although I am busy, I can help"], ["Minha experiência no curso foi positiva", "My experience in the course was positive"], ["Precisamos melhorar nosso plano de estudo", "We need to improve our study plan"], ["Ela deu um conselho muito útil", "She gave very useful advice"], ["Eu concordo com sua decisão", "I agree with your decision"], ["Proteger o meio ambiente é responsabilidade de todos", "Protecting the environment is everyone's responsibility"], ["Este desafio pode virar uma oportunidade", "This challenge can become an opportunity"], ["Meu objetivo é falar com mais confiança", "My goal is to speak with more confidence"], ["O filme foi longo, porém interessante", "The movie was long, however interesting"], ["Eu aprendi muito com essa experiência", "I learned a lot from that experience"]]
                },
                B2: {
                    tema: "abstract arguments",
                    pares: [["no entanto", "nevertheless"], ["resultado", "outcome"], ["evidência", "evidence"], ["suposição", "assumption"], ["confiável", "reliable"], ["negociar", "negotiate"], ["sustentável", "sustainable"], ["reconhecer", "acknowledge"], ["enfatizar", "emphasize"], ["desvantagem", "drawback"], ["prazo", "deadline"], ["perspectiva", "perspective"]],
                    frases: [["Devemos examinar as evidências antes de decidir", "We should examine the evidence before deciding"], ["A proposta é sustentável no longo prazo", "The proposal is sustainable in the long term"], ["Ele reconheceu a desvantagem do plano", "He acknowledged the drawback of the plan"], ["Precisamos negociar um prazo mais realista", "We need to negotiate a more realistic deadline"], ["Essa suposição não parece confiável", "That assumption does not seem reliable"], ["O resultado depende da perspectiva do público", "The outcome depends on the audience's perspective"], ["Quero enfatizar a importância da clareza", "I want to emphasize the importance of clarity"], ["No entanto, a solução exige mais pesquisa", "Nevertheless, the solution requires more research"], ["Uma fonte confiável confirmou a informação", "A reliable source confirmed the information"], ["A equipe avaliou o impacto da decisão", "The team evaluated the impact of the decision"]]
                }
            }
        },
        fr: {
            colunas: ["Português", "Français"],
            labels: {
                cards: { match: "Match", escrita: "Écriture", escuta: "Écoute", multipla: "Choix multiple", revisao: "Réviser les erreurs", favoritos: "Favoris", flashcards: "Flashcards", ditado: "Dictée", imagem: "Image + vocabulaire", ordenar: "Ordre des phrases", banco: "Banque de mots", classificar: "Classer", pronuncia: "Prononciation", prova: "Mode examen", audio: "Bibliothèque audio" },
                descriptions: {
                    match: tema => `Associez le portugais et le français: ${tema}.`,
                    escrita: tema => `Écrivez des réponses complètes: ${tema}.`,
                    escuta: tema => `Écoutez et répondez: ${tema}.`,
                    multipla: tema => `Choisissez la bonne réponse: ${tema}.`,
                    revisao: () => "Retravaillez automatiquement les questions manquées.",
                    favoritos: () => "Revoyez les mots et phrases marqués difficiles.",
                    flashcards: () => "Retournez des cartes portugais-français avec audio.",
                    ditado: tema => `Écoutez et écrivez des phrases complètes: ${tema}.`,
                    imagem: tema => `Utilisez des images pour retenir le vocabulaire: ${tema}.`,
                    ordenar: tema => `Remettez des phrases complètes dans l'ordre: ${tema}.`,
                    banco: tema => `Complétez des phrases avec une banque de mots: ${tema}.`,
                    classificar: tema => `Classez le vocabulaire et les connecteurs: ${tema}.`,
                    pronuncia: tema => `Prononcez des phrases complètes: ${tema}.`,
                    prova: tema => `Passez un examen sans indice avec note finale: ${tema}.`,
                    audio: () => "Écoutez par thème: nourriture, famille, école, voyage et travail."
                },
                placeholder: "réponse",
                matchPrompt: tema => `Associez les paires: ${tema}.`,
                matchHint: "Choisissez une carte dans chaque colonne.",
                writePrompt: pt => `Écrivez en français: ${pt}`,
                writeHint: alvo => `Réponse cible: ${alvo}`,
                listenChoice: "Écoutez et choisissez ce que vous entendez.",
                listenWrite: "Écoutez et écrivez toute la phrase.",
                listenBank: "Écoutez et complétez la phrase.",
                listenOrder: "Écoutez et remettez les mots dans l'ordre.",
                listenAgain: "Utilisez le bouton audio et comparez le son.",
                choicePrompt: pt => `Choisissez la traduction française de "${pt}".`,
                choiceHint: alvo => `Bonne réponse: ${alvo}`,
                dictationPrompt: "🔊 Dictée : écoutez et écrivez toute la phrase.",
                dictationInstruction: "Écrivez exactement ce que vous entendez.",
                imagePrompt: pt => `Regardez l'image et écrivez en français : ${pt}`,
                imageChoice: pt => `Regardez l'image et choisissez le mot français pour "${pt}".`,
                imageInstruction: "Utilisez l'image et l'indice de vocabulaire.",
                orderPrompt: pt => `Remettez cette phrase en français dans l'ordre : ${pt}`,
                orderBox: "Construisez la phrase ici",
                bankPrompt: pt => `Complétez la phrase en français : ${pt}`,
                classifyPrompt: tema => `Classez les mots de ${tema}.`,
                classifyVocabulary: "Vocabulaire",
                classifyConnectors: "Connecteurs",
                pronunciationPrompt: "Prononcez la phrase à voix haute.",
                reviewPrompt: "Révisez cette erreur",
                reviewInstruction: title => `Écrivez la bonne réponse${title ? ` de ${title}` : ""}.`
            },
            levels: {
                A1: {
                    tema: "bases du quotidien",
                    pares: [["olá", "bonjour"], ["tchau", "au revoir"], ["água", "eau"], ["pão", "pain"], ["livro", "livre"], ["escola", "école"], ["casa", "maison"], ["mãe", "mère"], ["pai", "père"], ["amigo", "ami"], ["manhã", "matin"], ["noite", "nuit"]],
                    frases: [["Eu sou estudante", "Je suis étudiant"], ["Ela é minha amiga", "Elle est mon amie"], ["O livro está na mesa", "Le livre est sur la table"], ["Eu gosto de água", "J'aime l'eau"], ["Nós estamos em casa", "Nous sommes à la maison"], ["Ele tem um cachorro", "Il a un chien"], ["Hoje é segunda-feira", "Aujourd'hui c'est lundi"], ["Este é meu lápis", "C'est mon crayon"], ["Eu quero pão", "Je veux du pain"], ["Você está feliz", "Tu es content"]]
                },
                A2: {
                    tema: "routines quotidiennes",
                    pares: [["geralmente", "habituellement"], ["às vezes", "parfois"], ["porque", "parce que"], ["antes", "avant"], ["depois", "après"], ["ontem", "hier"], ["amanhã", "demain"], ["fim de semana", "week-end"], ["vizinho", "voisin"], ["compromisso", "rendez-vous"], ["mais barato", "moins cher"], ["clima", "météo"]],
                    frases: [["Eu geralmente estudo depois do almoço", "J'étudie habituellement après le déjeuner"], ["Ela visitou a avó ontem", "Elle a rendu visite à sa grand-mère hier"], ["Nós vamos viajar amanhã cedo", "Nous allons voyager demain matin"], ["O mercado é mais barato hoje", "Le marché est moins cher aujourd'hui"], ["Eu não posso ir porque tenho um compromisso", "Je ne peux pas venir parce que j'ai un rendez-vous"], ["Ele caminha antes do trabalho", "Il marche avant le travail"], ["Nós limpamos a casa no fim de semana", "Nous nettoyons la maison le week-end"], ["Minha vizinha fala francês bem", "Ma voisine parle bien français"], ["O clima está melhor agora", "La météo est meilleure maintenant"], ["Eu às vezes cozinho para minha família", "Je cuisine parfois pour ma famille"]]
                },
                B1: {
                    tema: "opinions et expériences",
                    pares: [["embora", "bien que"], ["porém", "cependant"], ["melhorar", "améliorer"], ["objetivo", "objectif"], ["experiência", "expérience"], ["conselho", "conseil"], ["meio ambiente", "environnement"], ["concordar", "être d'accord"], ["decisão", "décision"], ["desafio", "défi"], ["oportunidade", "opportunité"], ["responsabilidade", "responsabilité"]],
                    frases: [["Embora eu esteja ocupado, posso ajudar", "Bien que je sois occupé, je peux aider"], ["Minha experiência no curso foi positiva", "Mon expérience dans le cours a été positive"], ["Precisamos melhorar nosso plano de estudo", "Nous devons améliorer notre plan d'étude"], ["Ela deu um conselho muito útil", "Elle a donné un conseil très utile"], ["Eu concordo com sua decisão", "Je suis d'accord avec ta décision"], ["Proteger o meio ambiente é responsabilidade de todos", "Protéger l'environnement est la responsabilité de tous"], ["Este desafio pode virar uma oportunidade", "Ce défi peut devenir une opportunité"], ["Meu objetivo é falar com mais confiança", "Mon objectif est de parler avec plus de confiance"], ["O filme foi longo, porém interessante", "Le film était long, cependant intéressant"], ["Eu aprendi muito com essa experiência", "J'ai beaucoup appris de cette expérience"]]
                },
                B2: {
                    tema: "arguments abstraits",
                    pares: [["no entanto", "néanmoins"], ["resultado", "résultat"], ["evidência", "preuve"], ["suposição", "hypothèse"], ["confiável", "fiable"], ["negociar", "négocier"], ["sustentável", "durable"], ["reconhecer", "reconnaître"], ["enfatizar", "souligner"], ["desvantagem", "inconvénient"], ["prazo", "date limite"], ["perspectiva", "point de vue"]],
                    frases: [["Devemos examinar as evidências antes de decidir", "Nous devons examiner les preuves avant de décider"], ["A proposta é sustentável no longo prazo", "La proposition est durable à long terme"], ["Ele reconheceu a desvantagem do plano", "Il a reconnu l'inconvénient du plan"], ["Precisamos negociar um prazo mais realista", "Nous devons négocier une date limite plus réaliste"], ["Essa suposição não parece confiável", "Cette hypothèse ne semble pas fiable"], ["O resultado depende da perspectiva do público", "Le résultat dépend du point de vue du public"], ["Quero enfatizar a importância da clareza", "Je veux souligner l'importance de la clarté"], ["No entanto, a solução exige mais pesquisa", "Néanmoins, la solution exige plus de recherche"], ["Uma fonte confiável confirmou a informação", "Une source fiable a confirmé l'information"], ["A equipe avaliou o impacto da decisão", "L'équipe a évalué l'impact de la décision"]]
                }
            }
        },
        es: {
            colunas: ["Português", "Español"],
            labels: {
                cards: { match: "Match", escrita: "Escritura", escuta: "Escucha", multipla: "Opción múltiple", revisao: "Repasar errores", favoritos: "Favoritos", flashcards: "Flashcards", ditado: "Dictado", imagem: "Imagen + vocabulario", ordenar: "Orden de frases", banco: "Banco de palabras", classificar: "Clasificar", pronuncia: "Pronunciación", prova: "Modo prueba", audio: "Biblioteca de audio" },
                descriptions: {
                    match: tema => `Une portugués y español: ${tema}.`,
                    escrita: tema => `Escribe respuestas completas: ${tema}.`,
                    escuta: tema => `Escucha y responde: ${tema}.`,
                    multipla: tema => `Elige la respuesta correcta: ${tema}.`,
                    revisao: () => "Practica automáticamente las preguntas que fallaste.",
                    favoritos: () => "Repasa palabras y frases marcadas como difíciles.",
                    flashcards: () => "Gira tarjetas portugués-español con audio.",
                    ditado: tema => `Escucha y escribe frases completas: ${tema}.`,
                    imagem: tema => `Usa imágenes para recordar vocabulario: ${tema}.`,
                    ordenar: tema => `Ordena frases completas: ${tema}.`,
                    banco: tema => `Completa frases con banco de palabras: ${tema}.`,
                    classificar: tema => `Clasifica vocabulario y conectores: ${tema}.`,
                    pronuncia: tema => `Pronuncia frases completas: ${tema}.`,
                    prova: tema => `Haz una prueba sin pistas con nota final: ${tema}.`,
                    audio: () => "Escucha por tema: comida, familia, escuela, viaje y trabajo."
                },
                placeholder: "respuesta",
                matchPrompt: tema => `Une las parejas: ${tema}.`,
                matchHint: "Elige una tarjeta de cada columna.",
                writePrompt: pt => `Escribe en español: ${pt}`,
                writeHint: alvo => `Respuesta objetivo: ${alvo}`,
                listenChoice: "Escucha y elige lo que oyes.",
                listenWrite: "Escucha y escribe toda la frase.",
                listenBank: "Escucha y completa la frase.",
                listenOrder: "Escucha y ordena las palabras.",
                listenAgain: "Usa el botón de audio y compara el sonido.",
                choicePrompt: pt => `Elige la traducción española de "${pt}".`,
                choiceHint: alvo => `Respuesta correcta: ${alvo}`,
                dictationPrompt: "🔊 Dictado: escucha y escribe toda la frase.",
                dictationInstruction: "Escribe exactamente lo que escuchas.",
                imagePrompt: pt => `Mira la imagen y escribe en español: ${pt}`,
                imageChoice: pt => `Mira la imagen y elige la palabra española para "${pt}".`,
                imageInstruction: "Usa la imagen y la pista de vocabulario.",
                orderPrompt: pt => `Ordena esta frase en español: ${pt}`,
                orderBox: "Construye la frase aquí",
                bankPrompt: pt => `Completa la frase en español: ${pt}`,
                classifyPrompt: tema => `Clasifica las palabras de ${tema}.`,
                classifyVocabulary: "Vocabulario",
                classifyConnectors: "Conectores",
                pronunciationPrompt: "Di la frase en voz alta.",
                reviewPrompt: "Repasa este error",
                reviewInstruction: title => `Escribe la respuesta correcta${title ? ` de ${title}` : ""}.`
            },
            levels: {
                A1: {
                    tema: "bases cotidianas",
                    pares: [["olá", "hola"], ["tchau", "adiós"], ["água", "agua"], ["pão", "pan"], ["livro", "libro"], ["escola", "escuela"], ["casa", "casa"], ["mãe", "madre"], ["pai", "padre"], ["amigo", "amigo"], ["manhã", "mañana"], ["noite", "noche"]],
                    frases: [["Eu sou estudante", "Soy estudiante"], ["Ela é minha amiga", "Ella es mi amiga"], ["O livro está na mesa", "El libro está en la mesa"], ["Eu gosto de água", "Me gusta el agua"], ["Nós estamos em casa", "Estamos en casa"], ["Ele tem um cachorro", "Él tiene un perro"], ["Hoje é segunda-feira", "Hoy es lunes"], ["Este é meu lápis", "Este es mi lápiz"], ["Eu quero pão", "Quiero pan"], ["Você está feliz", "Estás feliz"]]
                },
                A2: {
                    tema: "rutinas diarias",
                    pares: [["geralmente", "normalmente"], ["às vezes", "a veces"], ["porque", "porque"], ["antes", "antes"], ["depois", "después"], ["ontem", "ayer"], ["amanhã", "mañana"], ["fim de semana", "fin de semana"], ["vizinho", "vecino"], ["compromisso", "cita"], ["mais barato", "más barato"], ["clima", "clima"]],
                    frases: [["Eu geralmente estudo depois do almoço", "Normalmente estudio después del almuerzo"], ["Ela visitou a avó ontem", "Ella visitó a su abuela ayer"], ["Nós vamos viajar amanhã cedo", "Vamos a viajar mañana temprano"], ["O mercado é mais barato hoje", "El mercado es más barato hoy"], ["Eu não posso ir porque tenho um compromisso", "No puedo ir porque tengo una cita"], ["Ele caminha antes do trabalho", "Él camina antes del trabajo"], ["Nós limpamos a casa no fim de semana", "Limpiamos la casa el fin de semana"], ["Minha vizinha fala espanhol bem", "Mi vecina habla bien español"], ["O clima está melhor agora", "El clima está mejor ahora"], ["Eu às vezes cozinho para minha família", "A veces cocino para mi familia"]]
                },
                B1: {
                    tema: "opiniones y experiencias",
                    pares: [["embora", "aunque"], ["porém", "sin embargo"], ["melhorar", "mejorar"], ["objetivo", "objetivo"], ["experiência", "experiencia"], ["conselho", "consejo"], ["meio ambiente", "medio ambiente"], ["concordar", "estar de acuerdo"], ["decisão", "decisión"], ["desafio", "desafío"], ["oportunidade", "oportunidad"], ["responsabilidade", "responsabilidad"]],
                    frases: [["Embora eu esteja ocupado, posso ajudar", "Aunque estoy ocupado, puedo ayudar"], ["Minha experiência no curso foi positiva", "Mi experiencia en el curso fue positiva"], ["Precisamos melhorar nosso plano de estudo", "Necesitamos mejorar nuestro plan de estudio"], ["Ela deu um conselho muito útil", "Ella dio un consejo muy útil"], ["Eu concordo com sua decisão", "Estoy de acuerdo con tu decisión"], ["Proteger o meio ambiente é responsabilidade de todos", "Proteger el medio ambiente es responsabilidad de todos"], ["Este desafio pode virar uma oportunidade", "Este desafío puede convertirse en una oportunidad"], ["Meu objetivo é falar com mais confiança", "Mi objetivo es hablar con más confianza"], ["O filme foi longo, porém interessante", "La película fue larga, sin embargo interesante"], ["Eu aprendi muito com essa experiência", "Aprendí mucho de esa experiencia"]]
                },
                B2: {
                    tema: "argumentos abstractos",
                    pares: [["no entanto", "no obstante"], ["resultado", "resultado"], ["evidência", "evidencia"], ["suposição", "suposición"], ["confiável", "fiable"], ["negociar", "negociar"], ["sustentável", "sostenible"], ["reconhecer", "reconocer"], ["enfatizar", "destacar"], ["desvantagem", "desventaja"], ["prazo", "plazo"], ["perspectiva", "perspectiva"]],
                    frases: [["Devemos examinar as evidências antes de decidir", "Debemos examinar la evidencia antes de decidir"], ["A proposta é sustentável no longo prazo", "La propuesta es sostenible a largo plazo"], ["Ele reconheceu a desvantagem do plano", "Él reconoció la desventaja del plan"], ["Precisamos negociar um prazo mais realista", "Necesitamos negociar un plazo más realista"], ["Essa suposição não parece confiável", "Esa suposición no parece fiable"], ["O resultado depende da perspectiva do público", "El resultado depende de la perspectiva del público"], ["Quero enfatizar a importância da clareza", "Quiero destacar la importancia de la claridad"], ["No entanto, a solução exige mais pesquisa", "No obstante, la solución exige más investigación"], ["Uma fonte confiável confirmou a informação", "Una fuente fiable confirmó la información"], ["A equipe avaliou o impacto da decisão", "El equipo evaluó el impacto de la decisión"]]
                }
            }
        }
    });

    return bancoFocadoCache;
}

function enriquecerBancoFocado(banco) {
    const extras = {
        en: {
            A1: {
                pares: [["maçã", "apple"], ["leite", "milk"], ["ovo", "egg"], ["mesa", "table"], ["cadeira", "chair"], ["porta", "door"], ["janela", "window"], ["rua", "street"], ["cidade", "city"], ["professor", "teacher"], ["mochila", "backpack"], ["caderno", "notebook"]],
                frases: [["A maçã é vermelha", "The apple is red"], ["O leite está frio", "The milk is cold"], ["Eu tenho uma cadeira", "I have a chair"], ["A porta está aberta", "The door is open"], ["A janela é grande", "The window is big"], ["Minha mochila é azul", "My backpack is blue"], ["A professora está na escola", "The teacher is at school"], ["Eu moro em uma cidade pequena", "I live in a small city"], ["A rua é longa", "The street is long"], ["Meu caderno está aqui", "My notebook is here"]]
            },
            A2: {
                pares: [["mercado", "market"], ["passagem", "ticket"], ["estação", "station"], ["hotel", "hotel"], ["endereço", "address"], ["preço", "price"], ["remédio", "medicine"], ["consulta", "appointment"], ["mensagem", "message"], ["convite", "invitation"], ["barato", "cheap"], ["caro", "expensive"]],
                frases: [["Preciso comprar uma passagem", "I need to buy a ticket"], ["Onde fica a estação?", "Where is the station?"], ["Qual é o endereço do hotel?", "What is the hotel address?"], ["O preço está muito caro", "The price is very expensive"], ["Eu enviei uma mensagem ontem", "I sent a message yesterday"], ["Tenho uma consulta às três", "I have an appointment at three"], ["Ela tomou remédio depois do jantar", "She took medicine after dinner"], ["Recebemos um convite para a festa", "We received an invitation to the party"], ["O mercado abre cedo", "The market opens early"], ["A passagem ficou barata", "The ticket became cheap"]]
            },
            B1: {
                pares: [["projeto", "project"], ["equipe", "team"], ["reunião", "meeting"], ["solução", "solution"], ["habilidade", "skill"], ["confiança", "confidence"], ["escolha", "choice"], ["mudança", "change"], ["desenvolver", "develop"], ["participar", "participate"], ["explicar", "explain"], ["planejamento", "planning"]],
                frases: [["Nossa equipe terminou o projeto", "Our team finished the project"], ["A reunião trouxe uma boa solução", "The meeting brought a good solution"], ["Quero desenvolver novas habilidades", "I want to develop new skills"], ["Ela explicou a escolha com calma", "She explained the choice calmly"], ["A mudança melhorou o planejamento", "The change improved the planning"], ["Participar da conversa aumenta a confiança", "Participating in the conversation builds confidence"], ["Esse projeto exige responsabilidade", "This project requires responsibility"], ["Eu preciso explicar minha opinião", "I need to explain my opinion"], ["A equipe discutiu o próximo passo", "The team discussed the next step"], ["Aprender idiomas abre oportunidades", "Learning languages opens opportunities"]]
            },
            B2: {
                pares: [["análise", "analysis"], ["impacto", "impact"], ["prioridade", "priority"], ["negociação", "negotiation"], ["estratégia", "strategy"], ["argumento", "argument"], ["tendência", "trend"], ["requisito", "requirement"], ["avaliar", "evaluate"], ["implementar", "implement"], ["complexo", "complex"], ["consistente", "consistent"]],
                frases: [["A análise mostrou um impacto positivo", "The analysis showed a positive impact"], ["Nossa prioridade é manter a comunicação clara", "Our priority is to keep communication clear"], ["A negociação exige uma estratégia consistente", "The negotiation requires a consistent strategy"], ["Seu argumento foi bem estruturado", "Your argument was well structured"], ["Essa tendência pode mudar o mercado", "This trend may change the market"], ["Precisamos avaliar os requisitos antes de implementar", "We need to evaluate the requirements before implementing"], ["O problema é complexo, mas possível", "The problem is complex but possible"], ["A decisão depende de dados confiáveis", "The decision depends on reliable data"], ["A estratégia considera riscos de longo prazo", "The strategy considers long-term risks"], ["Eles apresentaram uma perspectiva mais equilibrada", "They presented a more balanced perspective"]]
            }
        },
        fr: {
            A1: {
                pares: [["maçã", "pomme"], ["leite", "lait"], ["ovo", "œuf"], ["mesa", "table"], ["cadeira", "chaise"], ["porta", "porte"], ["janela", "fenêtre"], ["rua", "rue"], ["cidade", "ville"], ["professor", "professeur"], ["mochila", "sac à dos"], ["caderno", "cahier"]],
                frases: [["A maçã é vermelha", "La pomme est rouge"], ["O leite está frio", "Le lait est froid"], ["Eu tenho uma cadeira", "J'ai une chaise"], ["A porta está aberta", "La porte est ouverte"], ["A janela é grande", "La fenêtre est grande"], ["Minha mochila é azul", "Mon sac à dos est bleu"], ["A professora está na escola", "La professeure est à l'école"], ["Eu moro em uma cidade pequena", "J'habite dans une petite ville"], ["A rua é longa", "La rue est longue"], ["Meu caderno está aqui", "Mon cahier est ici"]]
            },
            A2: {
                pares: [["mercado", "marché"], ["passagem", "billet"], ["estação", "gare"], ["hotel", "hôtel"], ["endereço", "adresse"], ["preço", "prix"], ["remédio", "médicament"], ["consulta", "rendez-vous"], ["mensagem", "message"], ["convite", "invitation"], ["barato", "bon marché"], ["caro", "cher"]],
                frases: [["Preciso comprar uma passagem", "J'ai besoin d'acheter un billet"], ["Onde fica a estação?", "Où est la gare ?"], ["Qual é o endereço do hotel?", "Quelle est l'adresse de l'hôtel ?"], ["O preço está muito caro", "Le prix est très cher"], ["Eu enviei uma mensagem ontem", "J'ai envoyé un message hier"], ["Tenho uma consulta às três", "J'ai un rendez-vous à trois heures"], ["Ela tomou remédio depois do jantar", "Elle a pris un médicament après le dîner"], ["Recebemos um convite para a festa", "Nous avons reçu une invitation à la fête"], ["O mercado abre cedo", "Le marché ouvre tôt"], ["A passagem ficou barata", "Le billet est devenu bon marché"]]
            },
            B1: {
                pares: [["projeto", "projet"], ["equipe", "équipe"], ["reunião", "réunion"], ["solução", "solution"], ["habilidade", "compétence"], ["confiança", "confiance"], ["escolha", "choix"], ["mudança", "changement"], ["desenvolver", "développer"], ["participar", "participer"], ["explicar", "expliquer"], ["planejamento", "planification"]],
                frases: [["Nossa equipe terminou o projeto", "Notre équipe a terminé le projet"], ["A reunião trouxe uma boa solução", "La réunion a apporté une bonne solution"], ["Quero desenvolver novas habilidades", "Je veux développer de nouvelles compétences"], ["Ela explicou a escolha com calma", "Elle a expliqué le choix calmement"], ["A mudança melhorou o planejamento", "Le changement a amélioré la planification"], ["Participar da conversa aumenta a confiança", "Participer à la conversation augmente la confiance"], ["Esse projeto exige responsabilidade", "Ce projet exige de la responsabilité"], ["Eu preciso explicar minha opinião", "Je dois expliquer mon opinion"], ["A equipe discutiu o próximo passo", "L'équipe a discuté la prochaine étape"], ["Aprender idiomas abre oportunidades", "Apprendre des langues ouvre des opportunités"]]
            },
            B2: {
                pares: [["análise", "analyse"], ["impacto", "impact"], ["prioridade", "priorité"], ["negociação", "négociation"], ["estratégia", "stratégie"], ["argumento", "argument"], ["tendência", "tendance"], ["requisito", "exigence"], ["avaliar", "évaluer"], ["implementar", "mettre en œuvre"], ["complexo", "complexe"], ["consistente", "cohérent"]],
                frases: [["A análise mostrou um impacto positivo", "L'analyse a montré un impact positif"], ["Nossa prioridade é manter a comunicação clara", "Notre priorité est de garder une communication claire"], ["A negociação exige uma estratégia consistente", "La négociation exige une stratégie cohérente"], ["Seu argumento foi bem estruturado", "Ton argument était bien structuré"], ["Essa tendência pode mudar o mercado", "Cette tendance peut changer le marché"], ["Precisamos avaliar os requisitos antes de implementar", "Nous devons évaluer les exigences avant de mettre en œuvre"], ["O problema é complexo, mas possível", "Le problème est complexe, mais possible"], ["A decisão depende de dados confiáveis", "La décision dépend de données fiables"], ["A estratégia considera riscos de longo prazo", "La stratégie considère les risques à long terme"], ["Eles apresentaram uma perspectiva mais equilibrada", "Ils ont présenté un point de vue plus équilibré"]]
            }
        },
        es: {
            A1: {
                pares: [["maçã", "manzana"], ["leite", "leche"], ["ovo", "huevo"], ["mesa", "mesa"], ["cadeira", "silla"], ["porta", "puerta"], ["janela", "ventana"], ["rua", "calle"], ["cidade", "ciudad"], ["professor", "profesor"], ["mochila", "mochila"], ["caderno", "cuaderno"]],
                frases: [["A maçã é vermelha", "La manzana es roja"], ["O leite está frio", "La leche está fría"], ["Eu tenho uma cadeira", "Tengo una silla"], ["A porta está aberta", "La puerta está abierta"], ["A janela é grande", "La ventana es grande"], ["Minha mochila é azul", "Mi mochila es azul"], ["A professora está na escola", "La profesora está en la escuela"], ["Eu moro em uma cidade pequena", "Vivo en una ciudad pequeña"], ["A rua é longa", "La calle es larga"], ["Meu caderno está aqui", "Mi cuaderno está aquí"]]
            },
            A2: {
                pares: [["mercado", "mercado"], ["passagem", "boleto"], ["estação", "estación"], ["hotel", "hotel"], ["endereço", "dirección"], ["preço", "precio"], ["remédio", "medicina"], ["consulta", "cita"], ["mensagem", "mensaje"], ["convite", "invitación"], ["barato", "barato"], ["caro", "caro"]],
                frases: [["Preciso comprar uma passagem", "Necesito comprar un boleto"], ["Onde fica a estação?", "¿Dónde está la estación?"], ["Qual é o endereço do hotel?", "¿Cuál es la dirección del hotel?"], ["O preço está muito caro", "El precio está muy caro"], ["Eu enviei uma mensagem ontem", "Envié un mensaje ayer"], ["Tenho uma consulta às três", "Tengo una cita a las tres"], ["Ela tomou remédio depois do jantar", "Ella tomó medicina después de la cena"], ["Recebemos um convite para a festa", "Recibimos una invitación para la fiesta"], ["O mercado abre cedo", "El mercado abre temprano"], ["A passagem ficou barata", "El boleto quedó barato"]]
            },
            B1: {
                pares: [["projeto", "proyecto"], ["equipe", "equipo"], ["reunião", "reunión"], ["solução", "solución"], ["habilidade", "habilidad"], ["confiança", "confianza"], ["escolha", "elección"], ["mudança", "cambio"], ["desenvolver", "desarrollar"], ["participar", "participar"], ["explicar", "explicar"], ["planejamento", "planificación"]],
                frases: [["Nossa equipe terminou o projeto", "Nuestro equipo terminó el proyecto"], ["A reunião trouxe uma boa solução", "La reunión trajo una buena solución"], ["Quero desenvolver novas habilidades", "Quiero desarrollar nuevas habilidades"], ["Ela explicou a escolha com calma", "Ella explicó la elección con calma"], ["A mudança melhorou o planejamento", "El cambio mejoró la planificación"], ["Participar da conversa aumenta a confiança", "Participar en la conversación aumenta la confianza"], ["Esse projeto exige responsabilidade", "Este proyecto exige responsabilidad"], ["Eu preciso explicar minha opinião", "Necesito explicar mi opinión"], ["A equipe discutiu o próximo passo", "El equipo discutió el próximo paso"], ["Aprender idiomas abre oportunidades", "Aprender idiomas abre oportunidades"]]
            },
            B2: {
                pares: [["análise", "análisis"], ["impacto", "impacto"], ["prioridade", "prioridad"], ["negociação", "negociación"], ["estratégia", "estrategia"], ["argumento", "argumento"], ["tendência", "tendencia"], ["requisito", "requisito"], ["avaliar", "evaluar"], ["implementar", "implementar"], ["complexo", "complejo"], ["consistente", "consistente"]],
                frases: [["A análise mostrou um impacto positivo", "El análisis mostró un impacto positivo"], ["Nossa prioridade é manter a comunicação clara", "Nuestra prioridad es mantener la comunicación clara"], ["A negociação exige uma estratégia consistente", "La negociación exige una estrategia consistente"], ["Seu argumento foi bem estruturado", "Tu argumento estuvo bien estructurado"], ["Essa tendência pode mudar o mercado", "Esa tendencia puede cambiar el mercado"], ["Precisamos avaliar os requisitos antes de implementar", "Necesitamos evaluar los requisitos antes de implementar"], ["O problema é complexo, mas possível", "El problema es complejo, pero posible"], ["A decisão depende de dados confiáveis", "La decisión depende de datos fiables"], ["A estratégia considera riscos de longo prazo", "La estrategia considera riesgos a largo plazo"], ["Eles apresentaram uma perspectiva mais equilibrada", "Presentaron una perspectiva más equilibrada"]]
            }
        }
    };

    Object.entries(extras).forEach(([lang, levels]) => {
        Object.entries(levels).forEach(([level, conteudo]) => {
            const destino = banco[lang]?.levels?.[level];
            if (!destino) return;
            adicionarLinhasUnicas(destino.pares, conteudo.pares);
            adicionarLinhasUnicas(destino.frases, conteudo.frases);
        });
    });

    adicionarConteudoIntensivoA2B2(banco);
    adicionarConteudoExpansaoGeral(banco);

    return banco;
}

function adicionarConteudoExpansaoGeral(banco) {
    const extras = {
        en: {
            A1: {
                pares: [["eu", "I"], ["você", "you"], ["ele", "he"], ["ela", "she"], ["nós", "we"], ["eles", "they"], ["hoje", "today"], ["agora", "now"], ["pequeno", "small"], ["grande", "big"]],
                frases: [["Eu estou pronto", "I am ready"], ["Você é meu amigo", "You are my friend"], ["Ela está na sala", "She is in the room"], ["Nós gostamos da escola", "We like school"], ["Eles têm livros", "They have books"], ["O cachorro é pequeno", "The dog is small"], ["A casa é grande", "The house is big"], ["Hoje eu estudo inglês", "Today I study English"], ["Agora é sua vez", "Now it is your turn"], ["Eu tenho uma pergunta", "I have a question"]]
            },
            A2: {
                pares: [["aeroporto", "airport"], ["ônibus", "bus"], ["metrô", "subway"], ["bagagem", "luggage"], ["reserva", "reservation"], ["cardápio", "menu"], ["prato", "dish"], ["almoço", "lunch"], ["jantar", "dinner"], ["dor", "pain"], ["consulta médica", "doctor's appointment"], ["recibo", "receipt"]],
                frases: [["Meu ônibus chega às oito", "My bus arrives at eight"], ["Preciso confirmar a reserva do hotel", "I need to confirm the hotel reservation"], ["Onde posso pegar o metrô?", "Where can I take the subway?"], ["Minha bagagem está no aeroporto", "My luggage is at the airport"], ["Gostaria de ver o cardápio", "I would like to see the menu"], ["Este prato tem arroz e salada", "This dish has rice and salad"], ["Eu almocei com meus colegas", "I had lunch with my coworkers"], ["Senti dor de cabeça ontem", "I had a headache yesterday"], ["Tenho uma consulta médica amanhã", "I have a doctor's appointment tomorrow"], ["Você pode me dar o recibo?", "Can you give me the receipt?"]]
            },
            B1: {
                pares: [["meta", "target"], ["resultado final", "final result"], ["prazo curto", "short deadline"], ["feedback", "feedback"], ["desempenho", "performance"], ["colaboração", "collaboration"], ["autonomia", "autonomy"], ["processo", "process"], ["qualidade", "quality"], ["contexto", "context"], ["causa", "cause"], ["efeito", "effect"]],
                frases: [["O feedback ajudou a melhorar o desempenho", "The feedback helped improve performance"], ["A colaboração deixou o processo mais rápido", "Collaboration made the process faster"], ["Precisamos entender o contexto antes de opinar", "We need to understand the context before giving an opinion"], ["A causa do problema ainda não está clara", "The cause of the problem is not clear yet"], ["O efeito da mudança foi positivo", "The effect of the change was positive"], ["Trabalhar com autonomia exige responsabilidade", "Working with autonomy requires responsibility"], ["A qualidade do relatório melhorou bastante", "The quality of the report improved a lot"], ["Temos um prazo curto para entregar a pesquisa", "We have a short deadline to deliver the research"], ["A equipe definiu uma meta realista", "The team set a realistic target"], ["O resultado final depende do planejamento", "The final result depends on planning"]]
            },
            B2: {
                pares: [["sustentabilidade", "sustainability"], ["legislação", "legislation"], ["conformidade", "compliance"], ["indicador", "indicator"], ["estimativa", "estimate"], ["otimizar", "optimize"], ["mitigar", "mitigate"], ["justificar", "justify"], ["comparar", "compare"], ["prever", "predict"], ["abrangente", "comprehensive"], ["gradual", "gradual"]],
                frases: [["A legislação exige conformidade e transparência", "Legislation requires compliance and transparency"], ["Precisamos mitigar o risco antes de avançar", "We need to mitigate the risk before moving forward"], ["A equipe comparou indicadores de desempenho", "The team compared performance indicators"], ["A estimativa ajuda a prever custos futuros", "The estimate helps predict future costs"], ["Devemos justificar a decisão com evidências", "We should justify the decision with evidence"], ["Uma abordagem abrangente considera vários fatores", "A comprehensive approach considers several factors"], ["A mudança será gradual para reduzir impactos", "The change will be gradual to reduce impacts"], ["O objetivo é otimizar recursos sem perder qualidade", "The goal is to optimize resources without losing quality"], ["A sustentabilidade depende de escolhas consistentes", "Sustainability depends on consistent choices"], ["O regulamento cria critérios mais claros", "The regulation creates clearer criteria"]]
            }
        },
        fr: {
            A1: {
                pares: [["eu", "je"], ["você", "tu"], ["ele", "il"], ["ela", "elle"], ["nós", "nous"], ["eles", "ils"], ["hoje", "aujourd'hui"], ["agora", "maintenant"], ["pequeno", "petit"], ["grande", "grand"]],
                frases: [["Eu estou pronto", "Je suis prêt"], ["Você é meu amigo", "Tu es mon ami"], ["Ela está na sala", "Elle est dans la salle"], ["Nós gostamos da escola", "Nous aimons l'école"], ["Eles têm livros", "Ils ont des livres"], ["O cachorro é pequeno", "Le chien est petit"], ["A casa é grande", "La maison est grande"], ["Hoje eu estudo francês", "Aujourd'hui j'étudie le français"], ["Agora é sua vez", "Maintenant c'est ton tour"], ["Eu tenho uma pergunta", "J'ai une question"]]
            },
            A2: {
                pares: [["aeroporto", "aéroport"], ["ônibus", "bus"], ["metrô", "métro"], ["bagagem", "bagage"], ["reserva", "réservation"], ["cardápio", "menu"], ["prato", "plat"], ["almoço", "déjeuner"], ["jantar", "dîner"], ["dor", "douleur"], ["consulta médica", "rendez-vous médical"], ["recibo", "reçu"]],
                frases: [["Meu ônibus chega às oito", "Mon bus arrive à huit heures"], ["Preciso confirmar a reserva do hotel", "Je dois confirmer la réservation de l'hôtel"], ["Onde posso pegar o metrô?", "Où puis-je prendre le métro ?"], ["Minha bagagem está no aeroporto", "Mon bagage est à l'aéroport"], ["Gostaria de ver o cardápio", "Je voudrais voir le menu"], ["Este prato tem arroz e salada", "Ce plat contient du riz et de la salade"], ["Eu almocei com meus colegas", "J'ai déjeuné avec mes collègues"], ["Senti dor de cabeça ontem", "J'ai eu mal à la tête hier"], ["Tenho uma consulta médica amanhã", "J'ai un rendez-vous médical demain"], ["Você pode me dar o recibo?", "Peux-tu me donner le reçu ?"]]
            },
            B1: {
                pares: [["meta", "cible"], ["resultado final", "résultat final"], ["prazo curto", "délai court"], ["feedback", "retour"], ["desempenho", "performance"], ["colaboração", "collaboration"], ["autonomia", "autonomie"], ["processo", "processus"], ["qualidade", "qualité"], ["contexto", "contexte"], ["causa", "cause"], ["efeito", "effet"]],
                frases: [["O feedback ajudou a melhorar o desempenho", "Le retour a aidé à améliorer la performance"], ["A colaboração deixou o processo mais rápido", "La collaboration a rendu le processus plus rapide"], ["Precisamos entender o contexto antes de opinar", "Nous devons comprendre le contexte avant de donner un avis"], ["A causa do problema ainda não está clara", "La cause du problème n'est pas encore claire"], ["O efeito da mudança foi positivo", "L'effet du changement a été positif"], ["Trabalhar com autonomia exige responsabilidade", "Travailler avec autonomie exige de la responsabilité"], ["A qualidade do relatório melhorou bastante", "La qualité du rapport s'est beaucoup améliorée"], ["Temos um prazo curto para entregar a pesquisa", "Nous avons un délai court pour remettre la recherche"], ["A equipe definiu uma meta realista", "L'équipe a défini une cible réaliste"], ["O resultado final depende do planejamento", "Le résultat final dépend de la planification"]]
            },
            B2: {
                pares: [["sustentabilidade", "durabilité"], ["legislação", "législation"], ["conformidade", "conformité"], ["indicador", "indicateur"], ["estimativa", "estimation"], ["otimizar", "optimiser"], ["mitigar", "atténuer"], ["justificar", "justifier"], ["comparar", "comparer"], ["prever", "prévoir"], ["abrangente", "complet"], ["gradual", "progressif"]],
                frases: [["A legislação exige conformidade e transparência", "La législation exige conformité et transparence"], ["Precisamos mitigar o risco antes de avançar", "Nous devons atténuer le risque avant d'avancer"], ["A equipe comparou indicadores de desempenho", "L'équipe a comparé des indicateurs de performance"], ["A estimativa ajuda a prever custos futuros", "L'estimation aide à prévoir les coûts futurs"], ["Devemos justificar a decisão com evidências", "Nous devons justifier la décision avec des preuves"], ["Uma abordagem abrangente considera vários fatores", "Une approche complète considère plusieurs facteurs"], ["A mudança será gradual para reduzir impactos", "Le changement sera progressif pour réduire les impacts"], ["O objetivo é otimizar recursos sem perder qualidade", "L'objectif est d'optimiser les ressources sans perdre en qualité"], ["A sustentabilidade depende de escolhas consistentes", "La durabilité dépend de choix cohérents"], ["O regulamento cria critérios mais claros", "Le règlement crée des critères plus clairs"]]
            }
        },
        es: {
            A1: {
                pares: [["eu", "yo"], ["você", "tú"], ["ele", "él"], ["ela", "ella"], ["nós", "nosotros"], ["eles", "ellos"], ["hoje", "hoy"], ["agora", "ahora"], ["pequeno", "pequeño"], ["grande", "grande"]],
                frases: [["Eu estou pronto", "Estoy listo"], ["Você é meu amigo", "Tú eres mi amigo"], ["Ela está na sala", "Ella está en la sala"], ["Nós gostamos da escola", "Nos gusta la escuela"], ["Eles têm livros", "Ellos tienen libros"], ["O cachorro é pequeno", "El perro es pequeño"], ["A casa é grande", "La casa es grande"], ["Hoje eu estudo espanhol", "Hoy estudio español"], ["Agora é sua vez", "Ahora es tu turno"], ["Eu tenho uma pergunta", "Tengo una pregunta"]]
            },
            A2: {
                pares: [["aeroporto", "aeropuerto"], ["ônibus", "autobús"], ["metrô", "metro"], ["bagagem", "equipaje"], ["reserva", "reserva"], ["cardápio", "menú"], ["prato", "plato"], ["almoço", "almuerzo"], ["jantar", "cena"], ["dor", "dolor"], ["consulta médica", "cita médica"], ["recibo", "recibo"]],
                frases: [["Meu ônibus chega às oito", "Mi autobús llega a las ocho"], ["Preciso confirmar a reserva do hotel", "Necesito confirmar la reserva del hotel"], ["Onde posso pegar o metrô?", "¿Dónde puedo tomar el metro?"], ["Minha bagagem está no aeroporto", "Mi equipaje está en el aeropuerto"], ["Gostaria de ver o cardápio", "Quisiera ver el menú"], ["Este prato tem arroz e salada", "Este plato tiene arroz y ensalada"], ["Eu almocei com meus colegas", "Almorcé con mis compañeros"], ["Senti dor de cabeça ontem", "Tuve dolor de cabeza ayer"], ["Tenho uma consulta médica amanhã", "Tengo una cita médica mañana"], ["Você pode me dar o recibo?", "¿Puedes darme el recibo?"]]
            },
            B1: {
                pares: [["meta", "meta"], ["resultado final", "resultado final"], ["prazo curto", "plazo corto"], ["feedback", "retroalimentación"], ["desempenho", "desempeño"], ["colaboração", "colaboración"], ["autonomia", "autonomía"], ["processo", "proceso"], ["qualidade", "calidad"], ["contexto", "contexto"], ["causa", "causa"], ["efeito", "efecto"]],
                frases: [["O feedback ajudou a melhorar o desempenho", "La retroalimentación ayudó a mejorar el desempeño"], ["A colaboração deixou o processo mais rápido", "La colaboración hizo el proceso más rápido"], ["Precisamos entender o contexto antes de opinar", "Necesitamos entender el contexto antes de opinar"], ["A causa do problema ainda não está clara", "La causa del problema todavía no está clara"], ["O efeito da mudança foi positivo", "El efecto del cambio fue positivo"], ["Trabalhar com autonomia exige responsabilidade", "Trabajar con autonomía exige responsabilidad"], ["A qualidade do relatório melhorou bastante", "La calidad del informe mejoró bastante"], ["Temos um prazo curto para entregar a pesquisa", "Tenemos un plazo corto para entregar la investigación"], ["A equipe definiu uma meta realista", "El equipo definió una meta realista"], ["O resultado final depende do planejamento", "El resultado final depende de la planificación"]]
            },
            B2: {
                pares: [["sustentabilidade", "sostenibilidad"], ["legislação", "legislación"], ["conformidade", "cumplimiento"], ["indicador", "indicador"], ["estimativa", "estimación"], ["otimizar", "optimizar"], ["mitigar", "mitigar"], ["justificar", "justificar"], ["comparar", "comparar"], ["prever", "predecir"], ["abrangente", "integral"], ["gradual", "gradual"]],
                frases: [["A legislação exige conformidade e transparência", "La legislación exige cumplimiento y transparencia"], ["Precisamos mitigar o risco antes de avançar", "Necesitamos mitigar el riesgo antes de avanzar"], ["A equipe comparou indicadores de desempenho", "El equipo comparó indicadores de desempeño"], ["A estimativa ajuda a prever custos futuros", "La estimación ayuda a predecir costos futuros"], ["Devemos justificar a decisão com evidências", "Debemos justificar la decisión con evidencias"], ["Uma abordagem abrangente considera vários fatores", "Un enfoque integral considera varios factores"], ["A mudança será gradual para reduzir impactos", "El cambio será gradual para reducir impactos"], ["O objetivo é otimizar recursos sem perder qualidade", "El objetivo es optimizar recursos sin perder calidad"], ["A sustentabilidade depende de escolhas consistentes", "La sostenibilidad depende de elecciones consistentes"], ["O regulamento cria critérios mais claros", "El reglamento crea criterios más claros"]]
            }
        }
    };

    Object.entries(extras).forEach(([lang, levels]) => {
        Object.entries(levels).forEach(([level, conteudo]) => {
            const destino = banco[lang]?.levels?.[level];
            if (!destino) return;
            adicionarLinhasUnicas(destino.pares, conteudo.pares);
            adicionarLinhasUnicas(destino.frases, conteudo.frases);
        });
    });
}

function adicionarConteudoIntensivoA2B2(banco) {
    const extras = {
        en: {
            A2: {
                pares: [["direção", "direction"], ["cruzamento", "intersection"], ["supermercado", "supermarket"], ["farmácia", "pharmacy"], ["receita", "recipe"], ["conta", "bill"], ["troco", "change"], ["desconto", "discount"], ["tamanho", "size"], ["provar", "try on"], ["atrasado", "late"], ["ocupado", "busy"], ["se", "if"], ["quando", "when"], ["portanto", "therefore"], ["além disso", "besides"], ["enquanto", "while"], ["desde que", "as long as"]],
                frases: [["Se eu sair cedo, chegarei a tempo", "If I leave early, I will arrive on time"], ["Quando você chegar, me envie uma mensagem", "When you arrive, send me a message"], ["A farmácia fica depois do cruzamento", "The pharmacy is after the intersection"], ["Preciso pagar a conta antes de sair", "I need to pay the bill before leaving"], ["Ela comprou uma camisa com desconto", "She bought a shirt with a discount"], ["Posso provar outro tamanho?", "Can I try on another size?"], ["O supermercado está ocupado hoje", "The supermarket is busy today"], ["Além disso, precisamos comprar remédio", "Besides, we need to buy medicine"], ["Enquanto espero, vou revisar a receita", "While I wait, I will review the recipe"], ["Desde que o preço seja justo, eu compro", "As long as the price is fair, I will buy it"], ["Cheguei atrasado porque perdi o ônibus", "I arrived late because I missed the bus"], ["Portanto, vamos mudar o horário", "Therefore, we will change the time"], ["A direção correta é virar à esquerda", "The correct direction is to turn left"], ["O troco está dentro da carteira", "The change is inside the wallet"]]
            },
            B1: {
                pares: [["resultado", "result"], ["relatório", "report"], ["pesquisa", "research"], ["treinamento", "training"], ["carreira", "career"], ["salário", "salary"], ["entrevista", "interview"], ["candidatura", "application"], ["vantagem", "advantage"], ["desvantagem", "disadvantage"], ["apoiar", "support"], ["discordar", "disagree"], ["portanto", "therefore"], ["apesar de", "despite"], ["enquanto", "while"], ["além disso", "furthermore"], ["quando", "when"], ["se", "if"]],
                frases: [["Apesar de estar nervoso, fiz uma boa entrevista", "Despite being nervous, I had a good interview"], ["Se a candidatura for aceita, começo em agosto", "If the application is accepted, I start in August"], ["O relatório apresentou resultados claros", "The report presented clear results"], ["A pesquisa apoia essa conclusão", "The research supports this conclusion"], ["Discordo da ideia, mas entendo a vantagem", "I disagree with the idea, but I understand the advantage"], ["Enquanto fazia o treinamento, aprendi muito", "While I was doing the training, I learned a lot"], ["Além disso, a carreira oferece bons salários", "Furthermore, the career offers good salaries"], ["Quando terminarmos o projeto, enviaremos o relatório", "When we finish the project, we will send the report"], ["Essa decisão tem uma desvantagem importante", "This decision has an important disadvantage"], ["Portanto, precisamos explicar melhor o resultado", "Therefore, we need to explain the result better"], ["A equipe apoiou a mudança no processo", "The team supported the change in the process"], ["Meu objetivo é desenvolver uma carreira internacional", "My goal is to develop an international career"], ["A experiência do curso melhorou minha confiança", "The course experience improved my confidence"], ["Ela apresentou a solução com exemplos práticos", "She presented the solution with practical examples"]]
            },
            B2: {
                pares: [["viabilidade", "feasibility"], ["abordagem", "approach"], ["critério", "criterion"], ["previsão", "forecast"], ["consequência", "consequence"], ["privacidade", "privacy"], ["regulamento", "regulation"], ["inovação", "innovation"], ["eficiência", "efficiency"], ["transparência", "transparency"], ["viés", "bias"], ["recursos", "resources"], ["portanto", "therefore"], ["apesar de", "despite"], ["além disso", "moreover"], ["enquanto", "whereas"], ["desde que", "provided that"], ["no entanto", "however"]],
                frases: [["A viabilidade do projeto depende dos recursos disponíveis", "The feasibility of the project depends on the available resources"], ["Essa abordagem aumenta a eficiência sem reduzir a qualidade", "This approach increases efficiency without reducing quality"], ["O critério principal deve ser a transparência", "The main criterion should be transparency"], ["A previsão indica uma consequência econômica relevante", "The forecast indicates a relevant economic consequence"], ["Apesar do risco, a inovação pode gerar impacto positivo", "Despite the risk, innovation may create a positive impact"], ["Desde que a privacidade seja protegida, podemos usar os dados", "Provided that privacy is protected, we can use the data"], ["No entanto, o regulamento exige mais clareza", "However, the regulation requires more clarity"], ["Além disso, precisamos reconhecer possíveis vieses", "Moreover, we need to acknowledge possible biases"], ["Enquanto uma opção reduz custos, a outra melhora a confiança", "Whereas one option reduces costs, the other improves trust"], ["Portanto, a decisão deve considerar evidências confiáveis", "Therefore, the decision should consider reliable evidence"], ["A análise comparou os requisitos com a estratégia", "The analysis compared the requirements with the strategy"], ["O argumento é consistente, mas ainda incompleto", "The argument is consistent, but still incomplete"], ["A negociação precisa de uma perspectiva equilibrada", "The negotiation needs a balanced perspective"], ["Implementar a proposta exige planejamento cuidadoso", "Implementing the proposal requires careful planning"]]
            }
        },
        fr: {
            A2: {
                pares: [["direção", "direction"], ["cruzamento", "carrefour"], ["supermercado", "supermarché"], ["farmácia", "pharmacie"], ["receita", "recette"], ["conta", "addition"], ["troco", "monnaie"], ["desconto", "réduction"], ["tamanho", "taille"], ["provar", "essayer"], ["atrasado", "en retard"], ["ocupado", "occupé"], ["se", "si"], ["quando", "quand"], ["portanto", "donc"], ["além disso", "en plus"], ["enquanto", "pendant que"], ["desde que", "à condition que"]],
                frases: [["Se eu sair cedo, chegarei a tempo", "Si je pars tôt, j'arriverai à l'heure"], ["Quando você chegar, me envie uma mensagem", "Quand tu arrives, envoie-moi un message"], ["A farmácia fica depois do cruzamento", "La pharmacie est après le carrefour"], ["Preciso pagar a conta antes de sair", "Je dois payer l'addition avant de partir"], ["Ela comprou uma camisa com desconto", "Elle a acheté une chemise avec une réduction"], ["Posso provar outro tamanho?", "Puis-je essayer une autre taille ?"], ["O supermercado está ocupado hoje", "Le supermarché est occupé aujourd'hui"], ["Além disso, precisamos comprar remédio", "En plus, nous devons acheter un médicament"], ["Enquanto espero, vou revisar a receita", "Pendant que j'attends, je vais revoir la recette"], ["Desde que o preço seja justo, eu compro", "À condition que le prix soit juste, j'achète"], ["Cheguei atrasado porque perdi o ônibus", "Je suis arrivé en retard parce que j'ai raté le bus"], ["Portanto, vamos mudar o horário", "Donc, nous allons changer l'horaire"], ["A direção correta é virar à esquerda", "La bonne direction est de tourner à gauche"], ["O troco está dentro da carteira", "La monnaie est dans le portefeuille"]]
            },
            B1: {
                pares: [["resultado", "résultat"], ["relatório", "rapport"], ["pesquisa", "recherche"], ["treinamento", "formation"], ["carreira", "carrière"], ["salário", "salaire"], ["entrevista", "entretien"], ["candidatura", "candidature"], ["vantagem", "avantage"], ["desvantagem", "désavantage"], ["apoiar", "soutenir"], ["discordar", "ne pas être d'accord"], ["portanto", "donc"], ["apesar de", "malgré"], ["enquanto", "pendant que"], ["além disso", "de plus"], ["quando", "quand"], ["se", "si"]],
                frases: [["Apesar de estar nervoso, fiz uma boa entrevista", "Malgré ma nervosité, j'ai fait un bon entretien"], ["Se a candidatura for aceita, começo em agosto", "Si la candidature est acceptée, je commence en août"], ["O relatório apresentou resultados claros", "Le rapport a présenté des résultats clairs"], ["A pesquisa apoia essa conclusão", "La recherche soutient cette conclusion"], ["Discordo da ideia, mas entendo a vantagem", "Je ne suis pas d'accord avec l'idée, mais je comprends l'avantage"], ["Enquanto fazia o treinamento, aprendi muito", "Pendant que je faisais la formation, j'ai beaucoup appris"], ["Além disso, a carreira oferece bons salários", "De plus, la carrière offre de bons salaires"], ["Quando terminarmos o projeto, enviaremos o relatório", "Quand nous terminerons le projet, nous enverrons le rapport"], ["Essa decisão tem uma desvantagem importante", "Cette décision a un désavantage important"], ["Portanto, precisamos explicar melhor o resultado", "Donc, nous devons mieux expliquer le résultat"], ["A equipe apoiou a mudança no processo", "L'équipe a soutenu le changement dans le processus"], ["Meu objetivo é desenvolver uma carreira internacional", "Mon objectif est de développer une carrière internationale"], ["A experiência do curso melhorou minha confiança", "L'expérience du cours a amélioré ma confiance"], ["Ela apresentou a solução com exemplos práticos", "Elle a présenté la solution avec des exemples pratiques"]]
            },
            B2: {
                pares: [["viabilidade", "faisabilité"], ["abordagem", "approche"], ["critério", "critère"], ["previsão", "prévision"], ["consequência", "conséquence"], ["privacidade", "confidentialité"], ["regulamento", "règlement"], ["inovação", "innovation"], ["eficiência", "efficacité"], ["transparência", "transparence"], ["viés", "biais"], ["recursos", "ressources"], ["portanto", "donc"], ["apesar de", "malgré"], ["além disso", "en outre"], ["enquanto", "alors que"], ["desde que", "pourvu que"], ["no entanto", "cependant"]],
                frases: [["A viabilidade do projeto depende dos recursos disponíveis", "La faisabilité du projet dépend des ressources disponibles"], ["Essa abordagem aumenta a eficiência sem reduzir a qualidade", "Cette approche augmente l'efficacité sans réduire la qualité"], ["O critério principal deve ser a transparência", "Le critère principal doit être la transparence"], ["A previsão indica uma consequência econômica relevante", "La prévision indique une conséquence économique pertinente"], ["Apesar do risco, a inovação pode gerar impacto positivo", "Malgré le risque, l'innovation peut produire un impact positif"], ["Desde que a privacidade seja protegida, podemos usar os dados", "Pourvu que la confidentialité soit protégée, nous pouvons utiliser les données"], ["No entanto, o regulamento exige mais clareza", "Cependant, le règlement exige plus de clarté"], ["Além disso, precisamos reconhecer possíveis vieses", "En outre, nous devons reconnaître des biais possibles"], ["Enquanto uma opção reduz custos, a outra melhora a confiança", "Alors qu'une option réduit les coûts, l'autre améliore la confiance"], ["Portanto, a decisão deve considerar evidências confiáveis", "Donc, la décision doit considérer des preuves fiables"], ["A análise comparou os requisitos com a estratégia", "L'analyse a comparé les exigences avec la stratégie"], ["O argumento é consistente, mas ainda incompleto", "L'argument est cohérent, mais encore incomplet"], ["A negociação precisa de uma perspectiva equilibrada", "La négociation a besoin d'un point de vue équilibré"], ["Implementar a proposta exige planejamento cuidadoso", "Mettre en œuvre la proposition exige une planification soigneuse"]]
            }
        },
        es: {
            A2: {
                pares: [["direção", "dirección"], ["cruzamento", "cruce"], ["supermercado", "supermercado"], ["farmácia", "farmacia"], ["receita", "receta"], ["conta", "cuenta"], ["troco", "cambio"], ["desconto", "descuento"], ["tamanho", "talla"], ["provar", "probarse"], ["atrasado", "tarde"], ["ocupado", "ocupado"], ["se", "si"], ["quando", "cuando"], ["portanto", "por lo tanto"], ["além disso", "además"], ["enquanto", "mientras"], ["desde que", "siempre que"]],
                frases: [["Se eu sair cedo, chegarei a tempo", "Si salgo temprano, llegaré a tiempo"], ["Quando você chegar, me envie uma mensagem", "Cuando llegues, envíame un mensaje"], ["A farmácia fica depois do cruzamento", "La farmacia está después del cruce"], ["Preciso pagar a conta antes de sair", "Necesito pagar la cuenta antes de salir"], ["Ela comprou uma camisa com desconto", "Ella compró una camisa con descuento"], ["Posso provar outro tamanho?", "¿Puedo probarme otra talla?"], ["O supermercado está ocupado hoje", "El supermercado está ocupado hoy"], ["Além disso, precisamos comprar remédio", "Además, necesitamos comprar medicina"], ["Enquanto espero, vou revisar a receita", "Mientras espero, voy a revisar la receta"], ["Desde que o preço seja justo, eu compro", "Siempre que el precio sea justo, lo compro"], ["Cheguei atrasado porque perdi o ônibus", "Llegué tarde porque perdí el autobús"], ["Portanto, vamos mudar o horário", "Por lo tanto, vamos a cambiar el horario"], ["A direção correta é virar à esquerda", "La dirección correcta es girar a la izquierda"], ["O troco está dentro da carteira", "El cambio está dentro de la cartera"]]
            },
            B1: {
                pares: [["resultado", "resultado"], ["relatório", "informe"], ["pesquisa", "investigación"], ["treinamento", "capacitación"], ["carreira", "carrera"], ["salário", "salario"], ["entrevista", "entrevista"], ["candidatura", "candidatura"], ["vantagem", "ventaja"], ["desvantagem", "desventaja"], ["apoiar", "apoyar"], ["discordar", "discrepar"], ["portanto", "por lo tanto"], ["apesar de", "a pesar de"], ["enquanto", "mientras"], ["além disso", "además"], ["quando", "cuando"], ["se", "si"]],
                frases: [["Apesar de estar nervoso, fiz uma boa entrevista", "A pesar de estar nervioso, hice una buena entrevista"], ["Se a candidatura for aceita, começo em agosto", "Si aceptan la candidatura, empiezo en agosto"], ["O relatório apresentou resultados claros", "El informe presentó resultados claros"], ["A pesquisa apoia essa conclusão", "La investigación apoya esa conclusión"], ["Discordo da ideia, mas entendo a vantagem", "Discrepo de la idea, pero entiendo la ventaja"], ["Enquanto fazia o treinamento, aprendi muito", "Mientras hacía la capacitación, aprendí mucho"], ["Além disso, a carreira oferece bons salários", "Además, la carrera ofrece buenos salarios"], ["Quando terminarmos o projeto, enviaremos o relatório", "Cuando terminemos el proyecto, enviaremos el informe"], ["Essa decisão tem uma desvantagem importante", "Esa decisión tiene una desventaja importante"], ["Portanto, precisamos explicar melhor o resultado", "Por lo tanto, necesitamos explicar mejor el resultado"], ["A equipe apoiou a mudança no processo", "El equipo apoyó el cambio en el proceso"], ["Meu objetivo é desenvolver uma carreira internacional", "Mi objetivo es desarrollar una carrera internacional"], ["A experiência do curso melhorou minha confiança", "La experiencia del curso mejoró mi confianza"], ["Ela apresentou a solução com exemplos práticos", "Ella presentó la solución con ejemplos prácticos"]]
            },
            B2: {
                pares: [["viabilidade", "viabilidad"], ["abordagem", "enfoque"], ["critério", "criterio"], ["previsão", "previsión"], ["consequência", "consecuencia"], ["privacidade", "privacidad"], ["regulamento", "reglamento"], ["inovação", "innovación"], ["eficiência", "eficiencia"], ["transparência", "transparencia"], ["viés", "sesgo"], ["recursos", "recursos"], ["portanto", "por lo tanto"], ["apesar de", "a pesar de"], ["além disso", "además"], ["enquanto", "mientras que"], ["desde que", "siempre que"], ["no entanto", "sin embargo"]],
                frases: [["A viabilidade do projeto depende dos recursos disponíveis", "La viabilidad del proyecto depende de los recursos disponibles"], ["Essa abordagem aumenta a eficiência sem reduzir a qualidade", "Este enfoque aumenta la eficiencia sin reducir la calidad"], ["O critério principal deve ser a transparência", "El criterio principal debe ser la transparencia"], ["A previsão indica uma consequência econômica relevante", "La previsión indica una consecuencia económica relevante"], ["Apesar do risco, a inovação pode gerar impacto positivo", "A pesar del riesgo, la innovación puede generar un impacto positivo"], ["Desde que a privacidade seja protegida, podemos usar os dados", "Siempre que la privacidad esté protegida, podemos usar los datos"], ["No entanto, o regulamento exige mais clareza", "Sin embargo, el reglamento exige más claridad"], ["Além disso, precisamos reconhecer possíveis vieses", "Además, necesitamos reconocer posibles sesgos"], ["Enquanto uma opção reduz custos, a outra melhora a confiança", "Mientras que una opción reduce costos, la otra mejora la confianza"], ["Portanto, a decisão deve considerar evidências confiáveis", "Por lo tanto, la decisión debe considerar evidencias fiables"], ["A análise comparou os requisitos com a estratégia", "El análisis comparó los requisitos con la estrategia"], ["O argumento é consistente, mas ainda incompleto", "El argumento es consistente, pero todavía incompleto"], ["A negociação precisa de uma perspectiva equilibrada", "La negociación necesita una perspectiva equilibrada"], ["Implementar a proposta exige planejamento cuidadoso", "Implementar la propuesta exige una planificación cuidadosa"]]
            }
        }
    };

    Object.entries(extras).forEach(([lang, levels]) => {
        Object.entries(levels).forEach(([level, conteudo]) => {
            const destino = banco[lang]?.levels?.[level];
            if (!destino) return;
            adicionarLinhasUnicas(destino.pares, conteudo.pares);
            adicionarLinhasUnicas(destino.frases, conteudo.frases);
        });
    });
}

function adicionarLinhasUnicas(lista, itens) {
    const vistos = new Set(lista.map(item => item.map(normalizar).join("::")));
    itens.forEach(item => {
        const chave = item.map(normalizar).join("::");
        if (vistos.has(chave)) return;
        lista.push(item);
        vistos.add(chave);
    });
}

async function carregarProgressoGeral() {
    try {
        const { progress } = await HomewrksAPI.progress();
        progressoPorAtividade = {};
        (progress || []).forEach(item => {
            const normalizado = normalizarProgresso(item);
            if (normalizado) progressoPorAtividade[normalizado.activity_key] = normalizado;
        });
        progressoCarregado = true;
        bloqueiosAtivos = true;
    } catch (error) {
        console.warn(error.message);
        progressoPorAtividade = {};
        progressoCarregado = true;
        bloqueiosAtivos = false;
    }
}

async function carregarFavoritosGeral() {
    try {
        const { favorites } = await HomewrksAPI.favorites(idioma);
        favoritosPorChave = new Map();
        (favorites || []).forEach(item => {
            favoritosPorChave.set(item.favorite_key, item);
        });
    } catch (error) {
        console.warn(error.message);
        favoritosPorChave = new Map();
    }
}

function progressoDaEntrada(entry) {
    return progressoPorReferencia(idioma, entry.level || "A1", entry.key);
}

function obterAtividadesDaEntrada(entry) {
    const meta = entry.loader();
    const base = Array.isArray(meta.atividades) ? meta.atividades : [];
    return prepararAtividades(base, entry);
}

function prepararAtividades(base, entry) {
    const atividades = base.map((q, index) => ({ ...q, id: q.id || `base-${index}` }));
    if (entry?.focused) return atividades;

    const usados = new Set(atividades.map(q => q.tipo || "multipla"));
    const extras = gerarAtividadesExtras(entry);
    const tiposDesejados = ["multipla", "escrita", "banco", "ordenar", "pares", "pronuncia"];

    tiposDesejados.forEach(tipo => {
        if (usados.has(tipo)) return;
        const extra = extras.find(q => q.tipo === tipo && !atividades.some(item => item.id === q.id));
        if (extra) {
            atividades.push(extra);
            usados.add(tipo);
        }
    });

    extras.forEach(extra => {
        if (atividades.length >= 10) return;
        if (!atividades.some(item => item.id === extra.id)) atividades.push(extra);
    });

    return atividades;
}

function gerarAtividadesExtras(entry) {
    const pacote = bancoDePratica()[idioma] || bancoDePratica().en;
    const tema = (entry.title || "Practice").toLowerCase();
    const familia = pacote.find(grupo => tema.includes(grupo.tag)) || pacote[0];
    const pares = familia.pares;
    const alvo = pares[0];
    const frase = familia.frases[0];
    const conversa = familia.conversas[0];
    const palavras = frase.split(" ");
    const respostaBanco = palavras[palavras.length - 1].replace(/[.!?¿¡]/g, "");
    const fraseComLacuna = [...palavras.slice(0, -1), "___"];
    const distratores = pares.map(par => par[1]).filter(item => normalizar(item) !== normalizar(respostaBanco)).slice(0, 2);
    const opcoesAudio = embaralhar([alvo[1], ...pares.slice(1, 3).map(par => par[1])]);

    return [
        {
            id: `extra-${entry.key}-listen-word`,
            tipo: "escrita",
            pergunta: familia.listenWord,
            audio: alvo[1],
            resposta: alvo[1],
            respostas: [alvo[1]],
            placeholder: familia.placeholder
        },
        {
            id: `extra-${entry.key}-listen-choice`,
            tipo: "multipla",
            pergunta: familia.listenChoice,
            audio: alvo[1],
            opcoes: opcoesAudio,
            correta: opcoesAudio.findIndex(opcao => normalizar(opcao) === normalizar(alvo[1]))
        },
        {
            id: `extra-${entry.key}-match`,
            tipo: "pares",
            pergunta: familia.match,
            colunas: familia.colunas,
            pares: pares.slice(0, 4)
        },
        {
            id: `extra-${entry.key}-bank`,
            tipo: "banco",
            pergunta: familia.bank,
            audio: frase,
            frase: fraseComLacuna,
            opcoes: embaralhar([respostaBanco, ...distratores]).slice(0, 3),
            resposta: respostaBanco
        },
        {
            id: `extra-${entry.key}-order`,
            tipo: "ordenar",
            pergunta: familia.order,
            audio: frase,
            palavras: embaralhar([...palavras]),
            resposta: palavras
        },
        {
            id: `extra-${entry.key}-pronunciation`,
            tipo: "pronuncia",
            pergunta: familia.pronunciation,
            audio: frase,
            texto: frase,
            respostas: [frase]
        },
        {
            id: `extra-${entry.key}-conversation`,
            tipo: "escrita",
            pergunta: familia.conversation,
            audio: conversa.audio,
            resposta: conversa.resposta,
            respostas: conversa.respostas || [conversa.resposta],
            placeholder: familia.placeholder
        },
        {
            id: `extra-${entry.key}-classify`,
            tipo: "classificar",
            pergunta: familia.classify,
            opcoes: [pares[0][1], pares[1][1], familia.extraCategorias[0], familia.extraCategorias[1]],
            categorias: [
                { nome: familia.categoriaTema, itens: [pares[0][1], pares[1][1]] },
                { nome: familia.categoriaExtra, itens: familia.extraCategorias }
            ]
        },
        {
            id: `extra-${entry.key}-drag`,
            tipo: "arrastar",
            pergunta: familia.drag,
            audio: pares[2][1],
            opcoes: [pares[1][1], pares[2][1], pares[3][1]],
            correta: 1,
            caixa: familia.drop
        }
    ];
}

function bancoDePratica() {
    return {
        en: [
            {
                tag: "family",
                colunas: ["Português", "English"],
                pares: [["mãe", "mother"], ["pai", "father"], ["irmã", "sister"], ["irmão", "brother"]],
                frases: ["My mother is kind"],
                conversas: [{ audio: "A: Who is she? B: She is my sister.", resposta: "sister", respostas: ["sister", "my sister"] }],
                listenWord: "Listen and type the family word.",
                listenChoice: "Listen and choose the family word.",
                match: "Match the family words.",
                bank: "Complete the sentence you hear.",
                order: "Put the sentence in order.",
                pronunciation: "Say the sentence.",
                conversation: "Listen to the mini conversation. Who is she?",
                classify: "Classify the words.",
                drag: "Drag the word you hear.",
                drop: "Word heard",
                placeholder: "answer",
                categoriaTema: "Family",
                categoriaExtra: "School",
                extraCategorias: ["book", "pencil"]
            },
            {
                tag: "food",
                colunas: ["Português", "English"],
                pares: [["pão", "bread"], ["maçã", "apple"], ["leite", "milk"], ["ovo", "egg"]],
                frases: ["I like bread"],
                conversas: [{ audio: "A: What do you want? B: I want milk.", resposta: "milk" }],
                listenWord: "Listen and type the food word.",
                listenChoice: "Listen and choose the food word.",
                match: "Match the food words.",
                bank: "Complete the sentence you hear.",
                order: "Put the sentence in order.",
                pronunciation: "Say the sentence.",
                conversation: "Listen to the mini conversation. What does B want?",
                classify: "Classify the words.",
                drag: "Drag the word you hear.",
                drop: "Word heard",
                placeholder: "answer",
                categoriaTema: "Food",
                categoriaExtra: "Family",
                extraCategorias: ["mother", "father"]
            },
            {
                tag: "classroom",
                colunas: ["Português", "English"],
                pares: [["livro", "book"], ["lápis", "pencil"], ["mesa", "table"], ["cadeira", "chair"]],
                frases: ["The book is on the table"],
                conversas: [{ audio: "A: Where is the book? B: It is on the table.", resposta: "table", respostas: ["table", "on the table"] }],
                listenWord: "Listen and type the classroom word.",
                listenChoice: "Listen and choose the classroom word.",
                match: "Match the classroom words.",
                bank: "Complete the sentence you hear.",
                order: "Put the sentence in order.",
                pronunciation: "Say the sentence.",
                conversation: "Listen to the mini conversation. Where is the book?",
                classify: "Classify the words.",
                drag: "Drag the word you hear.",
                drop: "Word heard",
                placeholder: "answer",
                categoriaTema: "School",
                categoriaExtra: "Food",
                extraCategorias: ["apple", "bread"]
            },
            {
                tag: "",
                colunas: ["Português", "English"],
                pares: [["olá", "hello"], ["obrigado", "thank you"], ["por favor", "please"], ["sim", "yes"]],
                frases: ["Hello thank you"],
                conversas: [{ audio: "A: Hello. B: Hello, thank you.", resposta: "thank you" }],
                listenWord: "Listen and type the word.",
                listenChoice: "Listen and choose what you hear.",
                match: "Match the useful words.",
                bank: "Complete the phrase you hear.",
                order: "Put the phrase in order.",
                pronunciation: "Say the phrase.",
                conversation: "Listen to the mini conversation. What does B say?",
                classify: "Classify the words.",
                drag: "Drag the word you hear.",
                drop: "Word heard",
                placeholder: "answer",
                categoriaTema: "Useful words",
                categoriaExtra: "Classroom",
                extraCategorias: ["book", "pencil"]
            }
        ],
        fr: [
            {
                tag: "famille",
                colunas: ["Português", "Français"],
                pares: [["mãe", "mère"], ["pai", "père"], ["irmã", "sœur"], ["irmão", "frère"]],
                frases: ["Ma mère est gentille"],
                conversas: [{ audio: "A: Qui est-elle ? B: C'est ma sœur.", resposta: "sœur", respostas: ["sœur", "ma sœur"] }],
                listenWord: "Écoutez et écrivez le mot de famille.",
                listenChoice: "Écoutez et choisissez le mot de famille.",
                match: "Associez les mots de famille.",
                bank: "Complétez la phrase entendue.",
                order: "Remettez la phrase dans l'ordre.",
                pronunciation: "Prononcez la phrase.",
                conversation: "Écoutez le mini dialogue. Qui est-elle ?",
                classify: "Classez les mots.",
                drag: "Glissez le mot entendu.",
                drop: "Mot entendu",
                placeholder: "réponse",
                categoriaTema: "Famille",
                categoriaExtra: "École",
                extraCategorias: ["livre", "crayon"]
            },
            {
                tag: "nourriture",
                colunas: ["Português", "Français"],
                pares: [["pão", "pain"], ["maçã", "pomme"], ["leite", "lait"], ["ovo", "œuf"]],
                frases: ["J'aime le pain"],
                conversas: [{ audio: "A: Que veux-tu ? B: Je veux du lait.", resposta: "lait" }],
                listenWord: "Écoutez et écrivez l'aliment.",
                listenChoice: "Écoutez et choisissez l'aliment.",
                match: "Associez les aliments.",
                bank: "Complétez la phrase entendue.",
                order: "Remettez la phrase dans l'ordre.",
                pronunciation: "Prononcez la phrase.",
                conversation: "Écoutez le mini dialogue. Que veut B ?",
                classify: "Classez les mots.",
                drag: "Glissez le mot entendu.",
                drop: "Mot entendu",
                placeholder: "réponse",
                categoriaTema: "Nourriture",
                categoriaExtra: "Famille",
                extraCategorias: ["mère", "père"]
            },
            {
                tag: "classe",
                colunas: ["Português", "Français"],
                pares: [["livro", "livre"], ["lápis", "crayon"], ["mesa", "table"], ["cadeira", "chaise"]],
                frases: ["Le livre est sur la table"],
                conversas: [{ audio: "A: Où est le livre ? B: Il est sur la table.", resposta: "table", respostas: ["table", "sur la table"] }],
                listenWord: "Écoutez et écrivez le mot de classe.",
                listenChoice: "Écoutez et choisissez le mot de classe.",
                match: "Associez les mots de classe.",
                bank: "Complétez la phrase entendue.",
                order: "Remettez la phrase dans l'ordre.",
                pronunciation: "Prononcez la phrase.",
                conversation: "Écoutez le mini dialogue. Où est le livre ?",
                classify: "Classez les mots.",
                drag: "Glissez le mot entendu.",
                drop: "Mot entendu",
                placeholder: "réponse",
                categoriaTema: "École",
                categoriaExtra: "Nourriture",
                extraCategorias: ["pomme", "pain"]
            },
            {
                tag: "",
                colunas: ["Português", "Français"],
                pares: [["olá", "salut"], ["obrigado", "merci"], ["por favor", "s'il vous plaît"], ["sim", "oui"]],
                frases: ["Salut merci"],
                conversas: [{ audio: "A: Salut. B: Salut, merci.", resposta: "merci" }],
                listenWord: "Écoutez et écrivez le mot.",
                listenChoice: "Écoutez et choisissez ce que vous entendez.",
                match: "Associez les mots utiles.",
                bank: "Complétez l'expression entendue.",
                order: "Remettez l'expression dans l'ordre.",
                pronunciation: "Prononcez l'expression.",
                conversation: "Écoutez le mini dialogue. Que dit B ?",
                classify: "Classez les mots.",
                drag: "Glissez le mot entendu.",
                drop: "Mot entendu",
                placeholder: "réponse",
                categoriaTema: "Mots utiles",
                categoriaExtra: "École",
                extraCategorias: ["livre", "crayon"]
            }
        ],
        es: [
            {
                tag: "familia",
                colunas: ["Português", "Español"],
                pares: [["mãe", "madre"], ["pai", "padre"], ["irmã", "hermana"], ["irmão", "hermano"]],
                frases: ["Mi madre es amable"],
                conversas: [{ audio: "A: ¿Quién es ella? B: Es mi hermana.", resposta: "hermana", respostas: ["hermana", "mi hermana"] }],
                listenWord: "Escucha y escribe la palabra de familia.",
                listenChoice: "Escucha y elige la palabra de familia.",
                match: "Une las palabras de familia.",
                bank: "Completa la frase escuchada.",
                order: "Ordena la frase.",
                pronunciation: "Di la frase.",
                conversation: "Escucha el mini diálogo. ¿Quién es ella?",
                classify: "Clasifica las palabras.",
                drag: "Arrastra la palabra escuchada.",
                drop: "Palabra escuchada",
                placeholder: "respuesta",
                categoriaTema: "Familia",
                categoriaExtra: "Escuela",
                extraCategorias: ["libro", "lápiz"]
            },
            {
                tag: "comida",
                colunas: ["Português", "Español"],
                pares: [["pão", "pan"], ["maçã", "manzana"], ["leite", "leche"], ["ovo", "huevo"]],
                frases: ["Me gusta el pan"],
                conversas: [{ audio: "A: ¿Qué quieres? B: Quiero leche.", resposta: "leche" }],
                listenWord: "Escucha y escribe el alimento.",
                listenChoice: "Escucha y elige el alimento.",
                match: "Une los alimentos.",
                bank: "Completa la frase escuchada.",
                order: "Ordena la frase.",
                pronunciation: "Di la frase.",
                conversation: "Escucha el mini diálogo. ¿Qué quiere B?",
                classify: "Clasifica las palabras.",
                drag: "Arrastra la palabra escuchada.",
                drop: "Palabra escuchada",
                placeholder: "respuesta",
                categoriaTema: "Comida",
                categoriaExtra: "Familia",
                extraCategorias: ["madre", "padre"]
            },
            {
                tag: "aula",
                colunas: ["Português", "Español"],
                pares: [["livro", "libro"], ["lápis", "lápiz"], ["mesa", "mesa"], ["cadeira", "silla"]],
                frases: ["El libro está en la mesa"],
                conversas: [{ audio: "A: ¿Dónde está el libro? B: Está en la mesa.", resposta: "mesa", respostas: ["mesa", "en la mesa"] }],
                listenWord: "Escucha y escribe la palabra del aula.",
                listenChoice: "Escucha y elige la palabra del aula.",
                match: "Une las palabras del aula.",
                bank: "Completa la frase escuchada.",
                order: "Ordena la frase.",
                pronunciation: "Di la frase.",
                conversation: "Escucha el mini diálogo. ¿Dónde está el libro?",
                classify: "Clasifica las palabras.",
                drag: "Arrastra la palabra escuchada.",
                drop: "Palabra escuchada",
                placeholder: "respuesta",
                categoriaTema: "Escuela",
                categoriaExtra: "Comida",
                extraCategorias: ["manzana", "pan"]
            },
            {
                tag: "",
                colunas: ["Português", "Español"],
                pares: [["olá", "hola"], ["obrigado", "gracias"], ["por favor", "por favor"], ["sim", "sí"]],
                frases: ["Hola gracias"],
                conversas: [{ audio: "A: Hola. B: Hola, gracias.", resposta: "gracias" }],
                listenWord: "Escucha y escribe la palabra.",
                listenChoice: "Escucha y elige lo que escuchas.",
                match: "Une las palabras útiles.",
                bank: "Completa la expresión escuchada.",
                order: "Ordena la expresión.",
                pronunciation: "Di la expresión.",
                conversation: "Escucha el mini diálogo. ¿Qué dice B?",
                classify: "Clasifica las palabras.",
                drag: "Arrastra la palabra escuchada.",
                drop: "Palabra escuchada",
                placeholder: "respuesta",
                categoriaTema: "Palabras útiles",
                categoriaExtra: "Escuela",
                extraCategorias: ["libro", "lápiz"]
            }
        ]
    };
}

async function prepararAluno() {
    const previewLocal = window.location.protocol === "file:";

    try {
        const { user } = await HomewrksAPI.me();
        if (!user) {
            if (previewLocal) {
                if (studentLine) studentLine.innerText = "Prévia local: progresso e login ficam ativos apenas pelo servidor.";
                progressoCarregado = true;
                bloqueiosAtivos = false;
                renderizarMenu();
                return;
            }
            window.location.href = "index.html";
            return;
        }
        if (studentLine) studentLine.innerText = "";
        await Promise.all([carregarProgressoGeral(), carregarFavoritosGeral()]);
        renderizarMenu();
    } catch (error) {
        if (previewLocal) {
            if (studentLine) studentLine.innerText = "Prévia local: abra pelo servidor para salvar progresso.";
            return;
        }
        console.warn(error.message);
        if (studentLine) studentLine.innerText = "Modo demo: atividades liberadas, mas o progresso não será salvo até a API responder.";
        progressoCarregado = true;
        bloqueiosAtivos = false;
        renderizarMenu();
    }
}

function garantirListaAtividades() {
    if (activityListEl) return activityListEl;
    if (!menuEl) return null;

    activityListEl = document.createElement("div");
    activityListEl.className = "activity-list";
    activityListEl.id = "activityList";
    menuEl.appendChild(activityListEl);
    return activityListEl;
}

function garantirFiltrosAtividades() {
    if (activityFiltersEl) return activityFiltersEl;
    if (!menuEl) return null;

    activityFiltersEl = document.createElement("div");
    activityFiltersEl.className = "activity-filters";
    activityFiltersEl.id = "activityFilters";

    const lista = garantirListaAtividades();
    if (lista) menuEl.insertBefore(activityFiltersEl, lista);
    else menuEl.appendChild(activityFiltersEl);

    return activityFiltersEl;
}

function htmlControlesDeAudio(textosAtuais) {
    const perfis = perfisDeVoz(idioma);
    const vozAtual = perfilVozAtual(idioma).key;
    return `
        <span class="settings-label">${textosAtuais.voice}</span>
        <div class="settings-segment">
            ${perfis.map(perfil => `<button type="button" data-voice-variant="${perfil.key}" class="${vozAtual === perfil.key ? "active" : ""}">${textosAtuais.voiceProfiles[perfil.key] || perfil.key}</button>`).join("")}
        </div>
        <span class="settings-label">${textosAtuais.speechSpeed}</span>
        <div class="settings-segment">
            ${["slow", "normal", "fast"].map(speed => `<button type="button" data-speech-rate="${speed}" class="${velocidadeAudio === speed ? "active" : ""}">${textosAtuais.speedLabels[speed]}</button>`).join("")}
        </div>
    `;
}

function renderizarFerramentasTopo() {
    const barra = document.querySelector(".lang-switch");
    if (!barra) return;

    const textosAtuais = textos[idioma] || textos.en;
    document.getElementById("dictionaryToggleBtn")?.remove();
    document.getElementById("resetProgressControl")?.remove();

    let settingsWrapper = document.getElementById("settingsControl");
    if (!settingsWrapper) {
        settingsWrapper = document.createElement("div");
        settingsWrapper.id = "settingsControl";
        settingsWrapper.className = "settings-control";
        settingsWrapper.innerHTML = `
            <button id="settingsToggle" type="button" class="settings-toggle" aria-haspopup="true"></button>
            <div id="settingsMenu" class="settings-menu" hidden></div>
        `;
        barra.appendChild(settingsWrapper);
    }

    const settingsToggle = settingsWrapper.querySelector("#settingsToggle");
    const settingsMenu = settingsWrapper.querySelector("#settingsMenu");
    settingsToggle.innerText = "⚙";
    settingsToggle.title = textosAtuais.settings;
    settingsToggle.setAttribute("aria-label", textosAtuais.openSettings);
    settingsToggle.setAttribute("aria-expanded", resetMenuOpen ? "true" : "false");
    settingsToggle.classList.toggle("active", resetMenuOpen);
    settingsToggle.onclick = event => {
        event.stopPropagation();
        resetMenuOpen = !resetMenuOpen;
        renderizarFerramentasTopo();
    };

    const opcoes = [
        { label: textosAtuais.resetAll, language: "" },
        { label: textosAtuais.resetEnglish, language: "en" },
        { label: textosAtuais.resetSpanish, language: "es" },
        { label: textosAtuais.resetFrench, language: "fr" }
    ];
    settingsMenu.hidden = !resetMenuOpen;
    settingsMenu.innerHTML = `
        <strong class="settings-title">${textosAtuais.settings}</strong>
        ${htmlControlesDeAudio(textosAtuais)}
        <button type="button" data-settings-action="logout">${textosAtuais.signOut}</button>
        <span class="settings-label">${textosAtuais.resetProgress}</span>
        ${opcoes.map(opcao => `<button type="button" data-reset-language="${opcao.language}">${opcao.label}</button>`).join("")}
    `;
    settingsMenu.querySelectorAll("[data-voice-variant]").forEach(button => {
        button.onclick = () => {
            salvarPreferenciaAudio("voice", button.dataset.voiceVariant);
            renderizarFerramentasTopo();
        };
    });
    settingsMenu.querySelectorAll("[data-speech-rate]").forEach(button => {
        button.onclick = () => {
            salvarPreferenciaAudio("speed", button.dataset.speechRate);
            renderizarFerramentasTopo();
        };
    });
    settingsMenu.querySelector("[data-settings-action='logout']").onclick = logout;
    settingsMenu.querySelectorAll("[data-reset-language]").forEach(button => {
        button.onclick = () => resetarProgresso(button.dataset.resetLanguage, button.innerText);
    });
}

async function resetarProgresso(language, label) {
    const textosAtuais = textos[idioma] || textos.en;
    if (!window.confirm(textosAtuais.resetConfirm(label.toLowerCase()))) return;

    try {
        await HomewrksAPI.resetProgress(language || "");
        if (language) {
            Object.keys(progressoPorAtividade).forEach(key => {
                if (progressoPorAtividade[key]?.language === language) delete progressoPorAtividade[key];
            });
        } else {
            progressoPorAtividade = {};
        }
        resetMenuOpen = false;
        renderizarFerramentasTopo();
        renderizarMenu();
        mostrarMensagemTopo(textosAtuais.resetDone);
    } catch (error) {
        mostrarMensagemTopo(error.message || "Não foi possível resetar o progresso.");
    }
}

function mostrarMensagemTopo(mensagem) {
    if (!studentLine) return;
    const original = studentLine.innerText;
    studentLine.innerText = mensagem;
    window.setTimeout(() => {
        if (studentLine.innerText === mensagem) studentLine.innerText = original;
    }, 2600);
}

function garantirFerramentaDicionario() {
    if (dictionaryToolEl) return dictionaryToolEl;
    const shell = document.querySelector(".app-shell") || menuEl?.parentElement;
    if (!shell) return null;

    dictionaryToolEl = document.createElement("section");
    dictionaryToolEl.className = "dictionary-tool";
    dictionaryToolEl.id = "dictionaryTool";

    const barra = document.querySelector(".lang-switch");
    if (barra?.parentElement) barra.insertAdjacentElement("afterend", dictionaryToolEl);
    else if (menuEl) shell.insertBefore(dictionaryToolEl, menuEl);
    else shell.appendChild(dictionaryToolEl);

    return dictionaryToolEl;
}

function nomeDoIdiomaAtual() {
    return ({ en: "English", fr: "Français", es: "Español" })[idioma] || "Idioma";
}

function renderizarDicionarioTradutor() {
    const tool = garantirFerramentaDicionario();
    if (!tool) return;
    tool.hidden = !dictionaryOpen;

    const textosAtuais = textos[idioma] || textos.en;
    const idiomaNome = nomeDoIdiomaAtual();
    const sugestoes = sugestoesDicionario();

    tool.innerHTML = `
        <div class="dictionary-head">
            <div>
                <strong>${textosAtuais.dictionaryTitle}</strong>
                <small>${textosAtuais.dictionaryIntro}</small>
            </div>
            <span>${idiomaNome}</span>
        </div>
        <div class="dictionary-controls">
            <input id="dictionaryInput" type="text" autocomplete="off" placeholder="${textosAtuais.dictionaryPlaceholder}">
            <div class="dictionary-directions" role="group" aria-label="Translation direction">
                <button type="button" data-dictionary-direction="pt-target" class="${translatorDirection === "pt-target" ? "active" : ""}">Português → ${idiomaNome}</button>
                <button type="button" data-dictionary-direction="target-pt" class="${translatorDirection === "target-pt" ? "active" : ""}">${idiomaNome} → Português</button>
            </div>
            <div class="dictionary-actions">
                <button type="button" data-dictionary-action="search">${textosAtuais.dictionarySearch}</button>
                <button type="button" data-dictionary-action="translate">${textosAtuais.dictionaryTranslate}</button>
            </div>
        </div>
        <div class="dictionary-result" id="dictionaryResult" aria-live="polite"></div>
        <div class="dictionary-examples">
            <span>${textosAtuais.examples}</span>
            ${sugestoes.map(item => `<button type="button" data-dictionary-suggestion="${escaparHtml(item)}">${escaparHtml(item)}</button>`).join("")}
        </div>
    `;

    const input = tool.querySelector("#dictionaryInput");
    const result = tool.querySelector("#dictionaryResult");

    tool.querySelectorAll("[data-dictionary-direction]").forEach(button => {
        button.onclick = () => {
            translatorDirection = button.dataset.dictionaryDirection;
            renderizarDicionarioTradutor();
        };
    });

    tool.querySelector("[data-dictionary-action='search']").onclick = () => {
        renderizarResultadoDicionario(input.value, result);
    };

    tool.querySelector("[data-dictionary-action='translate']").onclick = () => {
        renderizarTraducao(input.value, result);
    };

    input.addEventListener("keydown", event => {
        if (event.key !== "Enter") return;
        event.preventDefault();
        const acao = input.value.trim().split(/\s+/).length > 1 ? "translate" : "search";
        if (acao === "translate") renderizarTraducao(input.value, result);
        else renderizarResultadoDicionario(input.value, result);
    });

    tool.querySelectorAll("[data-dictionary-suggestion]").forEach(button => {
        button.onclick = () => {
            input.value = button.dataset.dictionarySuggestion;
            renderizarResultadoDicionario(input.value, result);
            input.focus();
        };
    });
}

function sugestoesDicionario() {
    const base = obterEntradasDicionario().filter(entry => entry.kind === "word");
    return base.slice(0, 6).map(entry => translatorDirection === "pt-target" ? entry.pt : entry.target);
}

function renderizarResultadoDicionario(valor, resultEl) {
    const termo = normalizar(valor);
    if (!termo) {
        resultEl.innerHTML = "";
        return;
    }

    const textosAtuais = textos[idioma] || textos.en;
    const entradas = obterEntradasDicionario();
    const exatas = entradas.filter(entry => normalizar(entry.pt) === termo || normalizar(entry.target) === termo);
    const parciais = entradas.filter(entry => {
        if (exatas.includes(entry)) return false;
        return normalizar(entry.pt).includes(termo) || normalizar(entry.target).includes(termo);
    });
    const resultados = [...exatas, ...parciais].slice(0, 6);

    if (!resultados.length) {
        resultEl.innerHTML = `<p class="dictionary-empty">${textosAtuais.dictionaryNotFound}</p>`;
        return;
    }

    resultEl.innerHTML = resultados.map(entry => `
        <article class="dictionary-entry">
            <div>
                <strong>${escaparHtml(entry.target)}</strong>
                <span>${escaparHtml(entry.pt)}</span>
            </div>
            <p><b>${escaparHtml(entry.classe)}</b> · ${escaparHtml(entry.meaning)}</p>
            ${entry.exampleTarget ? `<small>${escaparHtml(entry.exampleTarget)} · ${escaparHtml(entry.examplePt || "")}</small>` : ""}
            <button type="button" aria-label="Reproduzir" data-speak-word="${escaparHtml(entry.target)}">🔊</button>
        </article>
    `).join("");

    resultEl.querySelectorAll("[data-speak-word]").forEach(button => {
        button.onclick = () => falar(button.dataset.speakWord);
    });
}

function renderizarTraducao(valor, resultEl) {
    const texto = valor.trim();
    if (!texto) {
        resultEl.innerHTML = "";
        return;
    }

    const textosAtuais = textos[idioma] || textos.en;
    const traducao = traduzirTextoLocal(texto, translatorDirection);
    resultEl.innerHTML = `
        <article class="translation-result">
            <span>${traducao.exata ? textosAtuais.exactTranslation : textosAtuais.approximateTranslation}</span>
            <strong>${escaparHtml(traducao.texto)}</strong>
            ${traducao.observacao ? `<small>${escaparHtml(traducao.observacao)}</small>` : ""}
            ${translatorDirection === "pt-target" ? `<button type="button" aria-label="Reproduzir" data-speak-word="${escaparHtml(traducao.texto)}">🔊</button>` : ""}
        </article>
    `;

    resultEl.querySelector("[data-speak-word]")?.addEventListener("click", () => falar(traducao.texto));
}

function traduzirTextoLocal(texto, direcao) {
    const entradas = obterEntradasDicionario();
    const origem = direcao === "pt-target" ? "pt" : "target";
    const destino = direcao === "pt-target" ? "target" : "pt";
    const textoNormalizado = normalizar(texto);
    const fraseExata = entradas.find(entry => normalizar(entry[origem]) === textoNormalizado);

    if (fraseExata) {
        return { texto: fraseExata[destino], exata: true, observacao: fraseExata.meaning };
    }

    const mapa = new Map();
    entradas
        .filter(entry => entry.kind === "word")
        .forEach(entry => mapa.set(normalizar(entry[origem]), entry[destino]));

    const traduzido = texto.split(/(\s+)/).map(parte => traduzirParte(parte, mapa)).join("");
    const mudou = normalizar(traduzido) !== textoNormalizado;

    return {
        texto: traduzido,
        exata: false,
        observacao: mudou ? "Tradução didática gerada pelo vocabulário local." : "Algumas palavras ainda não estão no banco local."
    };
}

function traduzirParte(parte, mapa) {
    const inicio = parte.match(/^[("“¿¡]*/)?.[0] || "";
    const fim = parte.match(/[.,;:!?)"”]*$/)?.[0] || "";
    const miolo = parte.slice(inicio.length, parte.length - fim.length);
    const chave = normalizar(limparToken(miolo));
    const traducao = mapa.get(chave);
    if (!traducao) return parte;
    return `${inicio}${manterCapitalizacao(miolo, traducao)}${fim}`;
}

function manterCapitalizacao(original, traducao) {
    if (!original) return traducao;
    if (original === original.toUpperCase()) return traducao.toUpperCase();
    if (original[0] === original[0].toUpperCase()) return traducao.charAt(0).toUpperCase() + traducao.slice(1);
    return traducao;
}

function obterEntradasDicionario() {
    if (entradasDicionarioCache[idioma]) return entradasDicionarioCache[idioma];

    const dados = bancoFocado()[idioma] || bancoFocado().en;
    const entradas = [];
    const vistos = new Set();
    const adicionar = entry => {
        const chave = `${normalizar(entry.pt)}:${normalizar(entry.target)}`;
        if (vistos.has(chave)) return;
        vistos.add(chave);
        entradas.push(entry);
    };

    conceitosDicionario().forEach(conceito => {
        const target = conceito.translations[idioma];
        if (!target) return;
        adicionar({
            kind: "word",
            pt: conceito.pt,
            target,
            classe: conceito.classe,
            meaning: conceito.meaning,
            level: conceito.level,
            examplePt: conceito.examplePt,
            exampleTarget: conceito.examples?.[idioma]
        });
    });

    Object.entries(dados.levels).forEach(([level, nivel]) => {
        nivel.pares.forEach(([pt, target]) => adicionar({
            kind: "word",
            pt,
            target,
            classe: "vocabulário",
            meaning: `Palavra de nível ${level} ligada a ${nivel.tema}.`,
            level
        }));

        nivel.frases.forEach(([pt, target]) => adicionar({
            kind: "phrase",
            pt,
            target,
            classe: "frase",
            meaning: `Frase de nível ${level} para praticar ${nivel.tema}.`,
            level,
            examplePt: pt,
            exampleTarget: target
        }));
    });

    entradasDicionarioCache[idioma] = entradas;
    return entradas;
}

function conceitosDicionario() {
    return [
        { pt: "olá", translations: { en: "hello", fr: "bonjour", es: "hola" }, classe: "saudação", meaning: "Cumprimento usado ao encontrar alguém.", level: "A1" },
        { pt: "tchau", translations: { en: "goodbye", fr: "au revoir", es: "adiós" }, classe: "despedida", meaning: "Palavra usada ao se despedir.", level: "A1" },
        { pt: "água", translations: { en: "water", fr: "eau", es: "agua" }, classe: "substantivo", meaning: "Líquido essencial para beber e viver.", level: "A1" },
        { pt: "pão", translations: { en: "bread", fr: "pain", es: "pan" }, classe: "substantivo", meaning: "Alimento feito geralmente com farinha.", level: "A1" },
        { pt: "livro", translations: { en: "book", fr: "livre", es: "libro" }, classe: "substantivo", meaning: "Objeto com páginas usado para ler ou estudar.", level: "A1" },
        { pt: "escola", translations: { en: "school", fr: "école", es: "escuela" }, classe: "substantivo", meaning: "Lugar onde as pessoas estudam.", level: "A1" },
        { pt: "casa", translations: { en: "house", fr: "maison", es: "casa" }, classe: "substantivo", meaning: "Lugar onde alguém mora.", level: "A1" },
        { pt: "mãe", translations: { en: "mother", fr: "mère", es: "madre" }, classe: "substantivo", meaning: "Mulher que tem filho ou filha.", level: "A1" },
        { pt: "pai", translations: { en: "father", fr: "père", es: "padre" }, classe: "substantivo", meaning: "Homem que tem filho ou filha.", level: "A1" },
        { pt: "amigo", translations: { en: "friend", fr: "ami", es: "amigo" }, classe: "substantivo", meaning: "Pessoa de quem gostamos e em quem confiamos.", level: "A1" },
        { pt: "estudante", translations: { en: "student", fr: "étudiant", es: "estudiante" }, classe: "substantivo", meaning: "Pessoa que estuda.", level: "A1" },
        { pt: "feliz", translations: { en: "happy", fr: "content", es: "feliz" }, classe: "adjetivo", meaning: "Quem sente alegria ou satisfação.", level: "A1" },
        { pt: "geralmente", translations: { en: "usually", fr: "habituellement", es: "normalmente" }, classe: "advérbio", meaning: "Algo que acontece na maioria das vezes.", level: "A2" },
        { pt: "às vezes", translations: { en: "sometimes", fr: "parfois", es: "a veces" }, classe: "advérbio", meaning: "Algo que acontece em alguns momentos.", level: "A2" },
        { pt: "ontem", translations: { en: "yesterday", fr: "hier", es: "ayer" }, classe: "advérbio", meaning: "O dia anterior ao dia de hoje.", level: "A2" },
        { pt: "amanhã", translations: { en: "tomorrow", fr: "demain", es: "mañana" }, classe: "advérbio", meaning: "O dia depois de hoje.", level: "A2" },
        { pt: "compromisso", translations: { en: "appointment", fr: "rendez-vous", es: "cita" }, classe: "substantivo", meaning: "Encontro ou obrigação marcada.", level: "A2" },
        { pt: "clima", translations: { en: "weather", fr: "météo", es: "clima" }, classe: "substantivo", meaning: "Condição do tempo, como sol, chuva ou frio.", level: "A2" },
        { pt: "melhorar", translations: { en: "improve", fr: "améliorer", es: "mejorar" }, classe: "verbo", meaning: "Fazer algo ficar melhor.", level: "B1" },
        { pt: "objetivo", translations: { en: "goal", fr: "objectif", es: "objetivo" }, classe: "substantivo", meaning: "Resultado que alguém quer alcançar.", level: "B1" },
        { pt: "experiência", translations: { en: "experience", fr: "expérience", es: "experiencia" }, classe: "substantivo", meaning: "Vivência ou conhecimento obtido ao fazer algo.", level: "B1" },
        { pt: "conselho", translations: { en: "advice", fr: "conseil", es: "consejo" }, classe: "substantivo", meaning: "Sugestão dada para ajudar alguém.", level: "B1" },
        { pt: "meio ambiente", translations: { en: "environment", fr: "environnement", es: "medio ambiente" }, classe: "substantivo", meaning: "Conjunto da natureza e dos lugares onde vivemos.", level: "B1" },
        { pt: "concordar", translations: { en: "agree", fr: "être d'accord", es: "estar de acuerdo" }, classe: "verbo", meaning: "Ter a mesma opinião que outra pessoa.", level: "B1" },
        { pt: "desafio", translations: { en: "challenge", fr: "défi", es: "desafío" }, classe: "substantivo", meaning: "Situação difícil que exige esforço.", level: "B1" },
        { pt: "oportunidade", translations: { en: "opportunity", fr: "opportunité", es: "oportunidad" }, classe: "substantivo", meaning: "Chance favorável para fazer algo.", level: "B1" },
        { pt: "responsabilidade", translations: { en: "responsibility", fr: "responsabilité", es: "responsabilidad" }, classe: "substantivo", meaning: "Dever de cuidar ou responder por algo.", level: "B1" },
        { pt: "evidência", translations: { en: "evidence", fr: "preuve", es: "evidencia" }, classe: "substantivo", meaning: "Informação que ajuda a provar ou entender algo.", level: "B2" },
        { pt: "suposição", translations: { en: "assumption", fr: "hypothèse", es: "suposición" }, classe: "substantivo", meaning: "Ideia aceita como possível antes de confirmação.", level: "B2" },
        { pt: "confiável", translations: { en: "reliable", fr: "fiable", es: "fiable" }, classe: "adjetivo", meaning: "Algo ou alguém em quem se pode confiar.", level: "B2" },
        { pt: "sustentável", translations: { en: "sustainable", fr: "durable", es: "sostenible" }, classe: "adjetivo", meaning: "Que pode continuar sem causar dano excessivo.", level: "B2" },
        { pt: "prazo", translations: { en: "deadline", fr: "date limite", es: "plazo" }, classe: "substantivo", meaning: "Data ou tempo limite para concluir algo.", level: "B2" },
        { pt: "perspectiva", translations: { en: "perspective", fr: "point de vue", es: "perspectiva" }, classe: "substantivo", meaning: "Modo de ver ou interpretar uma situação.", level: "B2" },
        ...conceitosDicionarioExpansao()
    ];
}

function conceitosDicionarioExpansao() {
    return [
        { pt: "maçã", translations: { en: "apple", fr: "pomme", es: "manzana" }, classe: "substantivo", meaning: "Fruta doce comum em lanches.", level: "A1" },
        { pt: "banana", translations: { en: "banana", fr: "banane", es: "banana" }, classe: "substantivo", meaning: "Fruta amarela e macia.", level: "A1" },
        { pt: "café", translations: { en: "coffee", fr: "café", es: "café" }, classe: "substantivo", meaning: "Bebida quente feita com grãos torrados.", level: "A1" },
        { pt: "leite", translations: { en: "milk", fr: "lait", es: "leche" }, classe: "substantivo", meaning: "Bebida branca usada em cafés e receitas.", level: "A1" },
        { pt: "ovo", translations: { en: "egg", fr: "œuf", es: "huevo" }, classe: "substantivo", meaning: "Alimento comum no café da manhã.", level: "A1" },
        { pt: "arroz", translations: { en: "rice", fr: "riz", es: "arroz" }, classe: "substantivo", meaning: "Grão muito usado em refeições.", level: "A1" },
        { pt: "banheiro", translations: { en: "bathroom", fr: "salle de bain", es: "baño" }, classe: "substantivo", meaning: "Cômodo usado para higiene pessoal.", level: "A1" },
        { pt: "quarto", translations: { en: "bedroom", fr: "chambre", es: "dormitorio" }, classe: "substantivo", meaning: "Cômodo usado para dormir.", level: "A1" },
        { pt: "cozinha", translations: { en: "kitchen", fr: "cuisine", es: "cocina" }, classe: "substantivo", meaning: "Cômodo onde se prepara comida.", level: "A1" },
        { pt: "mesa", translations: { en: "table", fr: "table", es: "mesa" }, classe: "substantivo", meaning: "Móvel usado para estudar, comer ou trabalhar.", level: "A1" },
        { pt: "cadeira", translations: { en: "chair", fr: "chaise", es: "silla" }, classe: "substantivo", meaning: "Móvel usado para sentar.", level: "A1" },
        { pt: "porta", translations: { en: "door", fr: "porte", es: "puerta" }, classe: "substantivo", meaning: "Entrada de um cômodo ou lugar.", level: "A1" },
        { pt: "janela", translations: { en: "window", fr: "fenêtre", es: "ventana" }, classe: "substantivo", meaning: "Abertura para luz e ar.", level: "A1" },
        { pt: "rua", translations: { en: "street", fr: "rue", es: "calle" }, classe: "substantivo", meaning: "Caminho público dentro de uma cidade.", level: "A1" },
        { pt: "cidade", translations: { en: "city", fr: "ville", es: "ciudad" }, classe: "substantivo", meaning: "Lugar grande onde muitas pessoas vivem.", level: "A1" },
        { pt: "professor", translations: { en: "teacher", fr: "professeur", es: "profesor" }, classe: "substantivo", meaning: "Pessoa que ensina.", level: "A1" },
        { pt: "mochila", translations: { en: "backpack", fr: "sac à dos", es: "mochila" }, classe: "substantivo", meaning: "Bolsa usada nas costas.", level: "A1" },
        { pt: "caderno", translations: { en: "notebook", fr: "cahier", es: "cuaderno" }, classe: "substantivo", meaning: "Conjunto de folhas usado para escrever.", level: "A1" },
        { pt: "pergunta", translations: { en: "question", fr: "question", es: "pregunta" }, classe: "substantivo", meaning: "Frase usada para pedir informação.", level: "A1" },
        { pt: "resposta", translations: { en: "answer", fr: "réponse", es: "respuesta" }, classe: "substantivo", meaning: "Informação dada depois de uma pergunta.", level: "A1" },
        { pt: "aeroporto", translations: { en: "airport", fr: "aéroport", es: "aeropuerto" }, classe: "substantivo", meaning: "Lugar de chegada e saída de aviões.", level: "A2" },
        { pt: "ônibus", translations: { en: "bus", fr: "bus", es: "autobús" }, classe: "substantivo", meaning: "Veículo coletivo usado para transporte.", level: "A2" },
        { pt: "metrô", translations: { en: "subway", fr: "métro", es: "metro" }, classe: "substantivo", meaning: "Transporte urbano por trilhos, geralmente subterrâneo.", level: "A2" },
        { pt: "bagagem", translations: { en: "luggage", fr: "bagage", es: "equipaje" }, classe: "substantivo", meaning: "Malas e objetos levados em viagem.", level: "A2" },
        { pt: "reserva", translations: { en: "reservation", fr: "réservation", es: "reserva" }, classe: "substantivo", meaning: "Garantia antecipada de hotel, mesa ou serviço.", level: "A2" },
        { pt: "cardápio", translations: { en: "menu", fr: "menu", es: "menú" }, classe: "substantivo", meaning: "Lista de comidas e bebidas de um restaurante.", level: "A2" },
        { pt: "prato", translations: { en: "dish", fr: "plat", es: "plato" }, classe: "substantivo", meaning: "Comida preparada ou objeto usado para comer.", level: "A2" },
        { pt: "almoço", translations: { en: "lunch", fr: "déjeuner", es: "almuerzo" }, classe: "substantivo", meaning: "Refeição feita no meio do dia.", level: "A2" },
        { pt: "jantar", translations: { en: "dinner", fr: "dîner", es: "cena" }, classe: "substantivo", meaning: "Refeição feita à noite.", level: "A2" },
        { pt: "recibo", translations: { en: "receipt", fr: "reçu", es: "recibo" }, classe: "substantivo", meaning: "Comprovante de pagamento.", level: "A2" },
        { pt: "direção", translations: { en: "direction", fr: "direction", es: "dirección" }, classe: "substantivo", meaning: "Orientação ou caminho para chegar a um lugar.", level: "A2" },
        { pt: "cruzamento", translations: { en: "intersection", fr: "carrefour", es: "cruce" }, classe: "substantivo", meaning: "Ponto onde duas ou mais ruas se encontram.", level: "A2" },
        { pt: "supermercado", translations: { en: "supermarket", fr: "supermarché", es: "supermercado" }, classe: "substantivo", meaning: "Loja grande onde se compram alimentos e produtos de casa.", level: "A2" },
        { pt: "farmácia", translations: { en: "pharmacy", fr: "pharmacie", es: "farmacia" }, classe: "substantivo", meaning: "Lugar onde se compram remédios e produtos de saúde.", level: "A2" },
        { pt: "receita", translations: { en: "recipe", fr: "recette", es: "receta" }, classe: "substantivo", meaning: "Instruções para preparar comida ou indicação médica.", level: "A2" },
        { pt: "conta", translations: { en: "bill", fr: "addition", es: "cuenta" }, classe: "substantivo", meaning: "Valor a pagar por um serviço, compra ou refeição.", level: "A2" },
        { pt: "troco", translations: { en: "change", fr: "monnaie", es: "cambio" }, classe: "substantivo", meaning: "Dinheiro devolvido quando se paga acima do valor.", level: "A2" },
        { pt: "desconto", translations: { en: "discount", fr: "réduction", es: "descuento" }, classe: "substantivo", meaning: "Redução no preço de algo.", level: "A2" },
        { pt: "tamanho", translations: { en: "size", fr: "taille", es: "talla" }, classe: "substantivo", meaning: "Medida de roupa, objeto ou espaço.", level: "A2" },
        { pt: "projeto", translations: { en: "project", fr: "projet", es: "proyecto" }, classe: "substantivo", meaning: "Plano organizado para criar ou melhorar algo.", level: "B1" },
        { pt: "equipe", translations: { en: "team", fr: "équipe", es: "equipo" }, classe: "substantivo", meaning: "Grupo de pessoas trabalhando juntas.", level: "B1" },
        { pt: "reunião", translations: { en: "meeting", fr: "réunion", es: "reunión" }, classe: "substantivo", meaning: "Encontro para conversar sobre um assunto.", level: "B1" },
        { pt: "relatório", translations: { en: "report", fr: "rapport", es: "informe" }, classe: "substantivo", meaning: "Documento que apresenta informações ou resultados.", level: "B1" },
        { pt: "pesquisa", translations: { en: "research", fr: "recherche", es: "investigación" }, classe: "substantivo", meaning: "Busca organizada por informações para entender um tema.", level: "B1" },
        { pt: "treinamento", translations: { en: "training", fr: "formation", es: "capacitación" }, classe: "substantivo", meaning: "Processo de desenvolver habilidade por prática orientada.", level: "B1" },
        { pt: "carreira", translations: { en: "career", fr: "carrière", es: "carrera" }, classe: "substantivo", meaning: "Caminho profissional de uma pessoa.", level: "B1" },
        { pt: "salário", translations: { en: "salary", fr: "salaire", es: "salario" }, classe: "substantivo", meaning: "Pagamento recebido por trabalho.", level: "B1" },
        { pt: "entrevista", translations: { en: "interview", fr: "entretien", es: "entrevista" }, classe: "substantivo", meaning: "Conversa feita para seleção, informação ou pesquisa.", level: "B1" },
        { pt: "desempenho", translations: { en: "performance", fr: "performance", es: "desempeño" }, classe: "substantivo", meaning: "Resultado ou qualidade com que alguém faz uma tarefa.", level: "B1" },
        { pt: "colaboração", translations: { en: "collaboration", fr: "collaboration", es: "colaboración" }, classe: "substantivo", meaning: "Trabalho feito em conjunto com outras pessoas.", level: "B1" },
        { pt: "autonomia", translations: { en: "autonomy", fr: "autonomie", es: "autonomía" }, classe: "substantivo", meaning: "Capacidade de agir com independência.", level: "B1" },
        { pt: "qualidade", translations: { en: "quality", fr: "qualité", es: "calidad" }, classe: "substantivo", meaning: "Grau de excelência ou adequação de algo.", level: "B1" },
        { pt: "contexto", translations: { en: "context", fr: "contexte", es: "contexto" }, classe: "substantivo", meaning: "Circunstâncias que ajudam a entender uma situação.", level: "B1" },
        { pt: "causa", translations: { en: "cause", fr: "cause", es: "causa" }, classe: "substantivo", meaning: "Motivo que produz um efeito.", level: "B1" },
        { pt: "efeito", translations: { en: "effect", fr: "effet", es: "efecto" }, classe: "substantivo", meaning: "Resultado produzido por uma causa.", level: "B1" },
        { pt: "viabilidade", translations: { en: "feasibility", fr: "faisabilité", es: "viabilidad" }, classe: "substantivo", meaning: "Possibilidade real de algo funcionar ou ser executado.", level: "B2" },
        { pt: "abordagem", translations: { en: "approach", fr: "approche", es: "enfoque" }, classe: "substantivo", meaning: "Modo de tratar, estudar ou resolver um assunto.", level: "B2" },
        { pt: "critério", translations: { en: "criterion", fr: "critère", es: "criterio" }, classe: "substantivo", meaning: "Regra ou referência usada para avaliar algo.", level: "B2" },
        { pt: "previsão", translations: { en: "forecast", fr: "prévision", es: "previsión" }, classe: "substantivo", meaning: "Estimativa sobre o que pode acontecer no futuro.", level: "B2" },
        { pt: "consequência", translations: { en: "consequence", fr: "conséquence", es: "consecuencia" }, classe: "substantivo", meaning: "Resultado de uma ação, decisão ou evento.", level: "B2" },
        { pt: "privacidade", translations: { en: "privacy", fr: "confidentialité", es: "privacidad" }, classe: "substantivo", meaning: "Direito ou condição de manter informações pessoais protegidas.", level: "B2" },
        { pt: "regulamento", translations: { en: "regulation", fr: "règlement", es: "reglamento" }, classe: "substantivo", meaning: "Conjunto de regras que orientam uma atividade.", level: "B2" },
        { pt: "inovação", translations: { en: "innovation", fr: "innovation", es: "innovación" }, classe: "substantivo", meaning: "Introdução de ideia, método ou produto novo.", level: "B2" },
        { pt: "eficiência", translations: { en: "efficiency", fr: "efficacité", es: "eficiencia" }, classe: "substantivo", meaning: "Capacidade de produzir bom resultado com pouco desperdício.", level: "B2" },
        { pt: "transparência", translations: { en: "transparency", fr: "transparence", es: "transparencia" }, classe: "substantivo", meaning: "Clareza e abertura na comunicação ou decisão.", level: "B2" },
        { pt: "sustentabilidade", translations: { en: "sustainability", fr: "durabilité", es: "sostenibilidad" }, classe: "substantivo", meaning: "Capacidade de manter algo sem esgotar recursos.", level: "B2" },
        { pt: "legislação", translations: { en: "legislation", fr: "législation", es: "legislación" }, classe: "substantivo", meaning: "Conjunto de leis sobre determinado assunto.", level: "B2" },
        { pt: "conformidade", translations: { en: "compliance", fr: "conformité", es: "cumplimiento" }, classe: "substantivo", meaning: "Aderência a normas, regras ou exigências.", level: "B2" },
        { pt: "indicador", translations: { en: "indicator", fr: "indicateur", es: "indicador" }, classe: "substantivo", meaning: "Dado ou sinal usado para medir uma situação.", level: "B2" }
    ];
}

function escaparHtml(valor) {
    return String(valor || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function rotulosDosModos() {
    const labels = {
        en: { todos: "All", match: "Match", escrita: "Writing", escuta: "Listening", multipla: "Multiple choice", revisao: "Review errors", memoria: "Memory", favoritos: "Favorites", flashcards: "Flashcards", ditado: "Dictation", imagem: "Image + vocab", ordenar: "Sentence order", banco: "Word bank", classificar: "Classify", pronuncia: "Pronunciation", prova: "Exam", audio: "Audio library" },
        fr: { todos: "Tout", match: "Match", escrita: "Écriture", escuta: "Écoute", multipla: "Choix multiple", revisao: "Réviser erreurs", memoria: "Mémoire", favoritos: "Favoris", flashcards: "Flashcards", ditado: "Dictée", imagem: "Image + vocabulaire", ordenar: "Ordre", banco: "Banque de mots", classificar: "Classer", pronuncia: "Prononciation", prova: "Examen", audio: "Audio" },
        es: { todos: "Todo", match: "Match", escrita: "Escritura", escuta: "Escucha", multipla: "Opción múltiple", revisao: "Repasar errores", memoria: "Memoria", favoritos: "Favoritos", flashcards: "Flashcards", ditado: "Dictado", imagem: "Imagen + vocabulario", ordenar: "Ordenar", banco: "Banco de palabras", classificar: "Clasificar", pronuncia: "Pronunciación", prova: "Prueba", audio: "Audio" }
    };
    return labels[idioma] || labels.en;
}

function abasDoMenu() {
    return ["trilha", "habilidades", "revisao", "biblioteca"];
}

function categoriaDaEntrada(entry) {
    if (["revisao", "memoria", "favoritos"].includes(entry.mode)) return "revisao";
    if (["audio", "flashcards"].includes(entry.mode)) return "biblioteca";
    if (entry.focused) return "habilidades";
    return "trilha";
}

function entradaDaTrilhaPrincipal(entry) {
    return categoriaDaEntrada(entry) === "trilha" || entry.showInTrail;
}

function modosDaEntradaParaFiltro(entry) {
    if (entry?.mode) return [entry.mode];
    const level = entry?.level || "A1";
    if (level === "A1") return ["match", "escrita", "escuta", "multipla", "ordenar", "banco", "pronuncia"];
    return ["match", "escrita", "escuta", "multipla", "ditado", "imagem", "ordenar", "banco", "classificar", "pronuncia"];
}

function modosDaAbaAtual() {
    const modoLabels = rotulosDosModos();
    if (abaMenuAtual === "revisao") {
        return ["todos", "revisao", "memoria", "favoritos"].map(key => ({ key, label: modoLabels[key] || key }));
    }
    if (abaMenuAtual === "biblioteca") {
        return ["todos", "flashcards", "audio"].map(key => ({ key, label: modoLabels[key] || key }));
    }
    return ["todos", "match", "escrita", "escuta", "multipla", "ditado", "imagem", "ordenar", "banco", "classificar", "pronuncia", "prova"].map(key => {
        const found = modosDisponiveis.find(mode => mode.key === key);
        return found || { key, label: key };
    });
}

function entradaCombinaFiltroCom(entry, nivel = filtroNivelAtual, modo = filtroModoAtual, aba = abaMenuAtual) {
    const categoria = categoriaDaEntrada(entry);
    if (aba === "trilha") {
        const level = entry.level || "A1";
        if (level !== nivel) return false;
        if (!entradaDaTrilhaPrincipal(entry)) return false;
        if (modo === "todos") return true;
        return modosDaEntradaParaFiltro(entry).includes(modo);
    }

    if (categoria !== aba) return false;
    if (aba === "revisao" || aba === "biblioteca") {
        if (modo !== "todos") return entry.mode === modo;
        return true;
    }

    const level = entry.level || "A1";
    if (level !== nivel) return false;
    if (modo === "todos") return true;
    return entry.mode === modo;
}

function modosDisponiveisNoFiltro(cards) {
    const modos = modosDaAbaAtual();
    return modos.filter(mode => {
        if (mode.key === "todos") return true;
        return cards.some(card => entradaCombinaFiltroCom(card.entry, filtroNivelAtual, mode.key, abaMenuAtual));
    });
}

function resumoDoDashboard(cards) {
    const total = cards.filter(card => entradaDaTrilhaPrincipal(card.entry)).length;
    const completed = cards.filter(card => entradaDaTrilhaPrincipal(card.entry) && card.progress?.completed).length;
    const percent = total ? Math.round((completed / total) * 100) : 0;
    const wrong = Object.values(progressoPorAtividade)
        .filter(item => item.language === idioma)
        .reduce((sum, item) => sum + (item.wrong_items || []).filter(wrong => !itemDeDesbloqueio(wrong)).length, 0);
    const favorites = favoritosDoIdioma(idioma).length;
    return { total, completed, percent, wrong, favorites };
}

function renderizarFiltrosMenu(cards) {
    const filtros = garantirFiltrosAtividades();
    if (!filtros) return;

    const textosAtuais = textos[idioma] || textos.en;
    const modoLabels = rotulosDosModos();
    const resumo = resumoDoDashboard(cards);
    const tabs = textosAtuais.dashboardTabs;
    const modosFiltrados = modosDisponiveisNoFiltro(cards);
    if (!modosFiltrados.some(mode => mode.key === filtroModoAtual)) filtroModoAtual = "todos";
    filtros.innerHTML = "";

    const dashboard = document.createElement("section");
    dashboard.className = "language-dashboard";
    dashboard.innerHTML = `
        <div class="dashboard-main">
            <div class="dashboard-copy">
                <span>${textosAtuais.dashboardStats.progress}</span>
                <strong>${textosAtuais.dashboardStats.progressCount(resumo.completed, resumo.total)}</strong>
            </div>
            <span class="dashboard-track" aria-label="${resumo.percent}% complete">
                <span style="width:${resumo.percent}%"></span>
            </span>
            <em class="dashboard-percent">${resumo.percent}%</em>
        </div>
        <div class="dashboard-metrics">
            <span><strong>${resumo.completed}</strong>${textosAtuais.dashboardStats.completed}</span>
            <span><strong>${resumo.wrong}</strong>${textosAtuais.dashboardStats.review}</span>
            <span><strong>${resumo.favorites}</strong>${textosAtuais.dashboardStats.favorites}</span>
        </div>
    `;
    filtros.appendChild(dashboard);

    const tabBar = document.createElement("div");
    tabBar.className = "menu-tabs";
    tabBar.innerHTML = abasDoMenu().map(tab => `
        <button type="button" class="${tab === abaMenuAtual ? "active" : ""}" data-menu-tab="${tab}">
            ${tabs[tab]}
        </button>
    `).join("");
    filtros.appendChild(tabBar);

    const toolbar = document.createElement("div");
    toolbar.className = "menu-toolbar";

    const toggle = document.createElement("button");
    toggle.className = `filter-toggle${filtrosAbertos ? " active" : ""}`;
    toggle.type = "button";
    toggle.innerText = filtrosAbertos ? textosAtuais.hideFilters : textosAtuais.filters;
    toggle.onclick = () => {
        filtrosAbertos = !filtrosAbertos;
        renderizarMenu();
    };

    const summary = document.createElement("span");
    summary.className = "filter-summary";
    summary.innerText = abaMenuAtual === "habilidades"
        ? textosAtuais.activeFilters(filtroNivelAtual, modoLabels[filtroModoAtual] || filtroModoAtual)
        : abaMenuAtual === "trilha"
            ? (filtroModoAtual === "todos" ? filtroNivelAtual : textosAtuais.activeFilters(filtroNivelAtual, modoLabels[filtroModoAtual] || filtroModoAtual))
            : tabs[abaMenuAtual];

    toolbar.appendChild(toggle);
    toolbar.appendChild(summary);
    filtros.appendChild(toolbar);

    filtros.querySelectorAll("[data-menu-tab]").forEach(button => {
        button.onclick = () => {
            abaMenuAtual = button.dataset.menuTab;
            filtrosAbertos = false;
            filtroModoAtual = "todos";
            renderizarMenu();
        };
    });

    if (!filtrosAbertos) return;

    const panel = document.createElement("div");
    panel.className = "filter-panel";

    const grupos = [
        {
            label: textosAtuais.filterLevel,
            className: "level-tabs",
            items: niveisDisponiveis.map(level => ({ key: level, label: level })),
            atual: filtroNivelAtual,
            onClick: key => {
                filtroNivelAtual = key;
                filtroModoAtual = "todos";
                renderizarMenu();
            }
        },
        {
            label: textosAtuais.filterMode,
            className: "mode-tabs",
            items: modosFiltrados.map(mode => ({ key: mode.key, label: modoLabels[mode.key] || mode.label })),
            atual: filtroModoAtual,
            onClick: key => {
                filtroModoAtual = key;
                renderizarMenu();
            }
        }
    ].filter(grupo => ["trilha", "habilidades"].includes(abaMenuAtual) || grupo.className !== "level-tabs");

    grupos.forEach(grupo => {
        const wrapper = document.createElement("div");
        wrapper.className = `filter-group ${grupo.className}`;

        const label = document.createElement("span");
        label.className = "filter-label";
        label.innerText = grupo.label;
        wrapper.appendChild(label);

        grupo.items.forEach(item => {
            const button = document.createElement("button");
            button.className = `filter-tab${item.key === grupo.atual ? " active" : ""}`;
            button.type = "button";
            button.dataset.filter = item.key;
            button.innerText = item.label;
            button.onclick = () => grupo.onClick(item.key);
            wrapper.appendChild(button);
        });

        panel.appendChild(wrapper);
    });

    filtros.appendChild(panel);
}

function entradaCombinaFiltro(entry) {
    return entradaCombinaFiltroCom(entry);
}

function atualizarCabecalhoNivel() {
    const eyebrow = document.querySelector(".eyebrow");
    if (!eyebrow) return;
    const nomes = { en: "English", fr: "Français", es: "Español" };
    const tabs = (textos[idioma] || textos.en).dashboardTabs;
    const detalhe = (abaMenuAtual === "trilha" || abaMenuAtual === "habilidades")
        ? filtroNivelAtual
        : tabs[abaMenuAtual];
    eyebrow.innerText = `${nomes[idioma] || "Homewrks"} · ${detalhe}`;
}

function tiposDaEntradaParaMenu(entry) {
    const nomes = {
        match: "match",
        escrita: "escrita",
        escuta: "escuta",
        multipla: "quiz",
        ditado: "ditado",
        imagem: "imagem",
        ordenar: "ordem",
        banco: "banco",
        classificar: "grupos",
        pronuncia: "fala",
        prova: "prova",
        revisao: "revisão",
        favoritos: "favoritos",
        flashcards: "flashcards",
        audio: "áudio"
    };

    if (entry.mode) return [nomes[entry.mode] || entry.mode];
    if ((entry.level || "A1") === "A1") return ["quiz", "escrita", "match"];
    return ["mix", "escuta", "match"];
}

function totalEstimadoDaEntrada(entry, progress) {
    if (entry?.mode === "revisao") return Math.max(1, coletarErrosDoIdioma(idioma).length);
    if (entry?.mode === "memoria") return contarItensMemoria(idioma);
    if (entry?.mode === "favoritos") return contarAtividadesFavoritos(idioma);
    if (entry?.mode === "audio") return gerarBibliotecaAudio(idioma).length;

    const valores = [entry.question_count, progress?.total]
        .map(value => Number(value || 0))
        .filter(value => Number.isFinite(value) && value > 0);
    return valores.length ? Math.max(...valores) : 0;
}

function cardBasicoDoMenu(entry) {
    const progress = progressoDaEntrada(entry);
    const unlock = estadoDesbloqueio(entry);
    const total = totalEstimadoDaEntrada(entry, progress);
    const answered = progress?.completed ? total : Math.min(progress?.answered_count || 0, total);
    const percent = total ? Math.round((answered / total) * 100) : 0;

    return {
        entry,
        total,
        tipos: tiposDaEntradaParaMenu(entry),
        progress,
        unlock,
        percent,
        answered
    };
}

function renderizarMenu() {
    const lista = garantirListaAtividades();
    if (!lista) return;

    atualizarCabecalhoNivel();
    renderizarFerramentasTopo();
    lista.innerHTML = "";
    const fragment = document.createDocumentFragment();
    const entradas = entradasDoIdioma();

    if (!entradas.length) {
        const aviso = document.createElement("p");
        aviso.className = "menu-empty";
        aviso.innerText = "As atividades não foram carregadas. Atualize a página ou confira se todos os scripts foram publicados.";
        lista.appendChild(aviso);
        return;
    }

    const cards = entradas.map(cardBasicoDoMenu);

    renderizarFiltrosMenu(cards);
    let cardsFiltrados = cards.filter(card => entradaCombinaFiltro(card.entry));
    if (!cardsFiltrados.length && filtroModoAtual !== "todos") {
        filtroModoAtual = "todos";
        cardsFiltrados = cards.filter(card => entradaCombinaFiltro(card.entry));
        renderizarFiltrosMenu(cards);
    }

    if (!cardsFiltrados.length) {
        const aviso = document.createElement("p");
        aviso.className = "menu-empty";
        aviso.innerText = (textos[idioma] || textos.en).filterEmpty;
        lista.appendChild(aviso);
        return;
    }

    const textosAtuais = textos[idioma] || textos.en;
    const section = document.createElement("div");
    section.className = "activity-section-head";
    section.innerHTML = `
        <div>
            <strong>${textosAtuais.sectionTitles[abaMenuAtual]}</strong>
            <span>${textosAtuais.sectionDescriptions[abaMenuAtual]}</span>
        </div>
        <em>${cardsFiltrados.length}</em>
    `;
    fragment.appendChild(section);

    cardsFiltrados.forEach((card, index) => {
        const { entry, total, tipos, percent, answered, unlock } = card;
        const level = entry.level || "A1";
        const title = String(entry.title || "").replace(new RegExp(`^${level}\\s*·\\s*`), "");
        const tipoChips = tipos.length
            ? tipos.map(tipo => `<em>${tipo}</em>`).join("")
            : `<em>${entry.mode || "mix"}</em>`;
        const lockChip = unlock.locked ? `<em class="lock-chip">${(textos[idioma] || textos.en).lockedShort}</em>` : "";
        const unlockCta = unlock.locked ? `<span class="unlock-challenge-cta">${textosAtuais.unlockChallenge}</span>` : "";
        const description = unlock.locked ? unlock.message : entry.description;
        const button = document.createElement("button");
        button.className = ["activity-card", entry.focused ? "is-focused" : "", entry.mode ? `is-mode-${entry.mode}` : "", unlock.locked ? "is-locked" : ""].filter(Boolean).join(" ");
        button.type = "button";
        button.dataset.level = level;
        if (entry.mode) button.dataset.mode = entry.mode;
        button.setAttribute("aria-disabled", "false");
        if (unlock.locked) button.title = textosAtuais.unlockChallenge;
        button.onclick = event => {
            if (unlock.locked) {
                iniciarDesafioDesbloqueio(entry);
                return;
            }
            const reviewChip = event.target.closest("[data-review-index]");
            iniciar(entry.key, reviewChip ? Number(reviewChip.dataset.reviewIndex) : 0);
        };
        button.innerHTML = `
            <span class="activity-index">${level}</span>
            <span class="activity-copy">
                <strong>${title}</strong>
                <small class="${unlock.locked ? "activity-lock-note" : ""}">${escaparHtml(description)}</small>
                ${unlockCta}
            </span>
            <span class="activity-tags">${lockChip}${tipoChips}<em>${total} itens</em></span>
            <span class="activity-progress" aria-label="${percent}% complete"><span style="width:${percent}%"></span></span>
            <span class="activity-progress-label"><strong>${percent}%</strong><em>${answered}/${total}</em></span>
        `;
        fragment.appendChild(button);
    });

    lista.appendChild(fragment);
}

function tiposDaAtividade(questoes) {
    const nomes = {
        multipla: "quiz",
        escrita: "escrita",
        arrastar: "toque",
        banco: "banco",
        ordenar: "ordem",
        pares: "match",
        classificar: "grupos",
        pronuncia: "fala",
        flashcard: "flashcards",
        audioBiblioteca: "áudio"
    };
    const tipos = [...new Set(questoes.map(q => {
        if (q.audio || q.fraseAudio) return "escuta";
        return nomes[q.tipo || "multipla"] || "quiz";
    }))];
    return tipos.slice(0, 3);
}

function hashTexto(texto) {
    return String(texto || "").split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
}

function questaoMultiplaParaDesafio(q, index) {
    const tipo = q.tipo || "multipla";
    if (!["multipla", "arrastar"].includes(tipo)) return null;
    if (!Array.isArray(q.opcoes) || !Number.isInteger(q.correta) || q.correta < 0 || q.correta >= q.opcoes.length) return null;
    const desafio = {
        ...q,
        id: `unlock-${index + 1}-${q.id || "question"}`,
        tipo: "multipla",
        dica: ""
    };
    delete desafio.audio;
    delete desafio.fraseAudio;
    return desafio;
}

function gerarDesafioFallback(entry) {
    const dados = bancoFocado()[idioma] || bancoFocado().en;
    const level = entry.level || "A1";
    const nivel = dados.levels[level] || dados.levels.A1;
    const inicio = hashTexto(entry.key) % Math.max(1, nivel.pares.length);
    const alvos = nivel.pares.map(([, alvo]) => alvo);

    return selecionarCircular(nivel.pares, inicio, 3).map(([pt, alvo], index) => {
        const opcoes = criarOpcoes(alvo, alvos, inicio + index);
        return {
            id: `unlock-fallback-${entry.key}-${index + 1}`,
            tipo: "multipla",
            pergunta: dados.labels.choicePrompt(pt),
            opcoes,
            correta: opcoes.findIndex(opcao => normalizar(opcao) === normalizar(alvo)),
            explicacao: dados.labels.choiceHint(alvo)
        };
    });
}

function gerarDesafioDesbloqueio(entry) {
    let perguntas = [];
    try {
        const questoes = prepararAtividades(entry.loader().atividades || [], entry);
        perguntas = questoes.map(questaoMultiplaParaDesafio).filter(Boolean);
    } catch (error) {
        console.warn(error.message);
    }

    if (perguntas.length < 3) {
        perguntas = [...perguntas, ...gerarDesafioFallback(entry)];
    }

    return embaralhar(perguntas).slice(0, 3).map((questao, index) => ({
        ...questao,
        id: `unlock-${entry.key}-${index + 1}`
    }));
}

async function salvarDesbloqueioManual(entry) {
    const level = entry.level || "A1";
    const activityKey = chaveDeProgresso(idioma, level, entry.key);
    const anterior = progressoPorReferencia(idioma, level, entry.key);
    const marcador = {
        unlock_override: true,
        unlocked_at: Date.now(),
        correct: 3,
        total: 3
    };
    const wrongItems = [
        ...(anterior?.wrong_items || []).filter(item => !itemDeDesbloqueio(item)),
        marcador
    ];
    const payload = {
        activity_key: activityKey,
        language: idioma,
        level,
        activity_title: entry.title || "Practice",
        current_index: anterior?.current_index || 0,
        answered_count: anterior?.answered_count || 0,
        correct: Math.max(anterior?.correct || 0, 3),
        total: Math.max(anterior?.total || entry.question_count || 3, 3),
        completed: false,
        wrong_items: wrongItems
    };

    progressoPorAtividade[activityKey] = normalizarProgresso({
        ...payload,
        completed: 0,
        wrong_items: JSON.stringify(wrongItems)
    });

    try {
        await HomewrksAPI.saveProgress(payload);
    } catch (error) {
        console.warn(error.message);
    }
}

function iniciarDesafioDesbloqueio(entry) {
    const textosAtuais = textos[idioma] || textos.en;
    const perguntas = gerarDesafioDesbloqueio(entry);
    if (perguntas.length < 3) {
        mostrarAviso(textosAtuais.filterEmpty);
        return;
    }

    desbloqueioAlvo = entry;
    atividadeAtual = `unlock:${entry.key}`;
    atividadeEntry = entry;
    atividadeMeta = {
        titulo: textosAtuais.unlockChallengeTitle(entry.title || "Practice"),
        nivel: entry.level || "A1",
        modoDesbloqueio: true
    };
    atual = perguntas;
    progressoAtual = null;
    maiorQuestaoRespondida = 0;
    questoesErradas = new Map();
    indice = 0;
    acertos = 0;
    streak = 0;
    dicasUsadas = 0;
    puloLiberado = false;
    selecionado = null;
    respondida = false;

    menuEl.style.display = "none";
    quizEl.style.display = "block";
    tituloAtividadeEl.innerText = atividadeMeta.titulo;
    restartBtn.style.display = "none";

    carregar();
    mostrarAviso(textosAtuais.unlockChallengeIntro(entry.title || "Practice"));
}

async function iniciar(tipo, startIndex = 0) {
    idioma = detectarIdioma();
    desbloqueioAlvo = null;
    atividadeAtual = tipo;
    atividadeEntry = getActivityEntry(tipo);

    if (!atividadeEntry) {
        mostrarAviso("Atividade não encontrada.");
        return;
    }

    const unlock = estadoDesbloqueio(atividadeEntry);
    if (unlock.locked) {
        atividadeAtual = null;
        atividadeEntry = null;
        mostrarAviso(unlock.message);
        return;
    }

    try {
        atividadeMeta = atividadeEntry.loader();
    } catch (error) {
        console.error(error);
        mostrarAviso("Não foi possível carregar esta atividade.");
        return;
    }

    atividadeMeta = {
        titulo: atividadeEntry.title,
        nivel: atividadeEntry.level || "A1",
        modoProva: atividadeEntry.mode === "prova",
        autoStudy: ["flashcards", "audio"].includes(atividadeEntry.mode),
        ...atividadeMeta
    };
    atual = prepararAtividades(atividadeMeta.atividades || [], atividadeEntry);

    if (!atual.length) {
        mostrarAviso("Esta atividade ainda não tem perguntas.");
        return;
    }

    menuEl.style.display = "none";
    quizEl.style.display = "block";

    progressoAtual = progressoDaEntrada(atividadeEntry);
    maiorQuestaoRespondida = Math.min(progressoAtual?.answered_count || 0, atual.length);
    questoesErradas = new Map((progressoAtual?.wrong_items || []).filter(item => !itemDeDesbloqueio(item)).map(item => [Number(item.index), item]));

    indice = Math.max(0, Math.min(Number(startIndex) || 0, atual.length - 1));
    acertos = 0;
    streak = 0;
    dicasUsadas = 0;
    puloLiberado = false;
    selecionado = null;
    respondida = false;

    tituloAtividadeEl.innerText = atividadeMeta.titulo || "Practice";
    restartBtn.style.display = "none";
    mostrarAviso(textos[idioma].loading);

    carregar();
}

function chaveAtividade() {
    return `${idioma}:${atividadeMeta?.nivel || "A1"}:${atividadeAtual}`;
}

function garantirBotaoPulo() {
    if (skipBtn) return skipBtn;

    const nav = document.querySelector(".nav-buttons");
    if (!nav) return null;

    skipBtn = document.createElement("button");
    skipBtn.id = "skipBtn";
    skipBtn.type = "button";
    skipBtn.className = "skip-block-button";
    skipBtn.onclick = pularParaProximoBloco;
    skipBtn.style.display = "none";

    nav.insertBefore(skipBtn, nextBtn || null);
    return skipBtn;
}

function minimoParaPular() {
    return Math.max(1, Math.ceil((atual.length || 1) * 0.5));
}

function atualizarBotaoPulo() {
    const button = garantirBotaoPulo();
    if (!button) return;

    const minimo = minimoParaPular();
    const textosAtuais = textos[idioma] || textos.en;
    const progresso = progressoDaEntrada(atividadeEntry);
    puloLiberado = Boolean(
        atividadeEntry &&
        !atividadeMeta?.autoStudy &&
        !atividadeMeta?.modoProva &&
        !atividadeMeta?.modoDesbloqueio &&
        !["revisao", "memoria", "favoritos"].includes(atividadeEntry?.mode) &&
        !progresso?.completed &&
        streak >= minimo
    );

    button.innerText = textosAtuais.skipBlock;
    button.title = textosAtuais.skipUnlocked(streak, minimo);
    button.style.display = puloLiberado ? "" : "none";
}

function mesmoBlocoDeProgresso(entry, referencia) {
    return entry?.key === referencia?.key && (entry?.level || "A1") === (referencia?.level || "A1");
}

function encontrarProximoBloco() {
    if (!atividadeEntry) return null;

    const entradas = entradasDoIdioma().filter(entry => !entradaSempreDisponivel(entry));
    const dependenteDireto = entradas.find(entry => {
        const prerequisito = prerequisitoDaEntrada(entry, idioma);
        return prerequisito?.key === atividadeEntry.key && (prerequisito.level || "A1") === (atividadeEntry.level || "A1");
    });
    if (dependenteDireto) return dependenteDireto;

    const indiceAtual = entradas.findIndex(entry => mesmoBlocoDeProgresso(entry, atividadeEntry));
    if (indiceAtual < 0) return null;

    return entradas.slice(indiceAtual + 1).find(entry => (entry.level || "A1") === (atividadeEntry.level || "A1"))
        || entradas[indiceAtual + 1]
        || null;
}

async function pularParaProximoBloco() {
    const textosAtuais = textos[idioma] || textos.en;
    if (!puloLiberado) {
        mostrarAviso(textosAtuais.skipUnlocked(streak, minimoParaPular()));
        return;
    }

    const proximo = encontrarProximoBloco();
    await salvarProgresso(true);
    mostrarMensagemTopo(textosAtuais.skipDone);

    if (proximo) {
        iniciar(proximo.key, 0);
        return;
    }

    mostrarAviso(textosAtuais.noNextBlock);
    voltarMenu();
}

function carregar() {
    feedbackEl.innerHTML = "";
    feedbackEl.className = "";
    mediaBox.innerHTML = "";
    selecionado = null;
    dragResposta = null;
    bancoResposta = null;
    ordemResposta = [];
    paresResposta = {};
    paresFila = [];
    paresVisiveis = [];
    parSelecionado = null;
    classificarSelecionado = null;
    classificarResposta = {};
    pronunciaResposta = null;
    feedbackPronunciaAtual = null;
    resetarGravacaoPronuncia();
    respondida = false;
    nextBtn.style.display = "none";
    atualizarBotaoPulo();
    checkBtn.disabled = false;
    checkBtn.style.display = "";
    opcoesEl.innerHTML = "";
    perguntaEl.classList.remove("question-resolved");

    const q = atual[indice];
    preencherTextoAssistido(perguntaEl, q.pergunta || "", { plain: true });
    contadorEl.innerText = textos[idioma].count(indice + 1, atual.length);
    placarEl.innerText = textos[idioma].score(acertos, streak);
    if (hintBtn) {
        hintBtn.disabled = atividadeMeta?.modoProva || !q.dica;
        hintBtn.innerText = atividadeMeta?.modoProva ? textos[idioma].examHint : textos[idioma].hint;
    }

    renderMedia(q);

    if (q.tipo === "flashcard") renderFlashcard(q);
    else if (q.tipo === "audioBiblioteca") renderAudioBiblioteca(q);
    else if (q.tipo === "escrita") renderEscrita(q);
    else if (q.tipo === "arrastar") renderArrastar(q);
    else if (q.tipo === "banco") renderBanco(q);
    else if (q.tipo === "ordenar") renderOrdenar(q);
    else if (q.tipo === "pares") renderPares(q);
    else if (q.tipo === "classificar") renderClassificar(q);
    else if (q.tipo === "pronuncia") renderPronuncia(q);
    else renderMultipla(q);

    atualizarBarra();
    if (!atividadeMeta?.modoDesbloqueio) salvarProgresso(false);
}

function renderMedia(q) {
    if (q.tipo === "flashcard") return;

    const imagem = normalizarImagem(q.imagem);
    if (imagem) {
        const figure = document.createElement("figure");
        figure.className = "activity-media";

        const img = document.createElement("img");
        img.className = "activity-image";
        img.src = imagem.src;
        img.alt = imagem.alt || "";
        img.loading = "lazy";
        figure.appendChild(img);

        if (imagem.legenda) {
            const caption = document.createElement("figcaption");
            caption.innerText = imagem.legenda;
            figure.appendChild(caption);
        }

        mediaBox.appendChild(figure);
    }

    const audioText = q.audio || q.fraseAudio;
    if (!audioText) return;
    if (!audioAntesDaResposta(q)) return;

    const button = document.createElement("button");
    button.className = "audio-button";
    button.type = "button";
    button.innerText = textos[idioma].audio;
    button.onclick = () => falar(audioText);
    mediaBox.appendChild(button);
}

function audioAntesDaResposta(q) {
    if (!q?.audio && !q?.fraseAudio) return false;
    if (atividadeMeta?.autoStudy) return true;
    if (["audioBiblioteca", "pronuncia"].includes(q.tipo)) return true;
    if (["escuta", "ditado"].includes(atividadeEntry?.mode)) return true;

    const contexto = `${q.id || ""} ${q.pergunta || ""}`.toLowerCase();
    return /listen|dictation|ditado|dictée|dictado|écoutez|escucha|ouça|pronunciation|prononciation|pronunciación/.test(contexto);
}

function normalizarImagem(imagem) {
    if (!imagem) return null;
    if (typeof imagem === "string") return { src: imagem, alt: "" };
    if (!imagem.src) return null;
    return {
        src: imagem.src,
        alt: imagem.alt || imagem.legenda || "",
        legenda: imagem.legenda || ""
    };
}

function perfisDeVoz(lang = idioma) {
    return {
        en: [
            { key: "us", lang: "en-US", hints: ["Samantha", "Google US English", "Microsoft Aria", "United States"] },
            { key: "uk", lang: "en-GB", hints: ["Daniel", "Serena", "Google UK English", "Microsoft Ryan", "United Kingdom"] }
        ],
        fr: [
            { key: "fr", lang: "fr-FR", hints: ["Thomas", "Amelie", "Audrey", "Google français", "France"] }
        ],
        es: [
            { key: "latam", lang: "es-MX", hints: ["Paulina", "Google español de Estados Unidos", "Latin", "Mexico", "México"] },
            { key: "spain", lang: "es-ES", hints: ["Monica", "Jorge", "Google español", "España", "Spain"] }
        ]
    }[lang] || [];
}

function perfilVozAtual(lang = idioma, variante = varianteVoz) {
    const perfis = perfisDeVoz(lang);
    if (!perfis.length) return { key: "", lang: lang === "fr" ? "fr-FR" : lang === "es" ? "es-ES" : "en-US", hints: [] };
    return perfis.find(perfil => perfil.key === variante) || perfis[0];
}

function taxaFala(mode = velocidadeAudio) {
    return ({ slow: 0.72, normal: 0.9, fast: 1.08 })[mode] || 0.9;
}

function escolherVoz(perfil) {
    if (!("speechSynthesis" in window)) return null;
    const vozes = window.speechSynthesis.getVoices?.() || [];
    if (!vozes.length) return null;
    const exata = vozes.find(voz => voz.lang?.toLowerCase() === perfil.lang.toLowerCase() && perfil.hints.some(hint => voz.name.includes(hint)));
    if (exata) return exata;
    return vozes.find(voz => voz.lang?.toLowerCase() === perfil.lang.toLowerCase())
        || vozes.find(voz => voz.lang?.toLowerCase().startsWith(perfil.lang.slice(0, 2).toLowerCase()))
        || null;
}

function salvarPreferenciaAudio(tipo, valor) {
    if (tipo === "voice") varianteVoz = valor;
    if (tipo === "speed") velocidadeAudio = valor;
    try {
        if (tipo === "voice") localStorage.setItem("homewrks_voice_variant", valor);
        if (tipo === "speed") localStorage.setItem("homewrks_speech_rate", valor);
    } catch (error) {
        // Preferências continuam válidas só nesta sessão se o armazenamento falhar.
    }
}

function falar(texto, opcoes = {}) {
    if (!("speechSynthesis" in window)) return;
    const utterance = new SpeechSynthesisUtterance(texto);
    const perfil = perfilVozAtual(idioma, opcoes.voiceVariant || varianteVoz);
    utterance.lang = perfil.lang;
    utterance.rate = typeof opcoes.rate === "number" ? opcoes.rate : taxaFala(opcoes.rateMode || velocidadeAudio);
    const voz = escolherVoz(perfil);
    if (voz) utterance.voice = voz;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
}

function textoAssistido(texto, opcoes = {}) {
    if (opcoes.plain) return document.createTextNode(texto);

    const modoProva = Boolean(atividadeMeta?.modoProva);
    const permiteTraducao = opcoes.allowTranslation !== false && !opcoes.audioOnly && !modoProva;
    const info = permiteTraducao
        ? (opcoes.translation ? { texto: opcoes.translation, exata: true } : obterTraducaoAlvo(texto))
        : null;

    if (!opcoes.force && !info) return document.createTextNode(texto);

    const wrapper = document.createElement("span");
    wrapper.className = `language-assist${opcoes.compact ? " compact" : ""}`;
    if (opcoes.showTranslation) wrapper.classList.add("show-translation");
    wrapper.dataset.targetText = texto;

    const phrase = document.createElement("span");
    phrase.className = "assist-phrase";
    texto.split(/(\s+)/).forEach(parte => {
        if (!parte.trim()) {
            phrase.appendChild(document.createTextNode(parte));
            return;
        }

        const traducao = permiteTraducao && opcoes.wordTranslation !== false ? traduzirPalavraAlvo(parte) : "";
        if (!traducao) {
            phrase.appendChild(document.createTextNode(parte));
            return;
        }

        const word = document.createElement("span");
        word.className = "assist-word";
        word.dataset.translation = traducao;
        word.innerText = parte;
        word.title = traducao;
        word.onclick = event => {
            event.preventDefault();
            event.stopPropagation();
            word.classList.toggle("show-word");
        };
        phrase.appendChild(word);
    });
    wrapper.appendChild(phrase);

    const actions = document.createElement("span");
    actions.className = "assist-actions";

    if (opcoes.audio !== false) {
        actions.appendChild(criarAcaoAssistida("🔊", event => {
            event.preventDefault();
            event.stopPropagation();
            falar(texto);
        }, "Reproduzir"));
    }

    if (info?.texto && opcoes.favorite !== false && permiteTraducao) {
        const key = chaveFavorito(texto);
        actions.appendChild(criarAcaoAssistida(favoritosPorChave.has(key) ? "★" : "☆", event => {
            event.preventDefault();
            event.stopPropagation();
            alternarFavorito(texto, info, event.currentTarget);
        }, favoritosPorChave.has(key) ? (textos[idioma] || textos.en).unfavorite : (textos[idioma] || textos.en).favorite));
    }

    if (info?.texto && permiteTraducao) {
        actions.appendChild(criarAcaoAssistida("Ver", event => {
            event.preventDefault();
            event.stopPropagation();
            wrapper.classList.toggle("show-translation");
        }));
    }

    if (actions.children.length) wrapper.appendChild(actions);

    if (info?.texto && permiteTraducao) {
        const translation = document.createElement("span");
        translation.className = "assist-translation";
        translation.innerText = info.texto;
        wrapper.appendChild(translation);
    }

    return wrapper;
}

function criarAcaoAssistida(label, handler, title = "") {
    const action = document.createElement("span");
    action.className = "assist-action";
    action.role = "button";
    action.tabIndex = 0;
    action.innerText = label;
    if (title) {
        action.setAttribute("aria-label", title);
    }
    action.onclick = handler;
    action.onkeydown = event => {
        if (event.key !== "Enter" && event.key !== " ") return;
        handler(event);
    };
    return action;
}

function chaveFavorito(texto) {
    return `${idioma}:${normalizar(texto)}`;
}

async function alternarFavorito(texto, info, action) {
    const textosAtuais = textos[idioma] || textos.en;
    const favorite_key = chaveFavorito(texto);
    const existe = favoritosPorChave.has(favorite_key);

    try {
        if (existe) {
            await HomewrksAPI.deleteFavorite(favorite_key);
            favoritosPorChave.delete(favorite_key);
            if (action) {
                action.innerText = "☆";
                action.setAttribute("aria-label", textosAtuais.favorite);
            }
            mostrarMensagemTopo(textosAtuais.favoriteRemoved);
        } else {
            const item = {
                favorite_key,
                language: idioma,
                level: atividadeMeta?.nivel || filtroNivelAtual || "A1",
                source_text: info?.texto || "",
                target_text: texto,
                kind: texto.trim().split(/\s+/).length > 1 ? "phrase" : "word",
                note: atividadeMeta?.titulo || "",
                created_at: Date.now()
            };
            await HomewrksAPI.saveFavorite(item);
            favoritosPorChave.set(favorite_key, item);
            if (action) {
                action.innerText = "★";
                action.setAttribute("aria-label", textosAtuais.unfavorite);
            }
            mostrarMensagemTopo(textosAtuais.favoriteSaved);
        }
    } catch (error) {
        mostrarMensagemTopo(error.message || "Não foi possível atualizar favoritos.");
    }
}

function preencherTextoAssistido(elemento, texto, opcoes = {}) {
    elemento.innerHTML = "";
    elemento.appendChild(textoAssistido(texto, opcoes));
}

function renderFlashcard(q) {
    checkBtn.style.display = "none";
    nextBtn.style.display = "block";
    respondida = true;

    const textosAtuais = textos[idioma] || textos.en;
    const wrapper = document.createElement("div");
    wrapper.className = "flashcard-study";
    wrapper.dataset.flipped = "false";

    const card = document.createElement("button");
    card.type = "button";
    card.className = "flashcard-face";

    const imagem = normalizarImagem(q.imagem);
    if (imagem) {
        const visual = document.createElement("span");
        visual.className = "flashcard-visual";
        const img = document.createElement("img");
        img.src = imagem.src;
        img.alt = imagem.alt || q.pt || "";
        img.loading = "lazy";
        visual.appendChild(img);
        card.appendChild(visual);
    }

    const meta = document.createElement("small");
    meta.className = "flashcard-meta";
    meta.innerText = q.tema || q.classe || "";

    const front = document.createElement("span");
    front.className = "flashcard-front";
    front.innerText = q.pt || q.pergunta || "";

    const back = document.createElement("span");
    back.className = "flashcard-back";
    back.appendChild(textoAssistido(q.target || q.audio || "", {
        force: true,
        translation: q.pt || "",
        favorite: !q.bloqueiaFavorito
    }));
    if (q.significado) {
        const meaning = document.createElement("em");
        meaning.className = "flashcard-meaning";
        meaning.innerText = q.significado;
        back.appendChild(meaning);
    }

    card.appendChild(meta);
    card.appendChild(front);
    card.appendChild(back);
    card.onclick = () => {
        wrapper.dataset.flipped = wrapper.dataset.flipped === "true" ? "false" : "true";
    };

    const controls = document.createElement("div");
    controls.className = "flashcard-controls";

    const flip = document.createElement("button");
    flip.type = "button";
    flip.innerText = textosAtuais.flip;
    flip.onclick = () => card.click();

    const audio = document.createElement("button");
    audio.type = "button";
    audio.innerText = "🔊";
    audio.setAttribute("aria-label", "Reproduzir");
    audio.onclick = () => falar(q.target || q.audio || "");

    controls.appendChild(flip);
    controls.appendChild(audio);
    wrapper.appendChild(card);
    wrapper.appendChild(controls);
    opcoesEl.appendChild(wrapper);
}

function renderAudioBiblioteca(q) {
    checkBtn.style.display = "none";
    nextBtn.style.display = "block";
    respondida = true;

    const textosAtuais = textos[idioma] || textos.en;
    const wrapper = document.createElement("div");
    wrapper.className = "audio-library-card";
    wrapper.innerHTML = `
        <span>${escaparHtml(q.tema || textosAtuais.audioLibrary)}</span>
        <strong>${escaparHtml(q.target)}</strong>
        <small>${escaparHtml(q.pt || "")}</small>
        <p>${escaparHtml(textosAtuais.listenRepeat)}</p>
    `;

    const controls = document.createElement("div");
    controls.className = "flashcard-controls";

    const listen = document.createElement("button");
    listen.type = "button";
    listen.innerText = "🔊";
    listen.setAttribute("aria-label", "Reproduzir");
    listen.onclick = () => falar(q.target);

    const speedControls = document.createElement("div");
    speedControls.className = "audio-choice-row";
    ["slow", "normal", "fast"].forEach(speed => {
        const button = document.createElement("button");
        button.type = "button";
        button.innerText = textosAtuais.speedLabels[speed];
        button.className = velocidadeAudio === speed ? "active" : "";
        button.onclick = () => {
            salvarPreferenciaAudio("speed", speed);
            falar(q.target, { rateMode: speed });
            renderizarFerramentasTopo();
        };
        speedControls.appendChild(button);
    });

    const voiceControls = document.createElement("div");
    voiceControls.className = "audio-choice-row";
    perfisDeVoz(idioma).forEach(perfil => {
        const button = document.createElement("button");
        button.type = "button";
        button.innerText = textosAtuais.voiceProfiles[perfil.key] || perfil.key;
        button.className = perfilVozAtual(idioma).key === perfil.key ? "active" : "";
        button.onclick = () => {
            salvarPreferenciaAudio("voice", perfil.key);
            falar(q.target, { voiceVariant: perfil.key });
            renderizarFerramentasTopo();
        };
        voiceControls.appendChild(button);
    });

    const favorite = document.createElement("button");
    favorite.type = "button";
    const key = chaveFavorito(q.target);
    favorite.innerText = favoritosPorChave.has(key) ? "★" : "☆";
    favorite.setAttribute("aria-label", favoritosPorChave.has(key) ? textosAtuais.unfavorite : textosAtuais.favorite);
    favorite.onclick = () => alternarFavorito(q.target, { texto: q.pt }, favorite);

    controls.appendChild(listen);
    controls.appendChild(favorite);
    wrapper.appendChild(controls);
    wrapper.appendChild(speedControls);
    wrapper.appendChild(voiceControls);
    opcoesEl.appendChild(wrapper);
}

function obterTraducaoAlvo(texto) {
    const valor = String(texto || "").trim();
    if (!valor) return null;

    const normalizado = normalizar(valor);
    const entradas = obterEntradasDicionario();
    const exata = entradas.find(entry => normalizar(entry.target) === normalizado);
    if (exata) return { texto: exata.pt, exata: true };

    const traducao = traduzirTextoLocal(valor, "target-pt");
    if (normalizar(traducao.texto) === normalizado) return null;
    return traducao;
}

function traduzirPalavraAlvo(texto) {
    const limpo = limparToken(texto);
    if (!limpo) return "";
    const chave = normalizar(limpo);
    const entrada = obterEntradasDicionario().find(item => item.kind === "word" && normalizar(item.target) === chave);
    return entrada?.pt || "";
}

function renderMultipla(q) {
    q.opcoes.forEach((op, i) => {
        const div = document.createElement("button");
        div.classList.add("opcao");
        div.type = "button";
        div.dataset.value = op;
        preencherTextoAssistido(div, op, { force: true, audioOnly: true });

        div.onclick = () => {
            if (respondida) return;
            document.querySelectorAll(".opcao").forEach(o => o.classList.remove("selecionado"));
            div.classList.add("selecionado");
            selecionado = i;
        };

        opcoesEl.appendChild(div);
    });
}

function renderEscrita(q) {
    const label = document.createElement("label");
    label.className = "writing-card";
    label.innerHTML = `<span>${q.instrucao || "Write the answer"}</span>`;

    const input = document.createElement("input");
    input.id = "respostaEscrita";
    input.type = "text";
    input.autocomplete = "off";
    input.placeholder = q.placeholder || "...";
    input.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            event.preventDefault();
            respondida ? proxima() : checkBtn.click();
        }
    });
    label.appendChild(input);
    opcoesEl.appendChild(label);
    input.focus();
}

function renderPronuncia(q) {
    const wrapper = document.createElement("div");
    wrapper.className = "pronunciation-card";

    const target = document.createElement("div");
    target.className = "pronunciation-target";
    preencherTextoAssistido(target, q.texto || q.audio || q.resposta || "", { force: true, audioOnly: true });

    const result = document.createElement("div");
    result.className = "pronunciation-result";
    result.id = "pronunciationResult";
    result.innerText = textos[idioma].micStart;

    const controls = document.createElement("div");
    controls.className = "pronunciation-controls";

    const speak = document.createElement("button");
    speak.type = "button";
    speak.className = "pronunciation-button";
    speak.innerText = textos[idioma].say;
    speak.onclick = iniciarReconhecimentoPronuncia;

    const playback = document.createElement("button");
    playback.type = "button";
    playback.id = "pronunciationPlayback";
    playback.className = "pronunciation-playback";
    playback.innerText = textos[idioma].playRecording;
    playback.hidden = true;
    playback.onclick = () => {
        if (!audioPronunciaUrl) return;
        new Audio(audioPronunciaUrl).play();
    };

    const fallback = document.createElement("input");
    fallback.id = "pronunciationFallback";
    fallback.type = "text";
    fallback.autocomplete = "off";
    fallback.placeholder = q.placeholder || textos[idioma].say;
    fallback.addEventListener("input", () => {
        pronunciaResposta = fallback.value;
        result.innerText = textos[idioma].heard(pronunciaResposta);
    });

    controls.appendChild(speak);
    controls.appendChild(playback);
    controls.appendChild(fallback);
    wrapper.appendChild(target);
    wrapper.appendChild(controls);
    wrapper.appendChild(result);
    opcoesEl.appendChild(wrapper);
}

function resetarGravacaoPronuncia() {
    pararGravacaoPronuncia();
    if (audioPronunciaUrl) URL.revokeObjectURL(audioPronunciaUrl);
    audioPronunciaUrl = "";
    partesAudioPronuncia = [];
    inicioPronuncia = 0;
    fimPronuncia = 0;
}

async function iniciarGravacaoPronuncia() {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") return;
    try {
        partesAudioPronuncia = [];
        streamPronuncia = await navigator.mediaDevices.getUserMedia({ audio: true });
        gravadorPronuncia = new MediaRecorder(streamPronuncia);
        gravadorPronuncia.ondataavailable = event => {
            if (event.data?.size) partesAudioPronuncia.push(event.data);
        };
        gravadorPronuncia.onstop = () => {
            streamPronuncia?.getTracks().forEach(track => track.stop());
            streamPronuncia = null;
            if (!partesAudioPronuncia.length) return;
            if (audioPronunciaUrl) URL.revokeObjectURL(audioPronunciaUrl);
            audioPronunciaUrl = URL.createObjectURL(new Blob(partesAudioPronuncia, { type: gravadorPronuncia.mimeType || "audio/webm" }));
            const playback = document.getElementById("pronunciationPlayback");
            if (playback) playback.hidden = false;
        };
        gravadorPronuncia.start();
    } catch (error) {
        mostrarAviso((textos[idioma] || textos.en).recordingUnavailable);
    }
}

function pararGravacaoPronuncia() {
    if (gravadorPronuncia && gravadorPronuncia.state !== "inactive") {
        try {
            gravadorPronuncia.stop();
        } catch (error) {
            // A gravação pode já ter sido encerrada pelo navegador.
        }
    }
    streamPronuncia?.getTracks().forEach(track => track.stop());
    streamPronuncia = null;
}

async function iniciarReconhecimentoPronuncia() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const result = document.getElementById("pronunciationResult");
    if (!SpeechRecognition) {
        mostrarAviso(textos[idioma].micUnsupported);
        return;
    }

    if (reconhecimentoAtual) reconhecimentoAtual.abort();
    resetarGravacaoPronuncia();
    inicioPronuncia = Date.now();
    fimPronuncia = 0;
    await iniciarGravacaoPronuncia();
    reconhecimentoAtual = new SpeechRecognition();
    reconhecimentoAtual.lang = idioma === "fr" ? "fr-FR" : idioma === "es" ? "es-ES" : "en-US";
    reconhecimentoAtual.interimResults = false;
    reconhecimentoAtual.maxAlternatives = 1;

    if (result) result.innerText = textos[idioma].micStart;

    reconhecimentoAtual.onresult = event => {
        pronunciaResposta = event.results?.[0]?.[0]?.transcript || "";
        fimPronuncia = Date.now();
        if (result) result.innerText = textos[idioma].heard(pronunciaResposta);
        const fallback = document.getElementById("pronunciationFallback");
        if (fallback) fallback.value = pronunciaResposta;
    };
    reconhecimentoAtual.onend = () => {
        fimPronuncia = fimPronuncia || Date.now();
        pararGravacaoPronuncia();
    };
    reconhecimentoAtual.onerror = () => {
        fimPronuncia = Date.now();
        pararGravacaoPronuncia();
        mostrarAviso(textos[idioma].micUnsupported);
    };
    reconhecimentoAtual.start();
}

function renderArrastar(q) {
    const area = document.createElement("div");
    area.className = "drag-area";

    const options = document.createElement("div");
    options.className = "drag-options";

    q.opcoes.forEach((op, i) => {
        const item = document.createElement("button");
        item.className = "drag-chip";
        item.type = "button";
        item.draggable = true;
        item.dataset.value = op;
        preencherTextoAssistido(item, op, { force: true, compact: true, audioOnly: true });
        item.dataset.index = i;
        item.addEventListener("dragstart", event => {
            event.dataTransfer.setData("text/plain", String(i));
        });
        item.onclick = () => colocarNaCaixa(i, op);
        options.appendChild(item);
    });

    const drop = document.createElement("div");
    drop.className = "drop-box";
    drop.innerText = q.caixa || "Drop here";
    drop.addEventListener("dragover", event => event.preventDefault());
    drop.addEventListener("drop", event => {
        event.preventDefault();
        const i = Number(event.dataTransfer.getData("text/plain"));
        colocarNaCaixa(i, q.opcoes[i]);
    });

    area.appendChild(options);
    area.appendChild(drop);
    opcoesEl.appendChild(area);
}

function colocarNaCaixa(index, texto) {
    if (respondida) return;
    dragResposta = index;
    document.querySelectorAll(".drag-chip").forEach(chip => chip.classList.toggle("selecionado", Number(chip.dataset.index) === index));
    const drop = document.querySelector(".drop-box");
    preencherTextoAssistido(drop, texto, { force: true, compact: true, audioOnly: true });
    drop.classList.add("selecionado");
}

function renderBanco(q) {
    const wrapper = document.createElement("div");
    wrapper.className = "word-bank-card";

    const sentence = document.createElement("div");
    sentence.className = "bank-sentence";
    const partes = q.frase || ["___"];
    partes.forEach((parte, index) => {
        if (index) sentence.appendChild(document.createTextNode(" "));
        if (parteComLacuna(parte)) {
            const blank = document.createElement("span");
            blank.className = "blank-slot";
            blank.id = "blankSlot";
            blank.innerText = String(parte).replace(/_{2,}/, "___");
            sentence.appendChild(blank);
            return;
        }

        const span = document.createElement("span");
        preencherTextoAssistido(span, parte, { force: true, compact: true, audio: false, allowTranslation: false });
        sentence.appendChild(span);
    });

    const bank = document.createElement("div");
    bank.className = "bank-options";

    q.opcoes.forEach(op => {
        const chip = document.createElement("button");
        chip.className = "bank-chip";
        chip.type = "button";
        chip.dataset.value = op;
        preencherTextoAssistido(chip, op, { force: true, compact: true, audioOnly: true });
        chip.onclick = () => {
            if (respondida) return;
            bancoResposta = op;
            document.querySelectorAll(".bank-chip").forEach(item => item.classList.remove("selecionado"));
            chip.classList.add("selecionado");
            const slot = document.getElementById("blankSlot");
            if (slot) preencherTextoAssistido(slot, op, { force: true, compact: true, audioOnly: true });
        };
        bank.appendChild(chip);
    });

    wrapper.appendChild(sentence);
    wrapper.appendChild(bank);
    opcoesEl.appendChild(wrapper);
}

function renderOrdenar(q) {
    const wrapper = document.createElement("div");
    wrapper.className = "order-card";

    const tray = document.createElement("div");
    tray.className = "order-tray";
    tray.innerText = q.caixa || "Build here";

    const bank = document.createElement("div");
    bank.className = "order-options";

    q.palavras.forEach((palavra, index) => {
        const chip = document.createElement("button");
        chip.className = "order-chip";
        chip.type = "button";
        chip.dataset.value = palavra;
        preencherTextoAssistido(chip, palavra, { force: true, compact: true, audioOnly: true });
        chip.dataset.index = index;
        chip.onclick = () => {
            if (respondida || chip.disabled) return;
            chip.disabled = true;
            ordemResposta.push({ palavra, index });
            atualizarOrdem(tray);
        };
        bank.appendChild(chip);
    });

    wrapper.appendChild(tray);
    wrapper.appendChild(bank);
    opcoesEl.appendChild(wrapper);
}

function atualizarOrdem(tray) {
    tray.innerHTML = "";
    if (!ordemResposta.length) {
        tray.innerText = "Build here";
        return;
    }

    ordemResposta.forEach((item, posicao) => {
        const chip = document.createElement("button");
        chip.className = "order-answer-chip";
        chip.type = "button";
        chip.dataset.value = item.palavra;
        preencherTextoAssistido(chip, item.palavra, { force: true, compact: true, audioOnly: true });
        chip.onclick = () => {
            if (respondida) return;
            ordemResposta.splice(posicao, 1);
            const original = document.querySelector(`.order-chip[data-index="${item.index}"]`);
            if (original) original.disabled = false;
            atualizarOrdem(tray);
        };
        tray.appendChild(chip);
    });
}

function renderPares(q) {
    paresResposta = {};
    const wrapper = document.createElement("div");
    wrapper.className = q.modo === "game" ? "match-card match-game" : "match-card";

    const labels = q.colunas || ["Coluna A", "Coluna B"];
    const heading = document.createElement("div");
    heading.className = "match-headings";
    heading.innerHTML = `<span>${labels[0]}</span><span>${labels[1]}</span>`;

    const status = document.createElement("div");
    status.className = "match-status";
    status.innerText = "";

    const left = document.createElement("div");
    left.className = "match-column";
    left.dataset.side = "left";
    const right = document.createElement("div");
    right.className = "match-column";
    right.dataset.side = "right";

    if (q.modo === "game") {
        checkBtn.style.display = "none";
        const limite = Math.max(2, Math.min(q.visiveis || 4, q.pares.length));
        paresFila = q.pares.map((_, index) => index);
        paresVisiveis = paresFila.splice(0, limite);
        renderizarItensPares(q, left, right, paresVisiveis, true);
        status.innerText = `0 / ${q.pares.length}`;
    } else {
        renderizarItensPares(q, left, right, q.pares.map((_, index) => index), false);
    }

    wrapper.appendChild(heading);
    if (q.modo === "game") wrapper.appendChild(status);
    wrapper.appendChild(left);
    wrapper.appendChild(right);
    opcoesEl.appendChild(wrapper);
}

function criarItemPar(texto, index, side, novo = false, translation = "") {
    const item = document.createElement("button");
    item.className = `match-item${novo ? " appearing" : ""}`;
    item.type = "button";
    item.dataset.value = texto;
    item.dataset.side = side;
    item.dataset.index = index;
    preencherTextoAssistido(item, texto, side === "right"
        ? { force: true, compact: true, audioOnly: true }
        : { plain: true }
    );
    item.onclick = () => selecionarPar(item);
    return item;
}

function criarEspacoPar(side) {
    const item = document.createElement("button");
    item.className = "match-item match-placeholder";
    item.type = "button";
    item.disabled = true;
    item.dataset.side = side;
    item.setAttribute("aria-hidden", "true");
    item.tabIndex = -1;
    item.innerText = " ";
    return item;
}

function renderizarItensPares(q, left, right, indices, novo = false) {
    indices.forEach(index => {
        left.appendChild(criarItemPar(q.pares[index][0], index, "left", novo));
    });

    embaralhar([...indices]).forEach(index => {
        right.appendChild(criarItemPar(q.pares[index][1], index, "right", novo, q.pares[index][0]));
    });
}

function embaralhar(itens) {
    return itens.sort(() => Math.random() - 0.5);
}

function atualizarEstadoVisualPares() {
    const valoresPareados = Object.values(paresResposta).map(Number);
    document.querySelectorAll(".match-item").forEach(item => {
        if (item.classList.contains("match-placeholder")) return;

        const side = item.dataset.side;
        const index = Number(item.dataset.index);
        const pareado = side === "left"
            ? Object.prototype.hasOwnProperty.call(paresResposta, index)
            : valoresPareados.includes(index);
        const selecionadoAgora = side === "left" && parSelecionado === index;

        item.classList.toggle("matched", pareado);
        item.classList.toggle("selected", pareado);
        item.classList.toggle("selecionado", selecionadoAgora);
    });
}

function selecionarPar(item) {
    if (respondida) return;
    const side = item.dataset.side;
    const index = Number(item.dataset.index);
    const q = atual[indice];

    if (side === "left") {
        parSelecionado = index;
        atualizarEstadoVisualPares();
        return;
    }

    if (parSelecionado === null) {
        mostrarAviso(textos[idioma].pairs);
        return;
    }

    if (q.modo === "game") {
        validarParDoJogo(index, item);
        return;
    }

    paresResposta[parSelecionado] = index;
    parSelecionado = null;
    atualizarEstadoVisualPares();
}

function validarParDoJogo(indexDireito, itemDireito) {
    const q = atual[indice];
    const itemEsquerdo = document.querySelector(`.match-item[data-side="left"][data-index="${parSelecionado}"]`);
    const indexEsquerdo = parSelecionado;
    const correto = indexEsquerdo === indexDireito;

    if (!correto) {
        [itemEsquerdo, itemDireito].forEach(item => {
            if (!item) return;
            item.classList.add("errada", "shake");
            window.setTimeout(() => item.classList.remove("errada", "shake"), 520);
        });
        mostrarAviso(textos[idioma].wrong);
        parSelecionado = null;
        document.querySelectorAll('.match-item[data-side="left"]').forEach(el => el.classList.remove("selecionado"));
        registrarResultado(false);
        salvarProgresso(false);
        return;
    }

    paresResposta[indexEsquerdo] = indexDireito;
    [itemEsquerdo, itemDireito].forEach(item => {
        if (!item) return;
        item.disabled = true;
        item.classList.add("correta", "disappearing");
    });

    feedbackEl.innerHTML = `✓ ${textos[idioma].correct}`;
    feedbackEl.className = "success";
    parSelecionado = null;

    window.setTimeout(() => {
        reporParDoJogo(q, indexEsquerdo, itemEsquerdo, itemDireito);
        atualizarStatusPares(q);
        finalizarJogoParesSeCompleto(q);
    }, 280);
}

function reporParDoJogo(q, indexResolvido, itemEsquerdo, itemDireito) {
    const nextIndex = paresFila.shift();
    paresVisiveis = paresVisiveis.filter(index => index !== indexResolvido);

    const novoEsquerdo = Number.isInteger(nextIndex)
        ? criarItemPar(q.pares[nextIndex][0], nextIndex, "left", true)
        : criarEspacoPar("left");
    const novoDireito = Number.isInteger(nextIndex)
        ? criarItemPar(q.pares[nextIndex][1], nextIndex, "right", true, q.pares[nextIndex][0])
        : criarEspacoPar("right");

    if (Number.isInteger(nextIndex)) paresVisiveis.push(nextIndex);
    itemEsquerdo?.replaceWith(novoEsquerdo);
    itemDireito?.replaceWith(novoDireito);
}

function atualizarStatusPares(q) {
    const status = document.querySelector(".match-status");
    if (!status) return;
    const feitos = Object.keys(paresResposta).length;
    status.innerText = `${feitos} / ${q.pares.length}`;
}

function finalizarJogoParesSeCompleto(q) {
    if (Object.keys(paresResposta).length < q.pares.length) return;

    respondida = true;
    checkBtn.disabled = true;
    nextBtn.style.display = "block";
    acertos++;
    streak++;
    registrarResultado(true);
    feedbackEl.innerHTML = `✓ ${textos[idioma].correct}`;
    feedbackEl.className = "success";
    placarEl.innerText = textos[idioma].score(acertos, streak);
    atualizarBotaoPulo();
    salvarProgresso(false);
    celebrar();
}

function renderClassificar(q) {
    classificarResposta = {};
    const wrapper = document.createElement("div");
    wrapper.className = "classify-card";

    const bank = document.createElement("div");
    bank.className = "classify-bank";
    q.opcoes.forEach(item => {
        const chip = document.createElement("button");
        chip.className = "classify-chip";
        chip.type = "button";
        chip.draggable = true;
        preencherTextoAssistido(chip, item, { force: true, compact: true, audioOnly: true });
        chip.dataset.item = item;
        chip.onclick = () => selecionarClassificar(chip);
        chip.addEventListener("dragstart", event => {
            event.dataTransfer.setData("text/plain", item);
        });
        bank.appendChild(chip);
    });

    const zones = document.createElement("div");
    zones.className = "classify-zones";
    q.categorias.forEach(categoria => {
        const zone = document.createElement("button");
        zone.className = "classify-zone";
        zone.type = "button";
        zone.dataset.category = categoria.nome;
        zone.innerHTML = `<strong>${categoria.nome}</strong><span></span>`;
        zone.onclick = () => atribuirClassificacao(categoria.nome);
        zone.addEventListener("dragover", event => event.preventDefault());
        zone.addEventListener("drop", event => {
            event.preventDefault();
            classificarSelecionado = event.dataTransfer.getData("text/plain");
            atribuirClassificacao(categoria.nome);
        });
        zones.appendChild(zone);
    });

    wrapper.appendChild(bank);
    wrapper.appendChild(zones);
    opcoesEl.appendChild(wrapper);
}

function selecionarClassificar(chip) {
    if (respondida) return;
    classificarSelecionado = chip.dataset.item;
    document.querySelectorAll(".classify-chip").forEach(item => item.classList.remove("selecionado"));
    chip.classList.add("selecionado");
}

function atribuirClassificacao(categoria) {
    if (respondida || !classificarSelecionado) return;
    classificarResposta[classificarSelecionado] = categoria;
    const chip = [...document.querySelectorAll(".classify-chip")].find(item => item.dataset.item === classificarSelecionado);
    if (chip) {
        chip.classList.remove("selecionado");
        chip.classList.add("assigned");
        chip.dataset.assigned = categoria;
    }
    atualizarClassificacao();
    classificarSelecionado = null;
}

function atualizarClassificacao() {
    document.querySelectorAll(".classify-zone").forEach(zone => {
        const categoria = zone.dataset.category;
        const itens = Object.entries(classificarResposta)
            .filter(([, valor]) => valor === categoria)
            .map(([item]) => item);
        const span = zone.querySelector("span");
        if (span) span.innerText = itens.join(", ");
    });
}

function atualizarBarra() {
    barraEl.style.width = ((indice + 1) / atual.length) * 100 + "%";
}

function registrarResultado(correto) {
    if (atividadeMeta?.modoDesbloqueio) return;

    maiorQuestaoRespondida = Math.max(maiorQuestaoRespondida, indice + 1);

    if (correto) {
        questoesErradas.delete(indice);
        return;
    }

    const q = atual[indice];
    questoesErradas.set(indice, {
        index: indice,
        question: q.pergunta,
        type: q.tipo || "multipla",
        expected: respostaEsperada(q),
        updated_at: Date.now()
    });
}

function temLacuna(texto) {
    return /_{2,}/.test(String(texto || ""));
}

function limparPrefixoDeInstrucao(texto) {
    const valor = String(texto || "").trim();
    const partes = valor.split(":");
    if (partes.length > 1 && temLacuna(partes.slice(1).join(":"))) {
        return partes.slice(1).join(":").trim();
    }
    return valor;
}

function completarLacuna(texto, resposta) {
    const base = limparPrefixoDeInstrucao(texto);
    if (!temLacuna(base)) return "";
    return base.replace(/_{2,}/, resposta).replace(/\s+/g, " ").trim();
}

function completarEscolhaInline(texto, resposta) {
    const base = limparPrefixoDeInstrucao(texto);
    const respostaNormalizada = normalizar(resposta);
    if (!respostaNormalizada) return "";

    let completou = false;
    const completo = base.replace(/\(([^()]*\/[^()]*)\)/, (grupo, conteudo) => {
        const opcoes = conteudo.split("/").map(item => normalizar(item));
        if (!opcoes.includes(respostaNormalizada)) return grupo;
        completou = true;
        return resposta;
    });

    return completou ? completo.replace(/\s+/g, " ").trim() : "";
}

function parteComLacuna(parte) {
    return temLacuna(parte);
}

function preencherParteComLacuna(parte, resposta) {
    return String(parte || "").replace(/_{2,}/, resposta);
}

function fraseDaLacuna(q) {
    if (!Array.isArray(q?.frase)) return "";
    return q.frase.map(parte => parteComLacuna(parte) ? preencherParteComLacuna(parte, q.resposta) : parte).join(" ").replace(/\s+/g, " ").trim();
}

function textoDaFraseResolvida(q) {
    if (!q) return "";
    const tipo = q.tipo || "multipla";
    if ((q.audio || q.fraseAudio) && !["classificar", "pares"].includes(tipo)) return q.audio || q.fraseAudio;
    if (tipo === "banco" && Array.isArray(q.frase)) return fraseDaLacuna(q);
    if (tipo === "ordenar" && Array.isArray(q.resposta)) return q.resposta.join(" ");
    if (["multipla", "arrastar"].includes(tipo)) {
        const resposta = q.opcoes?.[q.correta] || "";
        return completarLacuna(q.pergunta, resposta) || completarEscolhaInline(q.pergunta, resposta) || resposta;
    }
    if (tipo === "escrita") {
        const resposta = q.resposta || q.respostas?.[0] || "";
        return completarLacuna(q.pergunta, resposta) || completarEscolhaInline(q.pergunta, resposta) || resposta;
    }
    if (tipo === "pronuncia") return q.texto || q.resposta || q.respostas?.[0] || "";
    return "";
}

function textoDaRespostaCorreta(q) {
    const tipo = q?.tipo || "multipla";
    const frase = textoDaFraseResolvida(q);
    if (frase) return frase;
    if (tipo === "multipla") return q.opcoes?.[q.correta] || "";
    if (tipo === "arrastar") return q.opcoes?.[q.correta] || "";
    if (tipo === "escrita") return q.resposta || q.respostas?.[0] || "";
    return "";
}

function revelarFraseCorreta(q) {
    if (atividadeMeta?.modoProva) return false;

    const texto = textoDaFraseResolvida(q);
    if (!texto) return false;

    const opcoesAssistidas = { force: true };
    const alvoInterno = q.tipo === "banco"
        ? document.querySelector(".bank-sentence")
        : q.tipo === "ordenar"
            ? document.querySelector(".order-tray")
            : q.tipo === "pronuncia"
                ? document.querySelector(".pronunciation-target")
                : null;

    if (alvoInterno) preencherTextoAssistido(alvoInterno, texto, opcoesAssistidas);

    if (!alvoInterno || temLacuna(q.pergunta) || ["multipla", "arrastar", "escrita"].includes(q.tipo)) {
        preencherTextoAssistido(perguntaEl, texto, opcoesAssistidas);
        perguntaEl.classList.add("question-resolved");
    }

    return true;
}

function mostrarRespostaAssistida(q, fraseJaRevelada = false) {
    if (atividadeMeta?.modoProva) return;
    if (fraseJaRevelada) return;

    const texto = textoDaRespostaCorreta(q);
    if (!texto) return;

    const resposta = document.createElement("div");
    resposta.className = "answer-assist";
    resposta.appendChild(textoAssistido(texto, {
        force: true,
        showTranslation: true
    }));
    feedbackEl.appendChild(resposta);
}

function respostaEsperada(q) {
    const tipo = q.tipo || "multipla";
    if (tipo === "multipla") return q.opcoes?.[q.correta] || "";
    if (tipo === "arrastar") return q.opcoes?.[q.correta] || "";
    if (tipo === "banco" || tipo === "escrita") return q.resposta || q.respostas?.[0] || "";
    if (tipo === "ordenar") return (q.resposta || []).join(" ");
    if (tipo === "pronuncia") return q.texto || q.resposta || q.respostas?.[0] || "";
    if (tipo === "pares") return (q.pares || []).map(par => `${par[0]} = ${par[1]}`).join(", ");
    if (tipo === "classificar") return (q.categorias || []).map(categoria => `${categoria.nome}: ${categoria.itens.join(", ")}`).join(" | ");
    return "";
}

function pronunciaCorreta(q) {
    return analisarPronuncia(q).correto;
}

function palavrasNormalizadas(texto) {
    return normalizar(texto).split(" ").filter(Boolean);
}

function distanciaEdicao(a, b) {
    const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
    for (let i = 0; i <= a.length; i++) dp[i][0] = i;
    for (let j = 0; j <= b.length; j++) dp[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            dp[i][j] = Math.min(
                dp[i - 1][j] + 1,
                dp[i][j - 1] + 1,
                dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
            );
        }
    }
    return dp[a.length][b.length];
}

function similaridadePalavra(a, b) {
    if (!a || !b) return 0;
    if (a === b) return 1;
    const maior = Math.max(a.length, b.length);
    return maior ? 1 - distanciaEdicao(a, b) / maior : 0;
}

function analisarPronuncia(q) {
    const textosAtuais = textos[idioma] || textos.en;
    const respostas = q.respostas || [q.texto, q.resposta, q.audio].filter(Boolean);
    const alvoOriginal = respostas[0] || "";
    const alvo = normalizar(alvoOriginal);
    const tentativa = normalizar(pronunciaResposta);
    const palavrasAlvo = palavrasNormalizadas(alvoOriginal);
    const palavrasTentativa = palavrasNormalizadas(pronunciaResposta);
    const duracao = inicioPronuncia && fimPronuncia ? Math.max(0.2, (fimPronuncia - inicioPronuncia) / 1000) : 0;
    const palavrasPorSegundo = duracao ? palavrasTentativa.length / duracao : 0;

    const pontuacoes = palavrasAlvo.map((palavra, index) => {
        const candidata = palavrasTentativa[index] || palavrasTentativa.find(item => item[0] === palavra[0]) || "";
        return { palavra, score: similaridadePalavra(palavra, candidata) };
    });
    const media = pontuacoes.length ? pontuacoes.reduce((sum, item) => sum + item.score, 0) / pontuacoes.length : 0;
    const fraseMuitoProxima = respostas.some(resposta => {
        const esperado = normalizar(resposta);
        return tentativa === esperado || tentativa.includes(esperado) || (esperado.includes(tentativa) && tentativa.length >= Math.min(6, esperado.length));
    });
    const palavraFraca = pontuacoes.find(item => item.score < 0.68)?.palavra || "";
    const muitoRapido = palavrasPorSegundo > 2.65 && palavrasAlvo.length > 3;
    const correto = fraseMuitoProxima || (media >= 0.72 && !palavraFraca);
    const mensagens = [];

    if (correto) mensagens.push(textosAtuais.pronunciationGood);
    if (!correto && muitoRapido) mensagens.push(textosAtuais.pronunciationSlow);
    if (!correto && palavraFraca) mensagens.push(textosAtuais.pronunciationWeakWord(palavraFraca));
    if (!correto && !mensagens.length) mensagens.push(textosAtuais.pronunciationSlow);

    return {
        correto,
        score: Math.round(Math.max(media, fraseMuitoProxima ? 1 : 0) * 100),
        palavraFraca,
        mensagens,
        ouvido: pronunciaResposta,
        alvo: alvoOriginal
    };
}

function anexarFeedbackPronuncia(analise) {
    if (!analise) return;
    const box = document.createElement("div");
    box.className = "pronunciation-detail";
    box.innerHTML = `
        <span>${analise.score}%</span>
        ${analise.mensagens.map(mensagem => `<p>${escaparHtml(mensagem)}</p>`).join("")}
    `;
    feedbackEl.appendChild(box);
}

checkBtn.onclick = function () {
    const q = atual[indice];
    let correto = false;
    feedbackPronunciaAtual = null;

    if (q.tipo === "escrita") {
        const input = document.getElementById("respostaEscrita");
        if (!input.value.trim()) {
            mostrarAviso(textos[idioma].write);
            return;
        }
        const respostas = q.respostas || [q.resposta];
        correto = respostas.some(resposta => normalizar(input.value) === normalizar(resposta));
        input.disabled = true;
    } else if (q.tipo === "banco") {
        if (!bancoResposta) {
            mostrarAviso(textos[idioma].wordBank);
            return;
        }
        correto = normalizar(bancoResposta) === normalizar(q.resposta);
        document.querySelectorAll(".bank-chip").forEach(chip => {
            const valorChip = chip.dataset.value || chip.innerText;
            chip.disabled = true;
            if (normalizar(valorChip) === normalizar(q.resposta)) chip.classList.add("correta");
            if (normalizar(valorChip) === normalizar(bancoResposta) && !correto) chip.classList.add("errada");
        });
    } else if (q.tipo === "ordenar") {
        if (!ordemResposta.length) {
            mostrarAviso(textos[idioma].order);
            return;
        }
        const resposta = q.resposta || [];
        const tentativa = ordemResposta.map(item => item.palavra);
        correto = resposta.length === tentativa.length && resposta.every((palavra, i) => normalizar(palavra) === normalizar(tentativa[i]));
        document.querySelector(".order-tray")?.classList.add(correto ? "correta" : "errada");
        document.querySelectorAll(".order-chip, .order-answer-chip").forEach(chip => {
            chip.disabled = true;
        });
    } else if (q.tipo === "pares") {
        if (Object.keys(paresResposta).length < q.pares.length) {
            mostrarAviso(textos[idioma].pairs);
            return;
        }
        correto = q.pares.every((_, index) => paresResposta[index] === index);
        document.querySelectorAll(".match-item").forEach(item => {
            item.disabled = true;
            const side = item.dataset.side;
            const index = Number(item.dataset.index);
            const matched = side === "left" ? paresResposta[index] === index : Object.entries(paresResposta).some(([left, right]) => Number(left) === index && Number(right) === index);
            item.classList.add(matched ? "correta" : "errada");
        });
    } else if (q.tipo === "classificar") {
        if (Object.keys(classificarResposta).length < q.opcoes.length) {
            mostrarAviso(textos[idioma].classify);
            return;
        }
        const mapa = {};
        q.categorias.forEach(categoria => {
            categoria.itens.forEach(item => {
                mapa[normalizar(item)] = categoria.nome;
            });
        });
        correto = q.opcoes.every(item => classificarResposta[item] === mapa[normalizar(item)]);
        document.querySelectorAll(".classify-chip, .classify-zone").forEach(item => {
            item.disabled = true;
        });
        document.querySelectorAll(".classify-chip").forEach(chip => {
            const item = chip.dataset.item;
            chip.classList.add(classificarResposta[item] === mapa[normalizar(item)] ? "correta" : "errada");
        });
    } else if (q.tipo === "pronuncia") {
        if (!pronunciaResposta) {
            mostrarAviso(textos[idioma].micStart);
            return;
        }
        feedbackPronunciaAtual = analisarPronuncia(q);
        correto = feedbackPronunciaAtual.correto;
        document.querySelectorAll(".pronunciation-button, #pronunciationFallback").forEach(item => {
            item.disabled = true;
        });
        document.querySelector(".pronunciation-card")?.classList.add(correto ? "correta" : "errada");
    } else if (q.tipo === "arrastar") {
        if (dragResposta === null) {
            mostrarAviso(textos[idioma].drag);
            return;
        }
        correto = dragResposta === q.correta;
        document.querySelectorAll(".drag-chip").forEach((chip, i) => {
            chip.disabled = true;
            if (i === q.correta) chip.classList.add("correta");
            if (i === dragResposta && i !== q.correta) chip.classList.add("errada");
        });
    } else {
        if (selecionado === null) {
            mostrarAviso(textos[idioma].select);
            return;
        }
        correto = selecionado === q.correta;
        document.querySelectorAll(".opcao").forEach((opcao, i) => {
            opcao.disabled = true;
            if (i === q.correta) opcao.classList.add("correta");
            if (i === selecionado && i !== q.correta) opcao.classList.add("errada");
        });
    }

    respondida = true;
    checkBtn.disabled = true;
    registrarResultado(correto);

    if (correto) {
        acertos++;
        streak++;
        feedbackEl.innerHTML = `✓ ${textos[idioma].correct}`;
        feedbackEl.className = "success";
        anexarFeedbackPronuncia(feedbackPronunciaAtual);
        const fraseRevelada = revelarFraseCorreta(q);
        mostrarRespostaAssistida(q, fraseRevelada);
        celebrar();
    } else {
        streak = 0;
        feedbackEl.innerHTML = `✕ ${textos[idioma].wrong}<br>${q.explicacao || textos[idioma].review}`;
        feedbackEl.className = "error";
        anexarFeedbackPronuncia(feedbackPronunciaAtual);
    }

    placarEl.innerText = textos[idioma].score(acertos, streak);
    atualizarBotaoPulo();
    nextBtn.style.display = "block";
    if (!atividadeMeta?.modoDesbloqueio) salvarProgresso(false);
};

function normalizar(valor) {
    return String(valor || "")
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[.!?¿¡,;:"“”()]/g, "")
        .replace(/[’']/g, "")
        .replace(/-/g, " ")
        .replace(/\s+/g, " ");
}

function mostrarAviso(texto) {
    feedbackEl.innerText = texto;
    feedbackEl.className = "warning";
}

function mostrarDica() {
    const q = atual[indice];
    if (!q?.dica) {
        mostrarAviso(textos[idioma].noHint);
        return;
    }
    dicasUsadas++;
    feedbackEl.innerText = q.dica;
    feedbackEl.className = "hint";
}

async function finalizarDesafioDesbloqueio() {
    const target = desbloqueioAlvo;
    const textosAtuais = textos[idioma] || textos.en;
    const aprovado = Boolean(target && acertos >= atual.length);

    perguntaEl.innerHTML = textosAtuais.finished;
    contadorEl.innerText = "";
    mediaBox.innerHTML = "";
    opcoesEl.innerHTML = "";
    nextBtn.style.display = "none";
    if (skipBtn) skipBtn.style.display = "none";
    puloLiberado = false;
    checkBtn.disabled = true;
    if (hintBtn) hintBtn.disabled = true;
    barraEl.style.width = "100%";

    if (aprovado) {
        await salvarDesbloqueioManual(target);
        feedbackEl.innerHTML = `✓ ${textosAtuais.unlockChallengeSuccess(target.title || "Practice")}`;
        feedbackEl.className = "success";
        celebrar(true);
    } else {
        feedbackEl.innerHTML = `✕ ${textosAtuais.unlockChallengeFail}`;
        feedbackEl.className = "error";
    }
}

function proxima() {
    indice++;
    selecionado = null;

    if (indice < atual.length) {
        carregar();
        return;
    }

    if (atividadeMeta?.modoDesbloqueio) {
        finalizarDesafioDesbloqueio();
        return;
    }

    perguntaEl.innerHTML = textos[idioma].finished;
    contadorEl.innerText = "";
    mediaBox.innerHTML = "";
    opcoesEl.innerHTML = "";
    feedbackEl.innerHTML = atividadeMeta?.modoProva
        ? textos[idioma].finalExam({ acertos, total: atual.length })
        : atividadeMeta?.autoStudy
            ? textos[idioma].finished
            : textos[idioma].final({ acertos, total: atual.length });
    feedbackEl.className = "success";
    nextBtn.style.display = "none";
    if (skipBtn) skipBtn.style.display = "none";
    puloLiberado = false;
    restartBtn.style.display = "block";
    checkBtn.disabled = true;
    if (hintBtn) hintBtn.disabled = true;
    barraEl.style.width = "100%";
    celebrar(true);
    salvarProgresso(true);
}

function anterior() {
    if (indice > 0) {
        indice--;
        carregar();
    }
}

function reiniciar() {
    iniciar(atividadeAtual);
}

function voltarMenu() {
    desbloqueioAlvo = null;
    quizEl.style.display = "none";
    menuEl.style.display = "block";
    renderizarMenu();
}

async function salvarProgresso(completed) {
    if (!atividadeMeta) return;
    const desbloqueiosExistentes = (progressoDaEntrada(atividadeEntry)?.wrong_items || []).filter(itemDeDesbloqueio);
    const errosDaAtividade = [...questoesErradas.values()].filter(item => !itemDeDesbloqueio(item));
    const wrongItems = [...desbloqueiosExistentes, ...errosDaAtividade].sort((a, b) => Number(a.index ?? 9999) - Number(b.index ?? 9999));
    const payload = {
        activity_key: chaveAtividade(),
        language: idioma,
        level: atividadeMeta.nivel || "A1",
        activity_title: atividadeMeta.titulo || "Practice",
        current_index: Math.min(indice, atual.length - 1),
        answered_count: completed ? atual.length : Math.min(maiorQuestaoRespondida, atual.length),
        correct: acertos,
        total: atual.length,
        completed,
        wrong_items: wrongItems
    };

    const progressoLocal = normalizarProgresso({
        ...payload,
        completed: completed ? 1 : 0,
        wrong_items: JSON.stringify(payload.wrong_items)
    });
    if (progressoLocal) progressoPorAtividade[payload.activity_key] = progressoLocal;

    try {
        await HomewrksAPI.saveProgress(payload);
    } catch (error) {
        console.warn(error.message);
    }
}

function celebrar(grande = false) {
    const total = grande ? 28 : 10;
    for (let i = 0; i < total; i++) {
        const spark = document.createElement("span");
        spark.className = "spark";
        spark.style.left = `${45 + Math.random() * 10}%`;
        spark.style.top = `${34 + Math.random() * 10}%`;
        spark.style.setProperty("--dx", `${(Math.random() - 0.5) * 220}px`);
        spark.style.setProperty("--dy", `${-80 - Math.random() * 160}px`);
        spark.style.background = ["#2f8fdd", "#58cc02", "#ffb703", "#ef476f"][i % 4];
        document.body.appendChild(spark);
        spark.addEventListener("animationend", () => spark.remove());
    }
}

async function logout() {
    await HomewrksAPI.logout();
    window.location.href = "index.html";
}

document.addEventListener("click", event => {
    const settings = document.getElementById("settingsControl");
    if (!resetMenuOpen || settings?.contains(event.target)) return;
    resetMenuOpen = false;
    renderizarFerramentasTopo();
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && resetMenuOpen) {
        resetMenuOpen = false;
        renderizarFerramentasTopo();
        return;
    }
    if (quizEl?.style.display !== "block") return;
    if (event.key === "Enter" && respondida && nextBtn.style.display !== "none") {
        proxima();
    }
    if (event.key.toLowerCase() === "h" && hintBtn && !hintBtn.disabled) {
        mostrarDica();
    }
});

idioma = detectarIdioma();
prepararAluno();
