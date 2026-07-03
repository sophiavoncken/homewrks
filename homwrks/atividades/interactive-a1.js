const sentenceBuilderEn = {
    titulo: "Sentence Builder",
    nivel: "A1",
    atividades: [
        {
            tipo: "ordenar",
            pergunta: "Build the sentence.",
            palavras: ["am", "I", "student", "a"],
            resposta: ["I", "am", "a", "student"],
            dica: "Start with the subject: I."
        },
        {
            tipo: "banco",
            pergunta: "Complete with the correct verb.",
            frase: ["She", "___", "English", "every", "day."],
            opcoes: ["study", "studies", "studying"],
            resposta: "studies",
            explicacao: "With she/he/it, use studies."
        },
        {
            tipo: "pares",
            pergunta: "Match the opposites.",
            pares: [["big", "small"], ["hot", "cold"], ["happy", "sad"]],
            explicacao: "These are common opposite adjectives."
        },
        {
            tipo: "classificar",
            pergunta: "Classify the words.",
            opcoes: ["apple", "mother", "bread", "father"],
            categorias: [
                { nome: "Food", itens: ["apple", "bread"] },
                { nome: "Family", itens: ["mother", "father"] }
            ],
            explicacao: "Apple and bread are food; mother and father are family."
        },
        {
            tipo: "escrita",
            pergunta: "Listen and write the question.",
            audio: "Where are you from?",
            resposta: "where are you from",
            respostas: ["where are you from", "where are you from?"],
            placeholder: "question"
        }
    ]
};

const listeningLabEn = {
    titulo: "Listening Lab",
    nivel: "A1",
    atividades: [
        {
            tipo: "escrita",
            pergunta: "Listen and type the sentence.",
            audio: "I like music",
            resposta: "i like music",
            placeholder: "sentence"
        },
        {
            tipo: "banco",
            pergunta: "Choose the word you hear.",
            audio: "teacher",
            frase: ["The", "___", "is", "in", "class."],
            opcoes: ["teacher", "table", "ticket"],
            resposta: "teacher"
        },
        {
            tipo: "ordenar",
            pergunta: "Order the words after listening.",
            audio: "We are friends",
            palavras: ["friends", "We", "are"],
            resposta: ["We", "are", "friends"]
        },
        {
            tipo: "pares",
            pergunta: "Match sound words to meanings.",
            pares: [["good morning", "bom dia"], ["thank you", "obrigado"], ["please", "por favor"]]
        },
        {
            tipo: "classificar",
            pergunta: "Classify the classroom sounds.",
            opcoes: ["book", "pencil", "sister", "brother"],
            categorias: [
                { nome: "School", itens: ["book", "pencil"] },
                { nome: "Family", itens: ["sister", "brother"] }
            ]
        }
    ]
};

const miniDialoguesEn = {
    titulo: "Mini Dialogues",
    nivel: "A1",
    atividades: [
        {
            tipo: "banco",
            pergunta: "Complete the dialogue.",
            frase: ["A:", "How", "are", "you?", "B:", "I", "am", "___."],
            opcoes: ["fine", "from", "name"],
            resposta: "fine"
        },
        {
            tipo: "ordenar",
            pergunta: "Build the question.",
            palavras: ["your", "What", "name", "is"],
            resposta: ["What", "is", "your", "name"]
        },
        {
            tipo: "pares",
            pergunta: "Match question and answer.",
            pares: [["What is your name?", "My name is Ana."], ["Where are you from?", "I am from Brazil."], ["How old are you?", "I am ten."]]
        },
        {
            tipo: "classificar",
            pergunta: "Classify dialogue phrases.",
            opcoes: ["hello", "goodbye", "thanks", "see you"],
            categorias: [
                { nome: "Greeting", itens: ["hello", "thanks"] },
                { nome: "Leaving", itens: ["goodbye", "see you"] }
            ]
        },
        {
            tipo: "escrita",
            pergunta: "Write a short answer: Are you a student?",
            resposta: "yes i am",
            respostas: ["yes i am", "yes, i am"],
            placeholder: "answer"
        }
    ]
};

