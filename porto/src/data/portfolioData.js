export const portfolioProjects = [
  {
    id: 11,
    code: "PRJ-01",
    category: "Full-Stack Web",
    title: "EventPlanner",
    summary:
      "Volledig uitgeruste webapplicatie voor eventbeheer, ontwikkeld in Angular met een .NET Core-backend. JWT-authenticatie via Auth0 zorgt voor veilige toegang met rolgebaseerde navigatie. Ondersteunt eventregistratie, feedback en admin-CRUD met moderne Angular standalone components en signals.",
    technologies: ["C#", ".NET Core", "Angular", "TypeScript", "Auth0 / JWT", "REST API"],
    githubUrl: "https://github.com/TomGijsbers",
  },
  {
    id: 12,
    code: "PRJ-02",
    category: "Cloud & Architectuur",
    title: "Migratie Ninox naar Power Platform",
    summary:
      "Als Team Lead verantwoordelijk voor de migratie van een Ninox-database naar een Windows 365-omgeving. Ontwikkeling en architectuur van een maatwerk Power App met SharePoint-lijsten als backend, inclusief datamodellering, procesoptimalisatie en aansturing van het development team.",
    technologies: ["Power Apps", "SharePoint", "Windows 365", "Datamodellering", "Team Lead"],
  },
  {
    id: 1,
    code: "PRJ-03",
    category: "Mobile & AR",
    title: "FloraFocus",
    summary:
      "Mobiele app voor plantenscan & tracking. Ontwikkeld met Flutter, geïntegreerde Unity AR-module en RESTful API in Java. Agile teamproject met Jira waarbij hardware-integraties (AR/camera) en een externe backend zijn samengebracht.",
    technologies: ["Flutter", "Dart", "Java", "Spring / REST", "Unity AR", "Jira"],
    githubUrl: "https://github.com/TomGijsbers",
  },
  {
    id: 2,
    code: "PRJ-04",
    category: "Webapplicatie",
    title: "Wezeldrivers",
    summary:
      "Webapplicatie voor fietsclubbeheer: evenementenplanning, ledenregistratie, communicatie en bestelmodule. Rol: Document Lead (UML, user stories, klantcontact) binnen een Agile werkwijze met Jira.",
    technologies: ["PHP", "Laravel", "MySQL", "UML", "Agile / Jira"],
    docUrl: "/documents/StarUML_Wezeldrivers_Tom.pdf",
    docLabel: "UML Architectuur",
  },
  {
    id: 6,
    code: "PRJ-05",
    category: "Backend & Cloud",
    title: "Web API Project",
    summary:
      "RESTful API ontwikkeld in FastAPI, gekoppeld aan een Azure cloud-database en een responsive frontend in JavaScript en Bootstrap. Teamproject met focus op performance, beveiliging en schaalbaarheid.",
    technologies: ["Python", "FastAPI", "Azure SQL", "JavaScript", "Bootstrap"],
    githubUrl: "https://github.com/TomGijsbers",
  },
  {
    id: 4,
    code: "PRJ-06",
    category: "Frontend Architecture",
    title: "React Portfolio",
    summary:
      "Persoonlijke, responsive portfolio-website gebouwd met React, Tailwind CSS en een modulaire component-architectuur voor een toegankelijke (WCAG AA/AAA) presentatie van projecten en technische realisaties.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "Vite", "WCAG AA"],
    githubUrl: "https://github.com/TomGijsbers/reactPorto",
  },
  {
    id: 7,
    code: "PRJ-07",
    category: "IoT & Embedded",
    title: "IoT Milieu Monitoring",
    summary:
      "IoT-systeem met sensoren voor temperatuur, luchtdruk en licht. Real-time gegevensoverdracht via MQTT naar ThingSpeak en lokale Mosquitto-broker, met automatische LED-regeling via een PWM-feedbacklus.",
    technologies: ["Python", "MQTT", "Mosquitto", "Raspberry Pi", "ThingSpeak", "PWM"],
    docUrl: "/documents/IoT_Architectuur_Tom.pdf",
    docLabel: "IoT Architectuur",
  },
  {
    id: 8,
    code: "PRJ-08",
    category: "Embedded Systems",
    title: "Sensorbesturing met PWM & Ultrasoon",
    summary:
      "Interactief Raspberry Pi-project met PWM-gestuurde LED via SPI-ADC en potentiometer, inclusief RGB LED-reacties op afstandsmetingen via ultrasone sensor en real-time signaalverwerking.",
    technologies: ["Python", "Raspberry Pi", "SPI / ADC", "PWM", "Hardware I/O"],
  },
  {
    id: 10,
    code: "PRJ-09",
    category: "AI & Computer Vision",
    title: "Deep Learning & Transfer Learning",
    summary:
      "Neuraal netwerk ontwikkeld met TensorFlow en Keras, inclusief data-analyse, trainingsstrategie, Transfer Learning (ResNet50V2) en gedetailleerde prestatierapportage via confusion matrix en klasserapport.",
    technologies: ["Python", "TensorFlow", "Keras", "ResNet50V2", "NumPy"],
    docUrl: "/documents/DeepLearning_CodeNotes_Tom.pdf",
    docLabel: "Code & Analyse",
  },
  {
    id: 9,
    code: "PRJ-10",
    category: "Data Science",
    title: "Machine Learning Classifier",
    summary:
      "Random Forest Classifier gebouwd en geëvalueerd met scikit-learn. Focus op data preprocessing, feature engineering, modeloptimalisatie en performance-analyse via confusion matrix.",
    technologies: ["Python", "scikit-learn", "Pandas", "Random Forest", "Data Science"],
  },
  {
    id: 5,
    code: "PRJ-11",
    category: "Business Intelligence",
    title: "Verkeersdata Dashboard",
    summary:
      "Interactief BI-dashboard met verkeersstatistieken, KPI-monitoring en geavanceerde datavisualisaties om complexe datasets inzichtelijk te maken voor eindgebruikers.",
    technologies: ["Qlik Sense", "Data Visualisatie", "KPI Analytics", "UI/UX"],
  },
  {
    id: 3,
    code: "PRJ-12",
    category: "Business & Procesanalyse",
    title: "Procesanalyse — Wilvo Group",
    summary:
      "Fysiek productieproces volledig in kaart gebracht, geanalyseerd en verbeterd met BPMN-modellering. Geïmplementeerde optimalisaties hebben bottlenecks gereduceerd en de fabrieksefficiëntie verhoogd.",
    technologies: ["BPMN 2.0", "Procesoptimalisatie", "Systeemdenken", "Lean"],
    docUrl: "/documents/PE BPMN Assignment- Tom Gijsbers.pdf",
    docLabel: "BPMN Schema",
  },
];

