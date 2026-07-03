let sourceLanguage = "pt";
let targetLanguage = "en";
let dictionarySettingsOpen = false;
let allDictionaryEntriesCache = null;

const dictionaryApp = document.getElementById("dictionaryApp");
const studentLine = document.getElementById("studentLine");

const languageNames = {
    pt: "Português",
    en: "English",
    fr: "Français",
    es: "Español"
};

const speechLocales = {
    pt: "pt-BR",
    en: "en-US",
    fr: "fr-FR",
    es: "es-ES"
};

const dictionaryLabels = {
    title: "Tradutor",
    intro: "Escolha os idiomas, escreva de um lado e veja a tradução do outro.",
    source: "Escrever em",
    target: "Traduzir para",
    sourcePlaceholder: "Digite aqui",
    targetPlaceholder: "Tradução",
    translate: "Traduzir",
    clear: "Limpar",
    copy: "Copiar",
    copied: "Copiado.",
    swap: "Inverter idiomas",
    notFound: "Ainda não encontrei essa palavra no banco local.",
    exact: "Tradução encontrada",
    approximate: "Tradução aproximada",
    details: "Significado",
    examples: "Sugestões",
    listen: "Reproduzir",
    settings: "Configurações",
    openSettings: "Abrir configurações",
    signOut: "Sair",
    resetProgress: "Resetar progresso",
    resetAll: "Resetar tudo",
    resetEnglish: "Resetar inglês",
    resetSpanish: "Resetar espanhol",
    resetFrench: "Resetar francês",
    resetConfirm: label => `Tem certeza que deseja resetar ${label}?`,
    resetDone: "Progresso resetado."
};

const dictionaryConcepts = [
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
    ...extraDictionaryConcepts(),
    ...advancedDictionaryConcepts(),
    ...expandedDictionaryConcepts()
];

const dictionaryPhrases = [
    { pt: "Eu sou estudante", translations: { en: "I am a student", fr: "Je suis étudiant", es: "Soy estudiante" }, level: "A1" },
    { pt: "Ela é minha amiga", translations: { en: "She is my friend", fr: "Elle est mon amie", es: "Ella es mi amiga" }, level: "A1" },
    { pt: "O livro está na mesa", translations: { en: "The book is on the table", fr: "Le livre est sur la table", es: "El libro está en la mesa" }, level: "A1" },
    { pt: "Eu gosto de água", translations: { en: "I like water", fr: "J'aime l'eau", es: "Me gusta el agua" }, level: "A1" },
    { pt: "Eu geralmente estudo depois do almoço", translations: { en: "I usually study after lunch", fr: "J'étudie habituellement après le déjeuner", es: "Normalmente estudio después del almuerzo" }, level: "A2" },
    { pt: "Ela visitou a avó ontem", translations: { en: "She visited her grandmother yesterday", fr: "Elle a rendu visite à sa grand-mère hier", es: "Ella visitó a su abuela ayer" }, level: "A2" },
    { pt: "Embora eu esteja ocupado, posso ajudar", translations: { en: "Although I am busy, I can help", fr: "Bien que je sois occupé, je peux aider", es: "Aunque estoy ocupado, puedo ayudar" }, level: "B1" },
    { pt: "Precisamos melhorar nosso plano de estudo", translations: { en: "We need to improve our study plan", fr: "Nous devons améliorer notre plan d'étude", es: "Necesitamos mejorar nuestro plan de estudio" }, level: "B1" },
    { pt: "Devemos examinar as evidências antes de decidir", translations: { en: "We should examine the evidence before deciding", fr: "Nous devons examiner les preuves avant de décider", es: "Debemos examinar la evidencia antes de decidir" }, level: "B2" },
    { pt: "A proposta é sustentável no longo prazo", translations: { en: "The proposal is sustainable in the long term", fr: "La proposition est durable à long terme", es: "La propuesta es sostenible a largo plazo" }, level: "B2" },
    ...extraDictionaryPhrases(),
    ...advancedDictionaryPhrases(),
    ...expandedDictionaryPhrases()
];

