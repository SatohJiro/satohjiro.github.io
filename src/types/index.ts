export type Language = "en" | "vi";

export type Localized<T = string> = { en: T; vi: T };

export interface Experience {
  id: string;
  company: string;
  location: Localized;
  title: Localized;
  /** "YYYY-MM", inclusive. */
  start: string;
  end: string;
  dates: Localized;
  /** What the work was about, shown on the career bar. */
  domain: Localized;
  summary: Localized;
  /** `caseStudy` is the id of the case study that tells the full story. */
  projects: { name: string; caseStudy?: string; points: Localized<string[]>; technologies: string[] }[];
}

export interface DiagramNode {
  name: Localized | string;
  /** True for parts Anh worked on, false for systems they connect to. */
  mine: boolean;
}

export interface DiagramLayer {
  label: Localized;
  nodes: DiagramNode[];
  /** How this layer talks to the next one; omit for layers that stand alone. */
  link?: Localized;
}

export interface CaseStudy {
  id: string;
  name: string;
  company: string;
  title: Localized;
  role: Localized;
  period: string;
  context: Localized;
  points: Localized<string[]>;
  result?: Localized;
  layers: DiagramLayer[];
  href?: string;
}

export interface OtherProject {
  id: string;
  name: Localized;
  origin: Localized;
  year: string;
  description: Localized;
  technologies: string[];
  href?: string;
}

export interface StackGroup {
  id: string;
  label: Localized;
  rows: { name: string; projects: string[] }[];
}

export interface Award {
  id: string;
  title: Localized;
  organization: Localized;
  year: string;
  description: Localized;
}

export interface TelemetryEvent {
  id: string;
  type: "page_view" | "section_view" | "click" | "download_cv" | "theme_change" | "lang_change" | "terminal_command";
  target?: string;
  timestamp: number;
  metadata?: Record<string, string | number | boolean>;
}