const wordFamiliesEn = {
    titulo: "Word Families",
    nivel: "A1",
    atividades: [
        {
            tipo: "classificar",
            pergunta: "Put each word in the right notebook.",
            opcoes: ["red", "blue", "Monday", "Friday"],
            categorias: [
                { nome: "Colors", itens: ["red", "blue"] },
                { nome: "Days", itens: ["Monday", "Friday"] }
            ]
        },
        {
            tipo: "pares",
            pergunta: "Match the translation.",
            pares: [["water", "água"], ["bread", "pão"], ["house", "casa"]]
        },
        {
            tipo: "banco",
            pergunta: "Complete the phrase.",
            frase: ["My", "favorite", "color", "is", "___."],
            opcoes: ["green", "school", "sister"],
            resposta: "green"
        },
        {
            tipo: "ordenar",
            pergunta: "Build a food sentence.",
            palavras: ["like", "I", "apples"],
            resposta: ["I", "like", "apples"]
        },
        {
            tipo: "escrita",
            pergunta: "Listen and write the word.",
            audio: "family",
            resposta: "family",
            placeholder: "word"
        }
    ]
};

const smartReviewEn = {
    titulo: "Smart Review",
    nivel: "A1",
    atividades: [
        {
            tipo: "banco",
            pergunta: "Choose the correct article.",
            frase: ["I", "have", "___", "orange."],
            opcoes: ["a", "an", "the"],
            resposta: "an"
        },
        {
            tipo: "ordenar",
            pergunta: "Order the negative sentence.",
            palavras: ["not", "She", "is", "tired"],
            resposta: ["She", "is", "not", "tired"]
        },
        {
            tipo: "pares",
            pergunta: "Match pronouns.",
            pares: [["Jane", "she"], ["Tom", "he"], ["the book", "it"]]
        },
        {
            tipo: "classificar",
            pergunta: "Classify singular and plural.",
            opcoes: ["book", "children", "apple", "boxes"],
            categorias: [
                { nome: "Singular", itens: ["book", "apple"] },
                { nome: "Plural", itens: ["children", "boxes"] }
            ]
        },
        {
            tipo: "escrita",
            pergunta: "Write the question form: You are ready.",
            resposta: "are you ready",
            respostas: ["are you ready", "are you ready?"],
            placeholder: "question"
        }
    ]
};

const translationMatchEn = {
    titulo: "Portuguese Match Game",
    nivel: "A1",
    atividades: [
        {
            tipo: "pares",
            modo: "game",
            visiveis: 4,
            pergunta: "Match Portuguese to English.",
            colunas: ["Português", "English"],
            imagem: { src: "imagens/basics.svg", alt: "Basic vocabulary illustration", legenda: "Basic words" },
            pares: [["casa", "house"], ["água", "water"], ["livro", "book"], ["amigo", "friend"], ["escola", "school"], ["sol", "sun"], ["gato", "cat"], ["mesa", "table"]],
            explicacao: "Connect each Portuguese word to its English match."
        },
        {
            tipo: "pares",
            modo: "game",
            visiveis: 4,
            pergunta: "Match classroom words.",
            colunas: ["Português", "English"],
            imagem: { src: "imagens/classroom.svg", alt: "Classroom illustration", legenda: "Classroom words" },
            pares: [["lápis", "pencil"], ["mesa", "table"], ["cadeira", "chair"], ["professor", "teacher"], ["quadro", "board"], ["mochila", "backpack"], ["caderno", "notebook"], ["borracha", "eraser"]]
        },
        {
            tipo: "pares",
            modo: "game",
            visiveis: 4,
            pergunta: "Match family words.",
            colunas: ["Português", "English"],
            imagem: { src: "imagens/family.svg", alt: "Family illustration", legenda: "Family words" },
            pares: [["mãe", "mother"], ["pai", "father"], ["irmã", "sister"], ["irmão", "brother"], ["avó", "grandmother"], ["avô", "grandfather"], ["bebê", "baby"], ["família", "family"]]
        },
        {
            tipo: "pares",
            modo: "game",
            visiveis: 4,
            pergunta: "Match food words.",
            colunas: ["Português", "English"],
            imagem: { src: "imagens/food.svg", alt: "Food illustration", legenda: "Food words" },
            pares: [["pão", "bread"], ["maçã", "apple"], ["leite", "milk"], ["ovo", "egg"], ["arroz", "rice"], ["queijo", "cheese"], ["água", "water"], ["banana", "banana"]]
        },
        {
            tipo: "pares",
            modo: "game",
            visiveis: 4,
            pergunta: "Match useful phrases.",
            colunas: ["Português", "English"],
            imagem: { src: "imagens/phrases.svg", alt: "Speech bubbles illustration", legenda: "Useful phrases" },
            pares: [["bom dia", "good morning"], ["obrigado", "thank you"], ["por favor", "please"], ["até logo", "see you later"], ["olá", "hello"], ["desculpa", "sorry"], ["boa noite", "good night"], ["sim", "yes"]]
        }
    ]
};