function extraDictionaryConcepts() {
    return [
        { pt: "maçã", translations: { en: "apple", fr: "pomme", es: "manzana" }, classe: "substantivo", meaning: "Fruta doce comum em lanches.", level: "A1" },
        { pt: "banana", translations: { en: "banana", fr: "banane", es: "banana" }, classe: "substantivo", meaning: "Fruta amarela e macia.", level: "A1" },
        { pt: "café", translations: { en: "coffee", fr: "café", es: "café" }, classe: "substantivo", meaning: "Bebida quente feita com grãos torrados.", level: "A1" },
        { pt: "leite", translations: { en: "milk", fr: "lait", es: "leche" }, classe: "substantivo", meaning: "Bebida branca usada em cafés e receitas.", level: "A1" },
        { pt: "ovo", translations: { en: "egg", fr: "œuf", es: "huevo" }, classe: "substantivo", meaning: "Alimento comum no café da manhã.", level: "A1" },
        { pt: "arroz", translations: { en: "rice", fr: "riz", es: "arroz" }, classe: "substantivo", meaning: "Grão muito usado em refeições.", level: "A1" },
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
        { pt: "mercado", translations: { en: "market", fr: "marché", es: "mercado" }, classe: "substantivo", meaning: "Lugar onde se compram alimentos e produtos.", level: "A2" },
        { pt: "passagem", translations: { en: "ticket", fr: "billet", es: "boleto" }, classe: "substantivo", meaning: "Documento usado para viajar ou entrar em algum lugar.", level: "A2" },
        { pt: "estação", translations: { en: "station", fr: "gare", es: "estación" }, classe: "substantivo", meaning: "Lugar onde se pega trem, ônibus ou metrô.", level: "A2" },
        { pt: "hotel", translations: { en: "hotel", fr: "hôtel", es: "hotel" }, classe: "substantivo", meaning: "Lugar para se hospedar em viagens.", level: "A2" },
        { pt: "endereço", translations: { en: "address", fr: "adresse", es: "dirección" }, classe: "substantivo", meaning: "Informação de localização de um lugar.", level: "A2" },
        { pt: "preço", translations: { en: "price", fr: "prix", es: "precio" }, classe: "substantivo", meaning: "Valor que se paga por algo.", level: "A2" },
        { pt: "remédio", translations: { en: "medicine", fr: "médicament", es: "medicina" }, classe: "substantivo", meaning: "Produto usado para tratar doença ou dor.", level: "A2" },
        { pt: "consulta", translations: { en: "appointment", fr: "rendez-vous", es: "cita" }, classe: "substantivo", meaning: "Encontro marcado com profissional ou serviço.", level: "A2" },
        { pt: "mensagem", translations: { en: "message", fr: "message", es: "mensaje" }, classe: "substantivo", meaning: "Texto ou áudio enviado a alguém.", level: "A2" },
        { pt: "convite", translations: { en: "invitation", fr: "invitation", es: "invitación" }, classe: "substantivo", meaning: "Pedido para alguém participar de algo.", level: "A2" },
        { pt: "barato", translations: { en: "cheap", fr: "bon marché", es: "barato" }, classe: "adjetivo", meaning: "Que custa pouco.", level: "A2" },
        { pt: "caro", translations: { en: "expensive", fr: "cher", es: "caro" }, classe: "adjetivo", meaning: "Que custa muito.", level: "A2" },
        { pt: "cedo", translations: { en: "early", fr: "tôt", es: "temprano" }, classe: "advérbio", meaning: "Antes do horário esperado.", level: "A2" },
        { pt: "tarde", translations: { en: "late", fr: "tard", es: "tarde" }, classe: "advérbio", meaning: "Depois do horário esperado.", level: "A2" },
        { pt: "comprar", translations: { en: "buy", fr: "acheter", es: "comprar" }, classe: "verbo", meaning: "Obter algo pagando.", level: "A2" },
        { pt: "precisar", translations: { en: "need", fr: "avoir besoin", es: "necesitar" }, classe: "verbo", meaning: "Ter necessidade de algo.", level: "A2" },
        { pt: "projeto", translations: { en: "project", fr: "projet", es: "proyecto" }, classe: "substantivo", meaning: "Plano organizado para criar ou melhorar algo.", level: "B1" },
        { pt: "equipe", translations: { en: "team", fr: "équipe", es: "equipo" }, classe: "substantivo", meaning: "Grupo de pessoas trabalhando juntas.", level: "B1" },
        { pt: "reunião", translations: { en: "meeting", fr: "réunion", es: "reunión" }, classe: "substantivo", meaning: "Encontro para conversar sobre um assunto.", level: "B1" },
        { pt: "solução", translations: { en: "solution", fr: "solution", es: "solución" }, classe: "substantivo", meaning: "Resposta ou caminho para resolver um problema.", level: "B1" },
        { pt: "habilidade", translations: { en: "skill", fr: "compétence", es: "habilidad" }, classe: "substantivo", meaning: "Capacidade de fazer algo bem.", level: "B1" },
        { pt: "confiança", translations: { en: "confidence", fr: "confiance", es: "confianza" }, classe: "substantivo", meaning: "Segurança em si mesmo ou em alguém.", level: "B1" },
        { pt: "escolha", translations: { en: "choice", fr: "choix", es: "elección" }, classe: "substantivo", meaning: "Decisão entre opções.", level: "B1" },
        { pt: "mudança", translations: { en: "change", fr: "changement", es: "cambio" }, classe: "substantivo", meaning: "Ato ou resultado de algo ficar diferente.", level: "B1" },
        { pt: "planejamento", translations: { en: "planning", fr: "planification", es: "planificación" }, classe: "substantivo", meaning: "Organização de ações antes de realizá-las.", level: "B1" },
        { pt: "conversar", translations: { en: "talk", fr: "parler", es: "conversar" }, classe: "verbo", meaning: "Falar com alguém.", level: "B1" },
        { pt: "explicar", translations: { en: "explain", fr: "expliquer", es: "explicar" }, classe: "verbo", meaning: "Tornar uma ideia mais clara.", level: "B1" },
        { pt: "participar", translations: { en: "participate", fr: "participer", es: "participar" }, classe: "verbo", meaning: "Fazer parte de uma ação ou grupo.", level: "B1" },
        { pt: "desenvolver", translations: { en: "develop", fr: "développer", es: "desarrollar" }, classe: "verbo", meaning: "Criar, melhorar ou fazer crescer.", level: "B1" },
        { pt: "passo", translations: { en: "step", fr: "étape", es: "paso" }, classe: "substantivo", meaning: "Parte de um processo.", level: "B1" },
        { pt: "opinião", translations: { en: "opinion", fr: "opinion", es: "opinión" }, classe: "substantivo", meaning: "Modo pessoal de pensar sobre algo.", level: "B1" },
        { pt: "aprendizado", translations: { en: "learning", fr: "apprentissage", es: "aprendizaje" }, classe: "substantivo", meaning: "Processo de aprender.", level: "B1" },
        { pt: "análise", translations: { en: "analysis", fr: "analyse", es: "análisis" }, classe: "substantivo", meaning: "Observação cuidadosa para entender algo.", level: "B2" },
        { pt: "impacto", translations: { en: "impact", fr: "impact", es: "impacto" }, classe: "substantivo", meaning: "Efeito importante causado por algo.", level: "B2" },
        { pt: "prioridade", translations: { en: "priority", fr: "priorité", es: "prioridad" }, classe: "substantivo", meaning: "Algo que deve vir antes do resto.", level: "B2" },
        { pt: "negociação", translations: { en: "negotiation", fr: "négociation", es: "negociación" }, classe: "substantivo", meaning: "Conversa para chegar a um acordo.", level: "B2" },
        { pt: "estratégia", translations: { en: "strategy", fr: "stratégie", es: "estrategia" }, classe: "substantivo", meaning: "Plano pensado para alcançar um objetivo.", level: "B2" },
        { pt: "argumento", translations: { en: "argument", fr: "argument", es: "argumento" }, classe: "substantivo", meaning: "Ideia usada para defender uma opinião.", level: "B2" },
        { pt: "tendência", translations: { en: "trend", fr: "tendance", es: "tendencia" }, classe: "substantivo", meaning: "Direção provável de mudança.", level: "B2" },
        { pt: "requisito", translations: { en: "requirement", fr: "exigence", es: "requisito" }, classe: "substantivo", meaning: "Condição necessária para algo.", level: "B2" },
        { pt: "avaliar", translations: { en: "evaluate", fr: "évaluer", es: "evaluar" }, classe: "verbo", meaning: "Analisar valor, qualidade ou resultado.", level: "B2" },
        { pt: "implementar", translations: { en: "implement", fr: "mettre en œuvre", es: "implementar" }, classe: "verbo", meaning: "Colocar um plano em prática.", level: "B2" },
        { pt: "complexo", translations: { en: "complex", fr: "complexe", es: "complejo" }, classe: "adjetivo", meaning: "Com várias partes ou difícil de entender.", level: "B2" },
        { pt: "consistente", translations: { en: "consistent", fr: "cohérent", es: "consistente" }, classe: "adjetivo", meaning: "Que mantém lógica, qualidade ou padrão.", level: "B2" },
        { pt: "equilibrado", translations: { en: "balanced", fr: "équilibré", es: "equilibrado" }, classe: "adjetivo", meaning: "Com proporção ou julgamento justo.", level: "B2" },
        { pt: "dados", translations: { en: "data", fr: "données", es: "datos" }, classe: "substantivo", meaning: "Informações usadas para análise.", level: "B2" },
        { pt: "fonte", translations: { en: "source", fr: "source", es: "fuente" }, classe: "substantivo", meaning: "Origem de uma informação.", level: "B2" },
        { pt: "risco", translations: { en: "risk", fr: "risque", es: "riesgo" }, classe: "substantivo", meaning: "Possibilidade de problema ou perda.", level: "B2" }
    ];
}

