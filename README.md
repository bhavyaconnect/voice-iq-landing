# Voice-IQ landing page

Standalone, server-rendered HTML marketing page. No dependencies, build step, patient data or application API access required. Existing Voice-IQ application routes are untouched.

## Local preview

From this directory run `python3 -m http.server 5180 --bind 127.0.0.1` and open http://127.0.0.1:5180/.

## Content and search implementation

- HealthOS reference: https://thehealthos.ai/ (reviewed 19 November 2026). Navy #0a1628, mint #2de1c4, Space Grotesk / Inter / IBM Plex Mono, ECG signature.
- Supplied sources: Voice IQ Content.docx and HealthOS_vs_Akhil_Systems.pdf. Competitor research informs positioning only; unverified competitor prices, claims and unsupported certifications are not published.
- Existing application evidence: call_ai_rubric.php, OpenAiCallAnalyticsService.php, BolnaService.php and the call/ticket module definitions.
- SEO: descriptive title, meta description, semantic headings, crawlable HTML, social metadata, favicon, responsive layout.
- GEO/AEO: direct product definition, explicit hospital use cases, named entities, eight visible question-and-answer pairs, Organization + SoftwareApplication + FAQPage JSON-LD. Here GEO means generative engine optimization, not location-spam pages.
- Six rubric dimensions accurately use the implemented 0–4 scale. No performance statistics, customer testimonials, ratings or numerical product outcomes are invented.
- Hero conversation, schedule and interactive scenarios are clearly illustrative. They do not make calls or create appointments.
- CTAs open the user's email app addressed to the verified HealthOS contact. No fake submission success or unconnected lead form.

## Before public deployment

Choose the final marketing URL separately from the existing /voice-iq/ application. Add a canonical link, og:url, absolute og:image/twitter:image and sitemap entry for that confirmed URL. Avoid overwriting the existing application root or its .htaccess. Indexing, rich results and AI citations cannot be guaranteed by markup.

## Hero conversation update — 10 December 2026

Uses the supplied transparent Voice-IQ logo in the header and footer. The hero now reveals a six-message illustrative conversation with typing indicators and three completed-task states (availability, consent, booking). The conversation autoplays in a continuous loop, holding the final confirmation for four seconds before restarting. Pause/resume and replay work without network requests; reduced-motion preference displays the completed conversation, and timers stop while the page is hidden. All conversation content remains readable without JavaScript.

Changed deployable files: `index.html`, `styles.css`, `script.js`, `Voice IQ no background.png`. Preview at http://127.0.0.1:5180/. These landing-page files belong to the marketing site, separately from the Voice-IQ PHP application.
