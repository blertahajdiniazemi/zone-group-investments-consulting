/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE GROUP INVESTMENTS & CONSULTING — SKEDARI I PËRMBAJTJES
   =====================================================================
   Ky është i vetmi skedar që duhet të ndryshoni për të përditësuar
   tekstin, shërbimet dhe të dhënat e kontaktit.

   >>> PARA PUBLIKIMIT: zëvendësoni të dhënat e kontaktit më poshtë
   >>> me ato reale (telefon, email, adresë).

   Kodi, emrat e variablave dhe komentet për zhvilluesin janë në
   anglisht. E gjithë përmbajtja që sheh vizitori është në shqip.
   ===================================================================== */


/* ---------------------------------------------------------------------
   1. CONTACT DETAILS  — CHANGE THESE FIRST
   --------------------------------------------------------------------- */
const DISPLAY_PHONE = "+383 49 588 211";   // what visitors see
const CALL_PHONE    = "+38349588211";      // what actually gets dialled
const EMAIL         = "info@zonegroup-ks.com";
const ADDRESS       = "Baza Prishtinë & Mitrovicë";
const HOURS         = "E hënë – E shtunë, 09:00 – 18:00";


/* ---------------------------------------------------------------------
   2. HERO FACTS
   Deliberately not numbers. Nothing on this site claims a figure that
   has not been verified — see the note in README.md.
   --------------------------------------------------------------------- */
const HERO_FACTS = [
  { label: "Baza",       value: "Prishtinë & Mitrovicë" },
  { label: "Fokusi",     value: "Investime · Strategji · Realizim" },
  { label: "Angazhimi",  value: "Nga analiza te zbatimi" }
];


/* ---------------------------------------------------------------------
   3. SERVICES
   Each one becomes a card in "Shërbimet tona" and a detail panel when
   the card is opened.

   icon:     name from the icon set in script.js
             (investment, consulting, technical, project, strategy,
              feasibility, diligence, operations)
   headline: the line shown at the top of the detail panel
   outcome:  what the client actually ends up holding
   --------------------------------------------------------------------- */