function extraDictionaryPhrases() {
    return [
        { pt: "A maçã é vermelha", translations: { en: "The apple is red", fr: "La pomme est rouge", es: "La manzana es roja" }, level: "A1" },
        { pt: "O leite está frio", translations: { en: "The milk is cold", fr: "Le lait est froid", es: "La leche está fría" }, level: "A1" },
        { pt: "A porta está aberta", translations: { en: "The door is open", fr: "La porte est ouverte", es: "La puerta está abierta" }, level: "A1" },
        { pt: "Minha mochila é azul", translations: { en: "My backpack is blue", fr: "Mon sac à dos est bleu", es: "Mi mochila es azul" }, level: "A1" },
        { pt: "Meu caderno está aqui", translations: { en: "My notebook is here", fr: "Mon cahier est ici", es: "Mi cuaderno está aquí" }, level: "A1" },
        { pt: "A professora está na escola", translations: { en: "The teacher is at school", fr: "La professeure est à l'école", es: "La profesora está en la escuela" }, level: "A1" },
        { pt: "Eu moro em uma cidade pequena", translations: { en: "I live in a small city", fr: "J'habite dans une petite ville", es: "Vivo en una ciudad pequeña" }, level: "A1" },
        { pt: "O aluno fez uma pergunta", translations: { en: "The student asked a question", fr: "L'élève a posé une question", es: "El alumno hizo una pregunta" }, level: "A1" },
        { pt: "Preciso comprar uma passagem", translations: { en: "I need to buy a ticket", fr: "J'ai besoin d'acheter un billet", es: "Necesito comprar un boleto" }, level: "A2" },
        { pt: "Onde fica a estação?", translations: { en: "Where is the station?", fr: "Où est la gare ?", es: "¿Dónde está la estación?" }, level: "A2" },
        { pt: "Qual é o endereço do hotel?", translations: { en: "What is the hotel address?", fr: "Quelle est l'adresse de l'hôtel ?", es: "¿Cuál es la dirección del hotel?" }, level: "A2" },
        { pt: "O preço está muito caro", translations: { en: "The price is very expensive", fr: "Le prix est très cher", es: "El precio está muy caro" }, level: "A2" },
        { pt: "Eu enviei uma mensagem ontem", translations: { en: "I sent a message yesterday", fr: "J'ai envoyé un message hier", es: "Envié un mensaje ayer" }, level: "A2" },
        { pt: "Tenho uma consulta às três", translations: { en: "I have an appointment at three", fr: "J'ai un rendez-vous à trois heures", es: "Tengo una cita a las tres" }, level: "A2" },
        { pt: "Recebemos um convite para a festa", translations: { en: "We received an invitation to the party", fr: "Nous avons reçu une invitation à la fête", es: "Recibimos una invitación para la fiesta" }, level: "A2" },
        { pt: "O mercado abre cedo", translations: { en: "The market opens early", fr: "Le marché ouvre tôt", es: "El mercado abre temprano" }, level: "A2" },
        { pt: "Nossa equipe terminou o projeto", translations: { en: "Our team finished the project", fr: "Notre équipe a terminé le projet", es: "Nuestro equipo terminó el proyecto" }, level: "B1" },
        { pt: "A reunião trouxe uma boa solução", translations: { en: "The meeting brought a good solution", fr: "La réunion a apporté une bonne solution", es: "La reunión trajo una buena solución" }, level: "B1" },
        { pt: "Quero desenvolver novas habilidades", translations: { en: "I want to develop new skills", fr: "Je veux développer de nouvelles compétences", es: "Quiero desarrollar nuevas habilidades" }, level: "B1" },
        { pt: "Ela explicou a escolha com calma", translations: { en: "She explained the choice calmly", fr: "Elle a expliqué le choix calmement", es: "Ella explicó la elección con calma" }, level: "B1" },
        { pt: "A mudança melhorou o planejamento", translations: { en: "The change improved the planning", fr: "Le changement a amélioré la planification", es: "El cambio mejoró la planificación" }, level: "B1" },
        { pt: "Participar da conversa aumenta a confiança", translations: { en: "Participating in the conversation builds confidence", fr: "Participer à la conversation augmente la confiance", es: "Participar en la conversación aumenta la confianza" }, level: "B1" },
        { pt: "Eu preciso explicar minha opinião", translations: { en: "I need to explain my opinion", fr: "Je dois expliquer mon opinion", es: "Necesito explicar mi opinión" }, level: "B1" },
        { pt: "Aprender idiomas abre oportunidades", translations: { en: "Learning languages opens opportunities", fr: "Apprendre des langues ouvre des opportunités", es: "Aprender idiomas abre oportunidades" }, level: "B1" },
        { pt: "A análise mostrou um impacto positivo", translations: { en: "The analysis showed a positive impact", fr: "L'analyse a montré un impact positif", es: "El análisis mostró un impacto positivo" }, level: "B2" },
        { pt: "Nossa prioridade é manter a comunicação clara", translations: { en: "Our priority is to keep communication clear", fr: "Notre priorité est de garder une communication claire", es: "Nuestra prioridad es mantener la comunicación clara" }, level: "B2" },
        { pt: "A negociação exige uma estratégia consistente", translations: { en: "The negotiation requires a consistent strategy", fr: "La négociation exige une stratégie cohérente", es: "La negociación exige una estrategia consistente" }, level: "B2" },
        { pt: "Seu argumento foi bem estruturado", translations: { en: "Your argument was well structured", fr: "Ton argument était bien structuré", es: "Tu argumento estuvo bien estructurado" }, level: "B2" },
        { pt: "Essa tendência pode mudar o mercado", translations: { en: "This trend may change the market", fr: "Cette tendance peut changer le marché", es: "Esa tendencia puede cambiar el mercado" }, level: "B2" },
        { pt: "Precisamos avaliar os requisitos antes de implementar", translations: { en: "We need to evaluate the requirements before implementing", fr: "Nous devons évaluer les exigences avant de mettre en œuvre", es: "Necesitamos evaluar los requisitos antes de implementar" }, level: "B2" },
        { pt: "O problema é complexo, mas possível", translations: { en: "The problem is complex but possible", fr: "Le problème est complexe, mais possible", es: "El problema es complejo, pero posible" }, level: "B2" },
        { pt: "A decisão depende de dados confiáveis", translations: { en: "The decision depends on reliable data", fr: "La décision dépend de données fiables", es: "La decisión depende de datos fiables" }, level: "B2" }
    ];
}

