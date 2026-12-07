# TrackLab — Undercarriage Inspection / Inspection des trains de roulement / Inspeção de material rodante

Independent mechanical best-practice training for Caterpillar steel-track equipment in Canadian English (en-CA), Canadian French (fr-CA) and Brazilian Portuguese (pt-BR).

## Start / Démarrer

Open `index.html` in a modern browser. The course is self-contained, with no libraries or external runtime dependencies. / Ouvrir `index.html` dans un navigateur moderne. La formation est autonome, sans bibliothèque ni dépendance externe.

## Course / Formation

Revision 2: eight expanded modules (8 hours 45 minutes of theory and guided exercises), plus a proposed three-hour supervised field assessment. Includes 11 advanced lessons, a 12-component inspection atlas, six fictional diagnostic cases, 34 trilingual glossary entries, conceptual diagrams, a wear forecasting calculator, a CSV field worksheet, local module progress and a 24-question assessment.

Révision 2 : huit modules approfondis (8 heures 45 minutes de théorie et d’exercices guidés), plus trois heures proposées d’évaluation pratique supervisée. Comprend 11 leçons avancées, un atlas de 12 composants, six cas fictifs de diagnostic, 34 termes trilingues, des schémas de principe, un calculateur de prévision de l’usure, une fiche CSV, le suivi local des modules et une évaluation de 24 questions.

**Português brasileiro:** [Acessar o treinamento em PT-BR](https://pedromaintenance.github.io/undercarriage-inspection/?lang=pt-BR). A revisão 2 inclui oito módulos (8 h 45 min de teoria e exercícios), três horas propostas de avaliação prática, 11 lições avançadas, atlas de 12 componentes, seis casos fictícios, 34 termos em três idiomas, diagramas, calculadora de desgaste, ficha de inspeção com exportação CSV e avaliação de 24 questões. A versão é integral, não resumida. A formação não substitui documentação OEM nem procedimentos locais. Exporte a ficha antes de mudar de idioma ou sair; as respostas e os dados da ficha não são persistidos.

## Revision 3 — Advanced learning and assessment / Aulas e testes avançados

- **Lessons / Leçons / Aulas:** eight interactive HTML decks (121 slides, distributed 13/19/14/19/16/14/14/12), with conceptual engineering diagrams, component inspection cards, worked calculations, diagnostic cases, technical notes, slide index, keyboard navigation, optional full screen and print-deck mode. The decks reuse selected technical material deliberately across related subjects.
- **Tests / Tests / Testes:** a bank of 104 distinct questions: 80 topic questions (8 × 10, including 32 new applied-engineering questions) and 24 original final questions. An additional integrated mock exam draws 24 questions from the topic bank, balanced across eight topics. Question and option order are randomized per attempt. The interface supports review flags, navigation, explanations, retry and local best scores/attempt counts.
- **Suggested criteria:** 8/10 for topic tests and 20/24 for exams, with all applicable critical questions correct. Safety topic requires 10/10. The criteria are educational, not manufacturer certification. A supervised practical assessment remains required for the proposed training path.
- **PT-BR:** todos os slides e testes estão disponíveis em português brasileiro, inglês canadense e francês canadense. As aulas mantêm a leitura aprofundada, atlas de 12 componentes, seis casos de diagnóstico e ferramentas de campo. A carga horária original é uma estimativa; a duração real depende da discussão e prática. Progresso e posição dos slides são locais; os resultados dos testes desta revisão são armazenados separadamente dos testes anteriores. Respostas da tentativa em andamento ficam em memória durante a sessão. Não há autenticação nem banco de dados centralizado.

## Publish / Publier / Publicar

The repository uses **GitHub Actions** as its Pages deployment source. The workflow at `.github/workflows/deploy-pages.yml` publishes `index.html` automatically on pushes to `main`; it can also be run manually from the Actions tab. In Settings → Pages, keep the source set to GitHub Actions. Once deployed, open https://pedromaintenance.github.io/undercarriage-inspection/.

## Safety / Sécurité

Training is not a manufacturer certification or an authorised service procedure. Verify model-specific dimensions, limits, measurement methods and safety requirements in the applicable current OEM documentation and site procedures. No restricted guidebook is included. / Cette formation ne constitue ni une certification du fabricant ni une procédure autorisée. Vérifier les dimensions, limites, méthodes de mesure et exigences de sécurité dans la documentation applicable et les procédures du site. Aucun guide à diffusion restreinte n’est inclus.

Module completion is stored locally in the browser. Export the worksheet before leaving or switching language; worksheet inputs and quiz answers are not persisted. / La progression est conservée localement. Exporter la fiche avant de quitter ou de changer de langue; les données de la fiche et les réponses ne sont pas conservées.
