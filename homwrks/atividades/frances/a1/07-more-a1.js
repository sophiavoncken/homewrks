const nombresFr = {
    "titulo": "Nombres 1-20",
    "nivel": "A1",
    "atividades": [
        {
            "tipo": "multipla",
            "pergunta": "Le nombre 'douze' est ___.",
            "opcoes": [
                "10",
                "12",
                "20"
            ],
            "correta": 1,
            "explicacao": "'Douze' = 12."
        },
        {
            "tipo": "escrita",
            "pergunta": "Écoutez et écrivez le nombre.",
            "audio": "quinze",
            "resposta": "quinze",
            "placeholder": "nombre",
            "explicacao": "La réponse est 'quinze'."
        },
        {
            "tipo": "arrastar",
            "pergunta": "Glissez le mot pour 8.",
            "opcoes": [
                "huit",
                "dix-huit",
                "onze"
            ],
            "correta": 0,
            "caixa": "Nombre",
            "explicacao": "8 = huit."
        },
        {
            "tipo": "multipla",
            "pergunta": "Dix-sept vient après ___.",
            "opcoes": [
                "seize",
                "sept",
                "dix-huit"
            ],
            "correta": 0,
            "explicacao": "Seize, dix-sept, dix-huit."
        },
        {
            "tipo": "escrita",
            "pergunta": "Écrivez 20 en français.",
            "resposta": "vingt",
            "placeholder": "réponse",
            "explicacao": "20 = vingt."
        }
    ]
};


const familleFr = {
    "titulo": "Famille",
    "nivel": "A1",
    "atividades": [
        {
            "tipo": "multipla",
            "pergunta": "La mère de mon père est ma ___.",
            "opcoes": [
                "grand-mère",
                "tante",
                "cousine"
            ],
            "correta": 0,
            "explicacao": "La mère de ton père est ta grand-mère."
        },
        {
            "tipo": "multipla",
            "pergunta": "Le fils de ma mère est mon ___.",
            "opcoes": [
                "frère",
                "sœur",
                "oncle"
            ],
            "correta": 0,
            "explicacao": "Le fils de ta mère est ton frère."
        },
        {
            "tipo": "escrita",
            "pergunta": "Écoutez et écrivez le mot.",
            "audio": "sœur",
            "resposta": "soeur",
            "respostas": [
                "sœur",
                "soeur"
            ],
            "placeholder": "famille",
            "explicacao": "La réponse est 'sœur'."
        },
        {
            "tipo": "arrastar",
            "pergunta": "Glissez le mot pour 'pai'.",
            "opcoes": [
                "mère",
                "père",
                "fille"
            ],
            "correta": 1,
            "caixa": "Famille",
            "explicacao": "'Pai' = père."
        },
        {
            "tipo": "multipla",
            "pergunta": "Une fille de mes parents est ma ___.",
            "opcoes": [
                "sœur",
                "frère",
                "grand-père"
            ],
            "correta": 0,
            "explicacao": "C'est ta sœur."
        }
    ]
};


const classeFr = {
    "titulo": "Objets de classe",
    "nivel": "A1",
    "atividades": [
        {
            "tipo": "multipla",
            "pergunta": "J'écris avec un ___.",
            "opcoes": [
                "crayon",
                "fenêtre",
                "chaise"
            ],
            "correta": 0,
            "explicacao": "On écrit avec un crayon."
        },
        {
            "tipo": "escrita",
            "pergunta": "Écoutez et écrivez l'objet.",
            "audio": "cahier",
            "resposta": "cahier",
            "placeholder": "objet",
            "explicacao": "La réponse est 'cahier'."
        },
        {
            "tipo": "arrastar",
            "pergunta": "Glissez l'objet où l'on s'assoit.",
            "opcoes": [
                "bureau",
                "chaise",
                "règle"
            ],
            "correta": 1,
            "caixa": "Objet",
            "explicacao": "On s'assoit sur une chaise."
        },
        {
            "tipo": "multipla",
            "pergunta": "Le professeur écrit au ___.",
            "opcoes": [
                "tableau",
                "sac",
                "livre"
            ],
            "correta": 0,
            "explicacao": "Le professeur écrit au tableau."
        },
        {
            "tipo": "multipla",
            "pergunta": "Quel objet mesure la longueur ?",
            "opcoes": [
                "règle",
                "gomme",
                "colle"
            ],
            "correta": 0,
            "explicacao": "Une règle mesure la longueur."
        }
    ]
};


