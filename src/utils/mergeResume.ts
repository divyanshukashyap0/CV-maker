import type { ResumeData, Skill, Project, Experience, Education, Certification } from '../types';

/** Normalize a string for case-insensitive dedup comparison */
const norm = (s: string) => s.toLowerCase().trim();

/** 
 * Ensures all items in an array have unique IDs relative to a base set.
 * If a collision is found, it appends a random suffix.
 */
const ensureUniqueIds = <T extends { id: string }>(base: T[], incoming: T[]): T[] => {
  const existingIds = new Set(base.map(i => i.id));
  return incoming.map(item => {
    let uniqueId = item.id;
    while (existingIds.has(uniqueId)) {
      uniqueId = `${item.id}-${Math.random().toString(36).substr(2, 5)}`;
    }
    existingIds.add(uniqueId);
    return { ...item, id: uniqueId };
  });
};

/** Merge two arrays of Skills, adding only those not already present by name */
const mergeSkills = (base: Skill[], incoming: Skill[]): Skill[] => {
  const existingNames = new Set(base.map(s => norm(s.name)));
  const filteredIncoming = incoming.filter(s => !existingNames.has(norm(s.name)));
  return [...base, ...ensureUniqueIds(base, filteredIncoming)];
};

/** Merge two arrays of Projects, deduping by normalized title */
const mergeProjects = (base: Project[], incoming: Project[]): Project[] => {
  const existingTitles = new Set(base.map(p => norm(p.title)));
  const filteredIncoming = incoming.filter(p => !existingTitles.has(norm(p.title)));
  return [...base, ...ensureUniqueIds(base, filteredIncoming)];
};

/** Merge two arrays of Experience, deduping by title+company combo */
const mergeExperience = (base: Experience[], incoming: Experience[]): Experience[] => {
  const existingKeys = new Set(base.map(e => norm(`${e.title}@${e.company}`)));
  const filteredIncoming = incoming.filter(e => !existingKeys.has(norm(`${e.title}@${e.company}`)));
  return [...base, ...ensureUniqueIds(base, filteredIncoming)];
};

/** Merge two arrays of Education, deduping by degree+institution combo */
const mergeEducation = (base: Education[], incoming: Education[]): Education[] => {
  const existingKeys = new Set(base.map(e => norm(`${e.degree}@${e.institution}`)));
  const filteredIncoming = incoming.filter(e => !existingKeys.has(norm(`${e.degree}@${e.institution}`)));
  return [...base, ...ensureUniqueIds(base, filteredIncoming)];
};

/** Merge two arrays of Certifications, deduping by name */
const mergeCertifications = (base: Certification[], incoming: Certification[]): Certification[] => {
  const existingNames = new Set(base.map(c => norm(c.name)));
  const filteredIncoming = incoming.filter(c => !existingNames.has(norm(c.name)));
  return [...base, ...ensureUniqueIds(base, filteredIncoming)];
};

/**
 * Merges `incoming` partial resume data into `base`, handling deduplication
 * for all array fields: skills, projects, experience, education, certifications.
 * 
 * - Personal details from `incoming` only fill in blank fields in `base` (no overwrite).
 * - Summary from `incoming` only used if `base.summary` is empty or is the placeholder.
 */
export const mergeResumeData = (base: ResumeData, incoming: Partial<ResumeData>): ResumeData => {
  const mergedPersonal = { ...base.personalDetails };

  // Fill in blank fields from incoming personal details — don't overwrite
  if (incoming.personalDetails) {
    (Object.keys(incoming.personalDetails) as (keyof typeof incoming.personalDetails)[]).forEach(key => {
      const incomingVal = incoming.personalDetails![key];
      if (incomingVal && !mergedPersonal[key]) {
        (mergedPersonal as any)[key] = incomingVal;
      }
    });
  }

  // Use incoming summary only if current is empty or placeholder
  const PLACEHOLDER_SUMMARY = 'Data extracted from LinkedIn PDF. Enhance using AI for better formatting.';
  const useSummary = (!base.summary || base.summary === PLACEHOLDER_SUMMARY)
    ? (incoming.summary || base.summary)
    : base.summary;

  return {
    personalDetails: mergedPersonal,
    summary: useSummary || '',
    skills:         mergeSkills(base.skills, incoming.skills || []),
    projects:       mergeProjects(base.projects, incoming.projects || []),
    experience:     mergeExperience(base.experience, incoming.experience || []),
    education:      mergeEducation(base.education, incoming.education || []),
    certifications: mergeCertifications(base.certifications, incoming.certifications || []),
  };
};
