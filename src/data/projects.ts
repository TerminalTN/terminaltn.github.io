import { SITE, type Lang } from './site';

export type ProjectSlug = 'radartn' | 'fatoura-vl-4b' | 'rag-bm25-md';
export type BadgeTone = 'emerald' | 'indigo' | 'amber';

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface BenchmarkTable {
  headers: string[];
  rows: string[][];
}

export interface ProjectCTA {
  label: string;
  href: string;
  variant: 'primary' | 'secondary';
}

export interface ProjectLocale {
  title: string;
  status: string;
  terminalMeta: string;
  tagline: string;
  summary: string;
  overview: string;
  cardMetrics: ProjectMetric[];
  detailStats: ProjectMetric[];
  features: ProjectFeature[];
  benchmarks?: BenchmarkTable;
  callout?: {
    title: string;
    body: string;
  };
  quickstart?: {
    label: string;
    code: string;
  };
  roadmap: string[];
  primaryLinkLabel: string;
  ctas: ProjectCTA[];
}

export interface ProjectData {
  slug: ProjectSlug;
  badgeTone: BadgeTone;
  tags: string[];
  primaryExternalUrl: string;
  locales: Record<Lang, ProjectLocale>;
}

export const PROJECTS: ProjectData[] = [
  {
    slug: 'radartn',
    badgeTone: 'emerald',
    tags: ['Python', 'Cloudflare Pages', 'SQLite', 'Ethical Crawl'],
    primaryExternalUrl: SITE.links.radartn,
    locales: {
      fr: {
        title: 'RadarTN',
        status: 'En ligne',
        terminalMeta: 'live · 08:00 Tunis',
        tagline:
          'Veille quotidienne gratuite des Stages PFE, Stages d’été, CIVP et Jobs Junior (0–2 ans) partout en Tunisie.',
        summary:
          'RadarTN agrège chaque matin les nouvelles offres issues de 8 sources éthiques dans les 24 gouvernorats tunisiens, avec déduplication à 3 niveaux, filtres partageables et suivi local sans compte.',
        overview:
          'Les jeunes diplômés et étudiants tunisiens perdent des heures à parcourir des portails hétérogènes, pollués par des doublons ou des offres senior mal étiquetées. RadarTN automatise une collecte respectueuse de robots.txt et sans contournement anti-bot, puis publie un index statique ultra-rapide sur Cloudflare Pages.',
        cardMetrics: [
          { value: '8', label: 'sources actives' },
          { value: '24', label: 'gouvernorats + Remote' },
        ],
        detailStats: [
          { value: '8', label: 'connecteurs éthiques actifs' },
          { value: '24', label: 'gouvernorats + Remote' },
          { value: '08:00', label: 'mise à jour quotidienne (Tunis)' },
          { value: '0–2 ans', label: 'PFE, Été, CIVP & Juniors' },
        ],
        features: [
          {
            title: 'Portails nationaux & carrières directes',
            description:
              'Tanitjobs, Keejob, TunisieTravail, Mantu/Amaris, Sagemcom Tunisie, Vermeg, SmartRecruiters (Devoteam, Sopra Steria, Talan, Alten, Ubisoft, Value, Edifis Group, Everience, Smart Capital) et BambooHR (Cognira).',
          },
          {
            title: 'Collecte éthique & transparente',
            description:
              'Respect strict de `robots.txt`, temporisation polie entre requêtes et zéro contournement anti-bot ou CAPTCHA. Seules les métadonnées factuelles avec lien direct officiel sont exposées.',
          },
          {
            title: 'Déduplication & cycle de vie',
            description:
              'Déduplication à 3 niveaux (URL, identifiant source, empreinte entreprise/gouvernorat/titre), détection des offres fermées et expiration automatique.',
          },
          {
            title: 'Expérience candidat sans compte',
            description:
              'Recherche instantanée, filtres partageables dans l’URL, favoris et suivi « Postulé » stockés localement dans le navigateur (`localStorage`), thème clair/sombre.',
          },
        ],
        roadmap: [
          'Ajout de nouvelles pages carrières directes vérifiées et indexation saisonnière des PFE Books.',
          'Matcher CV / ATS prévu en V2 via Cloudflare Pages Functions (analyse temporaire en mémoire, sans stockage).',
          'Détection dédiée des offres Remote International et Étranger avec visa ouvertes depuis la Tunisie.',
        ],
        primaryLinkLabel: 'Ouvrir RadarTN',
        ctas: [
          { label: 'Ouvrir radartn.pages.dev', href: SITE.links.radartn, variant: 'primary' },
          { label: 'Chaîne YouTube TerminalTN', href: SITE.links.youtube, variant: 'secondary' },
        ],
      },
      en: {
        title: 'RadarTN',
        status: 'Live',
        terminalMeta: 'live · 08:00 Tunis',
        tagline:
          'Free daily watch for PFE internships, summer internships, CIVP, and junior roles (0–2 yrs) across Tunisia.',
        summary:
          'RadarTN collects fresh listings every morning from 8 ethical sources across all 24 Tunisian governorates, with 3-level deduplication, shareable filter URLs, and account-free local tracking.',
        overview:
          'Students and junior graduates in Tunisia waste hours jumping across fragmented job boards filled with duplicates and mislabeled senior roles. RadarTN automates a polite, robots.txt-compliant collection pipeline with zero anti-bot bypass and publishes a fast static directory on Cloudflare Pages.',
        cardMetrics: [
          { value: '8', label: 'active sources' },
          { value: '24', label: 'governorates + Remote' },
        ],
        detailStats: [
          { value: '8', label: 'active ethical connectors' },
          { value: '24', label: 'governorates + Remote' },
          { value: '08:00', label: 'daily refresh (Tunis)' },
          { value: '0–2 yrs', label: 'PFE, Summer, CIVP & Juniors' },
        ],
        features: [
          {
            title: 'National boards & direct career sites',
            description:
              'Tanitjobs, Keejob, TunisieTravail, Mantu/Amaris, Sagemcom Tunisie, Vermeg, SmartRecruiters ESNs (Devoteam, Sopra Steria, Talan, Alten, Ubisoft, Value, Edifis Group, Everience, Smart Capital), and BambooHR (Cognira).',
          },
          {
            title: 'Ethical & transparent crawling',
            description:
              'Strict `robots.txt` compliance, polite delays between requests, and zero anti-bot or CAPTCHA bypass. Only factual metadata and direct links to original postings are displayed.',
          },
          {
            title: 'Deduplication & lifecycle tracking',
            description:
              'Three-level deduplication (URL, source ID, company/governorate/title fingerprint), closed-listing detection, and automatic expiration.',
          },
          {
            title: 'Account-free candidate workflow',
            description:
              'Instant search, shareable URL filters, local Favorites and Applied tracking in `localStorage`, and dark/light theme support.',
          },
        ],
        roadmap: [
          'Additional verified direct career portals and seasonal PFE Books indexing.',
          'V2 CV / ATS matcher powered by Cloudflare Pages Functions (ephemeral in-memory analysis, zero storage).',
          'Dedicated Remote International and Visa-sponsored listings open to candidates in Tunisia.',
        ],
        primaryLinkLabel: 'Open RadarTN',
        ctas: [
          { label: 'Open radartn.pages.dev', href: SITE.links.radartn, variant: 'primary' },
          { label: 'TerminalTN YouTube', href: SITE.links.youtube, variant: 'secondary' },
        ],
      },
    },
  },
  {
    slug: 'fatoura-vl-4b',
    badgeTone: 'indigo',
    tags: ['VLM 4B', 'GGUF', 'DuckDB', 'Pydantic v2', 'Apache 2.0'],
    primaryExternalUrl: SITE.links.fatouraRepo,
    locales: {
      fr: {
        title: 'Fatoura-VL-4B',
        status: 'v0.4 · Open',
        terminalMeta: 'v0.4 · GGUF 2.6 GB',
        tagline:
          'Extraction JSON 100 % locale de factures tunisiennes en millimes exacts (TND) avec DuckDB et contrôle Modulo 23.',
        summary:
          'Un modèle vision-langage compact (4B paramètres basé sur Qwen/Qwen3.5-4B) couplé à un schéma strict Pydantic v2 (`InvoiceTN`), au contrôle fiscal tunisien (FODEC 1 %, TVA, timbre, clé Modulo 23) et à DuckDB embarqué.',
        overview:
          'Les factures tunisiennes mêlent français, arabe RTL, photos dégradées, carnets manuscrits et règles fiscales spécifiques (FODEC en cascade, droit de timbre, Matricule Fiscal Modulo 23). Fatoura-VL-4B exécute l’extraction entièrement en local via `llama-server`, sans envoyer de données financières vers des API externes.',
        cardMetrics: [
          { value: '100 %', label: 'JSON valide (aveugle)' },
          { value: '2,6 Go', label: 'Q4_K_M CPU-first' },
        ],
        detailStats: [
          { value: '100,0 %', label: 'JSON valide (86 docs CPU)' },
          { value: '84,5 %', label: 'total_ttc factures droites' },
          { value: '1,2 %', label: 'erreurs silencieuses critiques' },
          { value: '2,6 Go', label: 'poids Q4_K_M (+ 641 Mo mmproj)' },
        ],
        features: [
          {
            title: 'Schéma `InvoiceTN` & Matricule Fiscal Modulo 23',
            description:
              'Validation stricte Pydantic v2 sans recalcul caché : le modèle recopie ce qui est imprimé/écrit. Normalisation et contrôle clé Modulo 23, y compris les variantes RTL inversées.',
          },
          {
            title: 'Arithmétique fiscale en millimes exacts',
            description:
              'Zéro float : tout est traité en entiers millimes ou `Decimal("0.001")` avec cascade FODEC 1 % → TVA (0 %, 7 %, 13 %, 19 %) → droit de timbre fiscal.',
          },
          {
            title: 'Mode rapide CPU & Self-Cascade',
            description:
              'Exécution locale via `llama-server` (`Q4_K_M` CPU-first ou `Q8_0` GPU). Mode rapide sans détail `lines[]` environ 2× plus rapide, et relecture conditionnelle sur anomalie.',
          },
          {
            title: 'Stockage analytique DuckDB embarqué',
            description:
              'Base locale unique `data/invoices.duckdb` (`DECIMAL(12,3)`), clé composite `(file_hash, model_version)` et commandes CLI d’audit (`by-supplier-month`, `anomalies`, `compare-models`).',
          },
        ],
        callout: {
          title: 'Démo interactive — Bientôt disponible (Gradio / ZeroGPU)',
          body: 'Une interface web de démonstration publique gratuite (Hugging Face Spaces Gradio / ZeroGPU) est prévue prochainement pour tester Fatoura-VL-4B directement depuis le navigateur.',
        },
        benchmarks: {
          headers: ['Suite d’évaluation (v0.4)', 'JSON Valid', 'Sil. Crit. (TTC)', 'invoice_number', 'total_tva', 'total_ttc'],
          rows: [
            ['Aveugle CPU Q4_K_M (n=86)', '100,0 %', '1,2 %', '81,2 %', '—', '80,0 % (84,5 % droites)'],
            ['PME (n=43)', '100,0 %', '0,0 %', '94,7 %', '94,7 %', '84,2 %'],
            ['Opérateurs (n=7)', '100,0 %', '0,0 %', '100,0 %', '100,0 %', '100,0 %'],
          ],
        },
        quickstart: {
          label: 'bash · llama-server (CPU Q4_K_M)',
          code: `llama-server \\
  -m fatoura-vl-4b-v0.4-Q4_K_M.gguf \\
  --mmproj fatoura-vl-4b-v0.4-mmproj-f16.gguf \\
  --port 8080 \\
  --jinja \\
  --reasoning-budget 0 \\
  --chat-template-kwargs '{"enable_thinking": false}' \\
  -c 6144`,
        },
        roadmap: [
          'Déploiement d’une démo publique gratuite sur Hugging Face Spaces (Gradio / ZeroGPU).',
          'Amélioration continue de la précision sur `supplier_mf` et les factures manuscrites/pivotées.',
          'Mode compagnon web local pilotant le `llama-server` de l’utilisateur sans quitter sa machine.',
        ],
        primaryLinkLabel: 'GitHub',
        ctas: [
          { label: 'Code sur GitHub', href: SITE.links.fatouraRepo, variant: 'primary' },
          { label: 'Poids GGUF (Hugging Face)', href: SITE.links.fatouraHf, variant: 'secondary' },
        ],
      },
      en: {
        title: 'Fatoura-VL-4B',
        status: 'v0.4 · Open',
        terminalMeta: 'v0.4 · GGUF 2.6 GB',
        tagline:
          '100% local JSON extraction for Tunisian invoices in exact millimes (TND) with DuckDB and Modulo 23 checks.',
        summary:
          'A compact 4B vision-language model (fine-tuned from Qwen/Qwen3.5-4B) paired with a strict Pydantic v2 schema (`InvoiceTN`), Tunisian tax rules (1% FODEC, VAT, stamp duty, Modulo 23), and embedded DuckDB.',
        overview:
          'Tunisian invoices mix French, RTL Arabic, noisy photos, handwritten pads, and specific fiscal rules (FODEC cascade, stamp duty, Modulo 23 tax ID). Fatoura-VL-4B runs completely locally through `llama-server` so sensitive financial documents never leave your machine.',
        cardMetrics: [
          { value: '100%', label: 'valid JSON (blind)' },
          { value: '2.6 GB', label: 'Q4_K_M CPU-first' },
        ],
        detailStats: [
          { value: '100.0%', label: 'valid JSON (86 docs CPU)' },
          { value: '84.5%', label: 'total_ttc upright docs' },
          { value: '1.2%', label: 'critical silent errors' },
          { value: '2.6 GB', label: 'Q4_K_M (+ 641 MB mmproj)' },
        ],
        features: [
          {
            title: '`InvoiceTN` schema & Modulo 23 Tax ID check',
            description:
              'Strict Pydantic v2 extraction without hidden recalculations: the model transcribes what is printed or written. Includes Modulo 23 check-key validation with RTL variant normalization.',
          },
          {
            title: 'Exact millime tax arithmetic',
            description:
              'Zero floats: amounts use integer millimes or `Decimal("0.001")` covering the 1% FODEC → VAT (0%, 7%, 13%, 19%) → stamp duty cascade.',
          },
          {
            title: 'Fast CPU mode & Self-Cascade',
            description:
              'Runs locally via `llama-server` (`Q4_K_M` CPU-first or `Q8_0` GPU). Fast mode skips `lines[]` for ~2× speed on CPU, with conditional anomaly re-check.',
          },
          {
            title: 'Embedded DuckDB analytics',
            description:
              'Single local `data/invoices.duckdb` file (`DECIMAL(12,3)`), composite `(file_hash, model_version)` key, and CLI audit queries (`by-supplier-month`, `anomalies`, `compare-models`).',
          },
        ],
        callout: {
          title: 'Interactive Demo — Coming Soon (Gradio / ZeroGPU)',
          body: 'A free public web demo hosted on Hugging Face Spaces (Gradio / ZeroGPU) is planned so visitors can test Fatoura-VL-4B directly in the browser.',
        },
        benchmarks: {
          headers: ['Evaluation Suite (v0.4)', 'JSON Valid', 'Sil. Crit. (TTC)', 'invoice_number', 'total_tva', 'total_ttc'],
          rows: [
            ['Blind CPU Q4_K_M (n=86)', '100.0%', '1.2%', '81.2%', '—', '80.0% (84.5% upright)'],
            ['SMB / PME (n=43)', '100.0%', '0.0%', '94.7%', '94.7%', '84.2%'],
            ['Operators (n=7)', '100.0%', '0.0%', '100.0%', '100.0%', '100.0%'],
          ],
        },
        quickstart: {
          label: 'bash · llama-server (CPU Q4_K_M)',
          code: `llama-server \\
  -m fatoura-vl-4b-v0.4-Q4_K_M.gguf \\
  --mmproj fatoura-vl-4b-v0.4-mmproj-f16.gguf \\
  --port 8080 \\
  --jinja \\
  --reasoning-budget 0 \\
  --chat-template-kwargs '{"enable_thinking": false}' \\
  -c 6144`,
        },
        roadmap: [
          'Launch a free public demo on Hugging Face Spaces (Gradio / ZeroGPU).',
          'Keep improving `supplier_mf` accuracy and rotated/handwritten invoice robustness.',
          'Optional local web UI talking directly to the user’s own `llama-server`.',
        ],
        primaryLinkLabel: 'GitHub',
        ctas: [
          { label: 'Source on GitHub', href: SITE.links.fatouraRepo, variant: 'primary' },
          { label: 'GGUF Weights (Hugging Face)', href: SITE.links.fatouraHf, variant: 'secondary' },
        ],
      },
    },
  },
  {
    slug: 'rag-bm25-md',
    badgeTone: 'amber',
    tags: ['Python', 'DuckDB', 'Okapi BM25', 'Markdown', 'Qwen3-4B'],
    primaryExternalUrl: SITE.links.ragRepo,
    locales: {
      fr: {
        title: 'rag-bm25-md',
        status: 'Série YouTube',
        terminalMeta: 'ep.01 · 91 tables',
        tagline:
          'RAG pragmatique sur base relationnelle : documentation automatique en Markdown et recherche lexicale Okapi BM25.',
        summary:
          'Dépôt officiel de la série YouTube TerminalTN « RAG sur une Base Relationnelle » : un pipeline en 2 passes documente 91 tables/vues AdventureWorks dans DuckDB, puis sélectionne le Top-5 pertinent via BM25.',
        overview:
          'Envoyer un schéma SQL de plus de 90 tables d’un seul coup dans un LLM local dégrade la précision et sature la fenêtre de contexte. Cette baseline démontre qu’une documentation structurée en 2 passes associée au scoring lexical Okapi BM25 fournit déjà une récupération transparente, rapide et sans base vectorielle lourde.',
        cardMetrics: [
          { value: '91', label: 'tables/vues DuckDB' },
          { value: 'Top-5', label: 'sélection Okapi BM25' },
        ],
        detailStats: [
          { value: '91', label: 'tables & vues AdventureWorks' },
          { value: '2 passes', label: 'documentation SQL → Markdown' },
          { value: 'Top-5', label: 'ranking lexical Okapi BM25' },
          { value: 'Local', label: 'Qwen3-4B + DuckDB' },
        ],
        features: [
          {
            title: 'Ingestion locale DuckDB & relations',
            description:
              'Chargement des CSV AdventureWorks dans `data/adventureworks.duckdb` et extraction des clés primaires/étrangères vers `docs/relationships.yaml`.',
          },
          {
            title: 'Documentation automatique en 2 passes',
            description:
              'Passe 1 : métadonnées SQL (`DESCRIBE`, `SUMMARIZE` : types, `% null`, min/max/avg/median). Passe 2 : enrichissement sémantique Markdown par LLM local.',
          },
          {
            title: 'Récupération lexicale Okapi BM25',
            description:
              'Recherche transparente et déterministe sur les fiches Markdown pour remonter le Top-5 des tables pertinentes avant la génération de réponse.',
          },
          {
            title: 'Compagnon vidéo complet',
            description:
              'Chaque étape est expliquée pas à pas dans l’Épisode 1 sur YouTube avec Qwen3-4B servi localement.',
          },
        ],
        quickstart: {
          label: 'bash · clone',
          code: `git clone https://github.com/TerminalTN/rag-bm25-md.git
cd rag-bm25-md`,
        },
        roadmap: [
          'Comparaison de cette baseline BM25 face à la recherche hybride et aux embeddings denses dans les épisodes suivants.',
          'Possibilité d’ajouter un bac à sable BM25 interactif directement dans le navigateur sur ce QG.',
        ],
        primaryLinkLabel: 'GitHub',
        ctas: [
          { label: 'Regarder la Vidéo 1 (YouTube)', href: SITE.links.youtubeRagEp1, variant: 'primary' },
          { label: 'Code sur GitHub', href: SITE.links.ragRepo, variant: 'secondary' },
        ],
      },
      en: {
        title: 'rag-bm25-md',
        status: 'YouTube Series',
        terminalMeta: 'ep.01 · 91 tables',
        tagline:
          'Pragmatic RAG over relational databases: automated Markdown docs and Okapi BM25 lexical retrieval.',
        summary:
          'Official repository for the TerminalTN YouTube series on relational-database RAG: a 2-pass pipeline documents 91 AdventureWorks tables/views in DuckDB and retrieves the Top-5 with Okapi BM25.',
        overview:
          'Dumping a 90+ table SQL schema straight into a local LLM blows up context windows and hurts accuracy. This baseline shows how automated 2-pass Markdown documentation paired with Okapi BM25 delivers fast, inspectable retrieval before adding heavier vector infrastructure.',
        cardMetrics: [
          { value: '91', label: 'DuckDB tables/views' },
          { value: 'Top-5', label: 'Okapi BM25 ranking' },
        ],
        detailStats: [
          { value: '91', label: 'AdventureWorks tables & views' },
          { value: '2 passes', label: 'SQL → Markdown docs' },
          { value: 'Top-5', label: 'Okapi BM25 lexical ranking' },
          { value: 'Local', label: 'Qwen3-4B + DuckDB' },
        ],
        features: [
          {
            title: 'Local DuckDB ingestion & relations',
            description:
              'Loads AdventureWorks CSVs into `data/adventureworks.duckdb` and captures primary/foreign keys inside `docs/relationships.yaml`.',
          },
          {
            title: '2-pass automated documentation',
            description:
              'Pass 1 gathers SQL profiling stats (`DESCRIBE`, `SUMMARIZE`: types, null %, min/max/avg/median). Pass 2 enriches each Markdown card with a local LLM.',
          },
          {
            title: 'Transparent Okapi BM25 retrieval',
            description:
              'Deterministic lexical scoring across Markdown documentation files to pick the Top-5 most relevant tables before generation.',
          },
          {
            title: 'Video walkthrough companion',
            description:
              'Every design choice is explained step by step in Episode 1 on YouTube using local Qwen3-4B.',
          },
        ],
        quickstart: {
          label: 'bash · clone',
          code: `git clone https://github.com/TerminalTN/rag-bm25-md.git
cd rag-bm25-md`,
        },
        roadmap: [
          'Benchmark this BM25 baseline against hybrid search and dense embeddings in follow-up episodes.',
          'Potential client-side BM25 playground directly on this HQ site.',
        ],
        primaryLinkLabel: 'GitHub',
        ctas: [
          { label: 'Watch Episode 1 (YouTube)', href: SITE.links.youtubeRagEp1, variant: 'primary' },
          { label: 'Source on GitHub', href: SITE.links.ragRepo, variant: 'secondary' },
        ],
      },
    },
  },
];

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
