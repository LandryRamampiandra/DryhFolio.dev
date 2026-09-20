/* ------------------------------------------------------------------ */
/*  Store — couche "base de données" du portfolio.                     */
/*                                                                     */
/*  Cette couche est un adaptateur : aujourd'hui elle persiste dans    */
/*  localStorage (idéal pour un site statique), mais elle peut être    */
/*  remplacée par un vrai backend (Supabase, Firebase, Express + SQL)  */
/*  sans toucher au reste de l'application.                            */
/* ------------------------------------------------------------------ */

import type {
  AppData,
  Experience,
  Education,
  NewEducation,
  NewExperience,
  NewSkill,
  Skill,
  SkillIconKey,
} from './types'
import {
  projects,
  experiences as seedExperiences,
  education as seedEducation,
  skills as seedSkills,
} from '../data/profile'

/** ⚠️ Mot de passe démo de l'espace admin (à déplacer côté serveur en prod) */
export const ADMIN_PASSWORD = 'landry1101'

export const STORAGE_KEY = 'dryhfolio:data:v1'

export const SKILL_CATEGORIES = [
  'Frontend',
  'Backend',
  'Mobile & Desktop',
  'Données & DevOps',
] as const

/* ----------------------------- Utilitaires ------------------------ */

const uid = (): string =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`

/** Données initiales du portfolio (issues du CV) */
export function seedData(): AppData {
  return {
    projects,
    experiences: seedExperiences.map((e) => ({ ...e, id: uid() })),
    education: seedEducation.map((e) => ({ ...e, id: uid() })),
    skills: seedSkills.map((s) => ({
      ...s,
      id: uid(),
      items: s.items.map((item) => ({ ...item, id: uid() })),
    })),
  }
}

/** Charge les données depuis la "base" (localStorage) */
export function loadData(): AppData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as AppData
      if (
        parsed &&
        Array.isArray(parsed.projects) &&
        Array.isArray(parsed.experiences) &&
        Array.isArray(parsed.education) &&
        Array.isArray(parsed.skills)
      ) {
        return parsed
      }
    }
  } catch {
    /* données corrompues → on repart du seed */
  }
  return seedData()
}

/** Sauvegarde les données dans la "base" */
export function saveData(data: AppData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

/* ---------------------- Usines (nouveaux enregistrements) ---------- */

export function makeExperience(input: NewExperience): Experience {
  return {
    id: uid(),
    title: input.title.trim(),
    chip: 'Nouveau',
    chipKind: 'secondary',
    subtitle: input.location.trim(),
    period: input.period.trim(),
    description: input.description.trim(),
    highlights: [],
    tags: input.stacks.map((s) => s.trim()).filter(Boolean),
  }
}

export function makeEducation(input: NewEducation): Education {
  const icon =
    input.kind === 'Étude académique'
      ? 'school'
      : input.kind === 'Certification'
        ? 'verified'
        : 'workspace_premium'
  return {
    id: uid(),
    badge: 'Ajouté',
    icon,
    kind: input.kind,
    title: input.title.trim(),
    period: input.period.trim(),
    description: input.description.trim(),
    bullets: [],
    footerLeft: input.institution.trim() || 'Espace admin',
    footerRight: 'Ajouté',
  }
}

/** Ajoute une nouvelle compétence dans sa catégorie (carte) existante */
export function addSkillToSkills(skills: Skill[], input: NewSkill): Skill[] {
  const item = {
    id: uid(),
    icon: 'brackets' as SkillIconKey,
    label: input.name.trim(),
  }
  const idx = skills.findIndex((s) => s.title === input.category)
  if (idx >= 0) {
    const next = [...skills]
    next[idx] = { ...next[idx], items: [item, ...next[idx].items] }
    return next
  }
  return [
    ...skills,
    {
      id: uid(),
      icon: 'bolt',
      title: input.category,
      description: 'Compétence ajoutée via l’espace admin.',
      items: [item],
      badges: [],
    },
  ]
}

/** Supprime une compétence (quel que soit le groupe) puis masque les cartes vides */
export function removeSkillItem(skills: Skill[], itemId: string): Skill[] {
  return skills
    .map((s) =>
      s.items.some((it) => it.id === itemId)
        ? { ...s, items: s.items.filter((it) => it.id !== itemId) }
        : s,
    )
    .filter((s) => s.items.length > 0)
}