const phraseBuilderFr = {
    titulo: "Atelier de phrases",
    nivel: "A1",
    atividades: [
        {
            tipo: "ordenar",
            pergunta: "Construisez la phrase.",
            palavras: ["suis", "Je", "étudiant"],
            resposta: ["Je", "suis", "étudiant"],
            dica: "Commencez par Je."
        },
        {
            tipo: "banco",
            pergunta: "Complétez avec le bon verbe.",
            frase: ["Elle", "___", "française."],
            opcoes: ["suis", "es", "est"],
            resposta: "est"
        },
        {
            tipo: "pares",
            pergunta: "Associez les opposés.",
            pares: [["grand", "petit"], ["chaud", "froid"], ["content", "triste"]]
        },
        {
            tipo: "classificar",
            pergunta: "Classez les mots.",
            opcoes: ["pomme", "mère", "pain", "père"],
            categorias: [
                { nome: "Nourriture", itens: ["pomme", "pain"] },
                { nome: "Famille", itens: ["mère", "père"] }
            ]
        },
        {
            tipo: "escrita",
            pergunta: "Écoutez et écrivez la question.",
            audio: "Où habites-tu ?",
            resposta: "ou habites tu",
            respostas: ["où habites-tu", "ou habites tu", "où habites tu"],
            placeholder: "question"
        }
    ]
};

const listeningLabFr = {
    titulo: "Laboratoire d'écoute",
    nivel: "A1",
    atividades: [
        {
            tipo: "escrita",
            pergunta: "Écoutez et tapez la phrase.",
            audio: "J'aime la musique",
            resposta: "j aime la musique",
            respostas: ["j'aime la musique", "j aime la musique"],
            placeholder: "phrase"
        },
        {
            tipo: "banco",
            pergunta: "Choisissez le mot entendu.",
            audio: "professeur",
            frase: ["Le", "___", "est", "en", "classe."],
            opcoes: ["professeur", "table", "ticket"],
            resposta: "professeur"
        },
        {
            tipo: "ordenar",
            pergunta: "Remettez les mots dans l'ordre.",
            audio: "Nous sommes amis",
            palavras: ["amis", "Nous", "sommes"],
            resposta: ["Nous", "sommes", "amis"]
        },
        {
            tipo: "pares",
            pergunta: "Associez expression et sens.",
            pares: [["bonjour", "bom dia"], ["merci", "obrigado"], ["s'il vous plaît", "por favor"]]
        },
        {
            tipo: "classificar",
            pergunta: "Classez les mots entendus.",
            opcoes: ["livre", "crayon", "sœur", "frère"],
            categorias: [
                { nome: "École", itens: ["livre", "crayon"] },
                { nome: "Famille", itens: ["sœur", "frère"] }
            ]
        }
    ]
};