function advancedDictionaryConcepts() {
    return [
        { pt: "direção", translations: { en: "direction", fr: "direction", es: "dirección" }, classe: "substantivo", meaning: "Orientação ou caminho para chegar a um lugar.", level: "A2" },
        { pt: "cruzamento", translations: { en: "intersection", fr: "carrefour", es: "cruce" }, classe: "substantivo", meaning: "Ponto onde duas ou mais ruas se encontram.", level: "A2" },
        { pt: "supermercado", translations: { en: "supermarket", fr: "supermarché", es: "supermercado" }, classe: "substantivo", meaning: "Loja grande onde se compram alimentos e produtos de casa.", level: "A2" },
        { pt: "farmácia", translations: { en: "pharmacy", fr: "pharmacie", es: "farmacia" }, classe: "substantivo", meaning: "Lugar onde se compram remédios e produtos de saúde.", level: "A2" },
        { pt: "receita", translations: { en: "recipe", fr: "recette", es: "receta" }, classe: "substantivo", meaning: "Instruções para preparar comida ou indicação médica.", level: "A2" },
        { pt: "conta", translations: { en: "bill", fr: "addition", es: "cuenta" }, classe: "substantivo", meaning: "Valor a pagar por um serviço, compra ou refeição.", level: "A2" },
        { pt: "troco", translations: { en: "change", fr: "monnaie", es: "cambio" }, classe: "substantivo", meaning: "Dinheiro devolvido quando se paga acima do valor.", level: "A2" },
        { pt: "desconto", translations: { en: "discount", fr: "réduction", es: "descuento" }, classe: "substantivo", meaning: "Redução no preço de algo.", level: "A2" },
        { pt: "tamanho", translations: { en: "size", fr: "taille", es: "talla" }, classe: "substantivo", meaning: "Medida de roupa, objeto ou espaço.", level: "A2" },
        { pt: "provar", translations: { en: "try on", fr: "essayer", es: "probarse" }, classe: "verbo", meaning: "Vestir ou testar algo antes de comprar.", level: "A2" },
        { pt: "atrasado", translations: { en: "late", fr: "en retard", es: "tarde" }, classe: "adjetivo", meaning: "Que chega ou acontece depois do horário esperado.", level: "A2" },
        { pt: "ocupado", translations: { en: "busy", fr: "occupé", es: "ocupado" }, classe: "adjetivo", meaning: "Sem tempo livre ou com muitas tarefas.", level: "A2" },
        { pt: "se", translations: { en: "if", fr: "si", es: "si" }, classe: "conjunção", meaning: "Palavra usada para criar uma condição.", level: "A2" },
        { pt: "quando", translations: { en: "when", fr: "quand", es: "cuando" }, classe: "conjunção", meaning: "Palavra usada para indicar tempo ou momento.", level: "A2" },
        { pt: "portanto", translations: { en: "therefore", fr: "donc", es: "por lo tanto" }, classe: "conector", meaning: "Conector usado para apresentar uma conclusão.", level: "B1" },
        { pt: "além disso", translations: { en: "furthermore", fr: "de plus", es: "además" }, classe: "conector", meaning: "Conector usado para adicionar uma informação.", level: "B1" },
        { pt: "enquanto", translations: { en: "while", fr: "pendant que", es: "mientras" }, classe: "conjunção", meaning: "Indica ações simultâneas ou contraste entre ideias.", level: "B1" },
        { pt: "desde que", translations: { en: "as long as", fr: "à condition que", es: "siempre que" }, classe: "conjunção", meaning: "Indica uma condição necessária para algo acontecer.", level: "B1" },
        { pt: "apesar de", translations: { en: "despite", fr: "malgré", es: "a pesar de" }, classe: "conector", meaning: "Introduz uma ideia de contraste ou concessão.", level: "B1" },
        { pt: "relatório", translations: { en: "report", fr: "rapport", es: "informe" }, classe: "substantivo", meaning: "Documento que apresenta informações, resultados ou análise.", level: "B1" },
        { pt: "pesquisa", translations: { en: "research", fr: "recherche", es: "investigación" }, classe: "substantivo", meaning: "Busca organizada por informações para entender um tema.", level: "B1" },
        { pt: "treinamento", translations: { en: "training", fr: "formation", es: "capacitación" }, classe: "substantivo", meaning: "Processo de desenvolver habilidade por prática orientada.", level: "B1" },
        { pt: "carreira", translations: { en: "career", fr: "carrière", es: "carrera" }, classe: "substantivo", meaning: "Caminho profissional de uma pessoa.", level: "B1" },
        { pt: "salário", translations: { en: "salary", fr: "salaire", es: "salario" }, classe: "substantivo", meaning: "Pagamento recebido por trabalho.", level: "B1" },
        { pt: "entrevista", translations: { en: "interview", fr: "entretien", es: "entrevista" }, classe: "substantivo", meaning: "Conversa feita para seleção, informação ou pesquisa.", level: "B1" },
        { pt: "candidatura", translations: { en: "application", fr: "candidature", es: "candidatura" }, classe: "substantivo", meaning: "Inscrição ou apresentação de alguém para vaga ou oportunidade.", level: "B1" },
        { pt: "vantagem", translations: { en: "advantage", fr: "avantage", es: "ventaja" }, classe: "substantivo", meaning: "Aspecto positivo de uma escolha ou situação.", level: "B1" },
        { pt: "desvantagem", translations: { en: "disadvantage", fr: "désavantage", es: "desventaja" }, classe: "substantivo", meaning: "Aspecto negativo de uma escolha ou situação.", level: "B1" },
        { pt: "apoiar", translations: { en: "support", fr: "soutenir", es: "apoyar" }, classe: "verbo", meaning: "Dar ajuda, concordância ou sustentação a algo.", level: "B1" },
        { pt: "discordar", translations: { en: "disagree", fr: "ne pas être d'accord", es: "discrepar" }, classe: "verbo", meaning: "Ter opinião diferente de outra pessoa ou ideia.", level: "B1" },
        { pt: "processo", translations: { en: "process", fr: "processus", es: "proceso" }, classe: "substantivo", meaning: "Sequência de etapas para realizar algo.", level: "B1" },
        { pt: "colaboração", translations: { en: "collaboration", fr: "collaboration", es: "colaboración" }, classe: "substantivo", meaning: "Trabalho feito em conjunto com outras pessoas.", level: "B1" },
        { pt: "desempenho", translations: { en: "performance", fr: "performance", es: "desempeño" }, classe: "substantivo", meaning: "Resultado ou qualidade com que alguém faz uma tarefa.", level: "B1" },
        { pt: "produtividade", translations: { en: "productivity", fr: "productivité", es: "productividad" }, classe: "substantivo", meaning: "Capacidade de produzir resultados com eficiência.", level: "B1" },
        { pt: "autonomia", translations: { en: "autonomy", fr: "autonomie", es: "autonomía" }, classe: "substantivo", meaning: "Capacidade de agir com independência e responsabilidade.", level: "B1" },
        { pt: "qualidade", translations: { en: "quality", fr: "qualité", es: "calidad" }, classe: "substantivo", meaning: "Grau de excelência ou adequação de algo.", level: "B1" },
        { pt: "contexto", translations: { en: "context", fr: "contexte", es: "contexto" }, classe: "substantivo", meaning: "Conjunto de circunstâncias que ajuda a entender uma situação.", level: "B1" },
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
        { pt: "transparência", translations: { en: "transparency", fr: "transparence", es: "transparencia" }, classe: "substantivo", meaning: "Clareza e abertura na comunicação ou tomada de decisão.", level: "B2" },
        { pt: "viés", translations: { en: "bias", fr: "biais", es: "sesgo" }, classe: "substantivo", meaning: "Inclinação que pode distorcer uma análise ou julgamento.", level: "B2" },
        { pt: "recursos", translations: { en: "resources", fr: "ressources", es: "recursos" }, classe: "substantivo", meaning: "Meios disponíveis, como tempo, dinheiro, pessoas ou materiais.", level: "B2" },
        { pt: "sustentabilidade", translations: { en: "sustainability", fr: "durabilité", es: "sostenibilidad" }, classe: "substantivo", meaning: "Capacidade de manter algo sem esgotar recursos ou causar dano excessivo.", level: "B2" },
        { pt: "legislação", translations: { en: "legislation", fr: "législation", es: "legislación" }, classe: "substantivo", meaning: "Conjunto de leis sobre determinado assunto.", level: "B2" },
        { pt: "conformidade", translations: { en: "compliance", fr: "conformité", es: "cumplimiento" }, classe: "substantivo", meaning: "Aderência a normas, regras ou exigências.", level: "B2" },
        { pt: "indicador", translations: { en: "indicator", fr: "indicateur", es: "indicador" }, classe: "substantivo", meaning: "Dado ou sinal usado para medir uma situação.", level: "B2" },
        { pt: "estimativa", translations: { en: "estimate", fr: "estimation", es: "estimación" }, classe: "substantivo", meaning: "Cálculo aproximado baseado em informações disponíveis.", level: "B2" },
        { pt: "otimizar", translations: { en: "optimize", fr: "optimiser", es: "optimizar" }, classe: "verbo", meaning: "Melhorar algo para obter o melhor resultado possível.", level: "B2" },
        { pt: "mitigar", translations: { en: "mitigate", fr: "atténuer", es: "mitigar" }, classe: "verbo", meaning: "Reduzir a intensidade, risco ou impacto de algo.", level: "B2" },
        { pt: "justificar", translations: { en: "justify", fr: "justifier", es: "justificar" }, classe: "verbo", meaning: "Apresentar razões para defender uma decisão ou ideia.", level: "B2" },
        { pt: "comparar", translations: { en: "compare", fr: "comparer", es: "comparar" }, classe: "verbo", meaning: "Observar semelhanças e diferenças entre elementos.", level: "B2" },
        { pt: "prever", translations: { en: "predict", fr: "prévoir", es: "predecir" }, classe: "verbo", meaning: "Antecipar algo que pode acontecer.", level: "B2" },
        { pt: "reconhecer", translations: { en: "acknowledge", fr: "reconnaître", es: "reconocer" }, classe: "verbo", meaning: "Admitir ou identificar a existência de algo.", level: "B2" },
        { pt: "relevante", translations: { en: "relevant", fr: "pertinent", es: "relevante" }, classe: "adjetivo", meaning: "Importante para o assunto tratado.", level: "B2" },
        { pt: "abrangente", translations: { en: "comprehensive", fr: "complet", es: "integral" }, classe: "adjetivo", meaning: "Que cobre muitos aspectos de um tema.", level: "B2" },
        { pt: "gradual", translations: { en: "gradual", fr: "progressif", es: "gradual" }, classe: "adjetivo", meaning: "Que acontece aos poucos.", level: "B2" }
    ];
}

