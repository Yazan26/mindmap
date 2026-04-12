/* ============ GLOBAL DATA STORE ============ */

export const MODULES = [
  { id: 'm0', number: 1, title: 'Wat is cybersecurity', color: '#81ecff' },
  { id: 'm1', number: 2, title: 'Hoe word je weerbaar', color: '#45fec9' },
  { id: 'm2', number: 3, title: 'Mens en techniek', color: '#e966ff' }
];

export const GLOBAL_GLOSSARY = {
  "CIA Triad": "Confidentiality, Integrity, en Availability; de drie kernpijlers van informatiebeveiliging.",
  "NIST": "Cybersecurity Framework van de US overheid, verdeeld in: Identify, Protect, Detect, Respond, Recover.",
  "ISO 27001": "Gerenommeerde internationale standaard voor het opzetten en onderhouden van een Information Security Management System (ISMS).",
  "ISO 31000": "Internationale standaard voor risicomanagementprincipes en -richtlijnen.",
  "NIS2": "Europese richtlijn voor netwerk- en informatiebeveiliging om de weerbaarheid van essentiële sectoren te verhogen.",
  "AVG / GDPR": "Wetgeving voor de bescherming van persoonsgegevens en privacy van burgers.",
  "CISO": "Chief Information Security Officer; eindverantwoordelijk voor de informatiebeveiligingsstrategie.",
  "Soft controls": "Niet-technische beheersmaatregelen zoals gedrag, bedrijfscultuur en bewustwording (awareness).",
  "MAPGOOD": "Framework voor risicoanalyse; Mensen, Apparatuur, Programmatuur, Gegevens, Organisatie, Omgeving, Diensten.",
  "Bow-tie": "Model voor risicoanalyse dat oorzaken (links) verbindt aan het risico (midden) en de gevolgen plus maatregelen daartegen (rechts).",
  "Kroonjuwelen": "De meest kritische bedrijfsmiddelen en processen die levensbelangrijk zijn voor de organisatie.",
  "Defense-in-depth": "Meerlaagse beveiligingsstrategie met technische, organisatorische en menselijke lagen.",
  "BCM": "Business Continuity Management; proces ter bescherming tegen en herstel van ontwrichtende incidenten.",
  "BCP": "Business Continuity Plan; document met procedures om vitale processen te herstellen na een crisis.",
  "RTO": "Recovery Time Objective; de maximale acceptabele tijd voordat een systeem weer beschikbaar moet zijn.",
  "RPO": "Recovery Point Objective; de maximale acceptabele hoeveelheid data (in tijd uitgedrukt) die verloren mag gaan.",
  "STRIDE": "Model voor Threat Modeling: Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege.",
  "Threat Modeling": "Gestructureerd proces voor het identificeren en inschatten van veiligheidsrisico's tijdens softwareontwerp.",
  "Attack Surface": "Het totale aantal beschikbare invoer- en communicatiepunten waar een aanvaller data kan extraheren of invoeren.",
  "Secure-by-design": "Ontwerpprincipe waarbij software al vanaf de allereerste ontwikkelfase primair met het oog op veiligheid wordt gebouwd.",
  "Hardening": "Proces van het beveiligen van een systeem door het verkleinen van de kwetsbaarheden (attack surface) zoals het sluiten van open poorten.",
  "Cyber Kill Chain": "Stappenplan van actoren: Reconnaissance, Weaponization, Delivery, Exploitation, Installation, Command/Control, Actions on Objectives.",
  "Deepfakes": "Media gegenereerd of gemanipuleerd middels AI, vaak gebruikt binnen geavanceerde social engineering.",
  "Social Engineering": "Aanvalstechniek gericht op menselijk gedrag en psychologische manipulatie om vertrouwelijke informatie te verkrijgen."
};