const miniDialoguesFr = {
    titulo: "Mini dialogues",
    nivel: "A1",
    atividades: [
        {
            tipo: "banco",
            pergunta: "Complétez le dialogue.",
            frase: ["A:", "Comment", "ça", "va?", "B:", "Ça", "va", "___."],
            opcoes: ["bien", "nom", "ville"],
            resposta: "bien"
        },
        {
            tipo: "ordenar",
            pergunta: "Construisez la question.",
            palavras: ["t'appelles", "Comment", "tu"],
            resposta: ["Comment", "tu", "t'appelles"]
        },
        {
            tipo: "pares",
            pergunta: "Associez question et réponse.",
            pares: [["Comment tu t'appelles ?", "Je m'appelle Ana."], ["Tu viens d'où ?", "Je viens du Brésil."], ["Quel âge as-tu ?", "J'ai dix ans."]]
        },
        {
            tipo: "classificar",
            pergunta: "Classez les expressions.",
            opcoes: ["bonjour", "au revoir", "merci", "à bientôt"],
            categorias: [
                { nome: "Saluer", itens: ["bonjour", "merci"] },
                { nome: "Partir", itens: ["au revoir", "à bientôt"] }
            ]
        },
        {
            tipo: "escrita",
            pergunta: "Répondez : Tu es étudiant ?",
            resposta: "oui je suis",
            respostas: ["oui je suis", "oui, je suis"],
            placeholder: "réponse"
        }
    ]
};

const wordFamiliesFr = {
    titulo: "Familles de mots",
    nivel: "A1",
    atividades: [
        {
            tipo: "classificar",
            pergunta: "Classez chaque mot.",
            opcoes: ["rouge", "bleu", "lundi", "vendredi"],
            categorias: [
                { nome: "Couleurs", itens: ["rouge", "bleu"] },
                { nome: "Jours", itens: ["lundi", "vendredi"] }
            ]
        },
        {
            tipo: "pares",
            pergunta: "Associez la traduction.",
            pares: [["eau", "água"], ["pain", "pão"], ["maison", "casa"]]
        },
        {
            tipo: "banco",
            pergunta: "Complétez la phrase.",
            frase: ["Ma", "couleur", "préférée", "est", "___."],
            opcoes: ["vert", "école", "sœur"],
            resposta: "vert"
        },
        {
            tipo: "ordenar",
            pergunta: "Construisez une phrase.",
            palavras: ["aime", "J'", "les pommes"],
            resposta: ["J'", "aime", "les pommes"]
        },
        {
            tipo: "escrita",
            pergunta: "Écoutez et écrivez le mot.",
            audio: "famille",
            resposta: "famille",
            placeholder: "mot"
        }
    ]
};

const smartReviewFr = {
    titulo: "Révision active",
    nivel: "A1",
    atividades: [
        {
            tipo: "banco",
            pergunta: "Choisissez le bon article.",
            frase: ["J'ai", "___", "orange."],
            opcoes: ["un", "une", "le"],
            resposta: "une"
        },
        {
            tipo: "ordenar",
            pergunta: "Ordonnez la phrase négative.",
            palavras: ["pas", "Elle", "n'est", "fatiguée"],
            resposta: ["Elle", "n'est", "pas", "fatiguée"]
        },
        {
            tipo: "pares",
            pergunta: "Associez les pronoms.",
            pares: [["Marie", "elle"], ["Tom", "il"], ["les livres", "ils"]]
        },
        {
            tipo: "classificar",
            pergunta: "Classez singulier et pluriel.",
            opcoes: ["livre", "enfants", "pomme", "boîtes"],
            categorias: [
                { nome: "Singulier", itens: ["livre", "pomme"] },
                { nome: "Pluriel", itens: ["enfants", "boîtes"] }
            ]
        },
        {
            tipo: "escrita",
            pergunta: "Écrivez la question : Tu es prêt.",
            resposta: "es tu pret",
            respostas: ["es-tu prêt", "es tu pret", "es tu prêt"],
            placeholder: "question"
        }
    ]
};