const SERVICES = [
  {
    id: "investime",
    icon: "investment",
    title: "Investime",
    headline: "Kapitali ka më shumë vlerë kur drejtohet me strategji.",
    summary: "Analizë e mundësive, strukturim i investimit dhe mbështetje nga vlerësimi fillestar deri te realizimi.",
    text: "Punojmë me investitorë, biznese dhe zhvillues për ta kaluar një mundësi nga forma e saj fillestare te një vendim i dokumentuar investimi. Nisemi me vlerësimin e mundësisë, vazhdojmë me strukturimin e investimit dhe ndarjen në faza, dhe mbetemi pjesë e procesit gjatë realizimit. Aty ku të dhënat janë të paplota, e themi qartë — supozimet shkruhen si supozime, jo si fakte.",
    list: [
      "Analizë e mundësive të investimit",
      "Identifikim dhe vlerësim fillestar i projekteve",
      "Strukturim i investimit dhe ndarje në faza",
      "Planifikim i burimeve dhe i afateve",
      "Koordinim i zhvillimit të projektit",
      "Vlerësim i rreziqeve dhe i supozimeve",
      "Mbështetje gjatë realizimit"
    ],
    outcome: "Merrni një vendim investimi të dokumentuar: supozimet të shkruara, rreziqet e identifikuara, alternativat e krahasuara dhe një plan realizimi që mund të ndiqet nga ekipi juaj."
  },
  {
    id: "keshillim-biznesor",
    icon: "consulting",
    title: "Këshillim biznesor",
    headline: "Vendime më të mira fillojnë me analizë më të mirë.",
    summary: "Analizë e biznesit, planifikim strategjik dhe organizim i proceseve, me fokus në rezultate praktike.",
    text: "Shumica e problemeve në biznes nuk vijnë nga mungesa e ideve, por nga mungesa e strukturës për t'i vlerësuar ato. Analizojmë gjendjen aktuale, ndajmë atë që ka ndikim nga ajo që vetëm zë kohë, dhe e kthejmë rezultatin në prioritete të renditura me përgjegjës dhe afate. Puna përfundon me një plan që ekipi juaj mund ta zbatojë, jo me një prezantim që mbetet i pahapur.",
    list: [
      "Analizë e biznesit dhe e performancës",
      "Planifikim strategjik dhe i rritjes",
      "Organizim i proceseve dhe i përgjegjësive",
      "Zhvillim i modeleve të biznesit",
      "Optimizim operacional",
      "Strategji hyrjeje në treg",
      "Zhvillim biznesor"
    ],
    outcome: "Strukturë më e qartë, prioritete të përcaktuara, vendimmarrje më e shpejtë dhe përdorim më efikas i burimeve që tashmë i keni."
  },
  {
    id: "keshillim-teknik",
    icon: "technical",
    title: "Këshillim teknik",
    headline: "Vendime teknike të mbështetura në analizë profesionale.",
    summary: "Vlerësim i zgjidhjeve teknike, kontroll i specifikimeve dhe krahasim i kostos me funksionalitetin.",
    text: "Një vendim teknik i marrë shpejt mund të kushtojë për vite. Kontrollojmë specifikimet, krahasojmë zgjidhjet alternative dhe vlerësojmë çfarë kërkon secila në kosto, mirëmbajtje dhe kohë. Komunikojmë drejtpërdrejt me inxhinierët, furnitorët dhe kontraktorët, dhe e përkthejmë rezultatin në gjuhë që vendimmarrësi mund ta përdorë.",
    list: [
      "Analizë teknike dhe vlerësim i sistemeve",
      "Kontroll i specifikimeve dhe i projekteve",
      "Krahasim i zgjidhjeve alternative",
      "Analizë e kostos përballë funksionalitetit",
      "Koordinim me inxhinierë dhe kontraktorë",
      "Mbështetje në procese tenderimi",
      "Verifikim teknik para investimit"
    ],
    outcome: "Një rekomandim teknik i argumentuar, me alternativat e krahasuara dhe pasojat e secilës në kosto, afat dhe mirëmbajtje."
  },
  {
    id: "menaxhim-projektesh",
    icon: "project",
    title: "Menaxhim projektesh",
    headline: "Nga plani te realizimi — me kontroll në çdo fazë.",
    summary: "Planifikim, buxhetim, koordinim i ekipeve dhe monitorim i progresit deri te dorëzimi i projektit.",
    text: "Marrim përgjegjësinë për ecurinë e projektit: objektivat përcaktohen në fillim, ndryshimet kalojnë përmes një procesi të qartë, dhe progresi raportohet rregullisht te pronari i projektit. Kur diçka del jashtë planit, e mësoni herët dhe me alternativa, jo në fund dhe si fakt i kryer.",
    list: [
      "Përcaktim i objektivave dhe i shtrirjes së projektit",
      "Planifikim, buxhetim dhe afate",
      "Koordinim i ekipeve dhe i kontraktorëve",
      "Monitorim i progresit dhe raportim",
      "Menaxhim i rreziqeve",
      "Kontroll i ndryshimeve",
      "Dorëzim dhe mbyllje e projektit"
    ],
    outcome: "Një projekt me përgjegjësi të ndara, afate të ndjekura, buxhet të kontrolluar dhe raportim që ju lejon të vendosni në kohë."
  },
  {
    id: "zhvillim-strategjik",
    icon: "strategy",
    title: "Zhvillim strategjik",
    headline: "Strategji që e kthen vizionin në drejtim të qartë.",
    summary: "Analizë e tregut, prioritizim i investimeve dhe plan zhvillimi me hapa të përcaktuar në kohë.",
    text: "Strategjia nuk është një dokument ambiciesh — është një radhë vendimesh për atë ku shkojnë burimet dhe ku jo. Analizojmë tregun dhe pozicionin tuaj, identifikojmë mundësitë që janë realisht të arritshme, dhe i rendisim sipas ndikimit dhe kohës. Rezultati është një plan zhvillimi me faza, jo një listë dëshirash.",
    list: [
      "Strategji biznesore dhe strategji zhvillimi",
      "Analizë tregu dhe identifikim mundësish",
      "Prioritizim i investimeve",
      "Plane zhvillimi me faza (roadmap)",
      "Planifikim i zgjerimit dhe i partneriteteve",
      "Ristrukturim organizativ",
      "Zhvillim i produkteve dhe i shërbimeve"
    ],
    outcome: "Një drejtim i shkruar: çfarë ndiqet tani, çfarë shtyhet, çfarë hiqet — dhe cilat kushte duhet të plotësohen për të kaluar në fazën tjetër."
  },
  {
    id: "fizibilitet",
    icon: "feasibility",
    title: "Analizë fizibiliteti",
    headline: "Para investimit, duhet të kuptohet nëse projekti ka kuptim.",
    summary: "Vlerësim i kostos, kërkesës, burimeve, afateve dhe rreziqeve, me skenarë zhvillimi.",
    text: "Analiza e fizibilitetit nuk parashikon të ardhmen; ajo tregon nën cilat kushte një projekt qëndron dhe nën cilat jo. Ndërtojmë skenarë — të kujdesshëm, të mesëm dhe optimistë — dhe bëjmë të dukshme supozimet mbi të cilat mbahet secili. Nëse projekti nuk qëndron, e thomë para se të shpenzohen mjetet, jo pas.",
    list: [
      "Vlerësim i kostos dhe i burimeve të nevojshme",
      "Analizë e kërkesës dhe e potencialit të tregut",
      "Kërkesa teknike dhe kufizime",
      "Afate realiste dhe varësi mes fazave",
      "Identifikim i rreziqeve kryesore",
      "Skenarë zhvillimi dhe analizë ndjeshmërie",
      "Rekomandim: vazhdo, rishiko, ose ndalo"
    ],
    outcome: "Një raport fizibiliteti me supozime të deklaruara hapur, skenarë të krahasuar dhe një rekomandim të qartë — përfshirë rastin kur rekomandimi është të mos vazhdohet."
  },
  {
    id: "due-diligence",
    icon: "diligence",
    title: "Due Diligence",
    headline: "Vendime më të sigurta kërkojnë verifikim të thelluar.",
    summary: "Verifikim komercial dhe teknik i dokumentacionit, gjendjes, kostove të mundshme dhe rreziqeve.",
    text: "Due diligence do të thotë kontroll i asaj që ju është prezantuar. Verifikojmë dokumentacionin, vlerësojmë gjendjen teknike, identifikojmë kostot që nuk janë përfshirë në llogari dhe testojmë supozimet mbi të cilat mbahet vlerësimi. Qëllimi nuk është ta ndalojmë transaksionin, por ta bëni atë duke ditur çfarë po merrni.",
    list: [
      "Kontroll i dokumentacionit dhe i statusit",
      "Vlerësim i gjendjes teknike",
      "Identifikim i kostove të mundshme shtesë",
      "Kërkesa për investime pasuese",
      "Analizë e performancës së deritanishme",
      "Kontroll i supozimeve të projektit",
      "Përmbledhje e rreziqeve me nivel përparësie"
    ],
    outcome: "Një listë e verifikuar gjetjesh, e ndarë sipas rëndësisë, me çështjet që duhen zgjidhur para nënshkrimit dhe ato që mund të trajtohen më pas."
  },
  {
    id: "optimizim-operacional",
    icon: "operations",
    title: "Optimizim operacional",
    headline: "Rritja nuk vjen vetëm nga më shumë të ardhura — por edhe nga operim më i mirë.",
    summary: "Analizë e proceseve, riorganizim i përgjegjësive, KPI dhe kontroll i kostove.",
    text: "Për kompanitë që tashmë punojnë, përmirësimi më i shpejtë zakonisht nuk është një treg i ri — është heqja e humbjeve në atë që bëhet çdo ditë. Ndjekim proceset ashtu si ndodhin realisht, gjejmë ku ndalet puna dhe ku përsëritet, dhe rindërtojmë përgjegjësitë dhe raportimin që vendimet të merren aty ku ka informacion.",
    list: [
      "Analizë e proceseve dhe e rrjedhës së punës",
      "Identifikim i pikave ku humbet kohë dhe kosto",
      "Riorganizim i përgjegjësive",
      "Përcaktim i KPI-ve që maten realisht",
      "Sistem raportimi dhe procese vendimmarrjeje",
      "Kontroll i kostove operative",
      "Planifikim i kapaciteteve"
    ],
    outcome: "Procese me përgjegjës të qartë, tregues që maten vërtet, dhe kosto operative që ndiqen çdo muaj në vend që të zbulohen në fund të vitit."
  }
];


