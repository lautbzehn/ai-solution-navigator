import raw from './architect-skills.json'

/* The skills in Anthropic's Claude Certified Architect, Professional exam guide,
   and the activities where each one is put to work. Anthropic has not reviewed
   or endorsed this mapping. */

export interface ArchitectSkill {
  name: string
  activities: string[]
  /** Why a skill has no activity: it isn't part of delivering one solution. */
  outOfScope?: string
}
export interface SkillDomain {
  id: number
  name: string
  skills: ArchitectSkill[]
}

export const SKILL_DOMAINS = raw.domains as SkillDomain[]
export const SKILL_GUIDE_URL = raw.url
export const ALL_SKILLS = SKILL_DOMAINS.flatMap((d) => d.skills)

/** The skills one activity puts to work, with their domain. Empty for activities a team added itself. */
export const skillsFor = (templateId?: string): { name: string; domain: string }[] =>
  templateId ? SKILL_DOMAINS.flatMap((d) => d.skills.filter((s) => s.activities.includes(templateId)).map((s) => ({ name: s.name, domain: d.name }))) : []