const translationMatchFr = {
    titulo: "Jeu Português-Français",
    nivel: "A1",
    atividades: [
        {
            tipo: "pares",
            modo: "game",
            visiveis: 4,
            pergunta: "Associez le portugais au français.",
            colunas: ["Português", "Français"],
            imagem: { src: "imagens/basics.svg", alt: "Illustration de vocabulaire de base", legenda: "Mots de base" },
            pares: [["casa", "maison"], ["água", "eau"], ["livro", "livre"], ["amigo", "ami"], ["escola", "école"], ["sol", "soleil"], ["gato", "chat"], ["mesa", "table"]],
            explicacao: "Associez chaque mot portugais à son équivalent en français."
        },
        {
            tipo: "pares",
            modo: "game",
            visiveis: 4,
            pergunta: "Associez les mots de classe.",
            colunas: ["Português", "Français"],
            imagem: { src: "imagens/classroom.svg", alt: "Illustration de classe", legenda: "Mots de classe" },
            pares: [["lápis", "crayon"], ["mesa", "table"], ["cadeira", "chaise"], ["professor", "professeur"], ["quadro", "tableau"], ["mochila", "sac à dos"], ["caderno", "cahier"], ["borracha", "gomme"]]
        },
        {
            tipo: "pares",
            modo: "game",
            visiveis: 4,
            pergunta: "Associez les mots de famille.",
            colunas: ["Português", "Français"],
            imagem: { src: "imagens/family.svg", alt: "Illustration de famille", legenda: "Mots de famille" },
            pares: [["mãe", "mère"], ["pai", "père"], ["irmã", "sœur"], ["irmão", "frère"], ["avó", "grand-mère"], ["avô", "grand-père"], ["bebê", "bébé"], ["família", "famille"]]
        },
        {
            tipo: "pares",
            modo: "game",
            visiveis: 4,
            pergunta: "Associez les aliments.",
            colunas: ["Português", "Français"],
            imagem: { src: "imagens/food.svg", alt: "Illustration d'aliments", legenda: "Aliments" },
            pares: [["pão", "pain"], ["maçã", "pomme"], ["leite", "lait"], ["ovo", "œuf"], ["arroz", "riz"], ["queijo", "fromage"], ["água", "eau"], ["banana", "banane"]]
        },
        {
            tipo: "pares",
            modo: "game",
            visiveis: 4,
            pergunta: "Associez les expressions utiles.",
            colunas: ["Português", "Français"],
            imagem: { src: "imagens/phrases.svg", alt: "Illustration de bulles de dialogue", legenda: "Expressions utiles" },
            pares: [["bom dia", "bonjour"], ["obrigado", "merci"], ["por favor", "s'il vous plaît"], ["até logo", "à bientôt"], ["olá", "salut"], ["desculpa", "pardon"], ["boa noite", "bonne nuit"], ["sim", "oui"]]
        }
    ]
};

const sentenceBuilderEs = {
    titulo: "Constructor de frases",
    nivel: "A1",
    atividades: [
        {
            tipo: "ordenar",
            pergunta: "Construye la frase.",
            palavras: ["soy", "Yo", "estudiante"],
            resposta: ["Yo", "soy", "estudiante"],
            dica: "Empieza con Yo."
        },
        {
            tipo: "banco",
            pergunta: "Completa con el verbo correcto.",
            frase: ["Ella", "___", "española."],
            opcoes: ["soy", "eres", "es"],
            resposta: "es"
        },
        {
            tipo: "pares",
            pergunta: "Une los opuestos.",
            pares: [["grande", "pequeño"], ["caliente", "frío"], ["feliz", "triste"]]
        },
        {
            tipo: "classificar",
            pergunta: "Clasifica las palabras.",
            opcoes: ["manzana", "madre", "pan", "padre"],
            categorias: [
                { nome: "Comida", itens: ["manzana", "pan"] },
                { nome: "Familia", itens: ["madre", "padre"] }
            ]
        },
        {
            tipo: "escrita",
            pergunta: "Escucha y escribe la pregunta.",
            audio: "¿De dónde eres?",
            resposta: "de donde eres",
            respostas: ["de dónde eres", "de donde eres"],
            placeholder: "pregunta"
        }
    ]
};