function advancedDictionaryPhrases() {
    return [
        { pt: "Se eu sair cedo, chegarei a tempo", translations: { en: "If I leave early, I will arrive on time", fr: "Si je pars tôt, j'arriverai à l'heure", es: "Si salgo temprano, llegaré a tiempo" }, level: "A2" },
        { pt: "Quando você chegar, me envie uma mensagem", translations: { en: "When you arrive, send me a message", fr: "Quand tu arrives, envoie-moi un message", es: "Cuando llegues, envíame un mensaje" }, level: "A2" },
        { pt: "A farmácia fica depois do cruzamento", translations: { en: "The pharmacy is after the intersection", fr: "La pharmacie est après le carrefour", es: "La farmacia está después del cruce" }, level: "A2" },
        { pt: "Preciso pagar a conta antes de sair", translations: { en: "I need to pay the bill before leaving", fr: "Je dois payer l'addition avant de partir", es: "Necesito pagar la cuenta antes de salir" }, level: "A2" },
        { pt: "Posso provar outro tamanho?", translations: { en: "Can I try on another size?", fr: "Puis-je essayer une autre taille ?", es: "¿Puedo probarme otra talla?" }, level: "A2" },
        { pt: "Enquanto espero, vou revisar a receita", translations: { en: "While I wait, I will review the recipe", fr: "Pendant que j'attends, je vais revoir la recette", es: "Mientras espero, voy a revisar la receta" }, level: "A2" },
        { pt: "Portanto, vamos mudar o horário", translations: { en: "Therefore, we will change the time", fr: "Donc, nous allons changer l'horaire", es: "Por lo tanto, vamos a cambiar el horario" }, level: "A2" },
        { pt: "Apesar de estar nervoso, fiz uma boa entrevista", translations: { en: "Despite being nervous, I had a good interview", fr: "Malgré ma nervosité, j'ai fait un bon entretien", es: "A pesar de estar nervioso, hice una buena entrevista" }, level: "B1" },
        { pt: "Se a candidatura for aceita, começo em agosto", translations: { en: "If the application is accepted, I start in August", fr: "Si la candidature est acceptée, je commence en août", es: "Si aceptan la candidatura, empiezo en agosto" }, level: "B1" },
        { pt: "O relatório apresentou resultados claros", translations: { en: "The report presented clear results", fr: "Le rapport a présenté des résultats clairs", es: "El informe presentó resultados claros" }, level: "B1" },
        { pt: "A pesquisa apoia essa conclusão", translations: { en: "The research supports this conclusion", fr: "La recherche soutient cette conclusion", es: "La investigación apoya esa conclusión" }, level: "B1" },
        { pt: "Discordo da ideia, mas entendo a vantagem", translations: { en: "I disagree with the idea, but I understand the advantage", fr: "Je ne suis pas d'accord avec l'idée, mais je comprends l'avantage", es: "Discrepo de la idea, pero entiendo la ventaja" }, level: "B1" },
        { pt: "Enquanto fazia o treinamento, aprendi muito", translations: { en: "While I was doing the training, I learned a lot", fr: "Pendant que je faisais la formation, j'ai beaucoup appris", es: "Mientras hacía la capacitación, aprendí mucho" }, level: "B1" },
        { pt: "Meu objetivo é desenvolver uma carreira internacional", translations: { en: "My goal is to develop an international career", fr: "Mon objectif est de développer une carrière internationale", es: "Mi objetivo es desarrollar una carrera internacional" }, level: "B1" },
        { pt: "A viabilidade do projeto depende dos recursos disponíveis", translations: { en: "The feasibility of the project depends on the available resources", fr: "La faisabilité du projet dépend des ressources disponibles", es: "La viabilidad del proyecto depende de los recursos disponibles" }, level: "B2" },
        { pt: "Essa abordagem aumenta a eficiência sem reduzir a qualidade", translations: { en: "This approach increases efficiency without reducing quality", fr: "Cette approche augmente l'efficacité sans réduire la qualité", es: "Este enfoque aumenta la eficiencia sin reducir la calidad" }, level: "B2" },
        { pt: "O critério principal deve ser a transparência", translations: { en: "The main criterion should be transparency", fr: "Le critère principal doit être la transparence", es: "El criterio principal debe ser la transparencia" }, level: "B2" },
        { pt: "Desde que a privacidade seja protegida, podemos usar os dados", translations: { en: "Provided that privacy is protected, we can use the data", fr: "Pourvu que la confidentialité soit protégée, nous pouvons utiliser les données", es: "Siempre que la privacidad esté protegida, podemos usar los datos" }, level: "B2" },
        { pt: "Além disso, precisamos reconhecer possíveis vieses", translations: { en: "Moreover, we need to acknowledge possible biases", fr: "En outre, nous devons reconnaître des biais possibles", es: "Además, necesitamos reconocer posibles sesgos" }, level: "B2" },
        { pt: "A decisão deve considerar evidências confiáveis", translations: { en: "The decision should consider reliable evidence", fr: "La décision doit considérer des preuves fiables", es: "La decisión debe considerar evidencias fiables" }, level: "B2" },
        { pt: "Implementar a proposta exige planejamento cuidadoso", translations: { en: "Implementing the proposal requires careful planning", fr: "Mettre en œuvre la proposition exige une planification soigneuse", es: "Implementar la propuesta exige una planificación cuidadosa" }, level: "B2" },
        { pt: "Precisamos mitigar o risco antes de avançar", translations: { en: "We need to mitigate the risk before moving forward", fr: "Nous devons atténuer le risque avant d'avancer", es: "Necesitamos mitigar el riesgo antes de avanzar" }, level: "B2" },
        { pt: "A equipe comparou indicadores de desempenho", translations: { en: "The team compared performance indicators", fr: "L'équipe a comparé des indicateurs de performance", es: "El equipo comparó indicadores de desempeño" }, level: "B2" },
        { pt: "A legislação exige conformidade e transparência", translations: { en: "The legislation requires compliance and transparency", fr: "La législation exige conformité et transparence", es: "La legislación exige cumplimiento y transparencia" }, level: "B2" }
    ];
}

