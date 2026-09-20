/* ------------------------------------------------------------------ */
/*  Types du domaine — partagés entre le store, le site et l'admin     */
/* ------------------------------------------------------------------ */

export interface Project {
  chip: string
  title: string
  description: string
  tags: string[]
  href?: string
}

export type SkillIconKey =
  | 'react'
  | 'brackets'
  | 'wave'
  | 'design'
  | 'node'
  | 'python'
  | 'java'
  | 'php'
  | 'phone'
  | 'monitor'
  | 'offline'
  | 'box'
  | 'db'
  | 'nosql'
  | 'server'
  | 'agile'

export interface SkillItem {
  id: string
  icon: SkillIconKey
  label: string
}

export interface Skill {
  id: string
  icon: string
  title: string
  description: string
  items: SkillItem[]
  badges: string[]
}

export interface Experience {
  id: string
  title: string
  chip: string
  chipKind?: 'secondary' | 'neutral'
  subtitle: string
  period: string
  description: string
  highlights: string[]
  tags: string[]
}

export interface Education {
  id: string
  badge: string
  icon: string
  kind: string
  title: string
  period: string
  description: string
  bullets: string[]
  footerLeft: string
  footerRight: string
}

/** Données complètes du portfolio (la "base de données") */
export interface AppData {
  projects: Project[]
  experiences: Experience[]
  education: Education[]
  skills: Skill[]
}

/* ------------------- Variantes seed (sans id auto) ----------------- */

export type ExperienceSeed = Omit<Experience, 'id'>

export type EducationSeed = Omit<Education, 'id'>

export type SkillSeed = Omit<Skill, 'id' | 'items'> & {
  items: { icon: SkillIconKey; label: string }[]
}

/* ----------------------- Types de formulaire ----------------------- */

export type SkillCategory =
  | 'Frontend'
  | 'Backend'
  | 'Mobile & Desktop'
  | 'Données & DevOps'

export interface NewExperience {
  title: string
  period: string
  location: string
  description: string
  stacks: string[]
}

export type EducationKind = 'Formation' | 'Étude académique' | 'Certification'

export interface NewEducation {
  kind: EducationKind
  title: string
  period: string
  description: string
  institution: string
}

export interface NewSkill {
  name: string
  category: SkillCategory
}