const listeningLabEs = {
    titulo: "Laboratorio de escucha",
    nivel: "A1",
    atividades: [
        {
            tipo: "escrita",
            pergunta: "Escucha y escribe la frase.",
            audio: "Me gusta la música",
            resposta: "me gusta la musica",
            respostas: ["me gusta la música", "me gusta la musica"],
            placeholder: "frase"
        },
        {
            tipo: "banco",
            pergunta: "Elige la palabra que escuchas.",
            audio: "profesor",
            frase: ["El", "___", "está", "en", "clase."],
            opcoes: ["profesor", "mesa", "boleto"],
            resposta: "profesor"
        },
        {
            tipo: "ordenar",
            pergunta: "Ordena las palabras después de escuchar.",
            audio: "Somos amigos",
            palavras: ["amigos", "Somos"],
            resposta: ["Somos", "amigos"]
        },
        {
            tipo: "pares",
            pergunta: "Une expresión y sentido.",
            pares: [["buenos días", "bom dia"], ["gracias", "obrigado"], ["por favor", "por favor"]]
        },
        {
            tipo: "classificar",
            pergunta: "Clasifica las palabras.",
            opcoes: ["libro", "lápiz", "hermana", "hermano"],
            categorias: [
                { nome: "Escuela", itens: ["libro", "lápiz"] },
                { nome: "Familia", itens: ["hermana", "hermano"] }
            ]
        }
    ]
};

const miniDialoguesEs = {
    titulo: "Mini diálogos",
    nivel: "A1",
    atividades: [
        {
            tipo: "banco",
            pergunta: "Completa el diálogo.",
            frase: ["A:", "¿Cómo", "estás?", "B:", "Estoy", "___."],
            opcoes: ["bien", "nombre", "ciudad"],
            resposta: "bien"
        },
        {
            tipo: "ordenar",
            pergunta: "Construye la pregunta.",
            palavras: ["llamas", "Cómo", "te"],
            resposta: ["Cómo", "te", "llamas"]
        },
        {
            tipo: "pares",
            pergunta: "Une pregunta y respuesta.",
            pares: [["¿Cómo te llamas?", "Me llamo Ana."], ["¿De dónde eres?", "Soy de Brasil."], ["¿Cuántos años tienes?", "Tengo diez años."]]
        },
        {
            tipo: "classificar",
            pergunta: "Clasifica expresiones.",
            opcoes: ["hola", "adiós", "gracias", "hasta luego"],
            categorias: [
                { nome: "Saludar", itens: ["hola", "gracias"] },
                { nome: "Despedirse", itens: ["adiós", "hasta luego"] }
            ]
        },
        {
            tipo: "escrita",
            pergunta: "Responde: ¿Eres estudiante?",
            resposta: "si soy",
            respostas: ["sí soy", "si soy", "sí, soy"],
            placeholder: "respuesta"
        }
    ]
};

const wordFamiliesEs = {
    titulo: "Familias de palabras",
    nivel: "A1",
    atividades: [
        {
            tipo: "classificar",
            pergunta: "Clasifica cada palabra.",
            opcoes: ["rojo", "azul", "lunes", "viernes"],
            categorias: [
                { nome: "Colores", itens: ["rojo", "azul"] },
                { nome: "Días", itens: ["lunes", "viernes"] }
            ]
        },
        {
            tipo: "pares",
            pergunta: "Une la traducción.",
            pares: [["agua", "água"], ["pan", "pão"], ["casa", "casa"]]
        },
        {
            tipo: "banco",
            pergunta: "Completa la frase.",
            frase: ["Mi", "color", "favorito", "es", "___."],
            opcoes: ["verde", "escuela", "hermana"],
            resposta: "verde"
        },
        {
            tipo: "ordenar",
            pergunta: "Construye una frase.",
            palavras: ["gustan", "Me", "las manzanas"],
            resposta: ["Me", "gustan", "las manzanas"]
        },
        {
            tipo: "escrita",
            pergunta: "Escucha y escribe la palabra.",
            audio: "familia",
            resposta: "familia",
            placeholder: "palabra"
        }
    ]
};