function expandedDictionaryConcepts() {
    return [
        { pt: "eu", translations: { en: "I", fr: "je", es: "yo" }, classe: "pronome", meaning: "Pronome usado pela pessoa que fala.", level: "A1" },
        { pt: "você", translations: { en: "you", fr: "tu", es: "tú" }, classe: "pronome", meaning: "Pronome usado para falar diretamente com alguém.", level: "A1" },
        { pt: "ele", translations: { en: "he", fr: "il", es: "él" }, classe: "pronome", meaning: "Pronome para uma pessoa masculina.", level: "A1" },
        { pt: "ela", translations: { en: "she", fr: "elle", es: "ella" }, classe: "pronome", meaning: "Pronome para uma pessoa feminina.", level: "A1" },
        { pt: "nós", translations: { en: "we", fr: "nous", es: "nosotros" }, classe: "pronome", meaning: "Pronome para a pessoa que fala junto com outras.", level: "A1" },
        { pt: "eles", translations: { en: "they", fr: "ils", es: "ellos" }, classe: "pronome", meaning: "Pronome para um grupo de pessoas ou coisas.", level: "A1" },
        { pt: "hoje", translations: { en: "today", fr: "aujourd'hui", es: "hoy" }, classe: "advérbio", meaning: "O dia atual.", level: "A1" },
        { pt: "agora", translations: { en: "now", fr: "maintenant", es: "ahora" }, classe: "advérbio", meaning: "Neste momento.", level: "A1" },
        { pt: "pequeno", translations: { en: "small", fr: "petit", es: "pequeño" }, classe: "adjetivo", meaning: "De tamanho reduzido.", level: "A1" },
        { pt: "grande", translations: { en: "big", fr: "grand", es: "grande" }, classe: "adjetivo", meaning: "De tamanho elevado.", level: "A1" },
        { pt: "banheiro", translations: { en: "bathroom", fr: "salle de bain", es: "baño" }, classe: "substantivo", meaning: "Cômodo usado para higiene pessoal.", level: "A1" },
        { pt: "quarto", translations: { en: "bedroom", fr: "chambre", es: "dormitorio" }, classe: "substantivo", meaning: "Cômodo usado para dormir.", level: "A1" },
        { pt: "cozinha", translations: { en: "kitchen", fr: "cuisine", es: "cocina" }, classe: "substantivo", meaning: "Cômodo onde se prepara comida.", level: "A1" },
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
        { pt: "consulta médica", translations: { en: "doctor's appointment", fr: "rendez-vous médical", es: "cita médica" }, classe: "substantivo", meaning: "Consulta marcada com profissional de saúde.", level: "A2" },
        { pt: "recibo", translations: { en: "receipt", fr: "reçu", es: "recibo" }, classe: "substantivo", meaning: "Comprovante de pagamento.", level: "A2" },
        { pt: "meta", translations: { en: "target", fr: "cible", es: "meta" }, classe: "substantivo", meaning: "Resultado específico que alguém quer alcançar.", level: "B1" },
        { pt: "resultado final", translations: { en: "final result", fr: "résultat final", es: "resultado final" }, classe: "substantivo", meaning: "Resultado obtido ao terminar um processo.", level: "B1" },
        { pt: "prazo curto", translations: { en: "short deadline", fr: "délai court", es: "plazo corto" }, classe: "expressão", meaning: "Tempo pequeno para concluir uma tarefa.", level: "B1" },
        { pt: "feedback", translations: { en: "feedback", fr: "retour", es: "retroalimentación" }, classe: "substantivo", meaning: "Comentário usado para melhorar algo.", level: "B1" },
        { pt: "abrangente", translations: { en: "comprehensive", fr: "complet", es: "integral" }, classe: "adjetivo", meaning: "Que cobre muitos aspectos de um tema.", level: "B2" },
        { pt: "gradual", translations: { en: "gradual", fr: "progressif", es: "gradual" }, classe: "adjetivo", meaning: "Que acontece aos poucos.", level: "B2" }
    ];
}

function expandedDictionaryPhrases() {
    return [
        { pt: "Eu estou pronto", translations: { en: "I am ready", fr: "Je suis prêt", es: "Estoy listo" }, level: "A1" },
        { pt: "Você é meu amigo", translations: { en: "You are my friend", fr: "Tu es mon ami", es: "Tú eres mi amigo" }, level: "A1" },
        { pt: "Ela está na sala", translations: { en: "She is in the room", fr: "Elle est dans la salle", es: "Ella está en la sala" }, level: "A1" },
        { pt: "Nós gostamos da escola", translations: { en: "We like school", fr: "Nous aimons l'école", es: "Nos gusta la escuela" }, level: "A1" },
        { pt: "Eu tenho uma pergunta", translations: { en: "I have a question", fr: "J'ai une question", es: "Tengo una pregunta" }, level: "A1" },
        { pt: "Meu ônibus chega às oito", translations: { en: "My bus arrives at eight", fr: "Mon bus arrive à huit heures", es: "Mi autobús llega a las ocho" }, level: "A2" },
        { pt: "Preciso confirmar a reserva do hotel", translations: { en: "I need to confirm the hotel reservation", fr: "Je dois confirmer la réservation de l'hôtel", es: "Necesito confirmar la reserva del hotel" }, level: "A2" },
        { pt: "Onde posso pegar o metrô?", translations: { en: "Where can I take the subway?", fr: "Où puis-je prendre le métro ?", es: "¿Dónde puedo tomar el metro?" }, level: "A2" },
        { pt: "Gostaria de ver o cardápio", translations: { en: "I would like to see the menu", fr: "Je voudrais voir le menu", es: "Quisiera ver el menú" }, level: "A2" },
        { pt: "Tenho uma consulta médica amanhã", translations: { en: "I have a doctor's appointment tomorrow", fr: "J'ai un rendez-vous médical demain", es: "Tengo una cita médica mañana" }, level: "A2" },
        { pt: "O feedback ajudou a melhorar o desempenho", translations: { en: "The feedback helped improve performance", fr: "Le retour a aidé à améliorer la performance", es: "La retroalimentación ayudó a mejorar el desempeño" }, level: "B1" },
        { pt: "A colaboração deixou o processo mais rápido", translations: { en: "Collaboration made the process faster", fr: "La collaboration a rendu le processus plus rapide", es: "La colaboración hizo el proceso más rápido" }, level: "B1" },
        { pt: "Precisamos entender o contexto antes de opinar", translations: { en: "We need to understand the context before giving an opinion", fr: "Nous devons comprendre le contexte avant de donner un avis", es: "Necesitamos entender el contexto antes de opinar" }, level: "B1" },
        { pt: "O resultado final depende do planejamento", translations: { en: "The final result depends on planning", fr: "Le résultat final dépend de la planification", es: "El resultado final depende de la planificación" }, level: "B1" },
        { pt: "A estimativa ajuda a prever custos futuros", translations: { en: "The estimate helps predict future costs", fr: "L'estimation aide à prévoir les coûts futurs", es: "La estimación ayuda a predecir costos futuros" }, level: "B2" },
        { pt: "Devemos justificar a decisão com evidências", translations: { en: "We should justify the decision with evidence", fr: "Nous devons justifier la décision avec des preuves", es: "Debemos justificar la decisión con evidencias" }, level: "B2" },
        { pt: "Uma abordagem abrangente considera vários fatores", translations: { en: "A comprehensive approach considers several factors", fr: "Une approche complète considère plusieurs facteurs", es: "Un enfoque integral considera varios factores" }, level: "B2" },
        { pt: "A mudança será gradual para reduzir impactos", translations: { en: "The change will be gradual to reduce impacts", fr: "Le changement sera progressif pour réduire les impacts", es: "El cambio será gradual para reducir impactos" }, level: "B2" },
        { pt: "O objetivo é otimizar recursos sem perder qualidade", translations: { en: "The goal is to optimize resources without losing quality", fr: "L'objectif est d'optimiser les ressources sans perdre en qualité", es: "El objetivo es optimizar recursos sin perder calidad" }, level: "B2" }
    ];
}

