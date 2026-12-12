import type { Language, TrackedLinkKey } from '@/types/questionnaire';

export interface UiStrings {
  brandName: string;
  welcomeEyebrow: string;
  languageLabel: string;
  themeLight: string;
  themeDark: string;
  themeHighContrast: string;
  themeShortLight: string;
  themeShortDark: string;
  themeShortHC: string;
  startButton: string;
  questionsCount: (n: number) => string;
  minutesEstimate: (n: number) => string;
  anonymousBadge: string;
  questionCounter: (current: number, total: number) => string;
  correctBadge: string;
  yourChoiceBadge: string;
  lockedHint: string;
  correctHeading: string;
  incorrectHeading: string;
  rightAnswerPrefix: string;
  nextQuestion: string;
  finishQuestionnaire: string;
  seeResults: string;
  postQuizEyebrow: string;
  postQuizTitle: string;
  postQuizSubtitle: string;
  resultsTitle: string;
  scoreLabel: string;
  savedAnonymously: string;
  savingSubmission: string;
  saveError: string;
  redoButton: string;
  shareButton: string;
  viewStatsButton: string;
  shareTitle: string;
  shareEmail: string;
  shareWhatsApp: string;
  shareCopyLink: string;
  shareCopied: string;
  shareMessageTemplate: (title: string, url: string) => string;
  shareEmailSubject: (title: string) => string;
  commentTitle: string;
  commentSubtitle: string;
  commentPlaceholder: string;
  commentSubmit: string;
  commentSubmitting: string;
  commentSaved: string;
  commentError: string;
  closingGoodbyeTitle: string;
  closingGoodbyeBody: string;
  directoryTitle: string;
  directorySubtitle: string;
  openQuestionnaire: string;
  statsLink: string;
  footerNote: string;
  // Public Statistics Page
  statsPageTitle: string;
  statsPageSubtitle: string;
  statsModeSupabase: string;
  statsModeLocal: string;
  statsBackToQuiz: string;
  statsExportCsv: string;
  statsKpiTotal: string;
  statsKpiTotalSub: string;
  statsKpiAvg: string;
  statsKpiAvgSub: (pct: number) => string;
  statsKpiWaiting: string;
  statsKpiLanguages: string;
  statsKpiLanguagesSub: string;
  statsKpiComments: string;
  statsKpiCommentsSub: string;
  statsAccuracyTitle: string;
  statsAccuracySub: string;
  statsNeedsReview: string;
  statsRightAnswer: string;
  statsChoices: string;
  statsCommentsTitle: (n: number) => string;
  statsCommentsSub: string;
  statsNoComments: string;
  statsHistoryTitle: (n: number) => string;
  statsHistorySub: string;
  statsColDate: string;
  statsColLanguage: string;
  statsColScore: string;
  statsColComment: string;
  statsColDetail: string;
  statsShow: string;
  statsHide: string;
  statsLinksTitle: string;
  statsLinksSub: string;
  statsLinksClicksCount: (n: number) => string;
  statsLinkCategoryResource: string;
  statsLinkCategoryShare: string;
  statsLinkLabels: Record<TrackedLinkKey, string>;
}

export const LANGUAGE_NAMES: Record<Language, { code: string; native: string }> = {
  fr: { code: 'FR', native: 'Français' },
  en: { code: 'EN', native: 'English' },
  es: { code: 'ES', native: 'Español' },
  it: { code: 'IT', native: 'Italiano' },
};

