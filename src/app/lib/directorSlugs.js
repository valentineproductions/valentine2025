const ALIASES = {
  'cooper-gun-davis': 'cooper-gunn-davis',
  'ethan-mcclean': 'ethan-mclean',
};

const GROUPS = [
  ['cooper-gunn-davis', 'cooper-gun-davis'],
  ['ethan-mclean', 'ethan-mcclean'],
];

export function canonicalDirectorSlug(slug) {
  if (!slug) return slug;
  return ALIASES[slug] || slug;
}

export function directorSlugCandidates(slug) {
  const group = GROUPS.find((items) => items.includes(slug));
  return group ? [...group] : [slug].filter(Boolean);
}

export function sameDirectorSlug(a, b) {
  return canonicalDirectorSlug(a) === canonicalDirectorSlug(b);
}

export function directorPath(slug, projectSlug) {
  const base = `/directors/${canonicalDirectorSlug(slug)}`;
  if (!projectSlug) return base;
  return `${base}/${projectSlug}`;
}
