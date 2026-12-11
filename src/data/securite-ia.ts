import type { Questionnaire } from '@/types/questionnaire';

export const RTS_DEEPFAKE_URL =
  'https://www.rts.ch/info/societe/2025/article/detecter-les-arnaques-amoureuses-en-ligne-5-outils-ia-gratuits-a-connaitre-28824408.html';

export const OFCS_HACKED_URL = 'https://www.bacs.admin.ch/fr/compte-pirate';
export const UPCGE_URL = 'https://upcge.ch';

export const SECURITE_IA_QUESTIONNAIRE: Questionnaire = {
  slug: 'securite-ia',
  isPublished: true,
  showOnHome: true,
  defaultLanguage: 'fr',
  translations: {
    fr: {
      title: 'Sécurité, arnaques et esprit critique avec l’Intelligence Artificielle',
      shortTitle: 'Sécurité & IA',
      subtitle:
        'Testez vos réflexes face aux outils d’IA, au phishing amélioré, aux deepfakes et aux hallucinations — une question à la fois.',
      introNote:
        'Chaque réponse ouvre immédiatement une explication claire et concrète pour repartir avec les bons réflexes au quotidien.',
      estimatedMinutes: 6,
      scoreBands: [
        {
          minPercent: 90,
          title: 'Excellent ! Vous maîtrisez très bien les réflexes face à l’IA',
          message:
            'Bravo ! Vous savez repérer les arnaques, protéger vos données personnelles et garder un solide esprit critique. N’hésitez pas à partager ces bons réflexes autour de vous !',
        },
        {
          minPercent: 70,
          title: 'Très bien ! Vous connaissez déjà bien les principaux dangers',
          message:
            'Joli résultat ! Vous avez déjà d’excellents réflexes de prudence. Les quelques points revus ensemble aujourd’hui vous aideront à déjouer les pièges les plus subtils.',
        },
        {
          minPercent: 45,
          title: 'Bon début ! Vos réflexes se renforcent déjà',
          message:
            'Merci d’avoir joué le jeu ! Les arnaques assistées par l’IA deviennent de plus en plus convaincantes, mais les explications de ce questionnaire vous donnent déjà de solides repères.',
        },
        {
          minPercent: 0,
          title: 'Bravo d’avoir fait ce questionnaire !',
          message:
            'C’est exactement pour cela que cet exercice existe : personne n’est censé tout deviner d’instinct face à l’IA. L’essentiel est de repartir aujourd’hui avec ces réflexes simples pour vous protéger.',
        },
      ],
      closingReminder: {
        title: 'Rappel important de fin de questionnaire',
        body: 'Dans le doute, prenez toujours le temps de faire vos vérifications : ne répondez jamais dans la précipitation. Appelez directement les personnes ou organismes compétents en cherchant vous-même leurs numéros officiels (votre banque, votre service de livraison, la police au 117, ou un proche / une personne de confiance).',
      },
      ofcsGuide: {
        title: 'Que faire si vous pensez avoir été piraté ?',
        intro:
          'Si des e-mails ou des messages sont envoyés automatiquement depuis votre appareil, voici les précautions immédiates recommandées par l’Office fédéral de la cybersécurité (OFCS) :',
        linkLabel: 'Consulter le guide officiel de l’OFCS (bacs.admin.ch)',
        linkUrl: OFCS_HACKED_URL,
        steps: [
          'Changez immédiatement votre mot de passe (choisissez un mot de passe fort et unique) et faites de même pour les autres services importants liés à cette adresse e-mail.',
          'Activez l’authentification à deux facteurs (2FA) pour bloquer tout nouvel accès sans votre validation.',
          'Vérifiez les paramètres de votre messagerie : contrôlez qu’aucune règle de transfert ou de redirection automatique de vos e-mails n’a été ajoutée à votre insu par les pirates, et supprimez-la le cas échéant.',
          'Mettez à jour votre appareil (téléphone ou ordinateur) et lancez une analyse complète avec un antivirus à jour.',
          'Prévenez vos contacts que votre compte a été piraté afin qu’ils n’ouvrent pas les faux messages envoyés en votre nom.',
          'En cas d’atteinte financière ou d’usurpation grave : contactez immédiatement votre banque pour bloquer vos cartes et déposez plainte auprès de votre police cantonale.',
        ],
      },
      announcement: {
        title: 'À noter dans vos agendas',
        paragraphs: [
          'Les inscriptions seront bientôt ouvertes pour les cours « Prendre en main l’IA : Ateliers pratiques pour débutants » à l’UPCGe.',
          'Début du 2e semestre : la semaine du 22 février. Cours débutant prévu les jeudis soir de 18 h 15 à 19 h 45.',
          'N’hésitez pas à en parler autour de vous ou à vous inscrire dès l’ouverture des inscriptions pour découvrir de nouveaux outils pratiques.',
        ],
        linkLabel: 'Découvrir l’UPCGe (upcge.ch)',
        linkUrl: UPCGE_URL,
      },
    },
    en: {
      title: 'Safety, Scams & Critical Thinking with Artificial Intelligence',
      shortTitle: 'AI Safety',
      subtitle:
        'Test your instincts on AI privacy, AI-powered phishing, deepfakes, and hallucinations — one question at a time.',
      introNote:
        'After each answer, a clear explanation opens right below so you leave with practical everyday habits.',
      estimatedMinutes: 6,
      scoreBands: [
        {
          minPercent: 90,
          title: 'Excellent! You know the AI safety essentials very well',
          message:
            'Well done! You spot scams easily, protect sensitive data, and keep healthy critical thinking around AI. Feel free to share these habits with friends and family!',
        },
        {
          minPercent: 70,
          title: 'Very good! You know the main dangers well',
          message:
            'Great job! You already have strong safety reflexes, and the few subtle traps reviewed here will make you even more confident online.',
        },
        {
          minPercent: 45,
          title: 'Good start! Your safety reflexes are growing stronger',
          message:
            'Thanks for taking part! AI-powered scams are increasingly convincing, and the explanations you just read give you practical rules to stay safe.',
        },
        {
          minPercent: 0,
          title: 'Well done for completing this quiz!',
          message:
            'This is exactly why practice quizzes help: nobody is expected to guess every modern AI trap intuitively. What matters is leaving with clear, simple habits to protect yourself.',
        },
      ],
      closingReminder: {
        title: 'Important Reminder',
        body: 'When in doubt, always pause and verify: never reply in a hurry. Call the relevant person or organization directly by looking up their official number yourself (your bank, your delivery service, the police at 117 in Switzerland, or a trusted relative/friend).',
      },
      ofcsGuide: {
        title: 'What to do if you think your account was hacked',
        intro:
          'If e-mails or messages are being sent automatically from your device, follow these immediate steps recommended by the Swiss National Cyber Security Centre (NCSC / OFCS):',
        linkLabel: 'Read the official NCSC / OFCS guide (bacs.admin.ch)',
        linkUrl: 'https://www.ncsc.admin.ch/ncsc/en/home.html',
        steps: [
          'Change your password immediately (use a strong, unique password) and do the same for other important accounts linked to that e-mail address.',
          'Enable two-factor authentication (2FA) to block any new login without your approval.',
          'Check your e-mail settings: make sure attackers did not add automatic forwarding or redirect rules behind your back, and delete any suspicious rules.',
          'Update your device (phone or computer) and run a full scan with an up-to-date antivirus.',
          'Warn your contacts that your account was compromised so they do not open fake messages sent in your name.',
          'In case of financial loss or serious identity theft: contact your bank immediately to block your cards and file a report with your local police.',
        ],
      },
      announcement: {
        title: 'Save the Date',
        paragraphs: [
          'Registration will soon open for the course "Getting Started with AI: Hands-on Workshops for Beginners" at UPCGe.',
          '2nd semester starts the week of February 22. Beginner course scheduled on Thursday evenings from 6:15 PM to 7:45 PM.',
          'Feel free to spread the word or register as soon as enrollment opens to explore new practical tools.',
        ],
        linkLabel: 'Visit UPCGe (upcge.ch)',
        linkUrl: UPCGE_URL,
      },
    },
    es: {
      title: 'Seguridad, estafas y espíritu crítico con la Inteligencia Artificial',
      shortTitle: 'Seguridad e IA',
      subtitle:
        'Pon a prueba tus reflejos frente a la IA, el phishing mejorado, los deepfakes y las alucinaciones — una pregunta a la vez.',
      introNote:
        'Tras cada respuesta se abre inmediatamente una explicación clara y práctica para llevarte buenos hábitos en tu día a día.',
      estimatedMinutes: 6,
      scoreBands: [
        {
          minPercent: 90,
          title: '¡Excelente! Dominas muy bien los buenos reflejos frente a la IA',
          message:
            '¡Enhorabuena! Sabes detectar estafas, proteger tus datos personales y mantener un sólido espíritu crítico. ¡No dudes en compartir estos consejos con tu entorno!',
        },
        {
          minPercent: 70,
          title: '¡Muy bien! Conoces bien los principales peligros',
          message:
            '¡Muy buen resultado! Ya tienes excelentes reflejos de prudencia y los detalles repasados hoy te ayudarán a evitar las trampas más sutiles.',
        },
        {
          minPercent: 45,
          title: '¡Buen comienzo! Tus reflejos ya son más sólidos',
          message:
            '¡Gracias por participar! Las estafas con IA son cada vez más convincentes, pero las explicaciones de este cuestionario ya te dan herramientas muy concretas.',
        },
        {
          minPercent: 0,
          title: '¡Muy bien por completar este cuestionario!',
          message:
            'Precisamente para esto sirve este ejercicio: nadie tiene por qué adivinarlo todo por instinto frente a la IA. Lo importante es llevarte hoy reflejos sencillos para protegerte.',
        },
      ],
      closingReminder: {
        title: 'Recordatorio importante',
        body: 'Ante la duda, tómate siempre el tiempo de comprobar: nunca respondas con prisas. Llama directamente a las personas u organismos correspondientes buscando tú mismo sus números oficiales (tu banco, tu empresa de mensajería, la policía al 117 en Suiza o un familiar/persona de confianza).',
      },
      ofcsGuide: {
        title: '¿Qué hacer si crees que te han pirateado la cuenta?',
        intro:
          'Si se envían correos o mensajes automáticamente desde tu dispositivo, sigue estas recomendaciones inmediatas de la Oficina Federal de Ciberseguridad suiza (OFCS):',
        linkLabel: 'Consultar la guía oficial de la OFCS (bacs.admin.ch)',
        linkUrl: OFCS_HACKED_URL,
        steps: [
          'Cambia inmediatamente tu contraseña (elige una contraseña robusta y única) y haz lo mismo en los demás servicios importantes vinculados a ese correo.',
          'Activa la autenticación en dos pasos (2FA) para impedir cualquier nuevo acceso sin tu autorización.',
          'Revisa la configuración de tu correo: comprueba que los atacantes no hayan añadido reglas automáticas de reenvío o redirección sin tu permiso y elimínalas si existen.',
          'Actualiza tu dispositivo (teléfono u ordenador) y ejecuta un análisis completo con un antivirus actualizado.',
          'Avisa a tus contactos de que tu cuenta ha sido comprometida para que no abran los mensajes falsos enviados en tu nombre.',
          'En caso de perjuicio financiero o suplantación grave: contacta de inmediato con tu banco para bloquear tus tarjetas y presenta una denuncia ante la policía.',
        ],
      },
      announcement: {
        title: 'Apúntalo en tu agenda',
        paragraphs: [
          'Pronto se abrirán las inscripciones para los cursos «Primeros pasos con la IA: talleres prácticos para principiantes» en la UPCGe.',
          'Inicio del 2.º semestre: la semana del 22 de febrero. Curso para principiantes previsto los jueves por la tarde de 18:15 a 19:45.',
          'No dudes en comentarlo a tu alrededor o inscribirte en cuanto se abran las plazas para descubrir nuevas herramientas prácticas.',
        ],
        linkLabel: 'Descubrir la UPCGe (upcge.ch)',
        linkUrl: UPCGE_URL,
      },
    },
    it: {
      title: 'Sicurezza, truffe e spirito critico con l’Intelligenza Artificiale',
      shortTitle: 'Sicurezza e IA',
      subtitle:
        'Metti alla prova i tuoi riflessi su privacy nell’IA, phishing avanzato, deepfake e allucinazioni — una domanda alla volta.',
      introNote:
        'Dopo ogni risposta si apre subito una spiegazione chiara e concreta per acquisire buone abitudini quotidiane.',
      estimatedMinutes: 6,
      scoreBands: [
        {
          minPercent: 90,
          title: 'Eccellente! Padroneggi benissimo i riflessi di sicurezza con l’IA',
          message:
            'Complimenti! Sai riconoscere le truffe, proteggere i tuoi dati personali e mantenere un solido spirito critico. Condividi pure queste buone abitudini intorno a te!',
        },
        {
          minPercent: 70,
          title: 'Molto bene! Conosci già bene i principali pericoli',
          message:
            'Ottimo risultato! Hai già ottimi riflessi di prudenza e i pochi dettagli rivisti oggi ti aiuteranno a evitare anche gli inganni più sottili.',
        },
        {
          minPercent: 45,
          title: 'Buon inizio! I tuoi riflessi si stanno già rafforzando',
          message:
            'Grazie per aver partecipato! Le truffe potenziate dall’IA sono sempre più convincenti, ma le spiegazioni di questo questionario ti danno punti di riferimento molto utili.',
        },
        {
          minPercent: 0,
          title: 'Bravo per aver completato questo questionario!',
          message:
            'Questo esercizio serve proprio a questo: nessuno è tenuto a indovinare tutto d’istinto di fronte all’IA. L’importante è portare a casa oggi riflessi semplici per proteggerti.',
        },
      ],
      closingReminder: {
        title: 'Promemoria importante',
        body: 'Nel dubbio, prenditi sempre il tempo di verificare: non rispondere mai di fretta. Chiama direttamente le persone o gli enti competenti cercando personalmente i loro numeri ufficiali (la tua banca, il servizio di consegna, la polizia al 117 in Svizzera o una persona di fiducia).',
      },
      ofcsGuide: {
        title: 'Cosa fare se pensi che il tuo account sia stato violato',
        intro:
          'Se dal tuo dispositivo partono automaticamente e-mail o messaggi, segui subito queste raccomandazioni dell’Ufficio federale della cibersicurezza svizzero (UFCS / OFCS):',
        linkLabel: 'Consulta la guida ufficiale UFCS / OFCS (bacs.admin.ch)',
        linkUrl: 'https://www.ncsc.admin.ch/ncsc/it/home.html',
        steps: [
          'Cambia subito la tua password (scegli una password forte e unica) e fai lo stesso per gli altri servizi importanti collegati a quell’indirizzo e-mail.',
          'Attiva l’autenticazione a due fattori (2FA) per bloccare qualsiasi nuovo accesso senza la tua conferma.',
          'Controlla le impostazioni della tua casella di posta: verifica che non sia stata aggiunta a tua insaputa alcuna regola di inoltro o reindirizzamento automatico delle e-mail, ed eliminala se presente.',
          'Aggiorna il tuo dispositivo (telefono o computer) ed esegui una scansione completa con un antivirus aggiornato.',
          'Avvisa i tuoi contatti che il tuo account è stato compromesso, così che non aprano i falsi messaggi inviati a tuo nome.',
          'In caso di danno finanziario o grave furto d’identità: contatta subito la tua banca per bloccare le carte e sporgi denuncia alla polizia cantonale.',
        ],
      },
      announcement: {
        title: 'Da segnare in agenda',
        paragraphs: [
          'Apriranno presto le iscrizioni per i corsi «Prendere confidenza con l’IA: laboratori pratici per principianti» presso l’UPCGe.',
          'Inizio del 2° semestre: la settimana del 22 febbraio. Corso per principianti previsto il giovedì sera dalle 18:15 alle 19:45.',
          'Non esitare a parlarne intorno a te o a iscriverti non appena apriranno le iscrizioni per scoprire nuovi strumenti pratici.',
        ],
        linkLabel: 'Scopri l’UPCGe (upcge.ch)',
        linkUrl: UPCGE_URL,
      },
    },
  },
  questions: [
    {
      code: '1A',
      orderIndex: 1,
      correctOption: 'C',
      translations: {
        fr: {
          theme: 'Protection des données personnelles — La « Règle du Panneau Public »',
          context: 'Vie privée',
          prompt:
            'Vous utilisez un chatbot gratuit pour rédiger une lettre. Pouvez-vous inclure des données confidentielles, telles que votre numéro AVS, votre numéro de carte bancaire ou un dossier médical avec votre nom ?',
          options: [
            { key: 'A', label: 'Oui, sans problème' },
            { key: 'B', label: 'Oui, si j’efface la conversation lorsque j’ai fini' },
            { key: 'C', label: 'Non, jamais' },
          ],
          explanationParagraphs: [
            'Selon la « Règle du Panneau Public », tout ce que vous écrivez dans une IA grand public doit être considéré comme potentiellement public. Vos échanges peuvent être enregistrés et réutilisés pour entraîner les modèles d’IA.',
            'Remplacez toujours les noms, numéros et informations sensibles par des données fictives avant d’envoyer votre demande.',
          ],
        },
        en: {
          theme: 'Personal Data Protection — The "Public Billboard Rule"',
          context: 'Personal life',
          prompt:
            'You are using a free chatbot to draft a letter. Can you include confidential data such as your social security/AVS number, credit card number, or a medical report with your name?',
          options: [
            { key: 'A', label: 'Yes, no problem' },
            { key: 'B', label: 'Yes, as long as I delete the chat when I finish' },
            { key: 'C', label: 'No, never' },
          ],
          explanationParagraphs: [
            'Under the "Public Billboard Rule", anything you type into a consumer AI tool should be treated as potentially public. Your prompts may be stored and reused to train AI models.',
            'Always replace real names, ID numbers, and sensitive details with fictional placeholders before sending your request.',
          ],
        },
        es: {
          theme: 'Protección de datos personales — La «Regla de la Valla Publicitaria»',
          context: 'Vida privada',
          prompt:
            'Utilizas un chatbot gratuito para redactar una carta. ¿Puedes incluir datos confidenciales, como tu número de seguridad social/AVS, tu número de tarjeta bancaria o un informe médico con tu nombre?',
          options: [
            { key: 'A', label: 'Sí, sin problema' },
            { key: 'B', label: 'Sí, si borro la conversación al terminar' },
            { key: 'C', label: 'No, nunca' },
          ],
          explanationParagraphs: [
            'Según la «Regla de la Valla Publicitaria», todo lo que escribes en una IA de uso público debe considerarse potencialmente público. Tus conversaciones pueden guardarse y reutilizarse para entrenar modelos de IA.',
            'Sustituye siempre los nombres, números e información sensible por datos ficticios antes de enviar tu consulta.',
          ],
        },
        it: {
          theme: 'Protezione dei dati personali — La «Regola del Cartellone Pubblico»',
          context: 'Vita privata',
          prompt:
            'Usi un chatbot gratuito per scrivere una lettera. Puoi includere dati riservati, come il tuo numero AVS/codice fiscale, il numero della carta di credito o un referto medico con il tuo nome?',
          options: [
            { key: 'A', label: 'Sì, nessun problema' },
            { key: 'B', label: 'Sì, se cancello la conversazione quando ho finito' },
            { key: 'C', label: 'No, mai' },
          ],
          explanationParagraphs: [
            'Secondo la «Regola del Cartellone Pubblico», tutto ciò che scrivi in un’IA gratuita per il grande pubblico va considerato potenzialmente pubblico. Le tue conversazioni possono essere salvate e riutilizzate per addestrare i modelli.',
            'Sostituisci sempre nomi, numeri e informazioni sensibili con dati fittizi prima di inviare la richiesta.',
          ],
        },
      },
    },
    {
      code: '1B',
      orderIndex: 2,
      correctOption: 'C',
      translations: {
        fr: {
          theme: 'Protection des données personnelles — La « Règle du Panneau Public »',
          context: 'Vie professionnelle',
          prompt:
            'Au travail, vous souhaitez utiliser un chatbot gratuit pour résumer un dossier ou préparer un e-mail. Pouvez-vous y copier des données confidentielles de votre entreprise (fichier client, bilan comptable, contrat, salaires ou dossier d’un patient) ?',
          options: [
            { key: 'A', label: 'Oui, c’est dans le cadre du travail' },
            { key: 'B', label: 'Oui, si j’efface la conversation lorsque j’ai fini' },
            { key: 'C', label: 'Non, jamais' },
          ],
          explanationParagraphs: [
            'Les mêmes risques s’appliquent au cadre professionnel : copier des documents internes dans un outil grand public expose votre entreprise à une fuite de données et peut enfreindre le secret professionnel ou la protection des données.',
            'Utilisez uniquement les outils sécurisés et autorisés par votre employeur.',
          ],
        },
        en: {
          theme: 'Personal Data Protection — The "Public Billboard Rule"',
          context: 'Professional life',
          prompt:
            'At work, you want to use a free chatbot to summarize a file or draft an e-mail. Can you paste confidential company data into it (client lists, financial statements, contracts, salaries, or patient records)?',
          options: [
            { key: 'A', label: 'Yes, because it is for work' },
            { key: 'B', label: 'Yes, if I delete the chat when I finish' },
            { key: 'C', label: 'No, never' },
          ],
          explanationParagraphs: [
            'The same risks apply at work: pasting internal documents into a public consumer tool exposes your organization to data leaks and may breach professional secrecy or data-protection laws.',
            'Use only secure tools explicitly approved by your employer.',
          ],
        },
        es: {
          theme: 'Protección de datos personales — La «Regla de la Valla Publicitaria»',
          context: 'Vida profesional',
          prompt:
            'En el trabajo, quieres usar un chatbot gratuito para resumir un expediente o preparar un correo. ¿Puedes copiar allí datos confidenciales de tu empresa (lista de clientes, balance contable, contratos, salarios o historial de un paciente)?',
          options: [
            { key: 'A', label: 'Sí, es para el trabajo' },
            { key: 'B', label: 'Sí, si borro la conversación al terminar' },
            { key: 'C', label: 'No, nunca' },
          ],
          explanationParagraphs: [
            'En el ámbito profesional existen los mismos riesgos: copiar documentos internos en una herramienta pública expone a tu empresa a fugas de datos y puede infringir el secreto profesional o la protección de datos.',
            'Utiliza únicamente las herramientas seguras y autorizadas por tu empleador.',
          ],
        },
        it: {
          theme: 'Protezione dei dati personali — La «Regola del Cartellone Pubblico»',
          context: 'Vita professionale',
          prompt:
            'Al lavoro vuoi usare un chatbot gratuito per riassumere un fascicolo o preparare un’e-mail. Puoi incollarci dati riservati della tua azienda (elenco clienti, bilancio, contratti, stipendi o cartella di un paziente)?',
          options: [
            { key: 'A', label: 'Sì, è per lavoro' },
            { key: 'B', label: 'Sì, se cancello la conversazione quando ho finito' },
            { key: 'C', label: 'No, mai' },
          ],
          explanationParagraphs: [
            'Nel contesto professionale valgono gli stessi rischi: incollare documenti interni in uno strumento pubblico espone l’azienda a fughe di dati e può violare il segreto professionale o la normativa sulla privacy.',
            'Usa esclusivamente gli strumenti sicuri e autorizzati dal tuo datore di lavoro.',
          ],
        },
      },
    },
    {
      code: '2A',
      orderIndex: 3,
      correctOption: 'C',
      translations: {
        fr: {
          theme: 'E-mails et SMS frauduleux (Phishing amélioré par l’IA)',
          prompt:
            'Vous recevez un e-mail ou un SMS de votre banque ou d’un service de livraison rédigé dans un français impeccable, sans aucune faute d’orthographe, et qui vous appelle par votre nom. Cela prouve-t-il que le message est authentique ?',
          options: [
            { key: 'A', label: 'Oui, les arnaques contiennent toujours des fautes d’orthographe' },
            { key: 'B', label: 'Oui, s’il connaît mon prénom et mon nom' },
            { key: 'C', label: 'Non, c’est un piège très courant' },
          ],
          explanationParagraphs: [
            'Grâce à l’IA, les escrocs rédigent aujourd’hui des messages de phishing (hameçonnage) dans un français parfait.',
            'Comment reconnaître un faux message : vérifiez l’adresse e-mail exacte de l’expéditeur (souvent étrange ou légèrement modifiée derrière le nom affiché), méfiez-vous toujours des messages qui créent un sentiment d’urgence ou de panique (« Votre compte sera bloqué dans 24 h »), et passez la souris sur le lien sans cliquer pour voir la véritable adresse du site.',
            'Ce qu’il ne faut surtout pas faire : ne cliquez jamais sur le lien contenu dans le message, n’ouvrez aucune pièce jointe inattendue et ne saisissez jamais vos mots de passe ou codes bancaires.',
          ],
        },
        en: {
          theme: 'Fraudulent E-mails & Texts (AI-Powered Phishing)',
          prompt:
            'You receive an e-mail or SMS from your bank or a delivery service written in flawless English with zero spelling mistakes, addressing you by name. Does that prove the message is genuine?',
          options: [
            { key: 'A', label: 'Yes, scams always contain spelling mistakes' },
            { key: 'B', label: 'Yes, if it knows my first and last name' },
            { key: 'C', label: 'No, this is a very common trap' },
          ],
          explanationParagraphs: [
            'Thanks to AI, scammers now write phishing messages in spotless, natural language.',
            'How to spot a fake message: check the sender’s exact e-mail address (often strange or slightly altered behind the display name), stay wary of urgency or panic triggers ("Your account will be locked in 24 hours"), and hover over links without clicking to inspect the real destination URL.',
            'What you must never do: never click links inside suspicious messages, never open unexpected attachments, and never enter passwords or banking codes from a link you received.',
          ],
        },
        es: {
          theme: 'Correos y SMS fraudulentos (Phishing mejorado con IA)',
          prompt:
            'Recibes un correo electrónico o un SMS de tu banco o de una empresa de mensajería redactado en un español impecable, sin faltas de ortografía y dirigido a tu nombre. ¿Demuestra esto que el mensaje es auténtico?',
          options: [
            { key: 'A', label: 'Sí, las estafas siempre tienen faltas de ortografía' },
            { key: 'B', label: 'Sí, si conoce mi nombre y apellido' },
            { key: 'C', label: 'No, es una trampa muy habitual' },
          ],
          explanationParagraphs: [
            'Gracias a la IA, hoy los estafadores redactan mensajes de phishing en un idioma impecable.',
            'Cómo reconocer un mensaje falso: comprueba la dirección exacta del remitente (a menudo extraña o ligeramente alterada detrás del nombre visible), desconfía de los mensajes que generan urgencia o pánico («Tu cuenta se bloqueará en 24 h») y pasa el cursor sobre el enlace sin hacer clic para ver la dirección real.',
            'Lo que nunca debes hacer: no hagas clic en el enlace del mensaje, no abras archivos adjuntos inesperados y nunca introduzcas contraseñas ni códigos bancarios.',
          ],
        },
        it: {
          theme: 'E-mail e SMS fraudolenti (Phishing potenziato dall’IA)',
          prompt:
            'Ricevi un’e-mail o un SMS dalla tua banca o da un corriere scritto in un italiano impeccabile, senza errori di ortografia, che ti chiama per nome. Questo dimostra che il messaggio è autentico?',
          options: [
            { key: 'A', label: 'Sì, le truffe contengono sempre errori di ortografia' },
            { key: 'B', label: 'Sì, se conosce il mio nome e cognome' },
            { key: 'C', label: 'No, è una trappola molto comune' },
          ],
          explanationParagraphs: [
            'Grazie all’IA, oggi i truffatori scrivono messaggi di phishing in un italiano perfetto.',
            'Come riconoscere un falso messaggio: controlla l’indirizzo e-mail esatto del mittente (spesso strano o leggermente modificato dietro al nome visualizzato), diffida sempre dai messaggi che creano urgenza o panico («Il tuo conto sarà bloccato entro 24 ore») e passa il cursore sul link senza cliccare per vedere il vero indirizzo del sito.',
            'Cosa non fare mai: non cliccare sul link nel messaggio, non aprire allegati inattesi e non inserire mai password o codici bancari.',
          ],
        },
      },
    },
    {
      code: '2B',
      orderIndex: 4,
      correctOption: 'C',
      translations: {
        fr: {
          theme: 'E-mails et SMS frauduleux (Phishing amélioré par l’IA)',
          prompt:
            'Vous recevez un SMS ou un e-mail de « La Poste » ou d’un transporteur vous demandant de cliquer sur un lien pour payer 2 CHF de frais de douane afin de débloquer votre colis. Que devez-vous faire ?',
          options: [
            { key: 'A', label: 'Cliquer sur le lien et payer rapidement pour ne pas perdre le colis' },
            { key: 'B', label: 'Répondre au SMS pour demander plus de détails' },
            { key: 'C', label: 'Ne pas cliquer sur le lien et vérifier directement sur le site officiel' },
          ],
          explanationParagraphs: [
            'Si vous attendez vraiment un colis, ouvrez vous-même votre navigateur internet, tapez manuellement l’adresse officielle du transporteur (ou utilisez son application officielle) et entrez votre numéro de suivi.',
            'Ne passez jamais par le lien reçu par SMS ou par e-mail.',
          ],
        },
        en: {
          theme: 'Fraudulent E-mails & Texts (AI-Powered Phishing)',
          prompt:
            'You receive an SMS or e-mail from "Swiss Post" or a courier asking you to click a link and pay 2 CHF in customs fees to release your parcel. What should you do?',
          options: [
            { key: 'A', label: 'Click the link and pay quickly so you don’t lose the parcel' },
            { key: 'B', label: 'Reply to the SMS to ask for more details' },
            { key: 'C', label: 'Do not click the link and check directly on the official website' },
          ],
          explanationParagraphs: [
            'If you are genuinely expecting a parcel, open your browser yourself, type the courier’s official website address manually (or open their official app), and enter your tracking number.',
            'Never go through a link received by SMS or e-mail.',
          ],
        },
        es: {
          theme: 'Correos y SMS fraudulentos (Phishing mejorado con IA)',
          prompt:
            'Recibes un SMS o un correo de «La Poste» o de un transportista pidiéndote que hagas clic en un enlace para pagar 2 CHF de tasas de aduana y desbloquear tu paquete. ¿Qué debes hacer?',
          options: [
            { key: 'A', label: 'Hacer clic en el enlace y pagar rápido para no perder el paquete' },
            { key: 'B', label: 'Responder al SMS para pedir más detalles' },
            { key: 'C', label: 'No hacer clic en el enlace y comprobarlo directamente en la web oficial' },
          ],
          explanationParagraphs: [
            'Si realmente esperas un paquete, abre tú mismo el navegador, escribe manualmente la dirección oficial del transportista (o usa su aplicación oficial) e introduce tu número de seguimiento.',
            'No accedas nunca a través del enlace recibido por SMS o correo electrónico.',
          ],
        },
        it: {
          theme: 'E-mail e SMS fraudolenti (Phishing potenziato dall’IA)',
          prompt:
            'Ricevi un SMS o un’e-mail dalla «Posta» o da un corriere che ti chiede di cliccare su un link per pagare 2 CHF di spese doganali e sbloccare il tuo pacco. Cosa devi fare?',
          options: [
            { key: 'A', label: 'Cliccare sul link e pagare subito per non perdere il pacco' },
            { key: 'B', label: 'Rispondere all’SMS per chiedere maggiori dettagli' },
            { key: 'C', label: 'Non cliccare sul link e verificare direttamente sul sito ufficiale' },
          ],
          explanationParagraphs: [
            'Se stai davvero aspettando un pacco, apri personalmente il browser, digita a mano l’indirizzo ufficiale del corriere (oppure usa la sua app ufficiale) e inserisci il numero di tracciamento.',
            'Non passare mai dal link ricevuto tramite SMS o e-mail.',
          ],
        },
      },
    },
    {
      code: '3A',
      orderIndex: 5,
      correctOption: 'A',
      translations: {
        fr: {
          theme: 'Usurpation d’identité, fausses images et fausses voix (Deepfakes)',
          prompt:
            'Une personne vous contacte sur les réseaux sociaux en se faisant passer pour une célébrité ou un proche, avec des photos ou des vidéos très réalistes (par exemple, un faux Brad Pitt à l’hôpital demandant de l’aide financière pour ses soins). Est-ce possible que ce soit entièrement fabriqué par une IA ?',
          options: [
            { key: 'A', label: 'Oui, tout peut être fabriqué par une IA' },
            { key: 'B', label: 'Non, on ne peut pas truquer une vidéo ou une photo à ce point' },
            { key: 'C', label: 'Uniquement pour les photos, jamais pour les vidéos' },
          ],
          explanationParagraphs: [
            'Il s’agit de deepfakes (hypertrucages) : des photos, vidéos ou voix générées par l’IA pour usurper l’identité de quelqu’un.',
            'L’affaire du faux Brad Pitt prétendant être malade à l’hôpital pour soutirer des centaines de milliers d’euros à une victime est un cas réel bien connu. Vous pouvez consulter l’article de la RTS ci-dessous, qui présente aussi des astuces pour repérer ces arnaques.',
          ],
          links: [
            {
              label: 'Cinq outils alimentés par l’IA pour détecter les arnaques amoureuses en ligne (RTS)',
              url: RTS_DEEPFAKE_URL,
            },
          ],
        },
        en: {
          theme: 'Identity Theft, Fake Images & Fake Voices (Deepfakes)',
          prompt:
            'Someone contacts you on social media pretending to be a celebrity or a loved one, sending very realistic photos or videos (for instance, a fake Brad Pitt in hospital asking for money for medical bills). Could all of it be completely generated by AI?',
          options: [
            { key: 'A', label: 'Yes, all of it can be fabricated by AI' },
            { key: 'B', label: 'No, photos and videos cannot be faked that convincingly' },
            { key: 'C', label: 'Only for photos, never for videos' },
          ],
          explanationParagraphs: [
            'These are deepfakes: AI-generated photos, videos, or voices used to impersonate someone.',
            'The case of the fake Brad Pitt claiming to be hospitalized in order to scam hundreds of thousands of euros from a victim is a well-known real-life example. You can read the RTS article below (in French) for tips and free tools to spot romance scams.',
          ],
          links: [
            {
              label: 'RTS article: Five AI-powered tools to detect online romance scams (FR)',
              url: RTS_DEEPFAKE_URL,
            },
          ],
        },
        es: {
          theme: 'Suplantación de identidad, imágenes y voces falsas (Deepfakes)',
          prompt:
            'Una persona te contacta en redes sociales haciéndose pasar por una celebridad o un allegado, con fotos o vídeos muy realistas (por ejemplo, un falso Brad Pitt en el hospital pidiendo ayuda económica). ¿Es posible que todo haya sido creado por una IA?',
          options: [
            { key: 'A', label: 'Sí, todo puede ser fabricado por una IA' },
            { key: 'B', label: 'No, no se puede manipular tanto un vídeo o una foto' },
            { key: 'C', label: 'Solo para fotos, nunca para vídeos' },
          ],
          explanationParagraphs: [
            'Se trata de deepfakes (hipertrucajes): fotos, vídeos o voces generados por IA para suplantar la identidad de alguien.',
            'El caso del falso Brad Pitt que fingía estar hospitalizado para estafar cientos de miles de euros es un caso real muy conocido. Puedes consultar el artículo de la RTS (en francés) con herramientas para detectar este tipo de estafas.',
          ],
          links: [
            {
              label: 'Artículo de la RTS: Cinco herramientas de IA para detectar estafas amorosas (FR)',
              url: RTS_DEEPFAKE_URL,
            },
          ],
        },
        it: {
          theme: 'Furto d’identità, immagini e voci false (Deepfake)',
          prompt:
            'Qualcuno ti contatta sui social spacciandosi per una celebrità o un conoscente, con foto o video molto realistici (ad esempio un finto Brad Pitt in ospedale che chiede aiuto economico per le cure). È possibile che sia tutto creato da un’IA?',
          options: [
            { key: 'A', label: 'Sì, tutto può essere creato da un’IA' },
            { key: 'B', label: 'No, non si può manipolare fino a questo punto una foto o un video' },
            { key: 'C', label: 'Solo per le foto, mai per i video' },
          ],
          explanationParagraphs: [
            'Si tratta di deepfake: foto, video o voci generate dall’IA per rubare l’identità di qualcuno.',
            'Il caso del finto Brad Pitt ricoverato in ospedale per sottrarre centinaia di migliaia di euro a una vittima è un fatto reale ben noto. Puoi consultare l’articolo della RTS qui sotto (in francese) con strumenti utili per smascherare queste truffe.',
          ],
          links: [
            {
              label: 'Articolo RTS: Cinque strumenti IA per individuare le truffe romantiche online (FR)',
              url: RTS_DEEPFAKE_URL,
            },
          ],
        },
      },
    },
    {
      code: '3B',
      orderIndex: 6,
      correctOption: 'B',
      translations: {
        fr: {
          theme: 'Usurpation d’identité, fausses images et fausses voix (Deepfakes)',
          context: 'Format Oui / Non',
          prompt:
            'Un numéro inconnu vous appelle. Vous décrochez, mais personne ne parle au bout du fil. Est-ce une bonne idée de parler dans le vide ou de prononcer une longue phrase pour savoir qui est là ?',
          options: [
            { key: 'A', label: 'Oui' },
            { key: 'B', label: 'Non' },
          ],
          explanationParagraphs: [
            'Il faut éviter de répondre à un numéro inconnu si vous n’attendez pas d’appel, et surtout ne jamais parler avant d’entendre votre interlocuteur ni prononcer une phrase plus longue qu’un simple « Allô ? ».',
            'Si vous parlez dans le vide, vous confirmez d’une part que votre numéro est actif, et d’autre part vous exposez votre voix : avec seulement quelques secondes d’enregistrement audio, des outils d’IA peuvent aujourd’hui cloner votre voix pour ensuite appeler vos proches et tenter de leur soutirer de l’argent en imitant une situation d’urgence. Dans le doute, si personne ne répond immédiatement, raccrochez sans parler.',
          ],
        },
        en: {
          theme: 'Identity Theft, Fake Images & Fake Voices (Deepfakes)',
          context: 'Yes / No',
          prompt:
            'An unknown number calls you. You pick up, but nobody speaks on the other end. Is it a good idea to keep talking or say a long sentence to find out who is there?',
          options: [
            { key: 'A', label: 'Yes' },
            { key: 'B', label: 'No' },
          ],
          explanationParagraphs: [
            'Avoid answering unknown numbers when you are not expecting a call, and never speak before hearing the caller — or say anything longer than a brief "Hello?".',
            'Speaking into silence both confirms your phone number is active and gives away a sample of your voice: with just a few seconds of audio, AI tools can now clone your voice to call your relatives and impersonate you in a fake emergency to demand money. When in doubt, if no one responds right away, hang up without speaking.',
          ],
        },
        es: {
          theme: 'Suplantación de identidad, imágenes y voces falsas (Deepfakes)',
          context: 'Formato Sí / No',
          prompt:
            'Te llama un número desconocido. Descuelgas, pero nadie habla al otro lado. ¿Es buena idea hablar al vacío o pronunciar una frase larga para saber quién llama?',
          options: [
            { key: 'A', label: 'Sí' },
            { key: 'B', label: 'No' },
          ],
          explanationParagraphs: [
            'Conviene evitar responder a números desconocidos si no esperas una llamada y, sobre todo, nunca hablar antes de escuchar al interlocutor ni decir más que un simple «¿Diga?».',
            'Si hablas al vacío, confirmas que tu número está activo y expones tu voz: con solo unos segundos de audio, hoy existen herramientas de IA capaces de clonar tu voz para llamar después a tus familiares y pedirles dinero simulando una urgencia. Ante la duda, si nadie responde enseguida, cuelga sin hablar.',
          ],
        },
        it: {
          theme: 'Furto d’identità, immagini e voci false (Deepfake)',
          context: 'Formato Sì / No',
          prompt:
            'Ti chiama un numero sconosciuto. Rispondi, ma nessuno parla dall’altra parte. È una buona idea parlare nel vuoto o pronunciare una frase lunga per capire chi è?',
          options: [
            { key: 'A', label: 'Sì' },
            { key: 'B', label: 'No' },
          ],
          explanationParagraphs: [
            'Meglio evitare di rispondere a numeri sconosciuti se non aspetti una chiamata, e soprattutto non parlare prima di sentire l’interlocutore né dire più di un semplice «Pronto?».',
            'Parlando nel vuoto confermi che il tuo numero è attivo ed esponi la tua voce: con pochi secondi di registrazione, oggi l’IA può clonare la tua voce per chiamare i tuoi cari e chiedere denaro fingendo un’emergenza. Nel dubbio, se nessuno risponde subito, riaggancia senza parlare.',
          ],
        },
      },
    },
    {
      code: '4',
      orderIndex: 7,
      correctOption: 'C',
      translations: {
        fr: {
          theme: 'Fiabilité des informations (Les Hallucinations)',
          prompt:
            'Dans un chatbot, lorsque l’IA vous donne une réponse très détaillée, avec des dates, des chiffres ou un conseil précis, sur un ton parfaitement sûr d’elle, cette information est-elle forcément vraie ?',
          options: [
            { key: 'A', label: 'Oui, si le ton est assuré et détaillé' },
            { key: 'B', label: 'Oui, car l’IA vérifie toujours ses informations avant de répondre' },
            { key: 'C', label: 'Non, elle peut inventer des faits avec aplomb' },
          ],
          explanationParagraphs: [
            'L’IA ne vérifie pas la vérité : elle prédit les mots les plus probables. Elle peut donc produire une « hallucination », c’est-à-dire inventer un fait, une date ou une source avec un aplomb total.',
            'Prenez l’habitude de vérifier plusieurs liens et sources fiables avant de vous faire un avis. Dans le doute, vérifiez toujours auprès d’un professionnel.',
          ],
        },
        en: {
          theme: 'Information Reliability (Hallucinations)',
          prompt:
            'When an AI chatbot gives you a very detailed answer—with dates, numbers, or specific advice—in a completely confident tone, is that information necessarily true?',
          options: [
            { key: 'A', label: 'Yes, if the tone is confident and detailed' },
            { key: 'B', label: 'Yes, because AI always fact-checks before answering' },
            { key: 'C', label: 'No, it can invent facts with total confidence' },
          ],
          explanationParagraphs: [
            'AI does not verify truth: it predicts the most probable next words. It can therefore "hallucinate"—inventing a fact, date, or citation with complete confidence.',
            'Make it a habit to cross-check several reliable sources before drawing conclusions, and always consult a qualified professional when in doubt.',
          ],
        },
        es: {
          theme: 'Fiabilidad de la información (Las alucinaciones)',
          prompt:
            'En un chatbot, cuando la IA te da una respuesta muy detallada, con fechas, cifras o consejos precisos y en un tono completamente seguro, ¿esa información es necesariamente verdadera?',
          options: [
            { key: 'A', label: 'Sí, si el tono es seguro y detallado' },
            { key: 'B', label: 'Sí, porque la IA siempre verifica sus datos antes de responder' },
            { key: 'C', label: 'No, puede inventar hechos con total seguridad' },
          ],
          explanationParagraphs: [
            'La IA no comprueba la verdad: predice las palabras más probables. Por eso puede generar una «alucinación», es decir, inventar un hecho, una fecha o una fuente con total seguridad.',
            'Acostúmbrate a contrastar varias fuentes fiables antes de formarte una opinión y, ante la duda, consulta siempre a un profesional.',
          ],
        },
        it: {
          theme: 'Affidabilità delle informazioni (Le allucinazioni)',
          prompt:
            'In un chatbot, quando l’IA ti dà una risposta molto dettagliata, con date, cifre o consigli precisi e con un tono perfettamente sicuro di sé, quell’informazione è per forza vera?',
          options: [
            { key: 'A', label: 'Sì, se il tono è sicuro e dettagliato' },
            { key: 'B', label: 'Sì, perché l’IA verifica sempre le informazioni prima di rispondere' },
            { key: 'C', label: 'No, può inventare fatti con totale sicurezza' },
          ],
          explanationParagraphs: [
            'L’IA non verifica la verità: prevede le parole più probabili. Può quindi produrre un’«allucinazione», cioè inventare un fatto, una data o una fonte con assoluta disinvoltura.',
            'Abituati a controllare più fonti affidabili prima di farti un’idea e, nel dubbio, verifica sempre con un professionista.',
          ],
        },
      },
    },
    {
      code: '5',
      orderIndex: 8,
      correctOption: 'B',
      translations: {
        fr: {
          theme: 'Calculs et logique de base',
          prompt:
            'Comme l’IA est un programme informatique, est-elle infaillible sur les additions simples ou les petits problèmes de logique ?',
          options: [
            { key: 'A', label: 'Oui, un ordinateur ne se trompe jamais en calcul' },
            { key: 'B', label: 'Non, elle peut se tromper grossièrement' },
            { key: 'C', label: 'Uniquement sur les calculs très complexes, jamais sur les additions simples' },
          ],
          explanationParagraphs: [
            'Contrairement à une calculatrice, l’IA générative fonctionne par imitation statistique et non par raisonnement logique formel.',
            'Elle peut donc commettre des erreurs de calcul surprenantes ou mal interpréter une énigme ou une métaphore peu connue.',
          ],
        },
        en: {
          theme: 'Basic Math & Logic',
          prompt:
            'Because AI is a computer program, is it infallible on simple arithmetic or small logic puzzles?',
          options: [
            { key: 'A', label: 'Yes, computers never make calculation mistakes' },
            { key: 'B', label: 'No, it can make glaring mistakes' },
            { key: 'C', label: 'Only on very complex math, never on simple additions' },
          ],
          explanationParagraphs: [
            'Unlike a calculator, generative AI works through statistical pattern prediction rather than formal logical computation.',
            'As a result, it can make surprising arithmetic mistakes or misread riddles and unfamiliar metaphors.',
          ],
        },
        es: {
          theme: 'Cálculos y lógica básica',
          prompt:
            'Como la IA es un programa informático, ¿es infalible en sumas sencillas o pequeños problemas de lógica?',
          options: [
            { key: 'A', label: 'Sí, un ordenador nunca se equivoca al calcular' },
            { key: 'B', label: 'No, puede cometer errores graves' },
            { key: 'C', label: 'Solo en cálculos muy complejos, nunca en sumas simples' },
          ],
          explanationParagraphs: [
            'A diferencia de una calculadora, la IA generativa funciona por imitación estadística y no por razonamiento lógico formal.',
            'Por ello puede cometer errores de cálculo llamativos o malinterpretar un acertijo o una metáfora poco conocida.',
          ],
        },
        it: {
          theme: 'Calcoli e logica di base',
          prompt:
            'Dato che l’IA è un programma informatico, è infallibile sulle addizioni semplici o sui piccoli problemi di logica?',
          options: [
            { key: 'A', label: 'Sì, un computer non sbaglia mai i calcoli' },
            { key: 'B', label: 'No, può commettere errori grossolani' },
            { key: 'C', label: 'Solo nei calcoli molto complessi, mai nelle addizioni semplici' },
          ],
          explanationParagraphs: [
            'A differenza di una calcolatrice, l’IA generativa funziona per imitazione statistica e non per ragionamento logico formale.',
            'Può quindi fare errori di calcolo sorprendenti o fraintendere un indovinello o una metafora poco nota.',
          ],
        },
      },
    },
    {
      code: '6',
      orderIndex: 9,
      correctOption: 'C',
      translations: {
        fr: {
          theme: 'Le Contrôle Humain (Human-in-the-Loop)',
          prompt:
            'Si vous utilisez un outil d’IA (ou un Skill, ou une plateforme d’aide à l’emploi) pour rédiger un CV, une lettre de motivation ou un e-mail professionnel, pouvez-vous l’envoyer directement sans le relire ?',
          options: [
            { key: 'A', label: 'Oui, si j’ai bien formulé mon prompt au départ' },
            { key: 'B', label: 'Oui, les plateformes spécialisées ne font pas d’erreurs' },
            { key: 'C', label: 'Non, jamais' },
          ],
          explanationParagraphs: [
            'C’est le principe du Contrôle Humain (Human-in-the-Loop) : l’IA prépare, rédige et propose, mais la validation, la vérification des faits et la décision finale restent à 100 % sous la responsabilité de l’humain.',
            'Relisez toujours attentivement pour vérifier qu’aucune information n’a été inventée ou déformée.',
          ],
        },
        en: {
          theme: 'Human Oversight (Human-in-the-Loop)',
          prompt:
            'If you use an AI tool (or a specialized job-search platform) to write a résumé, cover letter, or professional e-mail, can you send it straight away without proofreading it?',
          options: [
            { key: 'A', label: 'Yes, if I wrote a good prompt at the start' },
            { key: 'B', label: 'Yes, specialized platforms do not make mistakes' },
            { key: 'C', label: 'No, never' },
          ],
          explanationParagraphs: [
            'This is the Human-in-the-Loop principle: AI drafts and suggests, but fact-checking, validation, and the final decision remain 100% the human’s responsibility.',
            'Always proofread carefully to make sure nothing was invented or distorted.',
          ],
        },
        es: {
          theme: 'El control humano (Human-in-the-Loop)',
          prompt:
            'Si utilizas una herramienta de IA (o una plataforma de ayuda para el empleo) para redactar un currículum, una carta de motivación o un correo profesional, ¿puedes enviarlo directamente sin releerlo?',
          options: [
            { key: 'A', label: 'Sí, si redacté bien mi prompt al principio' },
            { key: 'B', label: 'Sí, las plataformas especializadas no cometen errores' },
            { key: 'C', label: 'No, nunca' },
          ],
          explanationParagraphs: [
            'Es el principio del control humano (Human-in-the-Loop): la IA prepara, redacta y propone, pero la validación, la comprobación de hechos y la decisión final siguen siendo 100 % responsabilidad humana.',
            'Relee siempre con atención para comprobar que no se haya inventado ni deformado ningún dato.',
          ],
        },
        it: {
          theme: 'Il controllo umano (Human-in-the-Loop)',
          prompt:
            'Se usi uno strumento di IA (o una piattaforma di supporto alla ricerca di lavoro) per scrivere un CV, una lettera di motivazione o un’e-mail professionale, puoi inviarla subito senza rileggerla?',
          options: [
            { key: 'A', label: 'Sì, se ho scritto bene il prompt all’inizio' },
            { key: 'B', label: 'Sì, le piattaforme specializzate non fanno errori' },
            { key: 'C', label: 'No, mai' },
          ],
          explanationParagraphs: [
            'È il principio del controllo umano (Human-in-the-Loop): l’IA prepara, scrive e propone, ma la verifica dei fatti, la convalida e la decisione finale restano al 100% responsabilità dell’essere umano.',
            'Rileggi sempre con cura per verificare che nessuna informazione sia stata inventata o distorta.',
          ],
        },
      },
    },
    {
      code: '7A',
      orderIndex: 10,
      correctOption: 'C',
      translations: {
        fr: {
          theme: 'Mémoire de l’IA et confidentialité des échanges',
          prompt:
            'Si vous ouvrez une toute nouvelle fenêtre de discussion avec un chatbot, se souvient-il automatiquement de ce que vous lui avez dit la semaine dernière ?',
          options: [
            { key: 'A', label: 'Oui, toujours et sans aucun réglage' },
            { key: 'B', label: 'Non, jamais, même dans les réglages avancés' },
            { key: 'C', label: 'Cela dépend des réglages de votre compte' },
          ],
          explanationParagraphs: [
            'Par défaut, une nouvelle fenêtre repart de zéro, sauf si une option de « mémoire » est activée dans les paramètres avancés de votre compte.',
          ],
        },
        en: {
          theme: 'AI Memory & Conversation Privacy',
          prompt:
            'If you open a brand-new chat window with a chatbot, does it automatically remember what you told it last week?',
          options: [
            { key: 'A', label: 'Yes, always and without any settings' },
            { key: 'B', label: 'No, never, even in advanced settings' },
            { key: 'C', label: 'It depends on your account settings' },
          ],
          explanationParagraphs: [
            'By default, a fresh chat starts from scratch—unless a "Memory" feature is turned on in your account’s settings.',
          ],
        },
        es: {
          theme: 'Memoria de la IA y confidencialidad',
          prompt:
            'Si abres una ventana de conversación completamente nueva con un chatbot, ¿recuerda automáticamente lo que le dijiste la semana pasada?',
          options: [
            { key: 'A', label: 'Sí, siempre y sin ningún ajuste' },
            { key: 'B', label: 'No, nunca, ni siquiera en los ajustes avanzados' },
            { key: 'C', label: 'Depende de la configuración de tu cuenta' },
          ],
          explanationParagraphs: [
            'Por defecto, una conversación nueva empieza desde cero, salvo que la opción de «memoria» esté activada en los ajustes avanzados de tu cuenta.',
          ],
        },
        it: {
          theme: 'Memoria dell’IA e riservatezza delle conversazioni',
          prompt:
            'Se apri una nuova finestra di chat con un chatbot, si ricorda automaticamente di ciò che gli hai detto la settimana scorsa?',
          options: [
            { key: 'A', label: 'Sì, sempre e senza alcuna impostazione' },
            { key: 'B', label: 'No, mai, nemmeno nelle impostazioni avanzate' },
            { key: 'C', label: 'Dipende dalle impostazioni del tuo account' },
          ],
          explanationParagraphs: [
            'Per impostazione predefinita una nuova chat riparte da zero, a meno che un’opzione di «memoria» non sia attivata nelle impostazioni avanzate del tuo account.',
          ],
        },
      },
    },
    {
      code: '7B',
      orderIndex: 11,
      correctOption: 'B',
      translations: {
        fr: {
          theme: 'Mémoire de l’IA et confidentialité des échanges',
          prompt:
            'À l’intérieur d’une même fenêtre de discussion, si l’échange devient très long, l’IA retient-elle tout depuis le tout premier message ?',
          options: [
            { key: 'A', label: 'Oui, elle garde une mémoire illimitée dans une même discussion' },
            { key: 'B', label: 'Non, elle finit par oublier les premiers messages' },
            { key: 'C', label: 'Oui, mais seulement pendant 24 heures' },
          ],
          explanationParagraphs: [
            'Même à l’intérieur d’une seule discussion, si l’échange devient très long, l’IA finit par oublier les premiers messages car sa capacité de mémoire immédiate (sa « fenêtre de contexte ») est limitée.',
          ],
        },
        en: {
          theme: 'AI Memory & Conversation Privacy',
          prompt:
            'Inside a single chat window, if the conversation becomes very long, does the AI remember everything from the very first message?',
          options: [
            { key: 'A', label: 'Yes, it has unlimited memory inside one chat' },
            { key: 'B', label: 'No, it eventually forgets the earliest messages' },
            { key: 'C', label: 'Yes, but only for 24 hours' },
          ],
          explanationParagraphs: [
            'Even inside a single conversation, if the thread gets very long, the AI eventually loses track of the earliest messages because its working memory (its "context window") has a finite limit.',
          ],
        },
        es: {
          theme: 'Memoria de la IA y confidencialidad',
          prompt:
            'Dentro de una misma conversación, si el intercambio se vuelve muy largo, ¿la IA recuerda todo desde el primer mensaje?',
          options: [
            { key: 'A', label: 'Sí, tiene memoria ilimitada dentro de un mismo chat' },
            { key: 'B', label: 'No, acaba olvidando los primeros mensajes' },
            { key: 'C', label: 'Sí, pero solo durante 24 horas' },
          ],
          explanationParagraphs: [
            'Incluso dentro de una única conversación, si el diálogo se hace muy largo, la IA termina olvidando los primeros mensajes porque su capacidad de memoria inmediata (ventana de contexto) es limitada.',
          ],
        },
        it: {
          theme: 'Memoria dell’IA e riservatezza delle conversazioni',
          prompt:
            'All’interno della stessa chat, se la conversazione diventa molto lunga, l’IA ricorda tutto fin dal primissimo messaggio?',
          options: [
            { key: 'A', label: 'Sì, ha una memoria illimitata nella stessa conversazione' },
            { key: 'B', label: 'No, finisce per dimenticare i primi messaggi' },
            { key: 'C', label: 'Sì, ma solo per 24 ore' },
          ],
          explanationParagraphs: [
            'Anche dentro una singola conversazione, se lo scambio diventa molto lungo, l’IA finisce per dimenticare i primi messaggi perché la sua memoria immediata (finestra di contesto) è limitata.',
          ],
        },
      },
    },
    {
      code: '8A',
      orderIndex: 12,
      correctOption: 'A',
      translations: {
        fr: {
          theme: 'Transparence et biais — Savoir à qui l’on parle',
          prompt:
            'Sur un site de service client ou de démarches administratives, avez-vous le droit de savoir si vous discutez avec un humain ou avec un robot ?',
          options: [
            { key: 'A', label: 'Oui, vous avez le droit de le savoir' },
            { key: 'B', label: 'Non, les entreprises n’ont aucune raison de le dire' },
            { key: 'C', label: 'Uniquement si vous payez pour un service premium' },
          ],
          explanationParagraphs: [
            'Oui, vous avez le droit de savoir si vous parlez à une IA. Sur une messagerie en ligne, si vous avez un doute sur votre interlocuteur, il suffit souvent de lui demander directement : « Est-ce que je parle à une IA ou à une vraie personne ? » — et de demander à parler à un conseiller humain si besoin.',
          ],
        },
        en: {
          theme: 'Transparency & Bias — Knowing Who You Are Talking To',
          prompt:
            'On a customer-service or public-administration website, do you have the right to know whether you are chatting with a human or a bot?',
          options: [
            { key: 'A', label: 'Yes, you have the right to know' },
            { key: 'B', label: 'No, companies have no reason to disclose it' },
            { key: 'C', label: 'Only if you pay for a premium service' },
          ],
          explanationParagraphs: [
            'Yes, you have the right to know if you are interacting with AI. On an online support chat, if you are unsure, you can simply ask: "Am I speaking with an AI or a real person?" — and request a human advisor whenever needed.',
          ],
        },
        es: {
          theme: 'Transparencia y sesgos — Saber con quién hablas',
          prompt:
            'En un sitio web de atención al cliente o de trámites administrativos, ¿tienes derecho a saber si estás hablando con una persona o con un robot?',
          options: [
            { key: 'A', label: 'Sí, tienes derecho a saberlo' },
            { key: 'B', label: 'No, las empresas no tienen por qué decirlo' },
            { key: 'C', label: 'Solo si pagas por un servicio prémium' },
          ],
          explanationParagraphs: [
            'Sí, tienes derecho a saber si estás hablando con una IA. En un chat en línea, si tienes dudas, a menudo basta con preguntar directamente: «¿Estoy hablando con una IA o con una persona real?» y pedir atención de un asesor humano si lo necesitas.',
          ],
        },
        it: {
          theme: 'Trasparenza e pregiudizi — Sapere con chi parli',
          prompt:
            'Su un sito di assistenza clienti o di pratiche amministrative, hai il diritto di sapere se stai parlando con un essere umano o con un robot?',
          options: [
            { key: 'A', label: 'Sì, hai il diritto di saperlo' },
            { key: 'B', label: 'No, le aziende non hanno motivo di dirlo' },
            { key: 'C', label: 'Solo se paghi per un servizio premium' },
          ],
          explanationParagraphs: [
            'Sì, hai il diritto di sapere se stai interagendo con un’IA. In una chat online, se hai un dubbio, spesso basta chiedere direttamente: «Sto parlando con un’IA o con una persona reale?» e chiedere di parlare con un operatore umano se necessario.',
          ],
        },
      },
    },
    {
      code: '8B',
      orderIndex: 13,
      correctOption: 'B',
      translations: {
        fr: {
          theme: 'Transparence et biais — Savoir à qui l’on parle',
          prompt:
            'Une IA chargée de trier des CV ou des dossiers est-elle forcément neutre et objective ?',
          options: [
            { key: 'A', label: 'Oui, une machine n’a ni préjugés ni préférences' },
            { key: 'B', label: 'Non, elle n’est pas toujours neutre' },
            { key: 'C', label: 'Oui, dès qu’elle est utilisée par une grande entreprise' },
          ],
          explanationParagraphs: [
            'Une IA qui trie des dossiers ou des CV n’est pas toujours neutre : elle peut reproduire — voire amplifier — des biais injustes si elle a été entraînée sur des données historiques déséquilibrées.',
          ],
        },
        en: {
          theme: 'Transparency & Bias — Knowing Who You Are Talking To',
          prompt:
            'Is an AI system tasked with screening résumés or applications necessarily neutral and objective?',
          options: [
            { key: 'A', label: 'Yes, a machine has no prejudices or preferences' },
            { key: 'B', label: 'No, it is not always neutral' },
            { key: 'C', label: 'Yes, as long as it is used by a large company' },
          ],
          explanationParagraphs: [
            'An AI system screening résumés or files is not automatically neutral: it can reproduce—or even amplify—unfair biases if it was trained on unbalanced historical data.',
          ],
        },
        es: {
          theme: 'Transparencia y sesgos — Saber con quién hablas',
          prompt:
            'Una IA encargada de filtrar currículums o expedientes, ¿es necesariamente neutral y objetiva?',
          options: [
            { key: 'A', label: 'Sí, una máquina no tiene prejuicios ni preferencias' },
            { key: 'B', label: 'No, no siempre es neutral' },
            { key: 'C', label: 'Sí, en cuanto la utiliza una gran empresa' },
          ],
          explanationParagraphs: [
            'Una IA que filtra expedientes o currículums no siempre es neutral: puede reproducir —e incluso amplificar— sesgos injustos si aprendió a partir de datos desequilibrados.',
          ],
        },
        it: {
          theme: 'Trasparenza e pregiudizi — Sapere con chi parli',
          prompt:
            'Un’IA incaricata di selezionare CV o pratiche è necessariamente neutrale e obiettiva?',
          options: [
            { key: 'A', label: 'Sì, una macchina non ha pregiudizi né preferenze' },
            { key: 'B', label: 'No, non è sempre neutrale' },
            { key: 'C', label: 'Sì, purché sia usata da una grande azienda' },
          ],
          explanationParagraphs: [
            'Un’IA che seleziona pratiche o CV non è sempre neutrale: può riprodurre — o persino amplificare — pregiudizi ingiusti se è stata addestrata su dati storici sbilanciati.',
          ],
        },
      },
    },
    {
      code: '9',
      orderIndex: 14,
      correctOption: 'B',
      translations: {
        fr: {
          theme: 'Applications et sites officiels — Éviter les faux outils d’IA',
          prompt:
            'Vous souhaitez installer une application d’IA connue (comme ChatGPT, Claude ou Gemini) sur votre téléphone ou y accéder sur votre ordinateur. Est-il prudent de cliquer sur le premier lien « Sponsorisé » d’un moteur de recherche ou d’installer une application gratuite au nom très ressemblant ?',
          options: [
            {
              key: 'A',
              label: 'Oui, les magasins d’applications et les résultats sponsorisés vérifient tout',
            },
            {
              key: 'B',
              label: 'Non, il faut toujours vérifier l’éditeur officiel et l’adresse exacte du site',
            },
            { key: 'C', label: 'Oui, tant que le logo est identique à l’original' },
          ],
          explanationParagraphs: [
            'Les escrocs créent de faux sites web (souvent mis en avant via des publicités « Sponsorisé ») et de fausses applications qui copient presque à l’identique le nom et le logo d’outils d’IA célèbres. Leur but : vous faire souscrire à un abonnement abusif, voler vos identifiants ou installer un logiciel malveillant.',
            'Vérifiez toujours le nom exact de l’éditeur officiel (par exemple OpenAI, Anthropic ou Google) et tapez vous-même l’adresse officielle du site dans votre navigateur.',
          ],
        },
        en: {
          theme: 'Official Apps & Websites — Avoiding Fake AI Tools',
          prompt:
            'You want to install a well-known AI app (such as ChatGPT, Claude, or Gemini) on your phone or open it on your computer. Is it safe to click the first "Sponsored" search result or install a free app with a very similar name?',
          options: [
            {
              key: 'A',
              label: 'Yes, app stores and sponsored search results verify everything',
            },
            {
              key: 'B',
              label: 'No, always verify the official publisher and the exact website address',
            },
            { key: 'C', label: 'Yes, as long as the logo looks identical to the original' },
          ],
          explanationParagraphs: [
            'Scammers build fake websites (often promoted through "Sponsored" search ads) and lookalike apps that closely copy the name and logo of popular AI tools. Their goal is to trap you into overpriced subscriptions, steal logins, or install malware.',
            'Always verify the exact official developer name (such as OpenAI, Anthropic, or Google) and type the official website address directly into your browser.',
          ],
        },
        es: {
          theme: 'Aplicaciones y sitios oficiales — Evitar herramientas de IA falsas',
          prompt:
            'Quieres instalar una aplicación de IA conocida (como ChatGPT, Claude o Gemini) en tu teléfono o abrirla en tu ordenador. ¿Es prudente hacer clic en el primer enlace «Patrocinado» de un buscador o instalar una aplicación gratuita con un nombre muy parecido?',
          options: [
            {
              key: 'A',
              label: 'Sí, las tiendas de aplicaciones y los enlaces patrocinados lo verifican todo',
            },
            {
              key: 'B',
              label: 'No, hay que comprobar siempre el editor oficial y la dirección exacta del sitio',
            },
            { key: 'C', label: 'Sí, siempre que el logotipo sea idéntico al original' },
          ],
          explanationParagraphs: [
            'Los estafadores crean sitios web falsos (a menudo anunciados como resultados «Patrocinados») y aplicaciones falsas que imitan casi a la perfección el nombre y el logotipo de herramientas de IA populares. Su objetivo es cobrarte suscripciones abusivas, robar tus credenciales o instalar software malicioso.',
            'Comprueba siempre el nombre exacto del desarrollador oficial (por ejemplo OpenAI, Anthropic o Google) y escribe tú mismo la dirección oficial en el navegador.',
          ],
        },
        it: {
          theme: 'App e siti ufficiali — Evitare i falsi strumenti di IA',
          prompt:
            'Vuoi installare un’app di IA famosa (come ChatGPT, Claude o Gemini) sul telefono o aprirla sul computer. È prudente cliccare sul primo risultato «Sponsorizzato» di un motore di ricerca o installare un’app gratuita con un nome molto simile?',
          options: [
            {
              key: 'A',
              label: 'Sì, gli store di app e i risultati sponsorizzati controllano tutto',
            },
            {
              key: 'B',
              label: 'No, bisogna sempre verificare lo sviluppatore ufficiale e l’indirizzo esatto del sito',
            },
            { key: 'C', label: 'Sì, purché il logo sia identico all’originale' },
          ],
          explanationParagraphs: [
            'I truffatori creano siti web falsi (spesso promossi tramite annunci «Sponsorizzati») e app clone che copiano quasi alla perfezione nome e logo dei servizi di IA più noti. Il loro scopo è farti attivare abbonamenti costosi, rubare le credenziali o installare malware.',
            'Controlla sempre il nome esatto dello sviluppatore ufficiale (ad esempio OpenAI, Anthropic o Google) e digita personalmente l’indirizzo ufficiale del sito nel browser.',
          ],
        },
      },
    },
    {
      code: '10',
      orderIndex: 15,
      correctOption: 'C',
      translations: {
        fr: {
          theme: 'Sécurité de vos comptes et mots de passe',
          prompt:
            'Pour tester rapidement plusieurs nouveaux sites ou outils d’IA gratuits, pouvez-vous réutiliser le même mot de passe que celui de votre boîte e-mail principale — ou demander à un chatbot de mémoriser vos mots de passe ?',
          options: [
            {
              key: 'A',
              label: 'Oui, c’est plus simple à retenir tant que le mot de passe est long',
            },
            {
              key: 'B',
              label: 'Oui, les sites d’IA sont trop récents pour être piratés',
            },
            {
              key: 'C',
              label: 'Non, chaque service doit avoir un mot de passe unique (et jamais confié à un chatbot)',
            },
          ],
          explanationParagraphs: [
            'Si un petit site d’IA subit une fuite de données, les pirates testent automatiquement les adresses e-mail et mots de passe volés sur vos autres comptes (messagerie, banque, boutiques en ligne).',
            'Utilisez toujours un mot de passe unique par service — idéalement grâce à un gestionnaire de mots de passe —, activez l’authentification à deux facteurs (2FA) et ne confiez jamais vos vrais mots de passe à un chatbot.',
          ],
        },
        en: {
          theme: 'Account Security & Passwords',
          prompt:
            'When quickly trying out several new free AI websites or tools, can you reuse the same password as your main e-mail account — or ask a chatbot to remember your passwords for you?',
          options: [
            {
              key: 'A',
              label: 'Yes, it is easier to remember as long as the password is long',
            },
            {
              key: 'B',
              label: 'Yes, AI websites are too new to get hacked',
            },
            {
              key: 'C',
              label: 'No, every service needs a unique password (and never stored in a chatbot)',
            },
          ],
          explanationParagraphs: [
            'If a smaller AI website suffers a data breach, attackers automatically test the leaked e-mail and password combinations on your other accounts (e-mail, banking, shopping).',
            'Always use a unique password for every account—ideally with a password manager—turn on two-factor authentication (2FA), and never share your real passwords with a chatbot.',
          ],
        },
        es: {
          theme: 'Seguridad de tus cuentas y contraseñas',
          prompt:
            'Para probar rápidamente varios sitios o herramientas gratuitas de IA, ¿puedes reutilizar la misma contraseña que la de tu correo principal o pedir a un chatbot que guarde tus contraseñas?',
          options: [
            {
              key: 'A',
              label: 'Sí, es más fácil de recordar siempre que la contraseña sea larga',
            },
            {
              key: 'B',
              label: 'Sí, los sitios de IA son demasiado recientes para sufrir robos de datos',
            },
            {
              key: 'C',
              label: 'No, cada servicio debe tener una contraseña única (y nunca guardada en un chatbot)',
            },
          ],
          explanationParagraphs: [
            'Si un sitio de IA pequeño sufre una filtración de datos, los atacantes prueban automáticamente esos correos y contraseñas robados en tus demás servicios (correo, banco, tiendas en línea).',
            'Usa siempre una contraseña única para cada cuenta —idealmente con un gestor de contraseñas—, activa la autenticación en dos pasos (2FA) y nunca confíes tus contraseñas reales a un chatbot.',
          ],
        },
        it: {
          theme: 'Sicurezza degli account e password',
          prompt:
            'Per provare rapidamente diversi nuovi siti o strumenti gratuiti di IA, puoi riutilizzare la stessa password della tua e-mail principale — oppure chiedere a un chatbot di ricordare le tue password?',
          options: [
            {
              key: 'A',
              label: 'Sì, è più facile da ricordare purché la password sia lunga',
            },
            {
              key: 'B',
              label: 'Sì, i siti di IA sono troppo recenti per essere violati',
            },
            {
              key: 'C',
              label: 'No, ogni servizio deve avere una password unica (e mai affidata a un chatbot)',
            },
          ],
          explanationParagraphs: [
            'Se un piccolo sito di IA subisce una fuga di dati, i malintenzionati provano automaticamente le e-mail e le password rubate sugli altri tuoi account (posta elettronica, banca, negozi online).',
            'Usa sempre una password unica per ogni servizio — idealmente con un gestore di password —, attiva l’autenticazione a due fattori (2FA) e non inserire mai le tue vere password in un chatbot.',
          ],
        },
      },
    },
  ],
};

