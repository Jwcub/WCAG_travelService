# Färdtjänstbokning – Tillgänglig webbapplikation (WCAG)

En webbplats för bokning av färdtjänst utvecklad inom kursen **DT068G – Webbanvändbarhet** vid Mittuniversitetet. Syftet med projektet var att skapa en användarvänlig och tillgänglig bokningstjänst utifrån W3C:s riktlinjer för tillgänglighet (WCAG) samt att identifiera och åtgärda användbarhetsbrister genom en iterativ utvecklingsprocess.

Länk till webblats: https://fardtjanst-wcag.netlify.app/aterkommande-resa.html

> **Om anonymisering:** Webbplatsen utformades ursprungligen utifrån en svensk kommuns webbstruktur, men har anonymiserats i detta repository för att kunna visas publikt i portfolio-syfte.

---

## Funktioner i tjänsten

- **Resebokning:** Boka enstaka resor med val av hjälpmedel (exempelvis rollator) samt möjlighet att lämna ett valfritt meddelande till chauffören.
- **Återkommande resor:** Planera resor som upprepas veckovis med valbara resdagar samt tider för avresa och retur.
- **Hantera bokningar:** Se kommande och tidigare resor, ändra en befintlig bokning eller avboka vid behov.
- **Mina sidor & sparade adresser:** Översikt över användarprofil, beviljade hjälpmedel samt hantering av förvalda reseadresser.
- **Information & vägledning:** Stöd kring hur man ansöker om färdtjänst, val av inloggningsmetod samt hjälp vid inloggningssvårigheter.

---

## Tillgänglighet & WCAG i fokus

Webbplatsen har utvecklats utifrån W3C:s riktlinjer för tillgänglighet och verifierats löpande med verktygen **Google Lighthouse** och **WAVE**.

- **Semantisk HTML & dokumentstruktur:** Byggd med semantiska HTML-element, konsekvent fallande rubrikordning och alternativa texter för bilder.
- **Skärmläsarstöd & WAI-ARIA:** Samtliga formulärfält har kopplade etiketter (`<label>`), kompletterat med visuellt dolda etiketter för skärmläsare där visuell etikett utelämnats (exempelvis i sökfältet) samt WAI-ARIA för interaktiva komponenter.
- **Tangentbordsnavigering:** Fullt navigerbar med tangentbord (tabbning) samt flera parallella navigationsvägar genom webbplatsen.
- **Kontrast, typografi & klickytor:** God färgkontrast mellan text och bakgrund, relativa textmått som stöder textförstorning samt väl tilltagna knappstorlekar för motorisk tillgänglighet. Textbredden är begränsad till maximalt 60 tecken per rad (`60ch`) i enlighet med riktlinjerna för god läsbarhet (WCAG 1.4.8), vilket gör det lättare att följa textrader för användare med exempelvis dyslexi eller nedsatt syn.
- **Formulär & felhantering:** Stöd för `autocomplete` i formulärfält och tydliga felmeddelanden vid utelämnade obligatoriska fält.
- **Klarspråk & kognitiv avlastning:** Koncist, lättförståeligt språk och tydlig uppdelning mellan funktioner (exempelvis separering av bokningsflödet och hantering av sparade adresser) för att undvika informationsöverflöd.

---

## Iterativ utveckling & användartester

Under utvecklingen genomfördes tre användartester inspirerade av Steve Krugs _Rocket Surgery Made Easy_ över olika enheter och webbläsare (macOS/Firefox, Android/Chrome och macOS/Edge). Testerna ledde till flera konkreta förbättringar:

- **Tydligare visuell återkoppling:** Bekräftelsesidan efter slutförd bokning fick ett tydligt avvikande utseende från föregående steg så att användaren direkt ser att bokningen har gått igenom.
- **Färg och semantik i bekräftelsevy:** Kontrolltexten _"Kontrollera att följande uppgifter stämmer"_ ändrades från röd till svart textfärg efter att rött misstolkats som ett felmeddelande.
- **Tydligare inmatningsfält och knappar:** Platshållartexten _"Gata och stad"_ lades till i adressfälten för att förtydliga att fullständig adress efterfrågas, och knapptexten _"Ändra adress"_ ändrades till _"Ändra resa"_.
- **Bättre mobilanpassning:** Avståndet mellan knapparna för att lägga till och ta bort sparade adresser utökades för att förhindra feltryck på mindre skärmar.
- **Förenklat formulär för återkommande resor:** Start- och slutdatum byttes ut mot start- och slutvecka, ordningen på fälten anpassades efter rubrikerna och tydliga kolumnrubriker lades till för avresa och retur.

---

## Teknik & kodstruktur

- **HTML5 & CSS3:** Utvecklad med fokus på webbstandarder, responsiv layout och responsiva tabeller som fungerar även vid textförstorning.
- **BEM-metodik:** CSS-arkitekturen följer **BEM (Block, Element, Modifier)** kombinerat med CSS-pseudoklasser för att hålla stilmallarna modulära och lättunderhållna.

---

## Lärdomar & vidareutveckling

- **Webbläsarkompatibilitet:** Arbetet gav viktiga insikter i hur olika webbläsare och mobila plattformar hanterar inmatningsfält för datum, tid och veckonummer på skilda sätt.
- **Framtida förbättringar:** Nästa steg i vidareutvecklingen är att komplettera HTML:s standardvalidering med anpassad JavaScript-validering för ännu tydligare återkoppling samt att erbjuda digital ansökan om färdtjänst som komplement till utskrivbar blankett.
