import type { Lang } from './site';

export interface Pillar {
  index: string;
  title: string;
  description: string;
}

export interface Translation {
  metaTitle: string;
  metaDescription: string;
  nav: {
    projects: string;
    approach: string;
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
  approach: {
    kicker: string;
    title: string;
    description: string;
    pillars: Pillar[];
  };
  youtube: {
    kicker: string;
    title: string;
    description: string;
    watchChannel: string;
    watchEpisode: string;
    episodeBadge: string;
    episodeTitle: string;
    episodeMeta: string;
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
    benchmarksNote: string;
    quickstartTitle: string;
    roadmapTitle: string;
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
      'QG officiel de TerminalTN : RadarTN (veille Stages PFE, CIVP & Juniors en Tunisie), Fatoura-VL-4B (extraction locale de factures tunisiennes) et série YouTube RAG / LLM.',
    nav: {
      projects: 'Projets',
      approach: 'Approche',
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
    approach: {
      kicker: 'Principes',
      title: 'Comment TerminalTN construit',
      description:
        'Peu de promesses marketing, beaucoup de mesure : des systèmes sobres, auditables et reproductibles sur du matériel courant.',
      pillars: [
        {
          index: '01',
          title: 'IA locale & frugale',
          description:
            'Modèles compacts quantifiés (GGUF `Q4_K_M` / `Q8_0`), DuckDB embarqué et pipelines statiques sans dépendance inutile à des API coûteuses.',
        },
        {
          index: '02',
          title: 'Précision métier',
          description:
            'Arithmétique exacte en millimes (`DECIMAL(12,3)`), contrôle Modulo 23 du Matricule Fiscal et déduplication rigoureuse des offres d’emploi.',
        },
        {
          index: '03',
          title: 'Open-source & pédagogie',
          description:
            'Code public reproductible, benchmarks honnêtes en aveugle et explications d’architecture détaillées en vidéo sur YouTube.',
        },
      ],
    },
    youtube: {
      kicker: 'Contenu technique',
      title: 'Série & vidéos sur YouTube',
      description:
        'Des deep dives orientés production : RAG sur schémas SQL massifs, LLM locaux, évaluation d’agents et architectures propres.',
      watchChannel: 'Voir @TerminalTN',
      watchEpisode: 'Regarder la vidéo',
      episodeBadge: 'ÉPISODE 01 · DUCKDB + OKAPI BM25',
      episodeTitle: 'RAG sur Base Relationnelle : Documentation Automatique & BM25',
      episodeMeta: '91 tables AdventureWorks · Qwen3-4B local · Code sur GitHub',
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
      benchmarksNote: 'Chiffres issus des évaluations publiées dans le dépôt GitHub `TerminalTN/fatoura-vl-4b`.',
      quickstartTitle: 'Démarrage rapide',
      roadmapTitle: 'Pistes & suites prévues',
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
      'Official hub for TerminalTN: RadarTN (daily internship, CIVP & junior job watch in Tunisia), Fatoura-VL-4B (local Tunisian invoice extraction), and YouTube RAG/LLM engineering series.',
    nav: {
      projects: 'Projects',
      approach: 'Approach',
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
    approach: {
      kicker: 'Principles',
      title: 'How TerminalTN builds',
      description:
        'Less hype, more measurement: lean, auditable systems that reproduce reliably on everyday hardware.',
      pillars: [
        {
          index: '01',
          title: 'Local-first & lean AI',
          description:
            'Compact quantized models (GGUF `Q4_K_M` / `Q8_0`), embedded DuckDB, and static pipelines without unnecessary external APIs.',
        },
        {
          index: '02',
          title: 'Domain precision',
          description:
            'Exact millime arithmetic (`DECIMAL(12,3)`), Tunisian Tax ID Modulo 23 checks, and rigorous multi-level job deduplication.',
        },
        {
          index: '03',
          title: 'Open engineering',
          description:
            'Reproducible open-source repositories, honest blind benchmarks, and architecture walkthroughs published on YouTube.',
        },
      ],
    },
    youtube: {
      kicker: 'Technical content',
      title: 'Series & videos on YouTube',
      description:
        'Production-minded deep dives on relational-database RAG, local LLMs, evaluation loops, and clean engineering.',
      watchChannel: 'Visit @TerminalTN',
      watchEpisode: 'Watch episode',
      episodeBadge: 'EPISODE 01 · DUCKDB + OKAPI BM25',
      episodeTitle: 'RAG on a Relational Database: Auto-Documentation & BM25',
      episodeMeta: '91 AdventureWorks tables · Local Qwen3-4B · Code on GitHub',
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
      benchmarksNote: 'Metrics reported from the evaluations published in `TerminalTN/fatoura-vl-4b`.',
      quickstartTitle: 'Quickstart',
      roadmapTitle: 'Next steps & roadmap',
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
