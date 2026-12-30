import type { Lang } from './site';

export interface FocusItem {
  index: string;
  title: string;
  description: string;
}

export interface VideoEntry {
  badge: string;
  title: string;
  description: string;
  meta: string;
  youtubeUrl: string;
  secondaryLabel: string;
  secondaryHref: string;
  secondaryExternal: boolean;
}

export interface Translation {
  metaTitle: string;
  metaDescription: string;
  nav: {
    projects: string;
    focus: string;
    youtube: string;
    about: string;
    toggleTheme: string;
    menu: string;
  };
  hero: {
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    titleSuffix: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    terminalCmd: string;
    terminalFooterLeft: string;
    terminalFooterRight: string;
  };
  products: {
    kicker: string;
    title: string;
    description: string;
    detailsLabel: string;
  };
  focus: {
    kicker: string;
    title: string;
    description: string;
    items: FocusItem[];
  };
  youtube: {
    kicker: string;
    title: string;
    description: string;
    watchChannel: string;
    watchVideo: string;
    videos: VideoEntry[];
  };
  about: {
    kicker: string;
    title: string;
    description: string;
    cards: {
      label: string;
      handle: string;
      hrefKey: 'github' | 'youtube' | 'fatouraHf' | 'linkedin';
    }[];
  };
  detail: {
    backHome: string;
    overviewTitle: string;
    featuresTitle: string;
    benchmarksTitle: string;
    viewFullImage: string;
    quickstartTitle: string;
    changelogTitle: string;
    otherTitle: string;
    copy: string;
    copied: string;
  };
  footer: {
    tagline: string;
    copyright: string;
  };
}