function allDictionaryEntries() {
    if (allDictionaryEntriesCache) return allDictionaryEntriesCache;
    const entries = [
        ...dictionaryConcepts.map(item => ({
            kind: "word",
            languages: { pt: item.pt, ...item.translations },
            classe: item.classe,
            meaning: item.meaning,
            level: item.level
        })),
        ...dictionaryPhrases.map(item => ({
            kind: "phrase",
            languages: { pt: item.pt, ...item.translations },
            classe: "frase",
            meaning: `Frase de nível ${item.level}.`,
            level: item.level
        }))
    ];
    const seen = new Set();
    allDictionaryEntriesCache = entries.filter(entry => {
        const key = `${entry.kind}:${Object.entries(entry.languages).map(([lang, value]) => `${lang}:${normalize(value)}`).join("|")}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
    });
    return allDictionaryEntriesCache;
}

function entriesForPair() {
    return allDictionaryEntries()
        .map(entry => ({
            ...entry,
            source: entry.languages[sourceLanguage],
            target: entry.languages[targetLanguage]
        }))
        .filter(entry => entry.source && entry.target);
}

function languageOptions(selected) {
    return Object.entries(languageNames)
        .map(([key, label]) => `<option value="${key}" ${key === selected ? "selected" : ""}>${label}</option>`)
        .join("");
}

function normalizeLanguagePair(changed) {
    if (sourceLanguage !== targetLanguage) return;
    const keys = Object.keys(languageNames);
    if (changed === "source") {
        targetLanguage = keys.find(key => key !== sourceLanguage) || "en";
    } else {
        sourceLanguage = keys.find(key => key !== targetLanguage) || "pt";
    }
}

function renderDictionary() {
    const suggestions = entriesForPair()
        .filter(entry => entry.kind === "word")
        .slice(0, 6)
        .map(entry => entry.source);

    dictionaryApp.innerHTML = `
        <div class="dictionary-head">
            <div>
                <strong>${dictionaryLabels.title}</strong>
                <small>${dictionaryLabels.intro}</small>
            </div>
            <span>${languageNames[sourceLanguage]} → ${languageNames[targetLanguage]}</span>
        </div>

        <div class="translator-grid">
            <section class="translator-panel">
                <label class="translator-select-row" for="sourceLanguage">
                    <span>${dictionaryLabels.source}</span>
                    <select id="sourceLanguage">${languageOptions(sourceLanguage)}</select>
                </label>
                <textarea id="dictionaryInput" rows="3" autocomplete="off" placeholder="${dictionaryLabels.sourcePlaceholder}"></textarea>
                <div class="translator-panel-actions">
                    <button type="button" data-speak-source aria-label="${dictionaryLabels.listen}">🔊</button>
                </div>
            </section>

            <button type="button" class="dictionary-swap" data-dictionary-swap aria-label="${dictionaryLabels.swap}" title="${dictionaryLabels.swap}">⇄</button>

            <section class="translator-panel translator-output-panel">
                <label class="translator-select-row" for="targetLanguage">
                    <span>${dictionaryLabels.target}</span>
                    <select id="targetLanguage">${languageOptions(targetLanguage)}</select>
                </label>
                <textarea id="dictionaryOutput" rows="3" readonly placeholder="${dictionaryLabels.targetPlaceholder}"></textarea>
                <div class="translator-panel-actions">
                    <button type="button" data-speak-target aria-label="${dictionaryLabels.listen}">🔊</button>
                    <button type="button" data-copy-translation>${dictionaryLabels.copy}</button>
                </div>
            </section>
        </div>

        <div class="dictionary-actions translator-actions">
            <button type="button" data-dictionary-action="translate">${dictionaryLabels.translate}</button>
            <button type="button" data-dictionary-action="clear">${dictionaryLabels.clear}</button>
        </div>

        <div class="dictionary-result" id="dictionaryResult" aria-live="polite"></div>

        <div class="dictionary-examples">
            <span>${dictionaryLabels.examples}</span>
            ${suggestions.map(item => `<button type="button" data-dictionary-suggestion="${escapeHtml(item)}">${escapeHtml(item)}</button>`).join("")}
        </div>
    `;

    const input = document.getElementById("dictionaryInput");
    const output = document.getElementById("dictionaryOutput");
    const result = document.getElementById("dictionaryResult");
    const sourceSelect = document.getElementById("sourceLanguage");
    const targetSelect = document.getElementById("targetLanguage");

    sourceSelect.onchange = () => {
        const currentText = input.value;
        sourceLanguage = sourceSelect.value;
        normalizeLanguagePair("source");
        renderDictionary();
        restoreAndTranslate(currentText);
    };

    targetSelect.onchange = () => {
        const currentText = input.value;
        targetLanguage = targetSelect.value;
        normalizeLanguagePair("target");
        renderDictionary();
        restoreAndTranslate(currentText);
    };

    dictionaryApp.querySelector("[data-dictionary-swap]").onclick = () => {
        const oldSource = sourceLanguage;
        sourceLanguage = targetLanguage;
        targetLanguage = oldSource;
        const previousOutput = output.value;
        renderDictionary();
        const nextInput = document.getElementById("dictionaryInput");
        const nextOutput = document.getElementById("dictionaryOutput");
        const nextResult = document.getElementById("dictionaryResult");
        nextInput.value = previousOutput || input.value;
        const translation = translateLocal(nextInput.value);
        nextOutput.value = translation.text;
        renderDictionaryDetails(nextInput.value, translation, nextResult);
        nextInput.focus();
    };

    dictionaryApp.querySelector("[data-dictionary-action='translate']").onclick = translateIntoOutput;
    dictionaryApp.querySelector("[data-dictionary-action='clear']").onclick = () => {
        input.value = "";
        output.value = "";
        result.innerHTML = "";
        input.focus();
    };

    dictionaryApp.querySelector("[data-speak-source]").onclick = () => speak(input.value, sourceLanguage);
    dictionaryApp.querySelector("[data-speak-target]").onclick = () => speak(output.value, targetLanguage);
    dictionaryApp.querySelector("[data-copy-translation]").onclick = async () => {
        if (!output.value.trim()) return;
        try {
            await navigator.clipboard.writeText(output.value);
            showDictionaryMessage(dictionaryLabels.copied);
        } catch (error) {
            showDictionaryMessage(output.value);
        }
    };

    input.addEventListener("keydown", event => {
        if (event.key !== "Enter" || !event.ctrlKey) return;
        event.preventDefault();
        translateIntoOutput();
    });

    input.addEventListener("input", () => {
        if (input.value.trim()) return;
        output.value = "";
        result.innerHTML = "";
    });

    dictionaryApp.querySelectorAll("[data-dictionary-suggestion]").forEach(button => {
        button.onclick = () => {
            input.value = button.dataset.dictionarySuggestion;
            translateIntoOutput();
            input.focus();
        };
    });

    function translateIntoOutput() {
        const translation = translateLocal(input.value);
        output.value = translation.text;
        renderDictionaryDetails(input.value, translation, result);
    }
}

function restoreAndTranslate(text) {
    const input = document.getElementById("dictionaryInput");
    const output = document.getElementById("dictionaryOutput");
    const result = document.getElementById("dictionaryResult");
    if (!input || !output || !result) return;
    input.value = text || "";
    if (!input.value.trim()) return;
    const translation = translateLocal(input.value);
    output.value = translation.text;
    renderDictionaryDetails(input.value, translation, result);
}

function renderDictionarySettings() {
    const bar = document.querySelector(".lang-switch");
    if (!bar) return;

    let settingsWrapper = document.getElementById("settingsControl");
    if (!settingsWrapper) {
        settingsWrapper = document.createElement("div");
        settingsWrapper.id = "settingsControl";
        settingsWrapper.className = "settings-control";
        settingsWrapper.innerHTML = `
            <button id="settingsToggle" type="button" class="settings-toggle" aria-haspopup="true"></button>
            <div id="settingsMenu" class="settings-menu" hidden></div>
        `;
        bar.appendChild(settingsWrapper);
    }

    const settingsToggle = settingsWrapper.querySelector("#settingsToggle");
    const settingsMenu = settingsWrapper.querySelector("#settingsMenu");
    settingsToggle.innerText = "⚙";
    settingsToggle.title = dictionaryLabels.settings;
    settingsToggle.setAttribute("aria-label", dictionaryLabels.openSettings);
    settingsToggle.setAttribute("aria-expanded", dictionarySettingsOpen ? "true" : "false");
    settingsToggle.classList.toggle("active", dictionarySettingsOpen);
    settingsToggle.onclick = event => {
        event.stopPropagation();
        dictionarySettingsOpen = !dictionarySettingsOpen;
        renderDictionarySettings();
    };

    const resetOptions = [
        { label: dictionaryLabels.resetAll, language: "" },
        { label: dictionaryLabels.resetEnglish, language: "en" },
        { label: dictionaryLabels.resetSpanish, language: "es" },
        { label: dictionaryLabels.resetFrench, language: "fr" }
    ];
    settingsMenu.hidden = !dictionarySettingsOpen;
    settingsMenu.innerHTML = `
        <strong class="settings-title">${dictionaryLabels.settings}</strong>
        <button type="button" data-settings-action="logout">${dictionaryLabels.signOut}</button>
        <span class="settings-label">${dictionaryLabels.resetProgress}</span>
        ${resetOptions.map(option => `<button type="button" data-reset-language="${option.language}">${option.label}</button>`).join("")}
    `;
    settingsMenu.querySelector("[data-settings-action='logout']").onclick = logout;
    settingsMenu.querySelectorAll("[data-reset-language]").forEach(button => {
        button.onclick = () => resetDictionaryProgress(button.dataset.resetLanguage, button.innerText);
    });
}

async function resetDictionaryProgress(language, label) {
    if (!window.confirm(dictionaryLabels.resetConfirm(label.toLowerCase()))) return;

    try {
        await HomewrksAPI.resetProgress(language || "");
        dictionarySettingsOpen = false;
        renderDictionarySettings();
        showDictionaryMessage(dictionaryLabels.resetDone);
    } catch (error) {
        showDictionaryMessage(error.message || "Não foi possível resetar o progresso.");
    }
}

function showDictionaryMessage(message) {
    if (!studentLine) return;
    const original = studentLine.innerText;
    studentLine.innerText = message;
    window.setTimeout(() => {
        if (studentLine.innerText === message) studentLine.innerText = original;
    }, 2600);
}

function renderDictionaryDetails(value, translation, resultEl) {
    const term = normalize(value);
    if (!term) {
        resultEl.innerHTML = "";
        return;
    }

    const entries = entriesForPair();
    const exact = entries.filter(entry => normalize(entry.source) === term || normalize(entry.target) === normalize(translation.text));
    const partial = entries.filter(entry => {
        if (exact.includes(entry)) return false;
        return normalize(entry.source).includes(term) || normalize(entry.target).includes(term);
    });
    const results = [...exact, ...partial].slice(0, 5);

    if (!results.length) {
        resultEl.innerHTML = `
            <article class="translation-result">
                <span>${translation.exact ? dictionaryLabels.exact : dictionaryLabels.approximate}</span>
                <strong>${escapeHtml(translation.text)}</strong>
                <small>${escapeHtml(translation.note)}</small>
            </article>
        `;
        return;
    }

    resultEl.innerHTML = `
        <div class="dictionary-detail-title">${dictionaryLabels.details}</div>
        ${results.map(entry => `
            <article class="dictionary-entry">
                <div>
                    <strong>${escapeHtml(entry.target)}</strong>
                    <span>${escapeHtml(entry.source)}</span>
                </div>
                <p><b>${escapeHtml(entry.classe)}</b> · ${escapeHtml(entry.meaning)}</p>
                <small>${entry.level} · ${languageNames[sourceLanguage]} → ${languageNames[targetLanguage]}</small>
                <button type="button" aria-label="${dictionaryLabels.listen}" data-speak-word="${escapeHtml(entry.target)}">🔊</button>
            </article>
        `).join("")}
    `;

    resultEl.querySelectorAll("[data-speak-word]").forEach(button => {
        button.onclick = () => speak(button.dataset.speakWord, targetLanguage);
    });
}

function translateLocal(text) {
    const raw = text.trim();
    if (!raw) return { text: "", exact: false, note: "" };
    if (sourceLanguage === targetLanguage) {
        return { text: raw, exact: true, note: "Origem e destino estão no mesmo idioma." };
    }

    const entries = entriesForPair();
    const normalized = normalize(raw);
    const exact = entries.find(entry => normalize(entry.source) === normalized);

    if (exact) {
        return { text: exact.target, exact: true, note: exact.meaning };
    }

    const map = new Map();
    entries
        .filter(entry => entry.kind === "word")
        .forEach(entry => map.set(normalize(entry.source), entry.target));

    const translated = raw.split(/(\s+)/).map(part => translatePart(part, map)).join("");
    const changed = normalize(translated) !== normalized;

    return {
        text: translated,
        exact: false,
        note: changed ? "Tradução didática gerada pelo vocabulário local." : "Algumas palavras ainda não estão no banco local."
    };
}

function translatePart(part, map) {
    const start = part.match(/^[("“¿¡]*/)?.[0] || "";
    const end = part.match(/[.,;:!?)"”]*$/)?.[0] || "";
    const middle = part.slice(start.length, part.length - end.length);
    const translation = map.get(normalize(cleanToken(middle)));
    if (!translation) return part;
    return `${start}${keepCapitalization(middle, translation)}${end}`;
}

function speak(text, lang = targetLanguage) {
    if (!String(text || "").trim()) return;
    if (!("speechSynthesis" in window)) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = speechLocales[lang] || "en-US";
    utterance.rate = 0.86;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
}

function cleanToken(token) {
    return String(token || "")
        .replace(/[.,;:!?¿¡"“”]/g, "")
        .replace(/[()]/g, "")
        .trim();
}

function keepCapitalization(original, translation) {
    if (!original) return translation;
    if (original === original.toUpperCase()) return translation.toUpperCase();
    if (original[0] === original[0].toUpperCase()) return translation.charAt(0).toUpperCase() + translation.slice(1);
    return translation;
}

function normalize(value) {
    return String(value || "")
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[.!?¿¡,;:"“”()]/g, "")
        .replace(/[’']/g, "")
        .replace(/-/g, " ")
        .replace(/\s+/g, " ");
}

function escapeHtml(value) {
    return String(value || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

async function prepareDictionaryUser() {
    try {
        const { user } = await HomewrksAPI.me();
        if (!user) {
            window.location.href = "index.html";
            return;
        }
        if (studentLine) studentLine.innerText = "";
    } catch (error) {
        if (studentLine) studentLine.innerText = "Modo demo: tradutor liberado, login indisponível.";
    }
}

async function logout() {
    try {
        await HomewrksAPI.logout();
    } finally {
        window.location.href = "index.html";
    }
}

document.addEventListener("click", event => {
    const settings = document.getElementById("settingsControl");
    if (!dictionarySettingsOpen || settings?.contains(event.target)) return;
    dictionarySettingsOpen = false;
    renderDictionarySettings();
});

document.addEventListener("keydown", event => {
    if (event.key !== "Escape" || !dictionarySettingsOpen) return;
    dictionarySettingsOpen = false;
    renderDictionarySettings();
});

renderDictionary();
renderDictionarySettings();
prepareDictionaryUser();