const smartReviewEs = {
    titulo: "Repaso activo",
    nivel: "A1",
    atividades: [
        {
            tipo: "banco",
            pergunta: "Elige el artículo correcto.",
            frase: ["Tengo", "___", "naranja."],
            opcoes: ["un", "una", "el"],
            resposta: "una"
        },
        {
            tipo: "ordenar",
            pergunta: "Ordena la frase negativa.",
            palavras: ["no", "Ella", "está", "cansada"],
            resposta: ["Ella", "no", "está", "cansada"]
        },
        {
            tipo: "pares",
            pergunta: "Une los pronombres.",
            pares: [["Ana", "ella"], ["Tom", "él"], ["mis amigos", "ellos"]]
        },
        {
            tipo: "classificar",
            pergunta: "Clasifica singular y plural.",
            opcoes: ["libro", "niños", "manzana", "cajas"],
            categorias: [
                { nome: "Singular", itens: ["libro", "manzana"] },
                { nome: "Plural", itens: ["niños", "cajas"] }
            ]
        },
        {
            tipo: "escrita",
            pergunta: "Escribe la pregunta: Tú estás listo.",
            resposta: "estas listo",
            respostas: ["estás listo", "estas listo", "¿estás listo?", "estas listo?"],
            placeholder: "pregunta"
        }
    ]
};

const translationMatchEs = {
    titulo: "Juego Português-Español",
    nivel: "A1",
    atividades: [
        {
            tipo: "pares",
            modo: "game",
            visiveis: 4,
            pergunta: "Une el portugués con el español.",
            colunas: ["Português", "Español"],
            imagem: { src: "imagens/basics.svg", alt: "Ilustración de vocabulario básico", legenda: "Palabras básicas" },
            pares: [["casa", "casa"], ["água", "agua"], ["livro", "libro"], ["amigo", "amigo"], ["escola", "escuela"], ["sol", "sol"], ["gato", "gato"], ["mesa", "mesa"]],
            explicacao: "Une cada palabra en portugués con su equivalente en español."
        },
        {
            tipo: "pares",
            modo: "game",
            visiveis: 4,
            pergunta: "Une palabras del aula.",
            colunas: ["Português", "Español"],
            imagem: { src: "imagens/classroom.svg", alt: "Ilustración de aula", legenda: "Palabras del aula" },
            pares: [["lápis", "lápiz"], ["mesa", "mesa"], ["cadeira", "silla"], ["professor", "profesor"], ["quadro", "pizarra"], ["mochila", "mochila"], ["caderno", "cuaderno"], ["borracha", "goma"]]
        },
        {
            tipo: "pares",
            modo: "game",
            visiveis: 4,
            pergunta: "Une palabras de familia.",
            colunas: ["Português", "Español"],
            imagem: { src: "imagens/family.svg", alt: "Ilustración de familia", legenda: "Palabras de familia" },
            pares: [["mãe", "madre"], ["pai", "padre"], ["irmã", "hermana"], ["irmão", "hermano"], ["avó", "abuela"], ["avô", "abuelo"], ["bebê", "bebé"], ["família", "familia"]]
        },
        {
            tipo: "pares",
            modo: "game",
            visiveis: 4,
            pergunta: "Une alimentos.",
            colunas: ["Português", "Español"],
            imagem: { src: "imagens/food.svg", alt: "Ilustración de comida", legenda: "Alimentos" },
            pares: [["pão", "pan"], ["maçã", "manzana"], ["leite", "leche"], ["ovo", "huevo"], ["arroz", "arroz"], ["queijo", "queso"], ["água", "agua"], ["banana", "banana"]]
        },
        {
            tipo: "pares",
            modo: "game",
            visiveis: 4,
            pergunta: "Une expresiones útiles.",
            colunas: ["Português", "Español"],
            imagem: { src: "imagens/phrases.svg", alt: "Ilustración de globos de diálogo", legenda: "Expresiones útiles" },
            pares: [["bom dia", "buenos días"], ["obrigado", "gracias"], ["por favor", "por favor"], ["até logo", "hasta luego"], ["olá", "hola"], ["desculpa", "perdón"], ["boa noite", "buenas noches"], ["sim", "sí"]]
        }
    ]
};
