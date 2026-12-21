# Geo Data Atlas

<!-- atlas-repro-20261209:start -->

Retour volontaire de reproduction sur sept jours : après avoir généré l’exemple synthétique ci-dessous, ouvrir une Issue avec `[atlas-repro-20261209]` dans le titre. Indiquer langue, versions OS/Node, entrée (Profile, annuaire ou dépôt), distinction zéro/manquant, comparaison de la même année et étape bloquée. Partager uniquement un court extrait expurgé, sans données clients, sources privées, jetons ni chemins locaux. Aucun Star ni preuve d’installation requis. Interface toujours en anglais/chinois. La fenêtre se termine sept jours après le lancement public vérifié ; ensuite, assistance habituelle.

[Issues](https://github.com/PDBen-Auto/geo-data-atlas-skill/issues/new?title=%5Batlas-repro-20261209%5D)

<!-- atlas-repro-20261209:end -->


[English](../../README.md) · [简体中文](../../docs/i18n/README.zh-CN.md) · [日本語](../../docs/i18n/README.ja.md) · [한국어](../../docs/i18n/README.ko.md) · [Deutsch](../../docs/i18n/README.de.md) · [Français](../../docs/i18n/README.fr.md) · [Español](../../docs/i18n/README.es.md) · [Português](../../docs/i18n/README.pt.md)

**Comparer stocks par pays et quantités annuelles dans un globeHTML horsligne.**

Pour les équipes service, distribution, déploiement et recherche disposant d’agrégats autorisés. LeJSON pays×objet×année devient un globe, des détails sourcés et une comparaison à année identique.

[Cas et résultat interactif en anglais](https://pdben-auto.github.io/geo-data-atlas-skill/en/index.html) · [Cas en chinois](https://pdben-auto.github.io/geo-data-atlas-skill/zh-CN/index.html)

`geo-data-atlas` · `1.0.0-public`

## Pourquoi choisir cet outil

Distinguer parc actif et installations annuelles dans la même sélection. Exemple fictif2025: États-Unis13 200/1 580, Inde1 910/1 220. Ces nombres sont pédagogiques, pas des opportunités réelles.

- Un seulHTML contient données, carte et code; aucunserveur, cléAPI, tuileenligne ou installationnpm.
- Zéro confirmé et inconnu restent distincts: Canada0/inconnu, Japoninconnu/inconnu; intervalles, dates et sources visibles.
- Appariement limité au mêmeobjet et à la mêmeannée avec deuxvaleurs:5pays sur8 pour les compresseurs2025.

## Même tâche, autre méthode

Tâche comparée: joindre manuellement les mêmes données fictives dans un tableur puis réaliser deuxgraphiques statiques. L’atlas synchronise objet/année/indicateur et pays. Préférer le tableur pour formules/édition massive et leSIG pour géométrie précise. Aucun avantage mesuré en temps, coût ou exactitude.

## Installation et exécution

Utiliser le dépôt complet comme dossierSkill seulement avec les droits nécessaires. Cloner dans un emplacement distinct puis copier tout le dossier dans lesSkills de l’Agent; pourCodex généralement~/.codex/skills/geo-data-atlas. Ne pas écraser uneversion existante. Une nouvelle session peut être nécessaire; la copie ne prouve ni détection ni compatibilité.

```shell
git clone https://github.com/PDBen-Auto/geo-data-atlas-skill.git
cd geo-data-atlas-skill
node scripts/build.mjs --sample service-equipment --lang en --out atlas.html
node scripts/build.mjs --input references/examples/charging-network.json --lang en --out charging.html
node --test tests/*.test.mjs
```

## Dépendances

Node.js≥18.17, modules intégrés; navigateurJavaScript/Canvas. Le générateur ne requiert compte, API, installationnpm ni modèle. FraisAgent/modèle à la charge de l’utilisateur. Interface anglais/chinois simplifié seulement; huitguides ne signifient pas huitinterfaces. Certaines erreursCLI sont chinoises; letexte fourni n’est pas traduit.

## Entrées

JSON UTF-8 schemaVersion1: titre/asOf, indicateurs/unités, objets, sources déclarées et lignes pays/objet/année uniques. stock numérique ou null; flow annuel facultatif. 0=zéro confirmé; null=inconnu. Lesvaleurs requièrent sourceIds. ConvertirCSV/Excel après contrôle du périmètre statistique.

[JSON schema](../../references/input-schema.md) · [Synthetic input](../../references/examples/service-equipment.json)

## Sorties

UnHTML embarque toutes les données, géométries etcode. Vérifier la confidentialité avant partage. Entréeinvalide refusée avant écriture. Sortieexistante refusée sans--force; protéger entrées/ressources. Carte limitée à177unitésNaturalEarth.

## Utilisation et vérification

ExempleAgent: «Utilise$geo-data-atlas avec monJSONautorisé de parc et d’installationsannuelles; conserve zéros, inconnus et sources.» Vérifier deuxpays, changementannée/objet, zéros/manques, intervalle, source et appariementmêmeannée avant livraison.

Résultat:5paires/8pays. États-Unis13 200/1 580, Inde1 910/1 220, Canada0/inconnu, Japoninconnu/inconnu. Aucuneconclusioncausale/commerciale. L’exempleannuel ouvre la carteannuelle.

[Reproducible case and same-task comparison](../../references/case-guide.md)

## Évolutions et limites

Éditionpublique1.0.0-public: pas deHTMLvéhiculesR65, CSVderecherche, images/données incorporées ou vidéo d’origine. --demo échoue explicitement; --sample génère des casfictifs, sans reproduireR65. Aucune enquête, estimationdesmanques, inférencecroissance/ROI ou preuved’usage réel.

## Droits et attribution

Aucune nouvelle licence logicielle choisie. La visibilitépublique n’accorde pas de réutilisation/redistribution. LireRIGHTS.md et obtenir les autorisations requises. NaturalEarth relève séparément du domainepublic. AttributionPDBen-Auto conservée. Exemplesfictifs nouvellement rédigés.

[RIGHTS.md](../../RIGHTS.md) · [Natural Earth provenance](../../THIRD_PARTY_NOTICES.md)

[Skill entry](../../SKILL.md) · [Issues: report a redacted input and exact failing step](https://github.com/PDBen-Auto/geo-data-atlas-skill/issues)

[Product claim evidence](../../references/product-evidence.md)


## Utilisateurs et choix

This guide is for research teams that need an offline, source-aware country-level atlas. Choose it when zero, missing and same-year comparisons must remain explicit. Inputs are authorized country-level JSON with source, year and unit fields. Outputs are a reproducible offline HTML atlas and validation notes. Public samples are synthetic, original R65 assets are excluded, and redistribution rights for third-party data must be verified.


## Choix, cas et limites

Choisissez ce flux lorsque zéro, absence et comparaisons de la même année doivent rester distincts. Le cas public montre le parcours et la validation avec des données synthétiques. Les ressources originales R65 et les données tierces sans droits confirmés sont exclues.