/* ---------------------------------------------------------------------
   4. THE PROCESS — "Nga ideja te realizimi"
   Eight milestones on the timeline. Keep the names short: they sit on
   a horizontal rail on desktop.
   --------------------------------------------------------------------- */
const TRACK = [
  { name: "Mundësia",   note: "Identifikohet dhe përshkruhet ajo që po shqyrtohet." },
  { name: "Analiza",    note: "Mblidhen të dhënat, testohen supozimet." },
  { name: "Strategjia", note: "Përcaktohet drejtimi dhe çfarë lihet jashtë." },
  { name: "Planifikimi",note: "Faza, burime, buxhet dhe afate." },
  { name: "Investimi",  note: "Struktura e investimit dhe vendimi." },
  { name: "Menaxhimi",  note: "Koordinim, kontroll dhe raportim." },
  { name: "Realizimi",  note: "Zbatim dhe dorëzim i projektit." },
  { name: "Rritja",     note: "Operim, matje dhe zhvillim i mëtejmë." }
];


/* ---------------------------------------------------------------------
   5. BUSINESS CONSULTING CHAIN
   Six links, each drawn one step higher than the last.
   --------------------------------------------------------------------- */
const CHAIN = [
  "Gjendja aktuale",
  "Analiza",
  "Prioritetet",
  "Strategjia",
  "Zbatimi",
  "Matja e rezultateve"
];


