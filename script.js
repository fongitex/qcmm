// Données des questions pour la partie 2 (niveau moyen)
const questions = [
    {
        question: "La marque 'C à 15°' sur un récipient indique :",
        options: [
            "La capacité totale à 15 °C",
            "La pression d'épreuve à 15 °C",
            "La pression effective maximum de chargement à 15 °C",
            "La charge totale du récipient"
        ],
        correctAnswer: 2
    },
    {
        question: "Pour les gaz liquéfiés en récipients mobiles, la phase gazeuse doit représenter au moins :",
        options: [
            "1 % du volume",
            "2 % du volume",
            "3 % du volume",
            "5 % du volume"
        ],
        correctAnswer: 2
    },
    {
        question: "La durée maximale entre deux réépreuves pour les bouteilles de butane 12 kg est :",
        options: [
            "5 ans",
            "10 ans",
            "15 ans",
            "20 ans"
        ],
        correctAnswer: 1
    },
    {
        question: "Les bouteilles de 12 kg doivent être réformées après :",
        options: [
            "30 ans",
            "35 ans",
            "40 ans",
            "45 ans"
        ],
        correctAnswer: 2
    },
    {
        question: "Les appareils à vapeur sont réglementés par le dahir du :",
        options: [
            "12 janvier 1955",
            "18 janvier 1963",
            "22 juillet 1953",
            "11 avril 1957"
        ],
        correctAnswer: 2
    },
    {
        question: "La plaque d'identité d'une chaudière doit indiquer :",
        options: [
            "La date du dernier contrôle",
            "Le nom du constructeur, lieu, année, numéro d'ordre",
            "La température maximum",
            "La pression moyenne en service"
        ],
        correctAnswer: 1
    },
    {
        question: "Les organes de sûreté des appareils contenant des gaz nocifs doivent :",
        options: [
            "Être peints en noir",
            "Être munis d'une gaine étanche d'évacuation",
            "Être installés dans une pièce séparée",
            "Être remplacés tous les ans"
        ],
        correctAnswer: 1
    },
    {
        question: "La vérification intérieure et extérieure des appareils fixes doit avoir lieu :",
        options: [
            "Chaque année",
            "Tous les 2 ans",
            "Tous les 3 ans",
            "Tous les 5 ans"
        ],
        correctAnswer: 2
    },
    {
        question: "Le métal utilisé pour les appareils à gaz doit avoir une résistance à la traction supérieure à :",
        options: [
            "700 myriapièzes",
            "800 myriapièzes",
            "900 myriapièzes",
            "1000 myriapièzes"
        ],
        correctAnswer: 2
    },
    {
        question: "L'allongement minimum exigé pour les aciers utilisés est de :",
        options: [
            "10 %",
            "12 %",
            "15 %",
            "20 %"
        ],
        correctAnswer: 1
    },
    {
        question: "Le taux du travail du métal doit être inférieur à :",
        options: [
            "La moitié de la résistance à la rupture",
            "Le tiers de la résistance à la rupture",
            "Le quart de la résistance à la rupture",
            "Les deux tiers de la résistance à la rupture"
        ],
        correctAnswer: 1
    },
    {
        question: "Les appareils d'emmagasinage d'air comprimé doivent être purgés régulièrement pour :",
        options: [
            "Évacuer les gaz légers",
            "Éliminer les corps gras",
            "Vérifier la pression",
            "Retirer l'eau condensée"
        ],
        correctAnswer: 1
    },
    {
        question: "L'introduction d'oxygène dans un appareil contenant des corps gras est :",
        options: [
            "Obligatoire",
            "Interdite",
            "Tolérée",
            "Sans effet"
        ],
        correctAnswer: 1
    },
    {
        question: "Le manomètre doit indiquer la pression :",
        options: [
            "Moyenne",
            "Minimum",
            "Maximum",
            "Initiale"
        ],
        correctAnswer: 2
    },
    {
        question: "La durée maximale entre deux épreuves d'un appareil fixe contenant de l'air ou oxygène est de :",
        options: [
            "5 ans",
            "7 ans",
            "10 ans",
            "15 ans"
        ],
        correctAnswer: 2
    },
    {
        question: "La réépreuve d'un appareil est exigée :",
        options: [
            "Après chaque nettoyage",
            "Après réparation notable",
            "Tous les ans",
            "Après changement de propriétaire"
        ],
        correctAnswer: 1
    },
    {
        question: "Pour un récipient d'acétylène, le volume du gaz non dissous à 15 °C doit être supérieur à :",
        options: [
            "5 %",
            "8 %",
            "10 %",
            "12 %"
        ],
        correctAnswer: 3
    },
    {
        question: "Les appareils réformés doivent être rendus inutilisables :",
        options: [
            "Par démontage complet",
            "En présence du service des mines ou organisme agréé",
            "Par le constructeur uniquement",
            "Par le propriétaire seul"
        ],
        correctAnswer: 1
    },
    {
        question: "Les récipients d'acétylène ne doivent pas dépasser une pression de :",
        options: [
            "10 hectopièzes",
            "12 hectopièzes",
            "15 hectopièzes",
            "20 hectopièzes"
        ],
        correctAnswer: 2
    },
    {
        question: "Les générateurs d'acétylène doivent être équipés d'un dispositif :",
        options: [
            "De purge à l'eau",
            "De sécurité contre le reflux et la rentrée d'air",
            "De refroidissement à gaz",
            "De nettoyage automatique"
        ],
        correctAnswer: 1
    },
    {
        question: "Le local d'un générateur d'acétylène doit avoir une aération d'au moins :",
        options: [
            "1 dm²",
            "2 dm²",
            "4 dm²",
            "6 dm²"
        ],
        correctAnswer: 2
    },
    {
        question: "Les portes du local d'un générateur doivent :",
        options: [
            "S'ouvrir vers l'intérieur",
            "S'ouvrir vers l'extérieur",
            "Être coulissantes",
            "Être vitrées"
        ],
        correctAnswer: 1
    },
    {
        question: "La consigne écrite d'un générateur d'acétylène doit être :",
        options: [
            "Conservée au bureau",
            "Affichée près de l'appareil",
            "Transmise à l'ingénieur",
            "Non obligatoire"
        ],
        correctAnswer: 1
    },
    {
        question: "Les appareils à pression réformés sont marqués par :",
        options: [
            "Une peinture rouge",
            "Un poinçonnage visible",
            "Un effacement du numéro",
            "Une étiquette 'HS'"
        ],
        correctAnswer: 1
    },
    {
        question: "Les soudures doivent être réalisées par :",
        options: [
            "N'importe quel ouvrier",
            "Un ingénieur",
            "Des personnes qualifiées",
            "Le propriétaire de l'appareil"
        ],
        correctAnswer: 2
    },
    {
        question: "En cas de fuite sur une soudure, il faut :",
        options: [
            "La mater légèrement",
            "La recharger à chaud",
            "La refaire dans la partie défectueuse",
            "La renforcer avec une plaque"
        ],
        correctAnswer: 2
    },
    {
        question: "La génération d'acétylène sous pression est interdite si la charge dépasse :",
        options: [
            "1 kg",
            "2 kg",
            "5 kg",
            "10 kg"
        ],
        correctAnswer: 1
    },
    {
        question: "Les robinets des bouteilles 12 kg doivent être protégés par :",
        options: [
            "Une peinture",
            "Un chapeau vissé",
            "Une capsule collée",
            "Un bouchon en plastique"
        ],
        correctAnswer: 1
    },
    {
        question: "Les bouteilles de gaz doivent être identifiables par :",
        options: [
            "Le numéro du lot",
            "Le code couleur de l'écrou ou capsule",
            "Le numéro du client",
            "Le logo du centre"
        ],
        correctAnswer: 1
    },
    {
        question: "La destruction des bouteilles réformées doit se faire :",
        options: [
            "Dans un centre agréé",
            "Chez le client",
            "Par le service d'incendie",
            "Par le transporteur"
        ],
        correctAnswer: 0
    }
];

