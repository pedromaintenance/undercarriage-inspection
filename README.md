# TrackLab — Undercarriage Inspection / Inspection des trains de roulement / Inspeção de material rodante

Independent mechanical best-practice training for Caterpillar steel-track equipment in Canadian English (en-CA), Canadian French (fr-CA) and Brazilian Portuguese (pt-BR).

## Start / Démarrer

Open `index.html` in a modern browser. The course is self-contained, with no libraries or external runtime dependencies. / Ouvrir `index.html` dans un navigateur moderne. La formation est autonome, sans bibliothèque ni dépendance externe.

## Course / Formation

Revision 2: eight expanded modules (8 hours 45 minutes of theory and guided exercises), plus a proposed three-hour supervised field assessment. Includes 11 advanced lessons, a 12-component inspection atlas, six fictional diagnostic cases, 34 trilingual glossary entries, conceptual diagrams, a wear forecasting calculator, a CSV field worksheet, local module progress and a 24-question assessment.

Révision 2 : huit modules approfondis (8 heures 45 minutes de théorie et d’exercices guidés), plus trois heures proposées d’évaluation pratique supervisée. Comprend 11 leçons avancées, un atlas de 12 composants, six cas fictifs de diagnostic, 34 termes trilingues, des schémas de principe, un calculateur de prévision de l’usure, une fiche CSV, le suivi local des modules et une évaluation de 24 questions.

**Português brasileiro:** [Acessar o treinamento em PT-BR](https://pedromaintenance.github.io/undercarriage-inspection/?lang=pt-BR). A revisão 2 inclui oito módulos (8 h 45 min de teoria e exercícios), três horas propostas de avaliação prática, 11 lições avançadas, atlas de 12 componentes, seis casos fictícios, 34 termos em três idiomas, diagramas, calculadora de desgaste, ficha de inspeção com exportação CSV e avaliação de 24 questões. A versão é integral, não resumida. A formação não substitui documentação OEM nem procedimentos locais. Exporte a ficha antes de mudar de idioma ou sair; as respostas e os dados da ficha não são persistidos.

## Interactive lessons and tests / Leçons et tests / Aulas e testes

- **Lessons / Leçons / Aulas:** eight HTML slide decks, six slides per lesson (48 slides), keyboard navigation, optional full-screen presentation and links to complete reading modules.
- **Tests / Tests / Testes:** eight six-question topic tests (48 new questions), plus the original 24-question final assessment (72 distinct questions in total). Feedback, retry, best score and attempt count are local. Topic pass criterion: 5/6 plus any critical items; safety topic requires all six. Final: 20/24 plus critical items. These are training criteria, not certification.
- **PT-BR:** todo o conteúdo está disponível em português brasileiro, inglês canadense e francês canadense. Aulas e testes integram a leitura técnica, o atlas e as ferramentas de campo. O progresso dos módulos e melhores resultados são armazenados no navegador; respostas de uma tentativa permanecem em memória durante a sessão.

## Publish / Publier / Publicar

The repository uses **GitHub Actions** as its Pages deployment source. The workflow at `.github/workflows/deploy-pages.yml` publishes `index.html` automatically on pushes to `main`; it can also be run manually from the Actions tab. In Settings → Pages, keep the source set to GitHub Actions. Once deployed, open https://pedromaintenance.github.io/undercarriage-inspection/.

## Safety / Sécurité

Training is not a manufacturer certification or an authorised service procedure. Verify model-specific dimensions, limits, measurement methods and safety requirements in the applicable current OEM documentation and site procedures. No restricted guidebook is included. / Cette formation ne constitue ni une certification du fabricant ni une procédure autorisée. Vérifier les dimensions, limites, méthodes de mesure et exigences de sécurité dans la documentation applicable et les procédures du site. Aucun guide à diffusion restreinte n’est inclus.

Module completion is stored locally in the browser. Export the worksheet before leaving or switching language; worksheet inputs and quiz answers are not persisted. / La progression est conservée localement. Exporter la fiche avant de quitter ou de changer de langue; les données de la fiche et les réponses ne sont pas conservées.
