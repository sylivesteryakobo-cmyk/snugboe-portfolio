// Edit your projects here. Each has English (en) and Swahili (sw) text.
const projects = [
  { name: "NiSalama",
    en: "A bilingual mental health platform (PWA) with a 24/7 AI assistant, an AR face scan and a WebXR VR module. Academic work submitted to USCHe 2026.",
    sw: "Jukwaa la afya ya akili kwa lugha mbili (PWA) lenye msaidizi wa AI saa 24, uchanganuzi wa uso wa AR na moduli ya VR ya WebXR. Kazi ya kitaaluma iliyowasilishwa USCHe 2026.",
    tags: ["PWA", "AI", "WebXR"],
   },
  { name: "MOFATE OneHealth",
    en: "A healthcare platform that coordinates referrals between facilities and offers continuing professional development for health workers. Works offline.",
    sw: "Jukwaa la afya linaloratibu rufaa kati ya vituo vya afya na kutoa mafunzo endelevu kwa wahudumu wa afya. Linafanya kazi bila mtandao.",
    tags: ["Offline", "Health"],
    },
  { name: "VitaMedics",
    en: "A nutrition and wellness app with Tanzanian staple foods, local storage and a rule-based nutrition assistant.",
    sw: "Programu ya lishe na afya yenye vyakula vikuu vya Tanzania, hifadhi ya ndani ya simu na msaidizi wa lishe.",
    tags: ["Nutrition", "Local storage"],
  },
  
  { name: "MOFATE Event & Innovation Hub",
    en: "A live web app for event planning, vendor management and innovation competitions, with role dashboards and multi-step sign-up.",
    sw: "Programu ya wavuti kwa ajili ya kupanga matukio, kusimamia wauzaji na mashindano ya ubunifu, ikiwa na dashibodi kwa kila jukumu.",
    tags: ["Web app", "Dashboards"],
    url: "https://meih-project-scaffold.vercel.app",
  },
  { name: "Muungano Beats Lab",
    en: "An AI music app that generates Swahili and English lyrics and beats in celebration of Tanzania’s Union.",
    sw: "Programu ya muziki ya AI inayotengeneza mashairi na midundo kwa Kiswahili na Kiingereza kusherehekea Muungano wa Tanzania.",
    tags: ["AI", "Music"],
  },
  { name: "TZ-HIE",
    en: "A prototype health information exchange for Tanzania with support for FHIR R4, ICD and LOINC.",
    sw: "Mfano wa mfumo wa kubadilishana taarifa za afya Tanzania unaotumia FHIR R4, ICD na LOINC.",
    tags: ["FHIR R4", "ICD", "LOINC"],
 }
];

const list = document.getElementById("projects");
projects.forEach(p => {
  const li = document.createElement("li");
  const h = document.createElement("h3"); h.textContent = p.name;
  const d = document.createElement("p"); d.dataset.en = p.en; d.dataset.sw = p.sw; d.textContent = p.en;
  const t = document.createElement("ul"); t.className = "tags";
  (p.tags || []).forEach(x => { const i = document.createElement("li"); i.textContent = x; t.append(i); });
  li.append(h, d, t);
  if (p.url) {
    const a = document.createElement("a");
    a.className = "project-link";
    a.href = p.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = "Live demo \u2197";
    li.append(a);
  }
  list.append(li);
});

document.getElementById("year").textContent = new Date().getFullYear();

const titles = { en: "Sylivester Yakobo — Health Software Developer & Researcher in Tanzania", sw: "Sylivester Yakobo — Msanidi Programu za Afya na Mtafiti Tanzania" };
function setLang(lang) {
  document.documentElement.lang = lang;
  document.title = titles[lang];
  document.querySelectorAll("[data-" + lang + "]").forEach(el => { el.textContent = el.dataset[lang]; });
  document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  try { localStorage.setItem("lang", lang); } catch (e) {}
}
document.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
let saved = (navigator.language || "").startsWith("sw") ? "sw" : "en";
try { saved = localStorage.getItem("lang") || saved; } catch (e) {}
if (saved === "sw") setLang("sw");