export const UI_TRANSLATIONS: Record<Language, UiStrings> = {
  fr: {
    brandName: 'Cours IA — Quizz',
    welcomeEyebrow: 'Questionnaire de révision',
    languageLabel: 'Langue',
    themeLight: 'Mode clair',
    themeDark: 'Mode sombre',
    themeHighContrast: 'Contraste élevé',
    themeShortLight: 'Clair',
    themeShortDark: 'Sombre',
    themeShortHC: 'Contraste +',
    startButton: 'Commencer le questionnaire',
    questionsCount: (n) => `${n} questions`,
    minutesEstimate: (n) => `~${n} min`,
    anonymousBadge: '100 % anonyme',
    questionCounter: (c, t) => `Question ${String(c).padStart(2, '0')} sur ${String(t).padStart(2, '0')}`,
    correctBadge: 'Bonne réponse',
    yourChoiceBadge: 'Votre choix',
    lockedHint: 'Réponse verrouillée — découvrez l’explication ci-dessous.',
    correctHeading: 'Exact ! Voici pourquoi :',
    incorrectHeading: 'Pas tout à fait — voici l’essentiel à retenir :',
    rightAnswerPrefix: 'Bonne réponse :',
    nextQuestion: 'Question suivante',
    finishQuestionnaire: 'Terminer le questionnaire',
    seeResults: 'Voir mes résultats',
    postQuizEyebrow: 'Questionnaire terminé',
    postQuizTitle: 'Merci d’avoir participé !',
    postQuizSubtitle:
      'Avant de découvrir votre résultat, prenez un instant pour parcourir ces rappels essentiels de sécurité et nos prochains ateliers.',
    resultsTitle: 'Votre bilan',
    scoreLabel: 'Score final',
    savedAnonymously: 'Vos réponses ont été enregistrées de manière anonyme.',
    savingSubmission: 'Enregistrement anonyme en cours…',
    saveError: 'Impossible d’enregistrer pour le moment, mais votre bilan reste disponible.',
    redoButton: 'Refaire le questionnaire',
    shareButton: 'Partager',
    viewStatsButton: 'Voir les statistiques du groupe',
    shareTitle: 'Partager ce questionnaire',
    shareEmail: 'Par e-mail',
    shareWhatsApp: 'Via WhatsApp',
    shareCopyLink: 'Copier le lien',
    shareCopied: 'Lien copié !',
    shareMessageTemplate: (title, url) =>
      `Je viens de tester ce questionnaire très utile : « ${title} ». Essaie-le ici : ${url}`,
    shareEmailSubject: (title) => `Questionnaire à découvrir : ${title}`,
    commentTitle: 'Une question ou un commentaire ?',
    commentSubtitle:
      'Votre message est envoyé uniquement en privé à la formatrice et n’est jamais visible par les autres participants.',
    commentPlaceholder: 'Écrivez ici une question, une remarque ou un sujet que vous aimeriez approfondir…',
    commentSubmit: 'Envoyer anonymement',
    commentSubmitting: 'Envoi en cours…',
    commentSaved: 'Merci ! Votre commentaire anonyme a bien été transmis.',
    commentError: 'L’envoi n’a pas abouti. Vous pouvez réessayer dans un instant.',
    closingGoodbyeTitle: 'Merci pour votre participation !',
    closingGoodbyeBody:
      'Vous pouvez maintenant fermer cette page en toute sérénité ou refaire le questionnaire quand vous le souhaitez.',
    directoryTitle: 'Tous les quizz',
    directorySubtitle:
      'Choisissez un thème pour tester vos connaissances, découvrir des explications claires et repartir avec des réflexes concrets.',
    openQuestionnaire: 'Ouvrir le questionnaire',
    statsLink: 'Statistiques',
    footerNote: 'cours-ia.milieme.ch/quizz — Apprentissage interactif & esprit critique',
    statsPageTitle: 'Statistiques du questionnaire',
    statsPageSubtitle:
      'Vue d’ensemble 100 % anonyme des résultats collectés — accessible à toute personne disposant du lien.',
    statsModeSupabase: 'Base de données Supabase connectée',
    statsModeLocal: 'Mode aperçu local (exemples + vos essais)',
    statsBackToQuiz: 'Faire le quizz',
    statsExportCsv: 'Exporter CSV',
    statsKpiTotal: 'Participations terminées',
    statsKpiTotalSub: 'Enregistrées uniquement à la fin',
    statsKpiAvg: 'Score moyen',
    statsKpiAvgSub: (pct) => `${pct} % de bonnes réponses`,
    statsKpiWaiting: 'En attente de réponses',
    statsKpiLanguages: 'Langues choisies',
    statsKpiLanguagesSub: 'Répartition multilingue',
    statsKpiComments: 'Commentaires & questions',
    statsKpiCommentsSub: 'Messages anonymes reçus',
    statsAccuracyTitle: 'Taux de réussite par question',
    statsAccuracySub:
      'Découvrez d’un coup d’œil les pièges les plus fréquents et les notions à renforcer.',
    statsNeedsReview: 'À renforcer',
    statsRightAnswer: 'Bonne réponse',
    statsChoices: 'Choix',
    statsCommentsTitle: (n) => `Questions & commentaires (${n})`,
    statsCommentsSub: 'Retours laissés anonymement à la fin du questionnaire.',
    statsNoComments: 'Aucun commentaire pour le moment.',
    statsHistoryTitle: (n) => `Historique des participations (${n})`,
    statsHistorySub: 'Cliquez sur « Voir » pour consulter le détail anonyme des réponses.',
    statsColDate: 'Date',
    statsColLanguage: 'Langue',
    statsColScore: 'Score',
    statsColComment: 'Commentaire',
    statsColDetail: 'Détail',
    statsShow: 'Voir',
    statsHide: 'Masquer',
    statsLinksTitle: 'Liens et partages cliqués',
    statsLinksSub:
      'Suivi 100 % anonyme des clics sur les ressources utiles et les boutons de partage.',
    statsLinksClicksCount: (n) => (n === 1 ? '1 clic' : `${n} clics`),
    statsLinkCategoryResource: 'Ressource',
    statsLinkCategoryShare: 'Partage',
    statsLinkLabels: {
      rts_article: 'Article RTS — 5 outils IA contre les arnaques (Q3A)',
      ofcs_guide: 'Guide OFCS — Que faire en cas de compte piraté',
      upcge_site: 'UPCGe — Prochains cours (upcge.ch)',
      share_email: 'Partage par e-mail',
      share_whatsapp: 'Partage via WhatsApp',
      share_copy_link: 'Partage — Copier le lien',
    },
  },
  en: {
    brandName: 'AI Course — Quizzes',
    welcomeEyebrow: 'Review Questionnaire',
    languageLabel: 'Language',
    themeLight: 'Light mode',
    themeDark: 'Dark mode',
    themeHighContrast: 'High contrast',
    themeShortLight: 'Light',
    themeShortDark: 'Dark',
    themeShortHC: 'High Contrast',
    startButton: 'Start the questionnaire',
    questionsCount: (n) => `${n} questions`,
    minutesEstimate: (n) => `~${n} min`,
    anonymousBadge: '100% anonymous',
    questionCounter: (c, t) => `Question ${String(c).padStart(2, '0')} of ${String(t).padStart(2, '0')}`,
    correctBadge: 'Correct answer',
    yourChoiceBadge: 'Your choice',
    lockedHint: 'Answer locked — read the explanation below.',
    correctHeading: 'Correct! Here is why:',
    incorrectHeading: 'Not quite — here is the key takeaway:',
    rightAnswerPrefix: 'Correct answer:',
    nextQuestion: 'Next question',
    finishQuestionnaire: 'Finish the questionnaire',
    seeResults: 'See my results',
    postQuizEyebrow: 'Questionnaire complete',
    postQuizTitle: 'Thank you for participating!',
    postQuizSubtitle:
      'Before viewing your results, take a moment to read these key safety reminders and upcoming workshop dates.',
    resultsTitle: 'Your Summary',
    scoreLabel: 'Final score',
    savedAnonymously: 'Your responses were saved anonymously.',
    savingSubmission: 'Saving anonymously…',
    saveError: 'Could not save right now, but you can still review your summary.',
    redoButton: 'Redo questionnaire',
    shareButton: 'Share',
    viewStatsButton: 'View group statistics',
    shareTitle: 'Share this questionnaire',
    shareEmail: 'By E-mail',
    shareWhatsApp: 'Via WhatsApp',
    shareCopyLink: 'Copy link',
    shareCopied: 'Link copied!',
    shareMessageTemplate: (title, url) =>
      `I just tried this helpful questionnaire: "${title}". Try it here: ${url}`,
    shareEmailSubject: (title) => `Helpful questionnaire to try: ${title}`,
    commentTitle: 'Have a question or comment?',
    commentSubtitle:
      'Your message is sent privately to the instructor and is never visible to other participants.',
    commentPlaceholder: 'Write a question, feedback, or a topic you would like to explore next…',
    commentSubmit: 'Send anonymously',
    commentSubmitting: 'Sending…',
    commentSaved: 'Thank you! Your private message has been sent.',
    commentError: 'Could not send right now. Please try again in a moment.',
    closingGoodbyeTitle: 'Thank you for participating!',
    closingGoodbyeBody:
      'You can now safely close this page, or redo the questionnaire anytime you like.',
    directoryTitle: 'All Quizzes',
    directorySubtitle:
      'Pick a topic to test your reflexes, read plain-language explanations, and leave with practical habits.',
    openQuestionnaire: 'Open questionnaire',
    statsLink: 'Statistics',
    footerNote: 'cours-ia.milieme.ch/quizz — Interactive learning & critical thinking',
    statsPageTitle: 'Questionnaire Statistics',
    statsPageSubtitle:
      '100% anonymous overview of collected responses — visible to anyone with the link.',
    statsModeSupabase: 'Connected to Supabase database',
    statsModeLocal: 'Local preview mode (sample data + your runs)',
    statsBackToQuiz: 'Take the quiz',
    statsExportCsv: 'Export CSV',
    statsKpiTotal: 'Completed runs',
    statsKpiTotalSub: 'Saved only upon completion',
    statsKpiAvg: 'Average score',
    statsKpiAvgSub: (pct) => `${pct}% correct answers`,
    statsKpiWaiting: 'Waiting for responses',
    statsKpiLanguages: 'Languages chosen',
    statsKpiLanguagesSub: 'Multilingual breakdown',
    statsKpiComments: 'Comments & questions',
    statsKpiCommentsSub: 'Anonymous messages received',
    statsAccuracyTitle: 'Accuracy by Question',
    statsAccuracySub:
      'See at a glance which traps trip people up most and which concepts deserve extra focus.',
    statsNeedsReview: 'Needs review',
    statsRightAnswer: 'Correct answer',
    statsChoices: 'Choices',
    statsCommentsTitle: (n) => `Questions & comments (${n})`,
    statsCommentsSub: 'Anonymous feedback shared at the end of the questionnaire.',
    statsNoComments: 'No comments yet.',
    statsHistoryTitle: (n) => `Submission history (${n})`,
    statsHistorySub: 'Click "Show" to inspect the anonymous answer breakdown.',
    statsColDate: 'Date',
    statsColLanguage: 'Language',
    statsColScore: 'Score',
    statsColComment: 'Comment',
    statsColDetail: 'Details',
    statsShow: 'Show',
    statsHide: 'Hide',
    statsLinksTitle: 'Clicked Links & Shares',
    statsLinksSub:
      '100% anonymous click counts for external resource links and share buttons.',
    statsLinksClicksCount: (n) => (n === 1 ? '1 click' : `${n} clicks`),
    statsLinkCategoryResource: 'Resource',
    statsLinkCategoryShare: 'Share',
    statsLinkLabels: {
      rts_article: 'RTS article — 5 AI tools to spot scams (Q3A)',
      ofcs_guide: 'NCSC / OFCS guide — What to do if hacked',
      upcge_site: 'UPCGe — Upcoming courses (upcge.ch)',
      share_email: 'Share by e-mail',
      share_whatsapp: 'Share via WhatsApp',
      share_copy_link: 'Share — Copy link',
    },
  },
  es: {
    brandName: 'Curso IA — Cuestionarios',
    welcomeEyebrow: 'Cuestionario de repaso',
    languageLabel: 'Idioma',
    themeLight: 'Modo claro',
    themeDark: 'Modo oscuro',
    themeHighContrast: 'Alto contraste',
    themeShortLight: 'Claro',
    themeShortDark: 'Oscuro',
    themeShortHC: 'Contraste +',
    startButton: 'Comenzar el cuestionario',
    questionsCount: (n) => `${n} preguntas`,
    minutesEstimate: (n) => `~${n} min`,
    anonymousBadge: '100 % anónimo',
    questionCounter: (c, t) => `Pregunta ${String(c).padStart(2, '0')} de ${String(t).padStart(2, '0')}`,
    correctBadge: 'Respuesta correcta',
    yourChoiceBadge: 'Tu elección',
    lockedHint: 'Respuesta bloqueada — lee la explicación debajo.',
    correctHeading: '¡Correcto! Aquí tienes el porqué:',
    incorrectHeading: 'No exactamente — esta es la idea clave:',
    rightAnswerPrefix: 'Respuesta correcta:',
    nextQuestion: 'Siguiente pregunta',
    finishQuestionnaire: 'Finalizar el cuestionario',
    seeResults: 'Ver mis resultados',
    postQuizEyebrow: 'Cuestionario completado',
    postQuizTitle: '¡Gracias por participar!',
    postQuizSubtitle:
      'Antes de ver tus resultados, tómate un momento para repasar estos consejos esenciales de seguridad y las próximas fechas.',
    resultsTitle: 'Tu resultado',
    scoreLabel: 'Puntuación final',
    savedAnonymously: 'Tus respuestas se guardaron de forma anónima.',
    savingSubmission: 'Guardando de forma anónima…',
    saveError: 'No se pudo guardar en este momento, pero puedes consultar tu resumen.',
    redoButton: 'Repetir el cuestionario',
    shareButton: 'Compartir',
    viewStatsButton: 'Ver estadísticas del grupo',
    shareTitle: 'Compartir este cuestionario',
    shareEmail: 'Por correo electrónico',
    shareWhatsApp: 'Por WhatsApp',
    shareCopyLink: 'Copiar enlace',
    shareCopied: '¡Enlace copiado!',
    shareMessageTemplate: (title, url) =>
      `Acabo de hacer este cuestionario muy útil: «${title}». Pruébalo aquí: ${url}`,
    shareEmailSubject: (title) => `Cuestionario recomendado: ${title}`,
    commentTitle: '¿Tienes una pregunta o comentario?',
    commentSubtitle:
      'Tu mensaje se envía únicamente en privado a la formadora y nunca es visible para otros participantes.',
    commentPlaceholder: 'Escribe aquí una pregunta, un comentario o un tema que te gustaría ver…',
    commentSubmit: 'Enviar de forma anónima',
    commentSubmitting: 'Enviando…',
    commentSaved: '¡Gracias! Tu mensaje privado ha sido enviado.',
    commentError: 'No se pudo enviar en este momento. Inténtalo de nuevo en un instante.',
    closingGoodbyeTitle: '¡Gracias por participar!',
    closingGoodbyeBody:
      'Ya puedes cerrar esta página con tranquilidad o repetir el cuestionario cuando quieras.',
    directoryTitle: 'Todos los cuestionarios',
    directorySubtitle:
      'Elige un tema para poner a prueba tus conocimientos, leer explicaciones claras y adquirir buenos reflejos.',
    openQuestionnaire: 'Abrir cuestionario',
    statsLink: 'Estadísticas',
    footerNote: 'cours-ia.milieme.ch/quizz — Aprendizaje interactivo y espíritu crítico',
    statsPageTitle: 'Estadísticas del cuestionario',
    statsPageSubtitle:
      'Resumen 100 % anónimo de las respuestas recopiladas — visible para cualquier persona con el enlace.',
    statsModeSupabase: 'Base de datos Supabase conectada',
    statsModeLocal: 'Modo vista previa local (ejemplos + tus pruebas)',
    statsBackToQuiz: 'Hacer el cuestionario',
    statsExportCsv: 'Exportar CSV',
    statsKpiTotal: 'Participaciones completadas',
    statsKpiTotalSub: 'Guardadas solo al finalizar',
    statsKpiAvg: 'Puntuación media',
    statsKpiAvgSub: (pct) => `${pct} % de respuestas correctas`,
    statsKpiWaiting: 'Esperando respuestas',
    statsKpiLanguages: 'Idiomas elegidos',
    statsKpiLanguagesSub: 'Distribución multilingüe',
    statsKpiComments: 'Comentarios y preguntas',
    statsKpiCommentsSub: 'Mensajes anónimos recibidos',
    statsAccuracyTitle: 'Tasa de acierto por pregunta',
    statsAccuracySub:
      'Descubre de un vistazo las trampas más frecuentes y los temas que conviene reforzar.',
    statsNeedsReview: 'Por reforzar',
    statsRightAnswer: 'Respuesta correcta',
    statsChoices: 'Opciones',
    statsCommentsTitle: (n) => `Preguntas y comentarios (${n})`,
    statsCommentsSub: 'Mensajes dejados de forma anónima al final del cuestionario.',
    statsNoComments: 'Todavía no hay comentarios.',
    statsHistoryTitle: (n) => `Historial de participaciones (${n})`,
    statsHistorySub: 'Haz clic en «Ver» para consultar el detalle anónimo de las respuestas.',
    statsColDate: 'Fecha',
    statsColLanguage: 'Idioma',
    statsColScore: 'Puntuación',
    statsColComment: 'Comentario',
    statsColDetail: 'Detalle',
    statsShow: 'Ver',
    statsHide: 'Ocultar',
    statsLinksTitle: 'Enlaces y compartidos',
    statsLinksSub:
      'Recuento 100 % anónimo de clics en los recursos externos y botones de compartir.',
    statsLinksClicksCount: (n) => (n === 1 ? '1 clic' : `${n} clics`),
    statsLinkCategoryResource: 'Recurso',
    statsLinkCategoryShare: 'Compartir',
    statsLinkLabels: {
      rts_article: 'Artículo RTS — 5 herramientas IA contra estafas (Q3A)',
      ofcs_guide: 'Guía OFCS — Qué hacer si tu cuenta fue pirateada',
      upcge_site: 'UPCGe — Próximos cursos (upcge.ch)',
      share_email: 'Compartir por correo electrónico',
      share_whatsapp: 'Compartir por WhatsApp',
      share_copy_link: 'Compartir — Copiar enlace',
    },
  },
  it: {
    brandName: 'Corso IA — Quiz',
    welcomeEyebrow: 'Questionario di ripasso',
    languageLabel: 'Lingua',
    themeLight: 'Modalità chiara',
    themeDark: 'Modalità scura',
    themeHighContrast: 'Alto contrasto',
    themeShortLight: 'Chiaro',
    themeShortDark: 'Scuro',
    themeShortHC: 'Contrasto +',
    startButton: 'Inizia il questionario',
    questionsCount: (n) => `${n} domande`,
    minutesEstimate: (n) => `~${n} min`,
    anonymousBadge: '100% anonimo',
    questionCounter: (c, t) => `Domanda ${String(c).padStart(2, '0')} di ${String(t).padStart(2, '0')}`,
    correctBadge: 'Risposta corretta',
    yourChoiceBadge: 'La tua scelta',
    lockedHint: 'Risposta bloccata — leggi la spiegazione qui sotto.',
    correctHeading: 'Esatto! Ecco perché:',
    incorrectHeading: 'Non proprio — ecco il punto chiave:',
    rightAnswerPrefix: 'Risposta corretta:',
    nextQuestion: 'Prossima domanda',
    finishQuestionnaire: 'Termina il questionario',
    seeResults: 'Vedi i miei risultati',
    postQuizEyebrow: 'Questionario completato',
    postQuizTitle: 'Grazie per aver partecipato!',
    postQuizSubtitle:
      'Prima di scoprire i tuoi risultati, prenditi un momento per leggere questi promemoria di sicurezza e le prossime date.',
    resultsTitle: 'Il tuo riepilogo',
    scoreLabel: 'Punteggio finale',
    savedAnonymously: 'Le tue risposte sono state salvate in modo anonimo.',
    savingSubmission: 'Salvataggio anonimo in corso…',
    saveError: 'Impossibile salvare al momento, ma puoi comunque consultare il riepilogo.',
    redoButton: 'Rifai il questionario',
    shareButton: 'Condividi',
    viewStatsButton: 'Vedi le statistiche del gruppo',
    shareTitle: 'Condividi questo questionario',
    shareEmail: 'Via e-mail',
    shareWhatsApp: 'Via WhatsApp',
    shareCopyLink: 'Copia il link',
    shareCopied: 'Link copiato!',
    shareMessageTemplate: (title, url) =>
      `Ho appena provato questo utile questionario: «${title}». Provalo qui: ${url}`,
    shareEmailSubject: (title) => `Questionario consigliato: ${title}`,
    commentTitle: 'Hai una domanda o un commento?',
    commentSubtitle:
      'Il tuo messaggio viene inviato solo in privato alla formatrice e non è mai visibile agli altri partecipanti.',
    commentPlaceholder: 'Scrivi qui una domanda, un commento o un argomento che vorresti approfondire…',
    commentSubmit: 'Invia in modo anonimo',
    commentSubmitting: 'Invio in corso…',
    commentSaved: 'Grazie! Il tuo messaggio privato è stato inviato.',
    commentError: 'Invio non riuscito. Puoi riprovare tra un istante.',
    closingGoodbyeTitle: 'Grazie per aver partecipato!',
    closingGoodbyeBody:
      'Ora puoi chiudere questa pagina in tutta tranquillità o rifare il questionario quando vuoi.',
    directoryTitle: 'Tutti i quiz',
    directorySubtitle:
      'Scegli un tema per mettere alla prova le tue conoscenze, leggere spiegazioni chiare e acquisire buoni riflessi.',
    openQuestionnaire: 'Apri il questionario',
    statsLink: 'Statistiche',
    footerNote: 'cours-ia.milieme.ch/quizz — Apprendimento interattivo e spirito critico',
    statsPageTitle: 'Statistiche del questionario',
    statsPageSubtitle:
      'Panoramica anonima al 100% delle risposte raccolte — visibile a chiunque abbia il link.',
    statsModeSupabase: 'Database Supabase connesso',
    statsModeLocal: 'Modalità anteprima locale (esempi + i tuoi test)',
    statsBackToQuiz: 'Fai il quiz',
    statsExportCsv: 'Esporta CSV',
    statsKpiTotal: 'Partecipazioni completate',
    statsKpiTotalSub: 'Salvate solo al termine',
    statsKpiAvg: 'Punteggio medio',
    statsKpiAvgSub: (pct) => `${pct}% di risposte corrette`,
    statsKpiWaiting: 'In attesa di risposte',
    statsKpiLanguages: 'Lingue scelte',
    statsKpiLanguagesSub: 'Distribuzione multilingue',
    statsKpiComments: 'Commenti e domande',
    statsKpiCommentsSub: 'Messaggi anonimi ricevuti',
    statsAccuracyTitle: 'Tasso di successo per domanda',
    statsAccuracySub:
      'Scopri a colpo d’occhio gli inganni più frequenti e gli argomenti da approfondire.',
    statsNeedsReview: 'Da approfondire',
    statsRightAnswer: 'Risposta corretta',
    statsChoices: 'Scelte',
    statsCommentsTitle: (n) => `Domande e commenti (${n})`,
    statsCommentsSub: 'Feedback lasciati in modo anonimo al termine del questionario.',
    statsNoComments: 'Nessun commento al momento.',
    statsHistoryTitle: (n) => `Cronologia delle partecipazioni (${n})`,
    statsHistorySub: 'Clicca su «Vedi» per consultare il dettaglio anonimo delle risposte.',
    statsColDate: 'Data',
    statsColLanguage: 'Lingua',
    statsColScore: 'Punteggio',
    statsColComment: 'Commento',
    statsColDetail: 'Dettaglio',
    statsShow: 'Vedi',
    statsHide: 'Nascondi',
    statsLinksTitle: 'Link e condivisioni cliccati',
    statsLinksSub:
      'Conteggio anonimo al 100% dei clic sulle risorse esterne e sui pulsanti di condivisione.',
    statsLinksClicksCount: (n) => `${n} clic`,
    statsLinkCategoryResource: 'Risorsa',
    statsLinkCategoryShare: 'Condivisione',
    statsLinkLabels: {
      rts_article: 'Articolo RTS — 5 strumenti IA contro le truffe (Q3A)',
      ofcs_guide: 'Guida NCSC / OFCS — Cosa fare in caso di account violato',
      upcge_site: 'UPCGe — Prossimi corsi (upcge.ch)',
      share_email: 'Condividi via e-mail',
      share_whatsapp: 'Condividi via WhatsApp',
      share_copy_link: 'Condividi — Copia il link',
    },
  },
};
