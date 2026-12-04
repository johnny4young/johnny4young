import type { Project } from '~/data/projects';
import { fill, type Locale, localizePath, t } from '~/lib/i18n';

/** The text of a project's main button, matching where primaryUrl() sends it. */
export function visitLabel(project: Project, locale: Locale): string {
  const copy = t(locale).common;
  if (!project.site) return copy.sourceGh;
  return project.site.kind === 'docs' ? copy.docs : fill(copy.visit, { site: project.site.label });
}

/** A project's card on the projects page. */
export function cardHref(project: Project, locale: Locale): string {
  return localizePath(locale, `/projects#${project.id}`);
}

export function shotAlt(project: Project, locale: Locale): string {
  return fill(t(locale).common.shotAlt, { name: project.name });
}