// Générer les questions dans le formulaire
const form = document.getElementById('qcm-form');

questions.forEach((q, index) => {
    const questionDiv = document.createElement('div');
    questionDiv.className = 'question-container';
    questionDiv.id = `question-${index}`;
    
    const questionNumber = document.createElement('div');
    questionNumber.className = 'question-number';
    questionNumber.textContent = `Question ${index + 1}:`;
    
    const questionText = document.createElement('div');
    questionText.className = 'question-text';
    questionText.innerHTML = q.question;
    
    const optionsDiv = document.createElement('div');
    optionsDiv.className = 'options';
    
    q.options.forEach((option, optionIndex) => {
        const optionLabel = document.createElement('label');
        optionLabel.className = 'option';
        
        const optionInput = document.createElement('input');
        optionInput.type = 'radio';
        optionInput.name = `q${index}`;
        optionInput.value = optionIndex;
        optionInput.addEventListener('change', updateProgress);
        
        optionLabel.appendChild(optionInput);
        optionLabel.appendChild(document.createTextNode(`${String.fromCharCode(65 + optionIndex)}. ${option}`));
        
        optionsDiv.appendChild(optionLabel);
    });
    
    questionDiv.appendChild(questionNumber);
    questionDiv.appendChild(questionText);
    questionDiv.appendChild(optionsDiv);
    
    form.appendChild(questionDiv);
});