export const I18N: Record<Lang, Translation> = {
  fr: {
    metaTitle: 'TerminalTN — IA locale, ingénierie appliquée & outils open-source',
    metaDescription:
      'QG officiel de TerminalTN : RadarTN (veille Stages PFE, CIVP & Juniors en Tunisie), Fatoura-VL-4B (extraction locale de factures tunisiennes) et vidéos techniques YouTube.',
    nav: {
      projects: 'Projets',
      focus: 'Domaines',
      youtube: 'YouTube',
      about: 'À propos',
      toggleTheme: 'Changer de thème',
      menu: 'Ouvrir le menu',
    },
    hero: {
      eyebrow: 'TerminalTN · Tunis · Open-Source',
      titlePrefix: 'Des outils ',
      titleHighlight: 'd’IA locale',
      titleSuffix: ' et d’ingénierie conçus pour le réel.',
      lead: 'Le QG officiel de TerminalTN par Amine Brini : produits gratuits pour l’écosystème tunisien, modèles vision-langage compacts exécutables en local et retours d’ingénierie sur YouTube.',
      ctaPrimary: 'Explorer les projets',
      ctaSecondary: 'Chaîne YouTube',
      terminalCmd: 'status --products',
      terminalFooterLeft: '3 projets actifs',
      terminalFooterRight: 'local-first · zero-bloat',
    },
    products: {
      kicker: 'Écosystème',
      title: 'Produits & projets phares',
      description:
        'Chaque projet répond à un besoin concret : accès aux opportunités junior en Tunisie, extraction comptable souveraine en TND et architecture RAG pragmatique.',
      detailsLabel: 'Voir la fiche',
    },
    focus: {
      kicker: 'Domaines',
      title: 'Ce que propose TerminalTN',
      description:
        'Des projets indépendants entre outils pratiques, intelligence artificielle appliquée et partage technique.',
      items: [
        {
          index: '01',
          title: 'Outils pratiques',
          description:
            'Des applications web et utilitaires gratuits conçus pour être simples, rapides et directement exploitables au quotidien.',
        },
        {
          index: '02',
          title: 'IA appliquée',
          description:
            'Des projets concrets autour des modèles, des agents et de la donnée, testés sur des cas réels.',
        },
        {
          index: '03',
          title: 'Vidéos & partage',
          description:
            'Des tutoriels techniques, notebooks et dépôts open-source pour documenter les architectures et retours d’expérience.',
        },
      ],
    },
    youtube: {
      kicker: 'Contenu technique',
      title: 'Vidéos & notebooks',
      description:
        'Des formats concrets orientés production : agents fiables en Python, RAG sur bases relationnelles et LLM locaux.',
      watchChannel: 'Voir @TerminalTN',
      watchVideo: 'Regarder sur YouTube',
      videos: [
        {
          badge: 'AGENT HARNESS · PYTHON · COLAB',
          title: 'Agent Harness en Python : Rendre un LLM fiable à 100 %',
          description:
            'Les 5 couches d’un Agent Harness (État, Outils, Vérification 100 % code, Garde-fous, Orchestration) appliquées au couffin et aux recettes tunisiennes de la semaine.',
          meta: 'Budget 38 TND/sem · 5 couches · Notebook Google Colab',
          youtubeUrl: 'https://youtu.be/Jcv5jXjKvq0',
          secondaryLabel: 'Ouvrir dans Colab',
          secondaryHref:
            'https://colab.research.google.com/github/TerminalTN/terminaltn.github.io/blob/main/public/notebooks/harness_couffin_de_la_semaine.ipynb',
          secondaryExternal: true,
        },
        {
          badge: 'RAG SQL · DUCKDB + OKAPI BM25',
          title: 'RAG sur Base Relationnelle : Documentation Automatique & BM25',
          description:
            'Documentation automatique en 2 passes de 91 tables AdventureWorks en Markdown, puis sélection Top-5 via Okapi BM25 avant génération locale.',
          meta: '91 tables · Qwen3-4B local · Code sur GitHub',
          youtubeUrl: 'https://youtu.be/FlMJh3KRops',
          secondaryLabel: 'Voir la fiche',
          secondaryHref: '/projects/rag-bm25-md/',
          secondaryExternal: false,
        },
      ],
    },
    about: {
      kicker: 'À propos',
      title: 'Conçu par Amine Brini',
      description:
        'Retrouvez le code source, les poids GGUF, les vidéos techniques et les échanges professionnels autour de TerminalTN.',
      cards: [
        { label: 'GitHub', handle: 'github.com/TerminalTN', hrefKey: 'github' },
        { label: 'YouTube', handle: '@TerminalTN', hrefKey: 'youtube' },
        { label: 'Hugging Face', handle: 'ABrini/fatoura-vl-4b-v0.4', hrefKey: 'fatouraHf' },
        { label: 'LinkedIn', handle: 'in/amine-brini', hrefKey: 'linkedin' },
      ],
    },
    detail: {
      backHome: 'Retour au QG',
      overviewTitle: 'Le problème & la réponse',
      featuresTitle: 'Architecture & capacités clés',
      benchmarksTitle: 'Résultats mesurés',
      viewFullImage: 'Ouvrir en taille réelle',
      quickstartTitle: 'Démarrage rapide',
      changelogTitle: 'Changelog',
      otherTitle: 'Autres projets TerminalTN',
      copy: 'Copier',
      copied: 'Copié',
    },
    footer: {
      tagline: 'IA locale · Ingénierie appliquée · Open-source en Tunisie',
      copyright: '© 2026 TerminalTN — Amine Brini',
    },
  },
  en: {
    metaTitle: 'TerminalTN — Local AI, Applied Engineering & Open-Source Tools',
    metaDescription:
      'Official hub for TerminalTN: RadarTN (daily internship, CIVP & junior job watch in Tunisia), Fatoura-VL-4B (local Tunisian invoice extraction), and YouTube engineering videos.',
    nav: {
      projects: 'Projects',
      focus: 'Focus',
      youtube: 'YouTube',
      about: 'About',
      toggleTheme: 'Toggle theme',
      menu: 'Toggle menu',
    },
    hero: {
      eyebrow: 'TerminalTN · Tunis · Open-Source',
      titlePrefix: 'Pragmatic ',
      titleHighlight: 'local-first AI',
      titleSuffix: ' and engineering built for real use.',
      lead: 'The official TerminalTN hub by Amine Brini: free tools for the Tunisian tech ecosystem, compact vision-language models that run locally, and hands-on YouTube engineering deep dives.',
      ctaPrimary: 'Explore projects',
      ctaSecondary: 'YouTube Channel',
      terminalCmd: 'status --products',
      terminalFooterLeft: '3 active projects',
      terminalFooterRight: 'local-first · zero-bloat',
    },
    products: {
      kicker: 'Ecosystem',
      title: 'Flagship products & projects',
      description:
        'Each project solves a real problem: surfacing junior opportunities in Tunisia, private invoice extraction in TND, and grounded RAG pipelines.',
      detailsLabel: 'Read details',
    },
    focus: {
      kicker: 'Focus',
      title: 'What TerminalTN builds',
      description:
        'Independent work spanning practical tools, applied AI engineering, and open technical content.',
      items: [
        {
          index: '01',
          title: 'Practical tools',
          description:
            'Free web apps and utilities designed to stay fast, focused, and useful right away.',
        },
        {
          index: '02',
          title: 'Applied AI',
          description:
            'Hands-on projects around models, agents, and data pipelines validated on real-world scenarios.',
        },
        {
          index: '03',
          title: 'Videos & sharing',
          description:
            'Technical walkthroughs, notebooks, and open-source repositories sharing architectures and lessons learned.',
        },
      ],
    },
    youtube: {
      kicker: 'Technical content',
      title: 'Videos & notebooks',
      description:
        'Production-minded walkthroughs covering reliable Python agent harnesses, relational-database RAG, and local LLMs.',
      watchChannel: 'Visit @TerminalTN',
      watchVideo: 'Watch on YouTube',
      videos: [
        {
          badge: 'AGENT HARNESS · PYTHON · COLAB',
          title: 'Agent Harness in Python: Making an LLM 100% Reliable',
          description:
            'The 5 layers of an Agent Harness (State, Tools, 100% code Verification, Guardrails, Orchestration) applied to a weekly Tunisian grocery basket and recipes.',
          meta: '38 TND/week budget · 5 layers · Google Colab notebook',
          youtubeUrl: 'https://youtu.be/Jcv5jXjKvq0',
          secondaryLabel: 'Open in Colab',
          secondaryHref:
            'https://colab.research.google.com/github/TerminalTN/terminaltn.github.io/blob/main/public/notebooks/harness_couffin_de_la_semaine.ipynb',
          secondaryExternal: true,
        },
        {
          badge: 'SQL RAG · DUCKDB + OKAPI BM25',
          title: 'RAG on a Relational Database: Auto-Documentation & BM25',
          description:
            'Automated 2-pass Markdown documentation of 91 AdventureWorks tables, followed by Okapi BM25 Top-5 retrieval for a local LLM.',
          meta: '91 tables · Local Qwen3-4B · Code on GitHub',
          youtubeUrl: 'https://youtu.be/FlMJh3KRops',
          secondaryLabel: 'Read details',
          secondaryHref: '/en/projects/rag-bm25-md/',
          secondaryExternal: false,
        },
      ],
    },
    about: {
      kicker: 'About',
      title: 'Built by Amine Brini',
      description:
        'Explore source repositories, GGUF model weights, technical videos, and professional updates from TerminalTN.',
      cards: [
        { label: 'GitHub', handle: 'github.com/TerminalTN', hrefKey: 'github' },
        { label: 'YouTube', handle: '@TerminalTN', hrefKey: 'youtube' },
        { label: 'Hugging Face', handle: 'ABrini/fatoura-vl-4b-v0.4', hrefKey: 'fatouraHf' },
        { label: 'LinkedIn', handle: 'in/amine-brini', hrefKey: 'linkedin' },
      ],
    },
    detail: {
      backHome: 'Back to HQ',
      overviewTitle: 'Problem & approach',
      featuresTitle: 'Architecture & core capabilities',
      benchmarksTitle: 'Measured benchmarks',
      viewFullImage: 'Open full resolution',
      quickstartTitle: 'Quickstart',
      changelogTitle: 'Changelog',
      otherTitle: 'Other TerminalTN projects',
      copy: 'Copy',
      copied: 'Copied',
    },
    footer: {
      tagline: 'Local AI · Applied Engineering · Open-source in Tunisia',
      copyright: '© 2026 TerminalTN — Amine Brini',
    },
  },
};