/* ---------------------------------------------------------------------
   6. PROJECT CONTROL BOARD
   Phases run along the top; the rows below name what is kept under
   control. There are deliberately no figures here — a website should
   not display project data it does not have.
   --------------------------------------------------------------------- */
const PHASES = ["Inicimi", "Planifikimi", "Zbatimi", "Kontrolli", "Mbyllja"];

const CONTROLS = [
  { name: "Objektivat dhe shtrirja", note: "Fiksohen në fillim" },
  { name: "Buxheti",                 note: "Ndjekje dhe kontroll ndryshimesh" },
  { name: "Afatet",                  note: "Faza me pika kontrolli" },
  { name: "Rreziqet",                note: "Regjistër i përditësuar" },
  { name: "Ekipet dhe kontraktorët", note: "Përgjegjësi të ndara" },
  { name: "Raportimi",               note: "Te pronari i projektit, rregullisht" }
];


/* ---------------------------------------------------------------------
   7. TECHNICAL SECTORS
   --------------------------------------------------------------------- */
const SECTORS = [
  "Ndërtesa",
  "Infrastrukturë",
  "Sisteme teknike",
  "IT",
  "Energji",
  "Automatizim",
  "Projekte industriale",
  "Prodhim",
  "Logjistikë"
];


/* ---------------------------------------------------------------------
   8. WHY ZONE INVESTMENTS & CONSULTING
   --------------------------------------------------------------------- */
const REASONS = [
  {
    title: "Perspektivë multidisiplinare",
    text: "Çështjet biznesore dhe ato teknike shqyrtohen së bashku, sepse në praktikë ato ndikojnë njëra-tjetrën."
  },
  {
    title: "Analizë e strukturuar",
    text: "Çdo rekomandim mbështetet në të dhëna dhe supozime të shkruara, të cilat mund t'i kontrolloni vetë."
  },
  {
    title: "Ekspertizë biznesore dhe teknike",
    text: "Vlerësojmë njëkohësisht nëse një zgjidhje ka kuptim komercial dhe nëse funksionon në terren."
  },
  {
    title: "Fokus në realizim",
    text: "Puna nuk mbaron me dorëzimin e një raporti. Ju mbështesim ose e menaxhojmë vetë zbatimin."
  },
  {
    title: "Vendimmarrje e bazuar në të dhëna",
    text: "Aty ku të dhënat mungojnë, kjo thuhet hapur dhe përcaktohet si duhen siguruar."
  },
  {
    title: "Koordinim profesional",
    text: "Marrim përsipër komunikimin mes palëve — inxhinierë, kontraktorë, institucione dhe investitorë."
  },
  {
    title: "Qasje e personalizuar",
    text: "Nuk aplikojmë një model të gatshëm. Fillojmë nga situata juaj konkrete dhe nga ajo që doni të arrini."
  },
  {
    title: "Mendim afatgjatë",
    text: "Vlerësojmë edhe pasojat pas fazës së parë: mirëmbajtje, kapacitete, kosto operative dhe zhvillim."
  },
  {
    title: "Komunikim i drejtpërdrejtë",
    text: "Flisni me personat që e bëjnë punën, dhe raportimi vjen në gjuhë të kuptueshme, jo në zhargon."
  }
];


