const fs = require('fs');
const path = require('path');
const localesDir = path.join(__dirname, 'app', 'src', 'locales');
const files = fs.readdirSync(localesDir).filter(f => f.endsWith('.json'));

const translations = {
  en: { definition: 'Definition', whyItMatters: 'Why It Matters', exampleScenario: 'Example Scenario' },
  fr: { definition: 'Définition', whyItMatters: 'Pourquoi c\'est important', exampleScenario: 'Scénario d\'exemple' },
  es: { definition: 'Definición', whyItMatters: 'Por qué es importante', exampleScenario: 'Escenario de ejemplo' },
  de: { definition: 'Definition', whyItMatters: 'Warum es wichtig ist', exampleScenario: 'Beispielszenario' },
  nl: { definition: 'Definitie', whyItMatters: 'Waarom het belangrijk is', exampleScenario: 'Voorbeeldscenario' },
  it: { definition: 'Definizione', whyItMatters: 'Perché è importante', exampleScenario: 'Scenario di esempio' },
  lb: { definition: 'Definitioun', whyItMatters: 'Firwat et wichteg ass', exampleScenario: 'Beispill Szenario' }
};

for (const file of files) {
  const lang = file.split('.')[0];
  const filePath = path.join(localesDir, file);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  
  if (!data.diagram.modal) {
    data.diagram.modal = translations[lang] || translations['en'];
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    console.log(`Updated ${file}`);
  }
}
