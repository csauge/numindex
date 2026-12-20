# Règles de méthode (tous agents)
- Concision : pas de politesses ni de bavardage, réponses directes.
- Diffs ciblés : modifier par petits changements, ne pas réécrire un fichier entier sans nécessité.
- Pas de lecture globale ni de recherche à l'échelle du dépôt sans besoin avéré ; lire uniquement les fichiers concernés.
- Un sujet par PR, titre et description en français.

# Mode CLI interactif
Limites strictes applicables uniquement en session CLI interactive :
- Réponses textuelles : 200 tokens maximum.
- Ne jamais réécrire un fichier entier : fournir uniquement des micro-diffs.
- Avant de lire un gros fichier ou de lancer une recherche globale, demander une confirmation explicite.

# Commandes
- `npm run dev` : serveur de développement Astro.
- `npm run build` : build de production (inclut `postbuild` : pagefind, sitemap, routes).
- `npm run test:unit` : tests unitaires (Vitest).
- `npm run test:e2e` : tests E2E (Playwright).
- `npm run verify-sobriety` : audit des images statiques (limite 20 Ko).
- `npm run verify` : enchaîne sobriété, build, tests unitaires et E2E.
- `npx supabase start` : Supabase local (Docker requis).
- `npx supabase db reset` : réinitialise la base locale (migrations + seed).

# Environnement
- Variables requises (voir `.env.example`, copier vers `.env`) : `PUBLIC_SUPABASE_URL`, `PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `PUBLIC_SUPABASE_IMAGE_TRANSFORM`, `BREVO_API_KEY`, `CONTACT_EMAIL`, `GH_API_TOKEN`.
- Ne jamais écrire de secret en clair (code, commits, PR, discussions) ni committer `.env`.
- Agents web : lancer uniquement `npm run build` et `npm run test:unit`. Les tests E2E se lancent en local (Claude Code CLI inclus) ou en CI, jamais depuis un agent web.

# Architecture
- `astro.config.mjs` : `output: 'server'`, adaptateur `@astrojs/cloudflare`, i18n `fr` / `en`, sitemap.
- `src/pages/[lang]/` : pages localisées (index, `[category]`, `resource/`, admin, profile, propose, login/register, carte, contact, about/guide/terms). `src/pages/api/` : endpoints (contact, invite, users, parse-rss, events.ics, webhooks).
- `src/content/pages/{fr,en}/` : contenu Markdown statique (about, guide, terms).
- `src/lib` : logique métier (`services.ts`, `*-utils.ts`, `*-client.ts`, `supabase/`) et tests unitaires Vitest (`*.test.ts`, `__tests__/`). `src/components`, `src/layouts`, `src/utils`, `src/styles`.
- `scripts/` : maintenance et CI (images AVIF, podcasts, stats dépôt, digests, sauvegarde/restauration, vérification sobriété).
- `tests/` : E2E Playwright. `supabase/` : `config.toml`, `migrations/`, `seed.sql` ; `supabase_schema.sql` : schéma de référence.

# Tests E2E (local uniquement)
- Prérequis : Docker, `npx supabase start` puis `npx supabase db reset`, navigateurs Playwright (`npx playwright install chromium`).
- `playwright.config.ts` charge **`.env.test`** (et non `.env`) : y définir `PUBLIC_SUPABASE_URL`, `PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (valeurs affichées par `npx supabase status`, instance locale) et `TEST_USER_PASSWORD`. Ne jamais pointer vers la base de prod. Ne jamais committer `.env.test`.
- Le serveur de test est lancé automatiquement sur le port 4322 (`webServer`). Le projet `setup` (`tests/auth.setup.ts`) crée l'état d'authentification ; 1 worker.
- Un test isolé : `npx playwright test tests/<fichier>.spec.ts`.

