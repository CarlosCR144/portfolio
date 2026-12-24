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

export interface SectionHeading {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
}

export interface SiteDictionary {
  readonly meta: {
    readonly lang: string;
    readonly siteTitle: string;
    readonly titleSeparator: string;
    readonly description: string;
    readonly ogType: string;
  };
  readonly identity: {
    readonly name: string;
    readonly role: string;
    readonly tagline: string;
  };
  readonly nav: readonly NavItem[];
  readonly cta: {
    readonly downloadCv: string;
    readonly cvHref: string;
    readonly exploreProjects: string;
    readonly viewAllProjects: string;
    readonly viewAllLabs: string;
    readonly viewProject: string;
    readonly viewLab: string;
    readonly backHome: string;
    readonly backToProjects: string;
    readonly backToLab: string;
  };
  readonly contact: ContactChannels;
  readonly sections: {
    readonly hero: {
      readonly eyebrow: string;
      readonly title: string;
      readonly description: string;
    };
    readonly about: SectionHeading & {
      readonly summary: string;
      readonly fields: readonly KeyValueField[];
    };
    readonly projects: SectionHeading;
    readonly timeline: SectionHeading;
    readonly lab: SectionHeading;
    readonly contact: SectionHeading;
  };
  readonly pages: {
    readonly projects: {
      readonly title: string;
      readonly description: string;
      readonly heading: string;
      readonly intro: string;
      readonly empty: string;
    };
    readonly lab: {
      readonly title: string;
      readonly description: string;
      readonly heading: string;
      readonly intro: string;
      readonly empty: string;
    };
    readonly notFound: {
      readonly title: string;
      readonly description: string;
      readonly code: string;
      readonly heading: string;
      readonly message: string;
    };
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
      readonly library: string;
      readonly focus: string;
      readonly date: string;
    };
    readonly dateLocale: string;
    readonly presentLabel: string;
    readonly dateRangeSeparator: string;
    readonly footer: {
      readonly copyright: string;
    };
  };
  readonly labPlaceholder: LabPlaceholderCopy;
}