const prepositionsFr = {
    "titulo": "Prépositions",
    "nivel": "A1",
    "atividades": [
        {
            "tipo": "multipla",
            "pergunta": "Le livre est ___ la table.",
            "opcoes": [
                "sur",
                "sous",
                "dans"
            ],
            "correta": 0,
            "explicacao": "On dit 'sur la table'."
        },
        {
            "tipo": "multipla",
            "pergunta": "Le chat est ___ la boîte.",
            "opcoes": [
                "dans",
                "sur",
                "à côté de"
            ],
            "correta": 0,
            "explicacao": "'Dans' signifie à l'intérieur."
        },
        {
            "tipo": "arrastar",
            "pergunta": "Glissez le mot pour 'debaixo'.",
            "opcoes": [
                "sous",
                "près de",
                "sur"
            ],
            "correta": 0,
            "caixa": "Préposition",
            "explicacao": "'Sous' = debaixo."
        },
        {
            "tipo": "escrita",
            "pergunta": "Écoutez et écrivez la préposition.",
            "audio": "à côté de",
            "resposta": "a cote de",
            "respostas": [
                "à côté de",
                "a cote de"
            ],
            "placeholder": "préposition",
            "explicacao": "La réponse est 'à côté de'."
        },
        {
            "tipo": "multipla",
            "pergunta": "Le sac est ___ la chaise. Ils sont ensemble.",
            "opcoes": [
                "à côté de",
                "sous",
                "dans"
            ],
            "correta": 0,
            "explicacao": "Côte à côte = à côté de."
        }
    ]
};


const joursFr = {
    "titulo": "Jours de la semaine",
    "nivel": "A1",
    "atividades": [
        {
            "tipo": "multipla",
            "pergunta": "Quel jour vient après lundi ?",
            "opcoes": [
                "mardi",
                "vendredi",
                "dimanche"
            ],
            "correta": 0,
            "explicacao": "Après lundi, c'est mardi."
        },
        {
            "tipo": "escrita",
            "pergunta": "Écoutez et écrivez le jour.",
            "audio": "jeudi",
            "resposta": "jeudi",
            "placeholder": "jour",
            "explicacao": "La réponse est 'jeudi'."
        },
        {
            "tipo": "arrastar",
            "pergunta": "Glissez le jour après vendredi.",
            "opcoes": [
                "samedi",
                "mercredi",
                "lundi"
            ],
            "correta": 0,
            "caixa": "Jour",
            "explicacao": "Après vendredi, c'est samedi."
        },
        {
            "tipo": "multipla",
            "pergunta": "Quel jour vient avant mardi ?",
            "opcoes": [
                "lundi",
                "jeudi",
                "dimanche"
            ],
            "correta": 0,
            "explicacao": "Lundi vient avant mardi."
        },
        {
            "tipo": "multipla",
            "pergunta": "Quel mot est un jour ?",
            "opcoes": [
                "janvier",
                "dimanche",
                "matin"
            ],
            "correta": 1,
            "explicacao": "Dimanche est un jour de la semaine."
        }
    ]
};


const presentFr = {
    "titulo": "Présent régulier",
    "nivel": "A1",
    "atividades": [
        {
            "tipo": "multipla",
            "pergunta": "Je ___ français.",
            "opcoes": [
                "parle",
                "parles",
                "parlent"
            ],
            "correta": 0,
            "explicacao": "Avec 'je', on écrit 'parle'."
        },
        {
            "tipo": "multipla",
            "pergunta": "Tu ___ la musique.",
            "opcoes": [
                "aimes",
                "aime",
                "aiment"
            ],
            "correta": 0,
            "explicacao": "Avec 'tu', on ajoute souvent -s."
        },
        {
            "tipo": "arrastar",
            "pergunta": "Glissez le verbe : Il ___ au parc.",
            "opcoes": [
                "joue",
                "joues",
                "jouent"
            ],
            "correta": 0,
            "caixa": "Verbe",
            "explicacao": "Il joue au parc."
        },
        {
            "tipo": "escrita",
            "pergunta": "Complétez : Nous ___ en classe.",
            "resposta": "etudions",
            "respostas": [
                "étudions",
                "etudions"
            ],
            "placeholder": "verbe",
            "explicacao": "Nous étudions en classe."
        },
        {
            "tipo": "multipla",
            "pergunta": "Elles ___ un livre.",
            "opcoes": [
                "regardent",
                "regarde",
                "regardes"
            ],
            "correta": 0,
            "explicacao": "Avec 'elles', on utilise -ent."
        }
    ]
};


