const fs = require('fs');
const path = require('path');

const localesDir = path.join(__dirname, 'app', 'src', 'locales');
const files = fs.readdirSync(localesDir).filter(f => f.endsWith('.json'));

const translations = {
  en: {
    "diagram": {
      "nodes": {
        "SVS": { "title": "Strategic Value", "subtitle": "SVS" },
        "ICS": { "title": "Internal Cap.", "subtitle": "ICS" },
        "PECS": { "title": "Procurement", "subtitle": "PECS" },
        "TMAS": { "title": "Tech Maturity", "subtitle": "TMAS" },
        "CX": { "title": "Context Rules", "subtitle": "CX" },
        "EAS": { "title": "Economic Appeal", "subtitle": "EAS" },
        "CCSS": { "title": "Control & Sov.", "subtitle": "CCSS" },
        "RES": { "title": "Risk Exposure", "subtitle": "RES" },
        "FRS": { "title": "Flexibility", "subtitle": "FRS" },
        "OVS": { "title": "Option Value", "subtitle": "OVS" },
        "UtilityFunction": { "title": "Scoring Engine", "subtitle": "Utility Function" },
        "Guardrails": { "title": "Guardrails", "subtitle": "Guardrails" },
        "Build": { "title": "Build", "subtitle": "Custom Dev" },
        "Buy": { "title": "Buy", "subtitle": "SaaS / COTS" },
        "Rent": { "title": "Rent", "subtitle": "Managed Svcs" },
        "Partner": { "title": "Partner", "subtitle": "Joint Venture" }
      }
    }
  },
  fr: {
    "diagram": {
      "nodes": {
        "SVS": { "title": "Valeur Stratégique", "subtitle": "SVS" },
        "ICS": { "title": "Capacité Interne", "subtitle": "ICS" },
        "PECS": { "title": "Achats", "subtitle": "PECS" },
        "TMAS": { "title": "Maturité Tech", "subtitle": "TMAS" },
        "CX": { "title": "Règles Contexte", "subtitle": "CX" },
        "EAS": { "title": "Attrait Économique", "subtitle": "EAS" },
        "CCSS": { "title": "Contrôle & Souv.", "subtitle": "CCSS" },
        "RES": { "title": "Exposition Risque", "subtitle": "RES" },
        "FRS": { "title": "Flexibilité", "subtitle": "FRS" },
        "OVS": { "title": "Valeur d'Option", "subtitle": "OVS" },
        "UtilityFunction": { "title": "Moteur de Score", "subtitle": "Fonction d'Utilité" },
        "Guardrails": { "title": "Garde-fous", "subtitle": "Garde-fous" },
        "Build": { "title": "Construire", "subtitle": "Développement sur Mesure" },
        "Buy": { "title": "Acheter", "subtitle": "SaaS / COTS" },
        "Rent": { "title": "Louer", "subtitle": "Services Gérés" },
        "Partner": { "title": "Partenaire", "subtitle": "Coentreprise" }
      }
    }
  },
  es: {
    "diagram": {
      "nodes": {
        "SVS": { "title": "Valor Estratégico", "subtitle": "SVS" },
        "ICS": { "title": "Cap. Interna", "subtitle": "ICS" },
        "PECS": { "title": "Adquisiciones", "subtitle": "PECS" },
        "TMAS": { "title": "Madurez Tech", "subtitle": "TMAS" },
        "CX": { "title": "Reglas de Contexto", "subtitle": "CX" },
        "EAS": { "title": "Atractivo Económico", "subtitle": "EAS" },
        "CCSS": { "title": "Control y Sob.", "subtitle": "CCSS" },
        "RES": { "title": "Exposición al Riesgo", "subtitle": "RES" },
        "FRS": { "title": "Flexibilidad", "subtitle": "FRS" },
        "OVS": { "title": "Valor de Opción", "subtitle": "OVS" },
        "UtilityFunction": { "title": "Motor de Puntuación", "subtitle": "Función de Utilidad" },
        "Guardrails": { "title": "Barandillas", "subtitle": "Barandillas" },
        "Build": { "title": "Construir", "subtitle": "Desarrollo a Medida" },
        "Buy": { "title": "Comprar", "subtitle": "SaaS / COTS" },
        "Rent": { "title": "Alquilar", "subtitle": "Servicios Gestionados" },
        "Partner": { "title": "Asociarse", "subtitle": "Empresa Conjunta" }
      }
    }
  },
  de: {
    "diagram": {
      "nodes": {
        "SVS": { "title": "Strategischer Wert", "subtitle": "SVS" },
        "ICS": { "title": "Interne Kap.", "subtitle": "ICS" },
        "PECS": { "title": "Beschaffung", "subtitle": "PECS" },
        "TMAS": { "title": "Tech-Reife", "subtitle": "TMAS" },
        "CX": { "title": "Kontextregeln", "subtitle": "CX" },
        "EAS": { "title": "Wirtschaftliche Attr.", "subtitle": "EAS" },
        "CCSS": { "title": "Kontrolle & Souv.", "subtitle": "CCSS" },
        "RES": { "title": "Risikoexposition", "subtitle": "RES" },
        "FRS": { "title": "Flexibilität", "subtitle": "FRS" },
        "OVS": { "title": "Optionswert", "subtitle": "OVS" },
        "UtilityFunction": { "title": "Scoring-Engine", "subtitle": "Nutzenfunktion" },
        "Guardrails": { "title": "Leitplanken", "subtitle": "Leitplanken" },
        "Build": { "title": "Bauen", "subtitle": "Individuelle Entwicklung" },
        "Buy": { "title": "Kaufen", "subtitle": "SaaS / COTS" },
        "Rent": { "title": "Mieten", "subtitle": "Managed Services" },
        "Partner": { "title": "Partner", "subtitle": "Joint Venture" }
      }
    }
  },
  nl: {
    "diagram": {
      "nodes": {
        "SVS": { "title": "Strategische Waarde", "subtitle": "SVS" },
        "ICS": { "title": "Interne Cap.", "subtitle": "ICS" },
        "PECS": { "title": "Inkoop", "subtitle": "PECS" },
        "TMAS": { "title": "Tech Volwassenheid", "subtitle": "TMAS" },
        "CX": { "title": "Contextregels", "subtitle": "CX" },
        "EAS": { "title": "Economische Aan.", "subtitle": "EAS" },
        "CCSS": { "title": "Controle & Souv.", "subtitle": "CCSS" },
        "RES": { "title": "Risicoblootstelling", "subtitle": "RES" },
        "FRS": { "title": "Flexibiliteit", "subtitle": "FRS" },
        "OVS": { "title": "Optiewaarde", "subtitle": "OVS" },
        "UtilityFunction": { "title": "Scoringsengine", "subtitle": "Nutsfunctie" },
        "Guardrails": { "title": "Vangrails", "subtitle": "Vangrails" },
        "Build": { "title": "Bouwen", "subtitle": "Maatwerkontwikkeling" },
        "Buy": { "title": "Kopen", "subtitle": "SaaS / COTS" },
        "Rent": { "title": "Huren", "subtitle": "Managed Services" },
        "Partner": { "title": "Partner", "subtitle": "Joint Venture" }
      }
    }
  },
  it: {
    "diagram": {
      "nodes": {
        "SVS": { "title": "Valore Strategico", "subtitle": "SVS" },
        "ICS": { "title": "Cap. Interna", "subtitle": "ICS" },
        "PECS": { "title": "Appalti", "subtitle": "PECS" },
        "TMAS": { "title": "Maturità Tech", "subtitle": "TMAS" },
        "CX": { "title": "Regole di Contesto", "subtitle": "CX" },
        "EAS": { "title": "Attrattiva Econ.", "subtitle": "EAS" },
        "CCSS": { "title": "Controllo & Sov.", "subtitle": "CCSS" },
        "RES": { "title": "Esposizione al Rischio", "subtitle": "RES" },
        "FRS": { "title": "Flessibilità", "subtitle": "FRS" },
        "OVS": { "title": "Valore dell'Opzione", "subtitle": "OVS" },
        "UtilityFunction": { "title": "Motore di Punteggio", "subtitle": "Funzione di Utilità" },
        "Guardrails": { "title": "Guardrail", "subtitle": "Guardrail" },
        "Build": { "title": "Costruire", "subtitle": "Sviluppo su Misura" },
        "Buy": { "title": "Comprare", "subtitle": "SaaS / COTS" },
        "Rent": { "title": "Affittare", "subtitle": "Servizi Gestiti" },
        "Partner": { "title": "Partner", "subtitle": "Joint Venture" }
      }
    }
  },
  lb: {
    "diagram": {
      "nodes": {
        "SVS": { "title": "Strategesche Wäert", "subtitle": "SVS" },
        "ICS": { "title": "Intern Kap.", "subtitle": "ICS" },
        "PECS": { "title": "Beschaffung", "subtitle": "PECS" },
        "TMAS": { "title": "Tech Reife", "subtitle": "TMAS" },
        "CX": { "title": "Kontextregele", "subtitle": "CX" },
        "EAS": { "title": "Wirtschaftlech Attr.", "subtitle": "EAS" },
        "CCSS": { "title": "Kontroll & Souv.", "subtitle": "CCSS" },
        "RES": { "title": "Risikoexpositioun", "subtitle": "RES" },
        "FRS": { "title": "Flexibilitéit", "subtitle": "FRS" },
        "OVS": { "title": "Optiounswäert", "subtitle": "OVS" },
        "UtilityFunction": { "title": "Scoring Engine", "subtitle": "Notzenfunktioun" },
        "Guardrails": { "title": "Leitplanken", "subtitle": "Leitplanken" },
        "Build": { "title": "Bauen", "subtitle": "Zilgeriicht Entwécklung" },
        "Buy": { "title": "Kafen", "subtitle": "SaaS / COTS" },
        "Rent": { "title": "Lounen", "subtitle": "Managed Services" },
        "Partner": { "title": "Partner", "subtitle": "Joint Venture" }
      }
    }
  }
};

files.forEach(file => {
  const lang = path.basename(file, '.json');
  const content = JSON.parse(fs.readFileSync(path.join(localesDir, file), 'utf8'));
  
  if (!content.diagram) content.diagram = {};
  if (!content.diagram.nodes) content.diagram.nodes = {};
  
  const langTrans = translations[lang] || translations['en'];
  
  content.diagram.nodes = langTrans.diagram.nodes;
  
  fs.writeFileSync(path.join(localesDir, file), JSON.stringify(content, null, 2));
  console.log('Updated ' + file);
});
