/* ============ GLOBAL DATA STORE ============ */

export const MODULES = [
  { id: 'm0', number: 1, title: 'Wat is cybersecurity', color: '#81ecff' },
  { id: 'm1', number: 2, title: 'Hoe word je weerbaar', color: '#45fec9' },
  { id: 'm2', number: 3, title: 'Mens en techniek', color: '#e966ff' }
];

export const GLOBAL_GLOSSARY = {
  "CIA Triad": "Confidentiality, Integrity, en Availability; de drie kernpijlers van informatiebeveiliging.",
  "NIST": "Cybersecurity Framework van de US overheid, verdeeld in: Identify, Protect, Detect, Respond, Recover.",
  "ISO 27000": "Reeks van internationale standaarden voor het opzetten en onderhouden van een Information Security Management System (ISMS), waaronder de 27001.",
  "ISO 31000": "Internationale standaard voor risicomanagementprincipes en -richtlijnen.",
  "NIS1/2": "Europese richtlijn voor netwerk- en informatiebeveiliging om de weerbaarheid van essentiële sectoren te verhogen.",
  "CRA": "Cyber Resilience Act; Europese wet waarmee eisen worden gesteld aan de cybersecurity van hardware- en softwareproducten.",
  "AVG / GDPR": "Wetgeving voor de bescherming van persoonsgegevens en privacy van burgers.",
  "CISO": "Chief Information Security Officer; eindverantwoordelijk voor de informatiebeveiligingsstrategie.",
  "Soft controls": "Niet-technische beheersmaatregelen zoals gedrag, bedrijfscultuur en bewustwording (awareness).",
  "MAPGOOD": "Framework voor risicoanalyse; Mensen, Apparatuur, Programmatuur, Gegevens, Organisatie, Omgeving, Diensten.",
  "Bow-tie": "Model voor risicoanalyse dat oorzaken (links) verbindt aan het risico (midden) en de gevolgen plus maatregelen daartegen (rechts).",
  "Kroonjuwelen": "De meest kritische bedrijfsmiddelen en processen die levensbelangrijk zijn voor de organisatie.",
  "Defense-in-depth": "Meerlaagse beveiligingsstrategie met technische, organisatorische en menselijke lagen.",
  "BCM": "Business Continuity Management; proces ter bescherming tegen en herstel van ontwrichtende incidenten.",
  "BCP / Billy Bonka": "Business Continuity Plan; document met procedures om vitale processen te herstellen na een crisis, zoals het Billy Bonka infrastructuur verbetervoorstel.",
  "RTO": "Recovery Time Objective; de maximale acceptabele tijd voordat een systeem weer beschikbaar moet zijn.",
  "RPO": "Recovery Point Objective; de maximale acceptabele hoeveelheid data (in tijd uitgedrukt) die verloren mag gaan.",
  "STRIDE": "Model voor Threat Modeling: Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege.",
  "Threat Modeling": "Gestructureerd proces voor het identificeren en inschatten van veiligheidsrisico's tijdens softwareontwerp.",
  "Attack Surface": "Het totale aantal beschikbare invoer- en communicatiepunten waar een aanvaller data kan extraheren of invoeren.",
  "Secure-by-design": "Ontwerpprincipe waarbij software al vanaf de allereerste ontwikkelfase primair met het oog op veiligheid wordt gebouwd.",
  "Hardening": "Proces van het beveiligen van een systeem door het verkleinen van de kwetsbaarheden (attack surface) zoals het sluiten van open poorten.",
  "Cyber Kill Chain": "Stappenplan van actoren: Reconnaissance, Weaponization, Delivery, Exploitation, Installation, Command/Control, Actions on Objectives.",
  "MITRE ATT&CK": "Kennisbank (framework) die tactieken en technieken van cyberaanvallers beschrijft op basis van real-world observaties.",
  "Ransomware": "Malicious software (malware) die gegevens versleutelt of systemen blokkeert totdat er losgeld wordt betaald.",
  "Deepfakes": "Media gegenereerd of gemanipuleerd middels AI, vaak gebruikt binnen geavanceerde social engineering.",
  "Social Engineering": "Aanvalstechniek gericht op menselijk gedrag en psychologische manipulatie om vertrouwelijke informatie te verkrijgen."
};

