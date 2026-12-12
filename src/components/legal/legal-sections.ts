import type {LegalSection} from "./legal-page";

export interface LegalSectionMessages {
  readonly heading: string;
  readonly paragraphs: Readonly<Record<string, string>>;
}

export type LegalSectionsCatalog = Readonly<Record<string, LegalSectionMessages>>;

export function toLegalSections(catalog: LegalSectionsCatalog): LegalSection[] {
  return Object.values(catalog).map(({heading, paragraphs}) => ({
    heading,
    paragraphs: Object.values(paragraphs)
  }));
}