export const CYBOK_AREAS = {
  "Risk Management": { id: "Risk Management", label: "Risk Management", icon: "🛡️", color: "#f39c12" },
  "Adversarial Behaviours": { id: "Adversarial Behaviours", label: "Adversarial Behaviours", icon: "🦹", color: "#e74c3c" },
  "Law & Regulation": { id: "Law & Regulation", label: "Law & Regulation", icon: "⚖️", color: "#3498db" },
  "Security Management": { id: "Security Management", label: "Security Management", icon: "📋", color: "#9b59b6" },
  "Human Factors": { id: "Human Factors", label: "Human Factors", icon: "🧠", color: "#2ecc71" },
  "Secure Software Lifecycle": { id: "Secure Software Lifecycle", label: "Secure Software Lifecycle", icon: "⚙️", color: "#f1c40f" },
  "Software Security": { id: "Software Security", label: "Software Security", icon: "🔒", color: "#c0392b" },
  "System Architecture": { id: "System Architecture", label: "System Architecture", icon: "🏗️", color: "#e67e22" },
  "Forensics": { id: "Forensics", label: "Forensics", icon: "🔍", color: "#bdc3c7" }
};

// Data objects map exactly to portfolio_text.txt chronological order.
export const TOPICS = [
  // MODULE 1
  {
    id: "1_1", moduleIndex: 0, order: 1, label: "WS1.1 Inleiding Cybercrime",
    deed: "Vergelijkingsanalyse gemaakt van diverse dreigingsrapporten en actoren.",
    inzicht: "Cyberincidenten reiken veel verder dan alleen een 'hack'. Het is geen puur IT-probleem; het raakt vooral bedrijfscontinuïteit, reputatie en klantvertrouwen.",
    bewijs: "Infographic met hoofdboodschap en bronnenvergelijking.",
    voorbeeldvraag: "Hoe ziet volgens jou de wereld van cybercrime eruit?",
    cybokAreas: ["Risk Management", "Adversarial Behaviours"],
    keywords: ["CIA Triad"], verbindingen: ["2_5"]
  },
  {
    id: "1_2", moduleIndex: 0, order: 2, label: "WS1.2 Risicomanagement & Wetgeving",
    deed: "Kaders vergeleken: AVG, ISO 27001, NIST en NIS2 naast elkaar gezet.",
    inzicht: "Privacy, compliance en informatiebeveiliging zijn sterk verbonden, maar betekenen fundamenteel iets anders. Verantwoordelijkheid moet aantoonbaar zijn.",
    bewijs: "Matrix met wet- en regelgeving met vragen/antwoorden.",
    voorbeeldvraag: null,
    cybokAreas: ["Risk Management", "Law & Regulation"],
    keywords: ["NIST", "ISO 27001", "NIS2", "AVG / GDPR"], verbindingen: []
  },
  {
    id: "1_3", moduleIndex: 0, order: 3, label: "WS1.3 Governance",
    deed: "Analyse uitgevoerd op het informatiebeveiligingsbeleid en privacybeleid van Avans.",
    inzicht: "Beleid is een wassen neus als verantwoordelijkheden niet helder belegd zijn. Soft-controls en leiderschapsvoorbeeldgedrag zijn de motor achter security.",
    bewijs: "Adviesdocument voor de CISO gebaseerd op de beleidsanalyse.",
    voorbeeldvraag: "Op welke manier richt je de cybersecurity-governance in bij een organisatie?",
    cybokAreas: ["Security Management", "Human Factors"],
    keywords: ["CISO", "Soft controls"], verbindingen: ["2_1", "3_3"]
  },
  {
    id: "1_4", moduleIndex: 0, order: 4, label: "WS1.4 Risicoanalyse",
    deed: "Methodische risicoanalyse gemaakt gericht op kwetsbaarheden binnen IT/OT landschappen.",
    inzicht: "Geleerd onzekerheid te structureren door te denken vanuit de kroonjuwelen en de concrete kans vs. waarschijnlijke impact (het 'waarom').",
    bewijs: "Gedocumenteerde risico-inschatting en de eerste iteratie van het Bow-tie model.",
    voorbeeldvraag: "Welke risico-assessment standaarden ken je? En weet jij iets van het MAPGOOD-model?",
    cybokAreas: ["Risk Management"],
    keywords: ["MAPGOOD", "Kroonjuwelen", "Bow-tie", "ISO 31000"], verbindingen: ["1_5"]
  },
  {
    id: "1_5", moduleIndex: 0, order: 5, label: "WS1.5 Maatregelen",
    deed: "Passende mitigerende maatregelen gekoppeld aan de geïdentificeerde risico's.",
    inzicht: "Een individuele beschermingslaag volstaat zelden; een geloofwaardige verdediging eist gelaagde (defense-in-depth) technische en organisatorische beheersing.",
    bewijs: "Verbeterd Bow-tie model inclusief herziene risico-inschatting en defensieve barrières.",
    voorbeeldvraag: null,
    cybokAreas: ["Security Management"],
    keywords: ["Defense-in-depth"], verbindingen: []
  },
  {
    id: "1_6", moduleIndex: 0, order: 6, label: "WS1 Challenge",
    deed: "Eindopdracht: Verdedigen en onderbouwen van keuzes over het maatregelenpakket in een debat.",
    inzicht: "Een standpunt lokaal logisch vinden telt niet; je moet het helder, verdedigbaar en binnen de context van de organisatieverantwoordelijkheid kunnen verwoorden.",
    bewijs: "Presentatiedeck en samengesteld Bow-tie maatregelenpakket.",
    voorbeeldvraag: null,
    cybokAreas: ["Security Management"],
    keywords: [], verbindingen: ["3_3"]
  },

  // MODULE 2
  {
    id: "2_0", moduleIndex: 1, order: 1, label: "WS2.0A Inleiding Weerbaarheid",
    deed: "Gastcollege Weerbaarheid bijgewoond en praktijkcasus behandeld.",
    inzicht: "Weerbaarheid bouw je niet in de chaos van een incident; het rust primair op proactieve afspraken over rollen en strakke interne/externe afhankelijkheden.",
    bewijs: "Aantekeningen/inzichten (geen hard bewijsstuk in portfolio).",
    voorbeeldvraag: null,
    cybokAreas: ["Security Management"],
    keywords: ["BCM"], verbindingen: ["2_2"]
  },
  {
    id: "2_1", moduleIndex: 1, order: 2, label: "WS2.1 ISMS en CISO",
    deed: "Verschillende escalatie-casussen rondom incidentrespons vergeleken.",
    inzicht: "Een CISO levert de verbindende bestuursfunctie; escalaties ontsporen zelden puur technisch, maar falen wegens processen of sturingsfouten.",
    bewijs: "Podcast opname over de casestudies en incident escalatie.",
    voorbeeldvraag: null,
    cybokAreas: ["Security Management", "Human Factors"],
    keywords: ["CISO", "ISO 27001"], verbindingen: []
  },
  {
    id: "2_2", moduleIndex: 1, order: 3, label: "WS2.2 BCM & Crisismanagement",
    deed: "Aan de hand van de 'Billy Bonka' casus een overkoepelend Business Continuity Plan geschreven.",
    inzicht: "Herstelvolgorde, kritieke paden, en prioriteiten (RPO/RTO) vergen vooraf scherp overleg met bestuur, want tijdens crisis is er nul ruimte voor discussie.",
    bewijs: "Het uitgebreide Billy Bonka BCP document incl. eindpresentatie.",
    voorbeeldvraag: "Leg uit waarom een organisatie aan BCM moet doen?",
    cybokAreas: ["Risk Management", "Security Management"],
    keywords: ["BCM", "BCP", "RTO", "RPO"], verbindingen: ["3_2"]
  },
  {
    id: "2_3", moduleIndex: 1, order: 4, label: "WS2.3 Secure Software Dev.",
    deed: "Security integreren tijdens ontwerp / development d.m.v. threat modeling en architecture reviews.",
    inzicht: "Ik leerde vooraf te denken. Beveiliging plakt men niet achteraf bovenop een lek product; het vergt design-keuzes omtrent de attack surface over de hele keten.",
    bewijs: "Ontwerp use-cases (in portfolioverslag).",
    voorbeeldvraag: "Wat is secure software development?",
    cybokAreas: ["Secure Software Lifecycle"],
    keywords: ["STRIDE", "Threat Modeling", "Attack Surface"], verbindingen: ["2_4"]
  },
  {
    id: "2_4", moduleIndex: 1, order: 5, label: "WS2.4 Weerbaarheid Software",
    deed: "Analyse kwetsbaarheden in code en configuratie (technisch), hardening.",
    inzicht: "Scanner tooling levert indicaties, geen oplossingen. Context is bepalend. Je moet zelf ernstigheid kalibreren om false positives en echte gaten te scheiden.",
    bewijs: "PowerPoint presentatie met technische kwetsbaarheidsanalyse en aanbevelingen.",
    voorbeeldvraag: "Wanneer kunnen we zeggen dat software veilig is? Op welke manier verhoog je de weerbaarheid?",
    cybokAreas: ["Software Security", "System Architecture"],
    keywords: ["Secure-by-design", "Hardening"], verbindingen: []
  },
  {
    id: "2_5", moduleIndex: 1, order: 6, label: "WS2.5 Weerbaar / Cybercrime",
    deed: "Incidenten ontleed door de lens van opsporing en juridische aspecten.",
    inzicht: "Weerbaarheid omvat naast detectie en back-up óók de kennis om technische indicatoren juridisch te kunnen vertalen en te begrijpen waar de opsporingsmacht eindigt.",
    bewijs: "Reflectieverslag (in portfolio).",
    voorbeeldvraag: null,
    cybokAreas: ["Law & Regulation"],
    keywords: [], verbindingen: ["3_7"]
  },
  {
    id: "2_6", moduleIndex: 1, order: 7, label: "WS2 Challenge",
    deed: "Crisis Table-top play (afweging tussen ransom data loslaten of betalen).",
    inzicht: "In een crisis bestaat er geen droomsituatie. Continuïteit, financiën, en ethiek sluiten niet per se op elkaar aan en eisen extreem pijnlijke compromissen.",
    bewijs: "Geüpdatet BCP plus het resulterende iteratieve IT/Organisatorisch verbetervoorstel.",
    voorbeeldvraag: null,
    cybokAreas: ["Security Management", "Adversarial Behaviours"],
    keywords: [], verbindingen: []
  },

  // MODULE 3
  {
    id: "3_1", moduleIndex: 2, order: 1, label: "WS3.1 APT-actoranalyse (NCSC)",
    deed: "Dreigingsinformatie geladen en profielen van geavanceerde (APT) actoren geschetst.",
    inzicht: "Invasie is geen random handeling. Het heeft TTP's (Tactics, Techniques, Procedures) gekoppeld aan de geopolitieke belangen en/of financieel gewin van de actor.",
    bewijs: "Geen specifiek hard artifact (behandeld in hoofddocument).",
    voorbeeldvraag: null,
    cybokAreas: ["Adversarial Behaviours"],
    keywords: [], verbindingen: ["3_4"]
  },
  {
    id: "3_2", moduleIndex: 2, order: 2, label: "WS3.2 Crisismanagement M&T",
    deed: "Casus-evaluatie omtrent beslissingsvormen en 'Key Behaviour Components'.",
    inzicht: "Crisis sturing vereist zuivere rolvastheid. Incident managers moeten zich afschermen van de technische chaos (de brandjes) om helikopter-regie te voeren.",
    bewijs: "Aantekeningen/gedragsobservaties (portfolio content).",
    voorbeeldvraag: null,
    cybokAreas: ["Human Factors", "Security Management"],
    keywords: ["BCP"], verbindingen: ["2_2"]
  },
  {
    id: "3_3", moduleIndex: 2, order: 3, label: "WS3.3 Gesprekspartner zijn",
    deed: "Vertalen van complexe IT security risico's naar een tactisch of bestuurlijk publiek.",
    inzicht: "Vakjargon is de vijand van effectief leiderschapsondersteunend advies. Wie niet in staat is de zakelijke taal van de C-level bestuurder te spreken, verliest de zaak.",
    bewijs: "Reflectie op communicatievormen.",
    voorbeeldvraag: null,
    cybokAreas: ["Human Factors"],
    keywords: [], verbindingen: ["1_3", "2_1"]
  },
  {
    id: "3_4", moduleIndex: 2, order: 4, label: "WS3.4 Cyber Kill Chain (Recon)",
    deed: "OSINT (Open-Source Intelligence) footprinting en 'Reconnaissance' simulatie.",
    inzicht: "Zichtbaarheid vormt de startlijn voor een aanval. Deze module dwong mij de defensieve as aan te houden (het bewust verkleinen van sporen/data op het net).",
    bewijs: "Ethiek / defensieve uitwerking.",
    voorbeeldvraag: "Wat is en waarvoor gebruiken we de cyber kill chain?",
    cybokAreas: ["Adversarial Behaviours"],
    keywords: ["Cyber Kill Chain"], verbindingen: ["3_6"]
  },
  {
    id: "3_5", moduleIndex: 2, order: 5, label: "WS3.5 Security & AI",
    deed: "Onderzoek naar impact deep-learning AI modellen m.b.t. misleiding (Microsoft college).",
    inzicht: "LLM's creëren een ongekende en geloofwaardige schaalbaarheidsslag voor Social Engineering campagnes via gepersonaliseerde phising-as-a-service of deepfakes.",
    bewijs: "Casus uitwerking / college noties.",
    voorbeeldvraag: "Kan je iets vertellen over cybersecurity en AI?",
    cybokAreas: ["Human Factors", "Adversarial Behaviours"],
    keywords: ["Deepfakes", "Social Engineering"], verbindingen: []
  },
  {
    id: "3_6", moduleIndex: 2, order: 6, label: "WS3.6 Kill Chain / Weaponization",
    deed: "Analyse van exploit payloads, delivery mechanisms, en darkweb vector architectuur.",
    inzicht: "Exploits afleveren kan extreem abstract zijn. Ik leerde dat theorie kennen absoluut vereist is om aanvalspaden dicht te kunnen te ontwerpen in je eigen architectuur.",
    bewijs: "Geen hard bewijs, defensieve bespiegeling (portfolio context).",
    voorbeeldvraag: "Wat betekent weaponization? Hoe werkt het darkweb?",
    cybokAreas: ["Adversarial Behaviours"],
    keywords: ["Cyber Kill Chain"], verbindingen: ["3_4"]
  },
  {
    id: "3_7", moduleIndex: 2, order: 7, label: "WS3.7 Forensics (Challenge)",
    deed: "Digitale inspectie, preservatie van harde log/databronnen tijdens de NCSC Politiecasus hackathon.",
    inzicht: "Forensisch bewijs overleeft de rechtsgang enkel bij klinische nauwkeurigheid in de beslagleggingsvolgorde, oftewel integriteitsbehoud is de allerhoogste wet.",
    bewijs: "Hackathon #4e plek. Voorbereiding politiecasus document (quickscan verslag).",
    voorbeeldvraag: null,
    cybokAreas: ["Forensics", "Law & Regulation"],
    keywords: ["CIA Triad"], verbindingen: ["2_5"]
  }
];