export const CYBOK_AREAS = {
  "Risk Management & Governance": { id: "Risk Management & Governance", label: "Risk Management & Governance", icon: "🛡️", color: "#f39c12" },
  "Adversarial Behaviour": { id: "Adversarial Behaviour", label: "Adversarial Behaviour", icon: "🦹", color: "#e74c3c" },
  "Law & Regulations": { id: "Law & Regulations", label: "Law & Regulations", icon: "⚖️", color: "#3498db" },
  "Security Ops & Incident Mgmt": { id: "Security Ops & Incident Mgmt", label: "Security Ops & Incident Mgmt", icon: "📋", color: "#9b59b6" },
  "Human Factors": { id: "Human Factors", label: "Human Factors", icon: "🧠", color: "#2ecc71" },
  "Software & Platform Security": { id: "Software & Platform Security", label: "Software & Platform Security", icon: "⚙️", color: "#f1c40f" },
  "Systems Security": { id: "Systems Security", label: "Systems Security", icon: "🔒", color: "#c0392b" },
  "Infrastructure Security": { id: "Infrastructure Security", label: "Infrastructure Security", icon: "🏗️", color: "#e67e22" },
  "Malware & Attack Technologies": { id: "Malware & Attack Technologies", label: "Malware & Attack Technologies", icon: "🦠", color: "#16a085" },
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
    cybokAreas: ["Risk Management & Governance", "Adversarial Behaviour"],
    keywords: ["CIA Triad"], verbindingen: ["2_5"]
  },
  {
    id: "1_2", moduleIndex: 0, order: 2, label: "WS1.2 Risicomanagement & Wetgeving",
    deed: "Kaders vergeleken: AVG, ISO 27000 serie, NIST en NIS1/2 naast elkaar gezet.",
    inzicht: "Privacy, compliance en informatiebeveiliging zijn sterk verbonden, maar betekenen fundamenteel iets anders. Verantwoordelijkheid moet aantoonbaar zijn.",
    bewijs: "Matrix met wet- en regelgeving met vragen/antwoorden.",
    voorbeeldvraag: null,
    cybokAreas: ["Risk Management & Governance", "Law & Regulations"],
    keywords: ["NIST", "ISO 27000", "NIS1/2", "CRA", "AVG / GDPR"], verbindingen: []
  },
  {
    id: "1_3", moduleIndex: 0, order: 3, label: "WS1.3 Governance",
    deed: "Analyse uitgevoerd op het informatiebeveiligingsbeleid en privacybeleid van Avans.",
    inzicht: "Beleid is een wassen neus als verantwoordelijkheden niet helder belegd zijn. Soft-controls en leiderschapsvoorbeeldgedrag zijn de motor achter security.",
    bewijs: "Adviesdocument voor de CISO gebaseerd op de beleidsanalyse.",
    voorbeeldvraag: "Op welke manier richt je de cybersecurity-governance in bij een organisatie?",
    cybokAreas: ["Security Ops & Incident Mgmt", "Human Factors", "Risk Management & Governance"],
    keywords: ["CISO", "Soft controls"], verbindingen: ["2_1", "3_3"]
  },
  {
    id: "1_4", moduleIndex: 0, order: 4, label: "WS1.4 Risicoanalyse / Bow-tie",
    deed: "Methodische risicoanalyse gemaakt gericht op kwetsbaarheden binnen IT/OT landschappen en een bow-tie uitgewerkt.",
    inzicht: "Geleerd onzekerheid te structureren door te denken vanuit de kroonjuwelen en de concrete kans vs. waarschijnlijke impact (het 'waarom').",
    bewijs: "Gedocumenteerde risico-inschatting en de eerste iteratie van het Bow-tie model.",
    voorbeeldvraag: "Welke risico-assessment standaarden ken je? En weet jij iets van het MAPGOOD-model of de Bow-tie methode?",
    cybokAreas: ["Risk Management & Governance"],
    keywords: ["MAPGOOD", "Kroonjuwelen", "Bow-tie", "ISO 31000"], verbindingen: ["1_5"]
  },
  {
    id: "1_5", moduleIndex: 0, order: 5, label: "WS1.5 Maatregelen (Defense-in-depth)",
    deed: "Passende mitigerende maatregelen gekoppeld aan de geïdentificeerde risico's voor infrastructuur en systemen.",
    inzicht: "Een individuele beschermingslaag volstaat zelden; een geloofwaardige verdediging eist gelaagde (defense-in-depth) technische en organisatorische beheersing.",
    bewijs: "Verbeterd Bow-tie model inclusief herziene risico-inschatting en defensieve barrières voor de infra.",
    voorbeeldvraag: null,
    cybokAreas: ["Systems Security", "Infrastructure Security"],
    keywords: ["Defense-in-depth"], verbindingen: []
  },
  {
    id: "1_6", moduleIndex: 0, order: 6, label: "WS1 Challenge",
    deed: "Eindopdracht: Verdedigen en onderbouwen van keuzes over het maatregelenpakket in een debat.",
    inzicht: "Een standpunt lokaal logisch vinden telt niet; je moet het helder, verdedigbaar en binnen de context van de organisatieverantwoordelijkheid kunnen verwoorden.",
    bewijs: "Presentatiedeck en samengesteld Bow-tie maatregelenpakket.",
    voorbeeldvraag: null,
    cybokAreas: ["Risk Management & Governance"],
    keywords: [], verbindingen: ["3_3"]
  },

  // MODULE 2
  {
    id: "2_0", moduleIndex: 1, order: 1, label: "WS2.0A Inleiding Weerbaarheid",
    deed: "Gastcollege Weerbaarheid bijgewoond en praktijkcasus behandeld rondom netwerk/infra beveiliging.",
    inzicht: "Weerbaarheid bouw je niet in de chaos van een incident; het rust primair op proactieve afspraken over rollen en strakke interne/externe afhankelijkheden.",
    bewijs: "Aantekeningen/inzichten (geen hard bewijsstuk in portfolio).",
    voorbeeldvraag: null,
    cybokAreas: ["Security Ops & Incident Mgmt", "Infrastructure Security"],
    keywords: ["BCM"], verbindingen: ["2_2"]
  },
  {
    id: "2_1", moduleIndex: 1, order: 2, label: "WS2.1 ISMS en CISO",
    deed: "Verschillende escalatie-casussen rondom incidentrespons vergeleken.",
    inzicht: "Een CISO levert de verbindende bestuursfunctie; escalaties ontsporen zelden puur technisch, maar falen wegens processen of sturingsfouten (Incident Management).",
    bewijs: "Podcast opname over de casestudies en incident escalatie.",
    voorbeeldvraag: null,
    cybokAreas: ["Security Ops & Incident Mgmt", "Human Factors"],
    keywords: ["CISO", "ISO 27000"], verbindingen: []
  },
  {
    id: "2_2", moduleIndex: 1, order: 3, label: "WS2.2 BCM & Infra (Billy Bonka)",
    deed: "Infrastructure Security verbetervoorstel geschreven en als fundering een overkoepelend Business Continuity Plan (BCP) opgesteld.",
    inzicht: "Herstelvolgorde, kritieke paden op de infrastructuur, en prioriteiten (RPO/RTO) vergen vooraf scherp overleg met bestuur, want tijdens crisis is er nul ruimte voor discussie.",
    bewijs: "Het uitgebreide Billy Bonka BCP document incl. eindpresentatie en infra verbetervoorstel.",
    voorbeeldvraag: "Leg uit waarom een organisatie aan BCM moet doen rondom hun infrastructuur?",
    cybokAreas: ["Infrastructure Security", "Security Ops & Incident Mgmt"],
    keywords: ["BCM", "BCP / Billy Bonka", "RTO", "RPO"], verbindingen: ["3_2"]
  },
  {
    id: "2_3", moduleIndex: 1, order: 4, label: "WS2.3 Software & Platform Sec.",
    deed: "Security integreren tijdens ontwerp / platform development d.m.v. threat modeling en architecture reviews.",
    inzicht: "Ik leerde vooraf te denken. Beveiliging plakt men niet achteraf bovenop een lek platform; het vergt design-keuzes omtrent de attack surface over de hele keten.",
    bewijs: "Ontwerp use-cases (in portfolioverslag).",
    voorbeeldvraag: "Wat is secure software development?",
    cybokAreas: ["Software & Platform Security"],
    keywords: ["STRIDE", "Threat Modeling", "Attack Surface", "Secure-by-design"], verbindingen: ["2_4"]
  },
  {
    id: "2_4", moduleIndex: 1, order: 5, label: "WS2.4 Systems Security",
    deed: "Analyse kwetsbaarheden in code en systeemconfiguratie (technisch), hardening van de systemen.",
    inzicht: "Scanner tooling levert indicaties, geen oplossingen. Context is bepalend. Je moet zelf ernstigheid kalibreren om false positives en echte gaten te scheiden.",
    bewijs: "PowerPoint presentatie met technische kwetsbaarheidsanalyse en aanbevelingen voor systems operations.",
    voorbeeldvraag: "Wanneer kunnen we zeggen dat een systeem veilig is? Op welke manier verhoog je de weerbaarheid?",
    cybokAreas: ["Systems Security"],
    keywords: ["Hardening"], verbindingen: []
  },
  {
    id: "2_5", moduleIndex: 1, order: 6, label: "WS2.5 Weerbaar & Law / Regs",
    deed: "Incidenten ontleed door de lens van opsporing en de wetgeving (CRA, NIS2, AVG).",
    inzicht: "Weerbaarheid omvat naast detectie en back-up óók de kennis om technische indicatoren juridisch te kunnen vertalen en te begrijpen waar de wet ophoudt.",
    bewijs: "Reflectieverslag (in portfolio).",
    voorbeeldvraag: null,
    cybokAreas: ["Law & Regulations"],
    keywords: ["NIS1/2", "CRA"], verbindingen: ["3_7"]
  },
  {
    id: "2_6", moduleIndex: 1, order: 7, label: "WS2 Ransomware Challenge",
    deed: "Crisis Table-top play (afweging tussen ransom data loslaten of betalen in reactie op Ransomware).",
    inzicht: "In een crisis met malware bestaat er geen droomsituatie. Incident management vereist continuïteit, financiën, en ethiek afwegen die extreem pijnlijke compromissen eisen.",
    bewijs: "Geüpdatet BCP plus het resulterende iteratieve IT/Organisatorisch verbetervoorstel.",
    voorbeeldvraag: null,
    cybokAreas: ["Security Ops & Incident Mgmt", "Malware & Attack Technologies"],
    keywords: ["Ransomware"], verbindingen: []
  },

  // MODULE 3
  {
    id: "3_1", moduleIndex: 2, order: 1, label: "WS3.1 Actoranalyse (MITRE)",
    deed: "Dreigingsinformatie geladen en profielen van geavanceerde actoren geschetst m.b.v. frameworks zoals MITRE ATT&CK.",
    inzicht: "Invasie is geen random handeling. Adversarial behaviour loopt langs TTP's (Tactics, Techniques, Procedures) gekoppeld aan de geopolitieke belangen van de actor.",
    bewijs: "Geen specifiek hard artifact (behandeld in hoofddocument).",
    voorbeeldvraag: null,
    cybokAreas: ["Adversarial Behaviour", "Malware & Attack Technologies"],
    keywords: ["MITRE ATT&CK"], verbindingen: ["3_4"]
  },
  {
    id: "3_2", moduleIndex: 2, order: 2, label: "WS3.2 Incident & Crisis Mgmt",
    deed: "Casus-evaluatie omtrent beslissingsvormen en 'Key Behaviour Components' bij security operations.",
    inzicht: "Crisis sturing vereist zuivere rolvastheid. Incident managers moeten zich afschermen van de technische chaos (de brandjes) om helikopter-regie te voeren.",
    bewijs: "Aantekeningen/gedragsobservaties (portfolio content).",
    voorbeeldvraag: null,
    cybokAreas: ["Human Factors", "Security Ops & Incident Mgmt"],
    keywords: ["BCP / Billy Bonka"], verbindingen: ["2_2"]
  },
  {
    id: "3_3", moduleIndex: 2, order: 3, label: "WS3.3 Gesprekspartner/Human Factors",
    deed: "Vertalen van complexe IT security risico's naar een tactisch of bestuurlijk publiek.",
    inzicht: "Vakjargon is de vijand van effectief leiderschapsondersteunend advies. Wie niet in staat is de zakelijke taal van de C-level bestuurder te spreken, verliest de zaak.",
    bewijs: "Reflectie op communicatievormen.",
    voorbeeldvraag: null,
    cybokAreas: ["Human Factors"],
    keywords: [], verbindingen: ["1_3", "2_1"]
  },
  {
    id: "3_4", moduleIndex: 2, order: 4, label: "WS3.4 Kill Chain (Recon)",
    deed: "OSINT footprinting, scannen naar system vulnerabilities, en 'Reconnaissance' simulatie.",
    inzicht: "Zichtbaarheid vormt de startlijn voor een aanval. Deze module dwong mij om adversarial behaviour in te zetten voor de defensieve as (verkleinen van je sporen).",
    bewijs: "Ethiek / defensieve uitwerking.",
    voorbeeldvraag: "Wat is en waarvoor gebruiken we de cyber kill chain?",
    cybokAreas: ["Adversarial Behaviour"],
    keywords: ["Cyber Kill Chain"], verbindingen: ["3_6"]
  },
  {
    id: "3_5", moduleIndex: 2, order: 5, label: "WS3.5 Security & AI Attack Tech",
    deed: "Onderzoek naar impact deep-learning AI modellen m.b.t. misleiding (Microsoft college/malware mutaties).",
    inzicht: "LLM's creëren een ongekende schaalbaarheidsslag voor Social Engineering campagnes en attack technologies (via gepersonaliseerde phising of deepfakes).",
    bewijs: "Casus uitwerking / college noties.",
    voorbeeldvraag: "Kan je iets vertellen over cybersecurity en AI?",
    cybokAreas: ["Human Factors", "Malware & Attack Technologies"],
    keywords: ["Deepfakes", "Social Engineering"], verbindingen: []
  },
  {
    id: "3_6", moduleIndex: 2, order: 6, label: "WS3.6 Kill Chain (Weaponization)",
    deed: "Analyse van exploit payloads, delivery mechanisms (malware), en darkweb vector architectuur.",
    inzicht: "Exploits afleveren kan extreem abstract zijn. Ik leerde dat attack technologies kennen absoluut vereist is om aanvalspaden dicht te ontwerpen in je eigen systemen.",
    bewijs: "Geen hard bewijs, defensieve bespiegeling (portfolio context).",
    voorbeeldvraag: "Wat betekent weaponization? Hoe werkt het darkweb?",
    cybokAreas: ["Adversarial Behaviour", "Malware & Attack Technologies"],
    keywords: ["Cyber Kill Chain", "Ransomware"], verbindingen: ["3_4"]
  },
  {
    id: "3_7", moduleIndex: 2, order: 7, label: "WS3.7 Forensics Challenge",
    deed: "Digitale inspectie, Forensics en preservatie van harde log/databronnen tijdens de NCSC Politiecasus hackathon.",
    inzicht: "Forensisch bewijs overleeft de rechtsgang enkel bij klinische nauwkeurigheid in de beslagleggingsvolgorde (het wettelijk kader is de absolute baas over de IT).",
    bewijs: "Hackathon #4e plek. Voorbereiding politiecasus document (quickscan verslag).",
    voorbeeldvraag: null,
    cybokAreas: ["Forensics", "Law & Regulations"],
    keywords: ["CIA Triad"], verbindingen: ["2_5"]
  }
];

export const EINDREFLECTIE = {
  kern: "Mijn absolute hoofdinzicht van deze minor is dat technische beheersing zonder bestuurlijke inbedding betekenisloos is. Security is geen IT-probleem; het is een integraal bedrijfsbrede continuïteitskwestie.",
  sterktePunten: [
    "Kroonjuwelen en de impact op de business continuity (RTO/RPO) scherp in beeld gekregen.",
    "Beredeneren vanuit de denkwijze van actoren (Kill Chain, APT's, MITRE).",
    "Geleerd te adviseren als sparringpartner voor C-level ipv als pure techneut."
  ],
  leerpunt: "Tijdens de table-top crisis simulaties (zoals Ransomware) liep ik aanvankelijk vast in detail-fixes waardoor we de helikopterview verloren. Rolvastheid tijdens incident management heb ik echt pas achteraf scherp gekregen.",
  samenhang: "Mijn advies: wetgeving (CRA, NIS2) en beleid (ISO 27000) zijn slechts papier totdat mensen en techniek (infrastructuur, software) harmonieus samenwerken."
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
