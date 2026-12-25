import type {
  LabLibrary,
  ProjectCategory,
  ProjectStatus,
} from '@/lib/taxonomy';

export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export interface KeyValueField {
  readonly label: string;
  readonly value: string;
}

export interface ContactChannels {
  readonly email: string;
  readonly emailLabel: string;
  readonly githubUrl: string;
  readonly githubLabel: string;
  readonly linkedinUrl: string;
  readonly linkedinLabel: string;
}

export type TimelineNodeKind = 'academico' | 'profesional' | 'certificacion';

export interface TimelineNode {
  readonly id: string;
  readonly kind: TimelineNodeKind;
  readonly title: string;
  readonly organization: string;
  readonly start: string;
  readonly end?: string;
  readonly description: string;
}

export interface LabPlaceholderCopy {
  readonly statusLabel: string;
  readonly title: string;
  readonly message: string;
}

export interface CopyEmailCopy {
  readonly copyLabel: string;
  readonly copiedLabel: string;
  readonly errorLabel: string;
  readonly mailtoLabel: string;
}

export interface SectionHeading {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
}

export interface AstrolabeCopy {
  readonly figureCode: string;
  readonly caption: string;
  readonly coordsDefault: string;
  readonly ariaLabel: string;
  readonly cardinals: {
    readonly north: string;
    readonly east: string;
    readonly south: string;
    readonly west: string;
  };
}

export interface ProjectFiltersCopy {
  readonly ariaLabel: string;
  readonly categoryLabel: string;
  readonly techLabel: string;
  readonly allCategories: string;
  readonly allTech: string;
  readonly clearFilters: string;
  readonly countPrefix: string;
  readonly countMiddle: string;
  readonly countSuffix: string;
  readonly emptyFiltered: string;
}

export interface SiteDictionary {
  readonly meta: {
    readonly lang: string;
    readonly siteTitle: string;
    readonly titleSeparator: string;
    readonly description: string;
    readonly ogType: string;
  };
  readonly a11y: {
    readonly skipToContent: string;
    readonly mainNavAria: string;
    readonly mobileNavAria: string;
    readonly openMenuAria: string;
    readonly closeMenuAria: string;
    readonly homeAria: string;
  };
  readonly identity: {
    readonly name: string;
    readonly monogram: string;
    readonly role: string;
    readonly tagline: string;
  };
  readonly nav: readonly NavItem[];
  readonly cta: {
    readonly downloadCv: string;
    readonly downloadCvShort: string;
    readonly cvHref: string;
    readonly exploreProjects: string;
    readonly viewAllProjects: string;
    readonly viewAllLabs: string;
    readonly viewProject: string;
    readonly viewLab: string;
    readonly backHome: string;
    readonly backToProjects: string;
    readonly backToLab: string;
    readonly backToTop: string;
  };
  readonly contact: ContactChannels;
  readonly copyEmail: CopyEmailCopy;
  readonly sections: {
    readonly hero: {
      readonly eyebrow: string;
      readonly title: string;
      readonly description: string;
      readonly astrolabe: AstrolabeCopy;
    };
    readonly about: SectionHeading & {
      readonly sheetCode: string;
      readonly sheetHeading: string;
      readonly summary: string;
      readonly fields: readonly KeyValueField[];
    };
    readonly projects: SectionHeading & {
      readonly intro: string;
      readonly viewSwitcherAria: string;
      readonly mapViewLabel: string;
      readonly listViewLabel: string;
      readonly mapAriaLabel: string;
      readonly originLabel: string;
      readonly orbitPrefix: string;
      readonly activePanelHeading: string;
      readonly selectPlanetAriaPrefix: string;
    };
    readonly timeline: SectionHeading & {
      readonly intro: string;
      readonly legendAria: string;
      readonly chartCode: string;
    };
    readonly lab: SectionHeading & {
      readonly intro: string;
    };
    readonly contact: SectionHeading & {
      readonly intro: string;
      readonly sheetCode: string;
      readonly channelsHeading: string;
    };
  };
  readonly pages: {
    readonly projects: {
      readonly title: string;
      readonly description: string;
      readonly eyebrow: string;
      readonly heading: string;
      readonly intro: string;
      readonly empty: string;
      readonly filters: ProjectFiltersCopy;
    };
    readonly lab: {
      readonly title: string;
      readonly description: string;
      readonly eyebrow: string;
      readonly heading: string;
      readonly intro: string;
      readonly empty: string;
      readonly isolatedBadge: string;
    };
    readonly notFound: {
      readonly title: string;
      readonly description: string;
      readonly code: string;
      readonly coordinates: string;
      readonly heading: string;
      readonly message: string;
    };
  };
  readonly caseStudy: {
    readonly metadataHeading: string;
    readonly navigationAria: string;
    readonly prevProject: string;
    readonly nextProject: string;
  };
  readonly labels: {
    readonly status: Readonly<Record<ProjectStatus, string>>;
    readonly category: Readonly<Record<ProjectCategory, string>>;
    readonly library: Readonly<Record<LabLibrary, string>>;
    readonly timelineKind: Readonly<Record<TimelineNodeKind, string>>;
    readonly projectFields: {
      readonly code: string;
      readonly status: string;
      readonly category: string;
      readonly date: string;
      readonly stack: string;
      readonly repo: string;
      readonly demo: string;
    };
    readonly labFields: {
      readonly code: string;
      readonly experiment: string;
      readonly library: string;
      readonly focus: string;
      readonly date: string;
      readonly action: string;
    };
    readonly dateLocale: string;
    readonly presentLabel: string;
    readonly dateRangeSeparator: string;
    readonly footer: {
      readonly copyright: string;
      readonly colophon: string;
    };
  };
  readonly labPlaceholder: LabPlaceholderCopy;
}