/* ---------------------------------------------------------------------
   9. HOW IT WORKS — eight steps
   --------------------------------------------------------------------- */
const STEPS = [
  { title: "Na kontaktoni",            text: "Një telefonatë ose email me përshkrimin e shkurtër të situatës." },
  { title: "Kuptojmë objektivat",      text: "Takim hyrës për të sqaruar qëllimin, kufizimet dhe afatet." },
  { title: "Analizojmë situatën",      text: "Mbledhim të dhënat ekzistuese dhe identifikojmë çfarë mungon." },
  { title: "Identifikojmë alternativat",text: "Ndërtojmë opsionet realiste, jo vetëm atë të parin." },
  { title: "Përgatisim strategjinë",   text: "Rekomandime me argumente, rreziqe dhe pasoja për secilin opsion." },
  { title: "Planifikojmë zbatimin",    text: "Hapa, përgjegjës, burime, buxhet dhe afate." },
  { title: "Mbështesim realizimin",    text: "Ju shoqërojmë ose e menaxhojmë vetë ecurinë e projektit." },
  { title: "Monitorojmë dhe përshtatim",text: "Matim progresin dhe rregullojmë planin kur kushtet ndryshojnë." }
];


/* ---------------------------------------------------------------------
   10. CONSULTATION FORM — service options
   These become the selectable chips in "Kërko konsultim".
   --------------------------------------------------------------------- */
const REQUEST_OPTIONS = [
  "Investim",
  "Këshillim biznesor",
  "Këshillim teknik",
  "Menaxhim projekti",
  "Strategji biznesi",
  "Fizibilitet",
  "Due Diligence",
  "Zhvillim projekti",
  "Optimizim operacional"
];


/* ---------------------------------------------------------------------
   11. INTERFACE LABELS
   Change these only if you want different wording across the whole site.
   --------------------------------------------------------------------- */
const TEXT = {
  detajet:        "Lexo më shumë",
  cfarePerfshin:  "Çfarë përfshin",
  rezultati:      "Rezultati",
  mbyll:          "Mbyll",
  kerkoKonsultim: "Kërko konsultim",
  diskutoProjektin: "Diskuto projektin",
  telefono:       "Telefono",
  dergo:          "Dërgo kërkesën",
  duke:           "Po hapet klienti i email-it…",
  zgjidhSherbim:  "Zgjidhni së paku një shërbim.",
  plotesoni:      "Plotësoni emrin dhe email-in ose telefonin."
};


/* ---------------------------------------------------------------------
   Exposed to the rest of the site. Do not edit below this line.
   --------------------------------------------------------------------- */
window.ZONE_CONTENT = {
  DISPLAY_PHONE: DISPLAY_PHONE,
  CALL_PHONE: CALL_PHONE,
  EMAIL: EMAIL,
  ADDRESS: ADDRESS,
  HOURS: HOURS,
  HERO_FACTS: HERO_FACTS,
  SERVICES: SERVICES,
  TRACK: TRACK,
  CHAIN: CHAIN,
  PHASES: PHASES,
  CONTROLS: CONTROLS,
  SECTORS: SECTORS,
  REASONS: REASONS,
  STEPS: STEPS,
  REQUEST_OPTIONS: REQUEST_OPTIONS,
  TEXT: TEXT
};