// Mettre à jour la barre de progression
function updateProgress() {
    const totalQuestions = questions.length;
    let answered = 0;
    
    for (let i = 0; i < totalQuestions; i++) {
        if (document.querySelector(`input[name="q${i}"]:checked`)) {
            answered++;
        }
    }
    
    const progress = (answered / totalQuestions) * 100;
    document.getElementById('progress-bar').style.width = `${progress}%`;
}

// Gestion de la soumission du formulaire
document.getElementById('submit-btn').addEventListener('click', function() {
    let score = 0;
    const results = [];
    
    questions.forEach((q, index) => {
        const selectedOption = document.querySelector(`input[name="q${index}"]:checked`);
        const isCorrect = selectedOption && parseInt(selectedOption.value) === q.correctAnswer;
        
        if (isCorrect) {
            score++;
        }
        
        results.push({
            question: q.question,
            userAnswer: selectedOption ? parseInt(selectedOption.value) : null,
            correctAnswer: q.correctAnswer,
            isCorrect: isCorrect
        });
    });
    
    // Afficher les résultats
    displayResults(score, results);
});

// Gestion du bouton de réinitialisation
document.getElementById('reset-btn').addEventListener('click', function() {
    // Réinitialiser toutes les sélections
    const allInputs = document.querySelectorAll('input[type="radio"]');
    allInputs.forEach(input => {
        input.checked = false;
    });
    
    // Masquer les résultats
    document.getElementById('results').style.display = 'none';
    
    // Réinitialiser la barre de progression
    document.getElementById('progress-bar').style.width = '0%';
    
    // Faire défiler vers le haut
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Fonction pour afficher les résultats
function displayResults(score, results) {
    const scoreValue = document.getElementById('score-value');
    const feedbackDiv = document.getElementById('feedback');
    const resultsDiv = document.getElementById('results');
    
    scoreValue.textContent = `${score}/${questions.length}`;
    
    // Vider le contenu précédent
    feedbackDiv.innerHTML = '';
    
    // Ajouter chaque résultat
    results.forEach((result, index) => {
        const resultDiv = document.createElement('div');
        resultDiv.className = `question-result ${result.isCorrect ? 'correct' : 'incorrect'}`;
        
        const questionHeader = document.createElement('div');
        questionHeader.className = 'question-number';
        questionHeader.textContent = `Question ${index + 1}:`;
        
        const questionText = document.createElement('div');
        questionText.className = 'question-text';
        questionText.innerHTML = result.question;
        
        const userAnswer = document.createElement('div');
        userAnswer.className = result.isCorrect ? 'correct-answer' : 'incorrect-answer';
        
        if (result.userAnswer === null) {
            userAnswer.textContent = "Vous n'avez pas répondu à cette question.";
        } else {
            const userOption = String.fromCharCode(65 + result.userAnswer);
            const correctOption = String.fromCharCode(65 + result.correctAnswer);
            
            userAnswer.innerHTML = result.isCorrect 
                ? `✓ Votre réponse (${userOption}) est correcte.` 
                : `✗ Votre réponse (${userOption}) est incorrecte. La bonne réponse est (${correctOption}).`;
        }
        
        resultDiv.appendChild(questionHeader);
        resultDiv.appendChild(questionText);
        resultDiv.appendChild(userAnswer);
        
        feedbackDiv.appendChild(resultDiv);
    });
    
    // Afficher les résultats
    resultsDiv.style.display = 'block';
    
    // Faire défiler jusqu'aux résultats
    resultsDiv.scrollIntoView({ behavior: 'smooth' });
}

// Animation d'entrée pour les questions
document.addEventListener('DOMContentLoaded', function() {
    const questions = document.querySelectorAll('.question-container');
    questions.forEach((question, index) => {
        question.style.opacity = '0';
        question.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            question.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            question.style.opacity = '1';
            question.style.transform = 'translateY(0)';
        }, index * 100);
    });
});