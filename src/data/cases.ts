// The seven case studies, in the order the homepage presents them.
// The closing block on each case reads this list to find the next one.
export interface CaseRef {
  slug: string;
  title: string;
}

export const cases: CaseRef[] = [
  { slug: 'auxin-design-system', title: 'A design system for a multi-product platform' },
  { slug: 'course-code', title: 'An AI-native consumer product' },
  { slug: 'branch-repositioning', title: 'Repositioning a company through web and product narrative' },
  { slug: 'linear-migration', title: 'Migrating an engineering org from Jira to Linear' },
  { slug: 'pdlc-redesign', title: 'Redesigning the product development lifecycle' },
  { slug: 'px-org-strategy', title: 'From design function to product experience organization' },
  { slug: 'inner-circle', title: 'Building a customer signal engine' },
];

export function nextCase(slug: string): CaseRef {
  const i = cases.findIndex((c) => c.slug === slug);
  return cases[(i + 1) % cases.length];
}
