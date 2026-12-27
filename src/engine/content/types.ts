export type ReadingMode = 'intuition' | 'rigor' | 'research' | 'complete';

export type ChapterStatus =
  | 'not-started'
  | 'drafted'
  | 'implemented'
  | 'mathematically-reviewed'
  | 'browser-tested'
  | 'complete';

export interface TocNode {
  id: string;
  number: string | null;
  title: string;
  page: number | null;
  depth: number;
  children: TocNode[];
  moduleId?: string;
}

export interface BookManifest {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  author: string;
  edition: string;
  year: number;
  group: string;
  category: string;
  description: string;
  source: {
    file?: string;
    dir?: string;
    pages?: number;
    actualPages?: number;
    url?: string;
    alternateFile?: string;
    [k: string]: unknown;
  };
  concepts: string[];
  status: string;
  implementedModules: string[];
  stats: {
    pages: number | null;
    topLevelUnits: number;
    totalNodes: number;
    sectionNodes: number;
    leafNodes: number;
  };
  coverageStats?: {
    coveredNodes: number;
    coveredTopLevel: number;
  };
  toc: TocNode[];
}

export interface ConceptRef {
  id: string;
  label: string;
  description: string;
}

export interface DefinitionItem {
  term: string;
  symbol?: string;
  meaning: string;
}

export interface KeyEquation {
  label: string;
  latex: string;
  note?: string;
}

export interface Prerequisite {
  label: string;
  bookId?: string;
  chapterId?: string | null;
}

export interface ChapterCoverage {
  chapters: string[];
  sections: string[];
}

export interface ChapterMeta {
  id: string;
  bookId: string;
  title: string;
  subtitle: string;
  chapterLabel: string;
  pageRefs: string;
  estimatedMinutes: number;
  difficulty: string;
  coverage?: ChapterCoverage;
  coverageRefs?: string[];
  prerequisites: Prerequisite[];
  concepts: ConceptRef[];
  objectives: string[];
  definitions: DefinitionItem[];
  keyEquations: KeyEquation[];
  researchConnections: string[];
  widgets: string[];
  narrationId?: string;
  status: ChapterStatus;
}

export interface NarrationSegment {
  id: string;
  title: string;
  track: 'opening' | 'intuition' | 'rigor' | 'example' | 'misconception' | 'research' | 'recall' | 'synthesis' | 'revision';
  text: string;
  concepts?: string[];
  equation?: string;
  widget?: string;
  recall?: { question: string; answer: string };
  controls?: {
    why?: string;
    proof?: string;
    example?: string;
    notation?: string;
    ai?: string;
    prerequisites?: string;
  };
}

export interface NarrationLecture {
  lectureId: string;
  bookId: string;
  chapterId: string;
  title: string;
  description?: string;
  voice?: string;
  voiceSettings?: { lengthScale?: number; noiseScale?: number; noiseW?: number };
  segments: NarrationSegment[];
}

export interface AudioTimestamps {
  lectureId: string;
  bookId: string;
  chapterId: string;
  provider?: string;
  voice?: string;
  duration: number;
  generatedAt?: string;
  segments: {
    id: string;
    start: number;
    end: number;
    duration: number;
    hash?: string;
    audio?: string;
  }[];
}

export interface AudioStatus {
  available: boolean;
  provider?: string;
  duration?: number;
  timestamps?: AudioTimestamps;
  mp3Url?: string;
}

export interface ModuleRecord extends ChapterMeta {
  bookId: string;
  coveredNodeIds: string[];
  narration?: {
    lectureId: string;
    segments: number;
    words: number;
    estimatedMinutes: number;
    tracks: string[];
    hasScript: boolean;
  };
  audio?: AudioStatus;
}

export interface LibraryData {
  generatedAt: string;
  books: BookManifest[];
  modules: ModuleRecord[];
}

export interface SearchEntry {
  id: string;
  kind: 'content' | 'toc';
  bookId: string;
  chapterId?: string;
  title: string;
  bookTitle: string;
  heading: string;
  text: string;
  path: string;
}

export interface ConceptNode {
  id: string;
  label: string;
  domain: 'mathematics' | 'physics' | 'computation' | 'philosophy';
  description: string;
  prerequisites: string[];
  related?: string[];
  bookId?: string;
  chapterId?: string;
  sectionId?: string;
  stage?: 'implemented' | 'catalogued';
}