export const portfolioQuotes = [
  {
    person: "Pablo Picasso",
    sentence: "Everything you can _____ is real.",
    options: ["think off", "imagine", "Believe"],
    correct: "imagine",
  },
  {
    person: "Oscar Wilde",
    sentence: "Be ______; everyone else is already taken.",
    options: ["Yourself", "Nobody", "Everything"],
    correct: "Yourself",
  },
  {
    person: "Marcus Tullius Cicero",
    sentence: "A room without _____ is like a body without a soul.",
    options: ["Women", "Books", "Whiskey"],
    correct: "Books",
  },
  {
    person: "Rumi",
    sentence:
      "Yesterday I was clever, so I wanted to change the world. Today I am wise, so I am changing ______.",
    options: ["Myself", "My mind", "My clothes"],
    correct: "Myself",
  },
  {
    person: "Virgil",
    sentence: "Death twitches my ear. 'Live,' he says, 'I am ______.'",
    options: ["I arrived", "I am close", "I am coming"],
    correct: "I am coming",
  },
  {
    person: "Meister Eckhart",
    sentence:
      "If the only prayer you ever say in your entire life is _____, it will be enough.",
    options: ["Thank you", "Praise God", "Holy Maria"],
    correct: "Thank you",
  },
  {
    person: "Cato the Elder",
    sentence: "Bitter are the roots of ___, but how sweet their fruit.",
    options: ["Hard work", "Study", "Persistence"],
    correct: "Study",
  },
  {
    person: "Alexandre Dumas",
    sentence:
      "There are those who have knowledge and those who have understanding. The first requires memory and the second ______.",
    options: ["Philosophy", "Compassion", "Wisdom"],
    correct: "Philosophy",
  },
  {
    person: "Buddha",
    sentence:
      "Do not dwell in the past, do not dream of the future, concentrate the mind on the ______.",
    options: ["Present", "Path", "Truth"],
    correct: "Present",
  },
  {
    person: "Lao Tzu",
    sentence: "A journey of a thousand miles begins with a ______.",
    options: ["Leap", "Step", "Thought"],
    correct: "Step",
  },
  {
    person: "Buddha",
    sentence: "The mind is everything. What you think you ______.",
    options: ["Believe", "Become", "Create"],
    correct: "Become",
  },
  {
    person: "Socrates",
    sentence: "The only true wisdom is in knowing you know ______.",
    options: ["Nothing", "Everything", "Enough"],
    correct: "Nothing",
  },
  {
    person: "Socrates",
    sentence: "An unexamined life is not ______.",
    options: ["Important", "Worth living", "Meaningful"],
    correct: "Worth living",
  },
  {
    person: "Lao Tzu",
    sentence: "When I let go of what I am, I become what I ______.",
    options: ["Seek", "Was", "Dream"],
    correct: "Seek",
  },
  {
    person: "Confucius",
    sentence:
      "The man who asks a question is a fool for a minute, the man who does not ask is a fool for a ______.",
    options: ["Day", "Week", "Lifetime"],
    correct: "Lifetime",
  },
  {
    person: "Confucius",
    sentence:
      "It does not matter how slowly you go as long as you do not ______.",
    options: ["Stop", "Fall", "Turn back"],
    correct: "Stop",
  },
  {
    person: "Plato",
    sentence:
      "Wise men speak because they have something to say; fools because they have to say ______.",
    options: ["Nothing", "Something", "Anything"],
    correct: "Something",
  },
];

export default {
  projects: portfolioProjects,
  quotes: portfolioQuotes,
};
