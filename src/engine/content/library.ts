import libraryData from '../../content/generated/library.json';
import searchIndexData from '../../content/generated/search-index.json';
import type { BookManifest, LibraryData, ModuleRecord, SearchEntry, TocNode } from './types';

export const library = libraryData as unknown as LibraryData;
export const books: BookManifest[] = library.books;
export const modules: ModuleRecord[] = library.modules;
export const searchIndex: SearchEntry[] = searchIndexData as unknown as SearchEntry[];

export const bookById = new Map(books.map((b) => [b.id, b]));
export const moduleKey = (bookId: string, chapterId: string) => `${bookId}/${chapterId}`;
export const moduleByKey = new Map(modules.map((m) => [moduleKey(m.bookId, m.id), m]));

export function getBook(bookId: string | undefined): BookManifest | undefined {
  return bookId ? bookById.get(bookId) : undefined;
}

export function getModule(bookId: string | undefined, chapterId: string | undefined): ModuleRecord | undefined {
  if (!bookId || !chapterId) return undefined;
  return moduleByKey.get(moduleKey(bookId, chapterId));
}

export function getModulesForBook(bookId: string | undefined): ModuleRecord[] {
  if (!bookId) return [];
  return modules.filter((m) => m.bookId === bookId);
}

export function getPrimaryModule(bookId: string | undefined): ModuleRecord | undefined {
  return getModulesForBook(bookId)[0];
}

export function getAdjacentModules(bookId: string, chapterId: string): { prev?: ModuleRecord; next?: ModuleRecord } {
  const list = getModulesForBook(bookId);
  const idx = list.findIndex((m) => m.id === chapterId);
  return { prev: idx > 0 ? list[idx - 1] : undefined, next: idx >= 0 && idx < list.length - 1 ? list[idx + 1] : undefined };
}

export function getNextUnreadModule(bookId: string, chapterId: string): ModuleRecord | undefined {
  return getAdjacentModules(bookId, chapterId).next;
}

export function flattenToc(nodes: TocNode[]): TocNode[] {
  const out: TocNode[] = [];
  const visit = (items: TocNode[]) => {
    for (const n of items) {
      out.push(n);
      if (n.children?.length) visit(n.children);
    }
  };
  visit(nodes);
  return out;
}

export function findTocNode(bookId: string, nodeId: string): TocNode | undefined {
  const book = getBook(bookId);
  if (!book) return undefined;
  return flattenToc(book.toc).find((n) => n.id === nodeId);
}

export function tocPath(book: BookManifest, nodeId: string): { chapter?: TocNode; node?: TocNode; trail: TocNode[] } {
  const trail: TocNode[] = [];
  const visit = (nodes: TocNode[], ancestors: TocNode[]): TocNode | undefined => {
    for (const n of nodes) {
      const nextTrail = [...ancestors, n];
      if (n.id === nodeId) {
        trail.push(...nextTrail);
        return n;
      }
      if (n.children?.length) {
        const found = visit(n.children, nextTrail);
        if (found) return found;
      }
    }
    return undefined;
  };
  const node = visit(book.toc, []);
  return { node, chapter: trail[0], trail };
}

export function getLectures() {
  return modules.filter((m) => m.narration);
}

type MdxModule = { default: React.ComponentType<Record<string, unknown>> };
const mdxLoaders = import.meta.glob('/src/content/books/*/chapters/*.mdx') as Record<string, () => Promise<MdxModule>>;

export function hasChapterMdx(bookId: string, chapterId: string): boolean {
  return Boolean(mdxLoaders[`/src/content/books/${bookId}/chapters/${chapterId}.mdx`]);
}

export function loadChapterComponent(bookId: string, chapterId: string): Promise<MdxModule> {
  const key = `/src/content/books/${bookId}/chapters/${chapterId}.mdx`;
  const loader = mdxLoaders[key];
  if (!loader) return Promise.reject(new Error(`No content module found for ${bookId}/${chapterId}`));
  return loader();
}

export const GROUP_ORDER = ['Physics', 'Computation', 'Mathematics & Philosophy', 'Philosophy', 'Professional Reading'];

export function booksByGroup(): { group: string; books: BookManifest[] }[] {
  const map = new Map<string, BookManifest[]>();
  for (const b of books) {
    if (!map.has(b.group)) map.set(b.group, []);
    map.get(b.group)!.push(b);
  }
  return [...map.entries()]
    .sort((a, b) => {
      const ia = GROUP_ORDER.indexOf(a[0]);
      const ib = GROUP_ORDER.indexOf(b[0]);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    })
    .map(([group, list]) => ({ group, books: list }));
}