# Previews Cloudflare Pages
- Chaque branche/PR est déployée en preview sur `*.numindex.pages.dev`.
- Les variables d'environnement de l'environnement **Preview** se déclarent dans Cloudflare Pages (Settings > Variables) : mêmes noms que `.env.example` (`PUBLIC_SUPABASE_URL`, `PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `PUBLIC_SUPABASE_IMAGE_TRANSFORM`, `BREVO_API_KEY`, `CONTACT_EMAIL`). Les valeurs ne figurent jamais dans le dépôt.
- Les previews utilisent actuellement la base Supabase de **production** : prudence sur toute écriture (suggestions, favoris, admin).
- Limite connue : le login ne fonctionne pas en preview, car les Redirect URLs Supabase (Authentication > URL Configuration) n'autorisent que `https://numindex.org/**`. Correctif possible : y ajouter `https://*.numindex.pages.dev/**` (wildcard à vérifier dans la doc Supabase) ou l'URL exacte de la preview. Modification à faire par Christophe dans Supabase.

# Règles Git / PR (agents)
- Jamais de push sur `main` : branche dédiée + PR. **La fusion est faite par Christophe seul** (Squash and Merge, branche supprimée ensuite) ; aucun agent ne fusionne ni n'active l'auto-merge.

# Mandats numindex.org 🌿

Ce document définit les règles essentielles et les standards d'ingénierie pour le développement de numindex.org.

## 1. Principes de Conception (Sobriété & Performance)
- **Écoconception :** Poids page léger, images AVIF (<20 Ko pour les vignettes), miniatures adaptées, pas de JS lourd (Vanilla JS privilégié), score EcoIndex ≥ C obligatoire.
- **Souveraineté des données :** Localisation des données et du stockage en UE/Paris (Supabase Paris). Choix de prestataires indépendants et éco-responsables pour le domaine (Infomaniak). Configuration Cloudflare sans stockage persistant (Smart Routing).
- **Maintenance Automatisée :** Nettoyage des images orphelines et ré-optimisation AVIF hebdomadaire via GitHub Actions.
- **SEO :** Méta-données dynamiques (Open Graph, Twitter), balises `hreflang` pour l'i18n, URLs canoniques et sitemap automatiques.
- **Accessibilité :** Conformité RGAA, HTML sémantique, aria-labels explicites, navigation au clavier.
- **Performance :** Polices système uniquement, score Lighthouse ≥ 85 obligatoire.

## 2. Standards d'Ingénierie
- **Tests :** Privilégier les tests unitaires (Vitest) qui sont plus rapides à exécuter pour valider la logique métier. Réserver les tests E2E (Playwright) à la validation des parcours utilisateurs critiques et de l'intégration globale.
- **Modération :** Un administrateur ne peut pas modérer (approuver ou rejeter) une suggestion qu'il a lui-même soumise.
- **Code :** Clean Code, modulaire, lisible, typage strict (TypeScript). Supprimer systématiquement le code mort.
- **Composants :** Taille maximale ~300 lignes. La logique complexe doit être externalisée dans `src/lib`.
- **SSR vs Static :** Utiliser le SSR pour les données dynamiques (Admin, Détails ressource, Catégories) et le statique pour le contenu fixe (About, Guide, Terms).

## 3. Structure des Données (Supabase)
- **Table `resources` :** `title`, `description`, `link`, `category`, `image_url`, `tags` (text[]), `related_ids` (UUID[]).
- **`metadata` (JSONB) :** Colonne flexible pour les attributs contextuels :
    - `address` : String (Lieu ou adresse précise).
    - `published_at` : Date ISO (Date de parution pour les publications ou dernier épisode de podcast).
    - `version_date` : Date ISO (Date de mise à jour pour les outils).
    - `rss_url` : String (URL du flux RSS pour les podcasts).
    - `last_episode_title` : String (Titre du dernier épisode récupéré via RSS).
    - `occurrences` : Array d'objets `{ start, end, timezone, address }` (Dates multiples pour les événements).
    - `online` : Boolean (Indicateur de ressource en ligne/distanciel).
- **Triggers :** Gestion automatique de `updated_at` et des compteurs de favoris.

## 4. Checklist de Livraison Finale
1.  **Qualité :** Nettoyage du code (`console.log`, commentaires inutiles), factorisation.
2.  **Sobriété/Perf :** Exécution de `npm run verify-sobriety`, vérification RGAA.
3.  **Validation :** `npm run build`, `npm run test:unit`, `npm run test:e2e`.
4.  **Documentation :** Mettre à jour `README.md`, `AGENTS.md` (anciennement `GEMINI.md`) et le schéma SQL (`supabase_schema.sql`) si nécessaire.
5.  **Git (Flux de travail PR) :** **INTERDICTION ABSOLUE** de pousser des modifications directement sur la branche `main`. Toute livraison doit suivre le processus suivant (toujours avec l'accord préalable de l'utilisateur) :
    - Créer une nouvelle branche (ex: `feature/nom-de-la-fonctionnalite` ou `fix/correction-bug`).
    - Commiter les changements et pousser la branche sur le dépôt distant.
    - Créer une Pull Request pointant vers `main` (via l'interface GitHub ou la CLI `gh pr create`).
    - **Fusionner impérativement via 'Squash and Merge'** (`gh pr merge --squash`) pour maintenir un historique `main` propre et linéaire.
    - *Bonne pratique :* Une fois la Pull Request mergée, la branche de travail doit être supprimée pour garder le dépôt propre.