export const EINDREFLECTIE = {
  kern: "Mijn absolute hoofdinzicht van deze minor is dat technische beheersing zonder bestuurlijke inbedding betekenisloos is. Security is geen IT-probleem; het is een integraal bedrijfsbrede continuïteitskwestie.",
  sterktePunten: [
    "Kroonjuwelen en de impact op de business continuity (RTO/RPO) scherp in beeld gekregen.",
    "Beredeneren vanuit de denkwijze van actoren (Kill Chain, APT's).",
    "Geleerd te adviseren als sparringpartner voor C-level ipv als pure techneut."
  ],
  leerpunt: "Tijdens de table-top crisis simulaties liep ik aanvankelijk vast in detail-fixes (technisch repareren) waardoor we de helikopterview verloren. Rolvastheid tijdens crises heb ik echt pas achteraf scherp gekregen.",
  samenhang: "Module 1 legde het theoretische fundament (risico, kaders), Module 2 demonstreerde hoe software daar in de praktijk weerbaar tegen moet (en faalt te) zijn, en Module 3 liet perfect zien hoe menselijk handelen — de actor en de verdediger — uiteindelijk de zwakste én de sterkste schakel is."
};

// Reconstructed FLOW_PATH dynamically so it flawlessly traverses in order
export const FLOW_PATH = [
  { type: 'overview' },
  { type: 'module', index: 0 },
  ...TOPICS.filter(t => t.moduleIndex === 0).map(t => ({ type: 'topic', id: t.id })),
  { type: 'module', index: 1 },
  ...TOPICS.filter(t => t.moduleIndex === 1).map(t => ({ type: 'topic', id: t.id })),
  { type: 'module', index: 2 },
  ...TOPICS.filter(t => t.moduleIndex === 2).map(t => ({ type: 'topic', id: t.id })),
  { type: 'reflectie' }
];
