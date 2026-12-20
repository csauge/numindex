# 🌱 numindex.org

**numindex.org** est un index open-source de ressources numériques responsables (sociétés, associations, publications, podcasts, outils, livres, index). Le projet est conçu pour être un modèle de **sobriété numérique** et d'**accessibilité**, aligné sur les principes du **RGESN** et du **GR491**.

## ✨ Caractéristiques

- **Architecture Hybride (Astro) :** Mixte Statique (performance) et SSR (données temps-réel pour l'admin et les détails).
- **Filtrage & Tri Avancé :** Recherche temps-réel, filtrage par 4 grandes catégories (**Acteur, Événement, Contenu, Outil**) et tri dynamique.
- **Système de Tags Structuré :** Chaque ressource possède une sous-catégorie obligatoire et des tags qualificatifs optionnels (ex: ESS, Open Source, Débutant).
- **Favoris :** Synchronisation en temps réel et compteur global pour les utilisateurs connectés.
- **Export de Données :** Export des ressources filtrées au format **HTML (Favoris Navigateur)** pour une importation facile.
- **Flux Calendrier (ICS) :** Abonnement aux événements avec gestion des occurrences multiples.
- **Sobriété Maximale :** Images au format **AVIF** avec miniatures optimisées.
- **Relations Dynamiques :** Liens entre entités (Acteurs) et ressources (Contenus).
- **Internationalisation :** Entièrement bilingue (Français 🇫🇷 / Anglais 🇬🇧).

## 🛠 Fonctionnalités Admin & Modération

- **Administration des utilisateurs** : Consultation de la liste des inscrits (noms, emails, rôles) via une API sécurisée.
- **Dashboard SSR** : Liste des suggestions en temps réel avec indicateur de badge.
- **Workflow de Correction** : Correction des propositions avant approbation.
- **Visualisation des Différences** : Mise en évidence des champs modifiés.
- **Tags & Catégories** : Interface de sélection intelligente des tags.

## 🛠 Stack Technique

- **Frontend :** [Astro](https://astro.build/) (Hybrid mode).
- **Style :** [Tailwind CSS](https://tailwindcss.com/) + [DaisyUI](https://daisyui.com/).
- **Base de Données & Storage :** [Supabase](https://supabase.com/) (PostgreSQL) localisée à **Paris (Europe)** pour la souveraineté des données.
- **Images :** [Sharp](https://sharp.pixelplumbing.com/) pour la conversion AVIF ultra-légère.
- **Communications :** [Brevo API](https://www.brevo.com/) pour le formulaire de contact.
- **Hébergement :** [Cloudflare Pages](https://pages.cloudflare.com/) (configuré en mode Smart Routing).
- **Domaine :** Géré par [Infomaniak](https://www.infomaniak.com/) (Hébergeur éco-responsable et indépendant).

## 🏗 Architecture

- `astro.config.mjs` : `output: 'server'`, adaptateur `@astrojs/cloudflare`, i18n `fr` / `en`, sitemap.
- `src/pages/[lang]/` : pages localisées (accueil, `[category]`, `resource/`, admin, profile, propose, login/register, carte, contact, about/guide/terms). `src/pages/api/` : endpoints (contact, invite, users, parse-rss, events.ics, webhooks).
- `src/content/pages/{fr,en}/` : contenu Markdown statique (about, guide, terms).
- `src/lib` : logique métier (`services.ts`, `*-utils.ts`, `*-client.ts`, `supabase/`) et tests unitaires Vitest. Autres : `src/components`, `src/layouts`, `src/utils`, `src/styles`.
- `scripts/` : maintenance et CI (images AVIF, podcasts, stats dépôt, digests, sauvegarde/restauration, sobriété).
- `tests/` : E2E Playwright. `supabase/` : `config.toml`, `migrations/`, `seed.sql` ; `supabase_schema.sql` : schéma de référence.

## 🧹 Maintenance & Sobriété

Le projet inclut une maintenance automatisée via **GitHub Actions** (`maintenance.yml`) qui s'exécute chaque dimanche :
- **Optimisation AVIF :** Convertit et redimensionne les nouvelles images en AVIF (600px, qualité 50).
- **Nettoyage :** Supprime les images orphelines du bucket Supabase qui ne sont plus liées à une ressource.

### Scripts utiles

Liste des commandes npm (`verify-sobriety`, `optimize-images`, `cleanup-images`, etc.) : voir `AGENTS.md` § Commandes.

## 🚀 Installation & Développement

1.  **Cloner le dépôt :**
    ```bash
    git clone https://github.com/csauge/numindex.git
    cd numindex
    ```
2.  **Installer les dépendances :**
    ```bash
    npm install
    ```
3.  **Configurer l'environnement :**
    Copiez `.env.example` vers `.env`.
    ```bash
    cp .env.example .env
    ```

### 💻 Développement Local (Supabase CLI)

1.  **Lancer Supabase (Docker requis) :**
    ```bash
    npx supabase start
    ```
2.  **Appliquer le schéma et les données de test :**
    ```bash
    npx supabase db reset
    ```
3.  **Lancer le serveur de dev :**
    ```bash
    npm run dev
    ```

Accédez au dashboard local (Studio) via : [http://127.0.0.1:54323](http://127.0.0.1:54323)

## 🧪 Tests

Commandes (`test:unit`, `test:e2e`, `verify`) : voir `AGENTS.md` § Commandes.

- **Tests E2E** (local uniquement) :
  - Prérequis : Docker, `npx supabase start` puis `npx supabase db reset`, `npx playwright install chromium`.
  - `playwright.config.ts` charge `.env.test` (pas `.env`) : `PUBLIC_SUPABASE_URL`, `PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (valeurs de `npx supabase status`, instance locale) et `TEST_USER_PASSWORD`. Ne pas committer ce fichier.
  - Le serveur de test démarre seul sur le port 4322 ; le projet `setup` (`tests/auth.setup.ts`) crée la session ; 1 worker.
  - Un seul fichier : `npx playwright test tests/<fichier>.spec.ts`.

## ☁️ Previews Cloudflare Pages

- Chaque branche/PR est déployée sur `*.salvia-80b.pages.dev`.
- Variables de l'environnement **Preview** : à déclarer dans Cloudflare Pages (Settings > Variables), mêmes noms que `.env.example`. Aucune valeur dans le dépôt.
- Les previews utilisent la base Supabase de **production** : prudence sur les écritures.
- Limite connue : le login échoue en preview, les Redirect URLs Supabase (Authentication > URL Configuration) n'autorisant que `https://numindex.org/**`. Correctif possible : ajouter `https://*.salvia-80b.pages.dev/**` (wildcard à vérifier dans la doc Supabase) ou l'URL exacte de la preview.

## 🏷 Versionnage et releases

- [SemVer](https://semver.org/lang/fr/) `vMAJEUR.MINEUR.CORRECTIF`. Source de vérité : les tags Git (`package.json` n'est pas utilisé pour la version).
- À chaque PR fusionnée sur `main`, `.github/workflows/release.yml` crée le tag et la GitHub Release (notes générées, titre `vX.Y.Z - <titre de la PR>`).
- Niveau de bump choisi par Christophe via un label posé sur la PR avant fusion :
  - `major` : changement incompatible ;
  - `minor` : nouvelle fonctionnalité ;
  - `patch` (défaut si aucun label) : correction ou ajustement ;
  - `no-release` : aucune version (docs, CI, chore).
- Aucun commit de bump sur `main` : pas de modification de fichier à la fusion.
- Rattrapage manuel si le workflow échoue : `gh release create vX.Y.Z --target main --generate-notes`.

---

*Ce projet est sous licence [GNU GPL v3](LICENSE). 🌱 Pour un numérique plus conscient.*