const nourritureFr = {
    "titulo": "Nourriture",
    "nivel": "A1",
    "atividades": [
        {
            "tipo": "multipla",
            "pergunta": "Quel mot est un fruit ?",
            "opcoes": [
                "pomme",
                "riz",
                "eau"
            ],
            "correta": 0,
            "explicacao": "Une pomme est un fruit."
        },
        {
            "tipo": "escrita",
            "pergunta": "Écoutez et écrivez l'aliment.",
            "audio": "pain",
            "resposta": "pain",
            "placeholder": "aliment",
            "explicacao": "La réponse est 'pain'."
        },
        {
            "tipo": "arrastar",
            "pergunta": "Glissez la boisson.",
            "opcoes": [
                "fromage",
                "eau",
                "œuf"
            ],
            "correta": 1,
            "caixa": "Aliment",
            "explicacao": "L'eau est une boisson."
        },
        {
            "tipo": "multipla",
            "pergunta": "Je bois du ___.",
            "opcoes": [
                "lait",
                "banane",
                "pain"
            ],
            "correta": 0,
            "explicacao": "On boit du lait."
        },
        {
            "tipo": "multipla",
            "pergunta": "Quel mot signifie 'ovo' ?",
            "opcoes": [
                "œuf",
                "viande",
                "gâteau"
            ],
            "correta": 0,
            "explicacao": "'Ovo' = œuf."
        }
    ]
};


const salutationsFr = {
    "titulo": "Salutations",
    "nivel": "A1",
    "atividades": [
        {
            "tipo": "multipla",
            "pergunta": "How do you say 'hello' in French?",
            "opcoes": [
                "Bonjour",
                "Merci",
                "Au revoir"
            ],
            "correta": 0,
            "explicacao": "'Hello' = Bonjour."
        },
        {
            "tipo": "escrita",
            "pergunta": "Écoutez et écrivez la salutation.",
            "audio": "bonsoir",
            "resposta": "bonsoir",
            "placeholder": "salutation",
            "explicacao": "La réponse est 'bonsoir'."
        },
        {
            "tipo": "arrastar",
            "pergunta": "Glissez l'expression pour 'goodbye'.",
            "opcoes": [
                "Merci",
                "Au revoir",
                "S'il vous plaît"
            ],
            "correta": 1,
            "caixa": "Salutation",
            "explicacao": "'Goodbye' = Au revoir."
        },
        {
            "tipo": "multipla",
            "pergunta": "How do you say 'thank you'?",
            "opcoes": [
                "Pardon",
                "Merci",
                "Bonsoir"
            ],
            "correta": 1,
            "explicacao": "'Thank you' = Merci."
        },
        {
            "tipo": "multipla",
            "pergunta": "How do you say 'please'?",
            "opcoes": [
                "S'il vous plaît",
                "À demain",
                "Bonjour"
            ],
            "correta": 0,
            "explicacao": "'Please' = S'il vous plaît."
        }
    ]
};


const professionsFr = {
    "titulo": "Professions",
    "nivel": "A1",
    "atividades": [
        {
            "tipo": "multipla",
            "pergunta": "Une personne qui enseigne est ___.",
            "opcoes": [
                "professeur",
                "médecin",
                "pilote"
            ],
            "correta": 0,
            "explicacao": "Un professeur enseigne."
        },
        {
            "tipo": "escrita",
            "pergunta": "Écoutez et écrivez la profession.",
            "audio": "médecin",
            "resposta": "medecin",
            "respostas": [
                "médecin",
                "medecin"
            ],
            "placeholder": "profession",
            "explicacao": "La réponse est 'médecin'."
        },
        {
            "tipo": "arrastar",
            "pergunta": "Glissez la profession à l'hôpital.",
            "opcoes": [
                "boulanger",
                "médecin",
                "chanteur"
            ],
            "correta": 1,
            "caixa": "Profession",
            "explicacao": "Un médecin travaille souvent à l'hôpital."
        },
        {
            "tipo": "multipla",
            "pergunta": "Un ___ fait du pain.",
            "opcoes": [
                "boulanger",
                "étudiant",
                "acteur"
            ],
            "correta": 0,
            "explicacao": "Un boulanger fait du pain."
        },
        {
            "tipo": "multipla",
            "pergunta": "Quel mot signifie 'student' ?",
            "opcoes": [
                "étudiant",
                "vendeur",
                "ingénieur"
            ],
            "correta": 0,
            "explicacao": "'Student' = étudiant."
        }
    ]
};
