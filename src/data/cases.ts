// The seven case studies, in the order the homepage presents them.
// The closing block on each case reads this list to find the next one.
export interface CaseRef {
  slug: string;
  title: string;
  // A case that is a product with a name of its own. The homepage gives it
  // a section under that name, so the browser tab uses it too.
  name?: string;
}

export const cases: CaseRef[] = [
  { slug: 'px-org-strategy', title: 'From design function to product experience organization' },
  { slug: 'auxin-design-system', title: 'A design system for a multi-product platform' },
  { slug: 'branch-repositioning', title: 'Repositioning a company through web and product narrative' },
  { slug: 'linear-migration', title: 'Migrating an engineering org from Jira to Linear' },
  { slug: 'pdlc-redesign', title: 'Redesigning the product development lifecycle' },
  { slug: 'inner-circle', title: 'Building a customer signal engine' },
  { slug: 'course-code', title: 'An AI-native consumer product', name: 'Course Code' },
];

// One string per case: the browser tab, the homepage card, the page
// heading and "Next case" all read it from here. An unknown slug stops
// the build rather than shipping a page with the wrong name.
export function caseBySlug(slug: string): CaseRef {
  const found = cases.find((c) => c.slug === slug);
  if (!found) throw new Error(`No case with the slug "${slug}" in src/data/cases.ts`);
  return found;
}

// The text for the browser tab, bookmarks and shared links.
export function tabTitle(c: CaseRef): string {
  return `${c.name ?? c.title} · Mollie Cox`;
}

export function nextCase(slug: string): CaseRef {
  const i = cases.indexOf(caseBySlug(slug));
  return cases[(i + 1) % cases.length];
}
