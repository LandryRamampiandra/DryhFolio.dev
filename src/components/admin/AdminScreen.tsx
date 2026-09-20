import { useState, type ReactNode } from 'react'
import { Icon } from '../icons'
import { useData } from '../../context/dataContext'
import { SKILL_CATEGORIES } from '../../lib/store'
import type {
  EducationKind,
  SkillCategory,
} from '../../lib/types'

/* ------------------------- Petits composants UI -------------------- */

const inputCls =
  'w-full bg-surface-container border border-white/10 rounded-lg px-3 py-2 text-sm text-on-background placeholder:text-on-surface-variant/50 focus:outline-none focus:border-secondary/50 transition-colors'

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="block text-xs font-code text-on-surface-variant mb-1">
        {label}
      </span>
      {children}
    </label>
  )
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return (
    <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
      <Icon name="error" className="text-xs" filled={false} />
      {message}
    </p>
  )
}

function Card({ title, icon, children }: { title: string; icon: string; children: ReactNode }) {
  return (
    <div className="glass-panel rounded-xl border border-white/10 p-4 space-y-3">
      <h3 className="font-headline text-sm text-on-background flex items-center gap-2">
        <Icon name={icon} className="text-secondary" />
        {title}
      </h3>
      {children}
    </div>
  )
}

function DeleteButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className="shrink-0 w-7 h-7 rounded-md bg-surface-container hover:bg-red-500/20 text-on-surface-variant hover:text-red-400 flex items-center justify-center transition-colors border border-white/5"
    >
      <Icon name="delete" className="text-sm" filled={false} />
    </button>
  )
}

function SuccessFlash({ visible }: { visible: boolean }) {
  if (!visible) return null
  return (
    <p className="flex items-center gap-2 text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-3 py-2">
      <Icon name="check_circle" className="text-sm" /> Ajouté avec succès !
    </p>
  )
}

function useFormState<T extends Record<string, string>>(
  initial: T,
  validate: (form: T) => Record<string, string>,
) {
  const [form, setForm] = useState<T>(initial)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [flash, setFlash] = useState(false)

  const set = (key: keyof T, value: string) => {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: '' }))
  }

  const reset = () => {
    setForm(initial)
    setErrors({})
  }

  const flashOk = () => {
    setFlash(true)
    window.setTimeout(() => setFlash(false), 2500)
  }

  /** Valide le formulaire courant et renvoie true si tout est bon */
  const check = (): boolean => {
    const errs = validate(form)
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  return { form, errors, flash, set, reset, flashOk, check }
}

interface TextAreaProps {
  value: string
  onChange: (v: string) => void
  placeholder?: string
  rows?: number
}

function TextArea({ value, onChange, placeholder, rows = 3 }: TextAreaProps) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className={`${inputCls} resize-none`}
    />
  )
}

/* --------------------------- Onglet Expérience ---------------------- */

function ExperienceTab() {
  const { data, addExperience, removeExperience } = useData()
  const { form, errors, flash, set, reset, flashOk, check } = useFormState(
    { title: '', period: '', location: '', description: '', stacks: '' },
    (f) => {
      const errs: Record<string, string> = {}
      if (!f.title.trim()) errs.title = 'Le titre est requis.'
      if (!f.period.trim()) errs.period = 'La date / période est requise.'
      if (!f.location.trim()) errs.location = 'La localisation est requise.'
      if (!f.description.trim()) errs.description = 'La description est requise.'
      if (!f.stacks.trim()) errs.stacks = 'Au moins une stack est requise.'
      return errs
    },
  )

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!check()) return
    addExperience({
      ...form,
      stacks: form.stacks.split(',').map((s) => s.trim()).filter(Boolean),
    })
    reset()
    flashOk()
  }

  return (
    <div className="space-y-4">
      <Card title="Ajouter une expérience professionnelle" icon="work">
        <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Field label="Titre du projet *">
            <input
              value={form.title}
              onChange={(e) => set('title', e.target.value)}
              placeholder="Ex : Développeur CRM vétérinaire"
              className={inputCls}
            />
            <FieldError message={errors.title} />
          </Field>
          <Field label="Date / Période *">
            <input
              value={form.period}
              onChange={(e) => set('period', e.target.value)}
              placeholder="Ex : Mars 2026 — Juin 2026"
              className={inputCls}
            />
            <FieldError message={errors.period} />
          </Field>
          <Field label="Lieu (où tu as fait le projet) *">
            <input
              value={form.location}
              onChange={(e) => set('location', e.target.value)}
              placeholder="Ex : Antananarivo, Ankadivato"
              className={inputCls}
            />
            <FieldError message={errors.location} />
          </Field>
          <Field label="Stacks utilisées * (séparées par des virgules)">
            <input
              value={form.stacks}
              onChange={(e) => set('stacks', e.target.value)}
              placeholder="Ex : React, Node.js, PostgreSQL"
              className={inputCls}
            />
            <FieldError message={errors.stacks} />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Description du projet *">
              <TextArea
                value={form.description}
                onChange={(v) => set('description', v)}
                placeholder="Décris le projet, le contexte et tes réalisations…"
              />
              <FieldError message={errors.description} />
            </Field>
          </div>
          <div className="sm:col-span-2 flex items-center justify-between gap-3">
            <SuccessFlash visible={flash} />
            <button
              type="submit"
              className="ml-auto bg-gradient-btn text-on-secondary px-5 py-2 rounded-lg font-headline text-label-caps hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              <Icon name="add" className="text-base" /> Ajouter
            </button>
          </div>
        </form>
      </Card>

      <Card
        title={`Expériences existantes (${data.experiences.length})`}
        icon="list"
      >
        <ul className="space-y-2">
          {data.experiences.map((exp) => (
            <li
              key={exp.id}
              className="flex items-start justify-between gap-3 bg-surface-container/60 border border-white/5 rounded-lg px-3 py-2"
            >
              <div className="min-w-0">
                <p className="text-sm text-on-background font-headline truncate">
                  {exp.title}
                </p>
                <p className="text-xs text-on-surface-variant font-code truncate">
                  {exp.period} • {exp.subtitle}
                </p>
              </div>
              <DeleteButton
                label={`Supprimer ${exp.title}`}
                onClick={() => removeExperience(exp.id)}
              />
            </li>
          ))}
          {data.experiences.length === 0 && (
            <li className="text-xs text-on-surface-variant italic">
              Aucune expérience. Ajoutez-en une ci-dessus.
            </li>
          )}
        </ul>
      </Card>
    </div>
  )
}

/* --------------------------- Onglet Éducation ----------------------- */

function EducationTab() {
  const { data, addEducation, removeEducation } = useData()
  const { form, errors, flash, set, reset, flashOk, check } = useFormState(
    { kind: 'Formation', title: '', period: '', description: '', institution: '' },
    (f) => {
      const errs: Record<string, string> = {}
      if (!f.title.trim()) errs.title = "L'intitulé est requis."
      if (!f.period.trim()) errs.period = 'La date est requise.'
      if (!f.description.trim()) errs.description = 'La description est requise.'
      return errs
    },
  )

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!check()) return
    addEducation({
      kind: form.kind as EducationKind,
      title: form.title,
      period: form.period,
      description: form.description,
      institution: form.institution,
    })
    reset()
    flashOk()
  }

  return (
    <div className="space-y-4">
      <Card title="Ajouter une formation / étude académique" icon="school">
        <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Field label="Type *">
            <select
              value={form.kind}
              onChange={(e) => set('kind', e.target.value)}
              className={inputCls}
            >
              <option>Formation</option>
              <option>Étude académique</option>
              <option>Certification</option>
            </select>
          </Field>
          <Field label="Date *">
            <input
              value={form.period}
              onChange={(e) => set('period', e.target.value)}
              placeholder="Ex : Septembre 2025 — Présent"
              className={inputCls}
            />
            <FieldError message={errors.period} />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Intitulé / sujet *">
              <input
                value={form.title}
                onChange={(e) => set('title', e.target.value)}
                placeholder="Ex : Master en Data Science"
                className={inputCls}
              />
              <FieldError message={errors.title} />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field label="Description du sujet *">
              <TextArea
                value={form.description}
                onChange={(v) => set('description', v)}
                placeholder="Décris la formation ou le cursus et ses enseignements…"
              />
              <FieldError message={errors.description} />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field label="Établissement (optionnel)">
              <input
                value={form.institution}
                onChange={(e) => set('institution', e.target.value)}
                placeholder="Ex : ISPM, CFT, IT-Club…"
                className={inputCls}
              />
            </Field>
          </div>
          <div className="sm:col-span-2 flex items-center justify-between gap-3">
            <SuccessFlash visible={flash} />
            <button
              type="submit"
              className="ml-auto bg-gradient-btn text-on-secondary px-5 py-2 rounded-lg font-headline text-label-caps hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              <Icon name="add" className="text-base" /> Ajouter
            </button>
          </div>
        </form>
      </Card>

      <Card
        title={`Formations & études (${
          data.education.length
        })`}
        icon="list"
      >
        <ul className="space-y-2">
          {data.education.map((edu) => (
            <li
              key={edu.id}
              className="flex items-start justify-between gap-3 bg-surface-container/60 border border-white/5 rounded-lg px-3 py-2"
            >
              <div className="min-w-0">
                <p className="text-sm text-on-background font-headline truncate">
                  {edu.title}
                </p>
                <p className="text-xs text-on-surface-variant font-code truncate">
                  {edu.kind} • {edu.period}
                </p>
              </div>
              <DeleteButton
                label={`Supprimer ${edu.title}`}
                onClick={() => removeEducation(edu.id)}
              />
            </li>
          ))}
          {data.education.length === 0 && (
            <li className="text-xs text-on-surface-variant italic">
              Aucune formation. Ajoutez-en une ci-dessus.
            </li>
          )}
        </ul>
      </Card>
    </div>
  )
}

/* --------------------------- Onglet Compétences --------------------- */

function SkillTab() {
  const { data, addSkill, removeSkill } = useData()
  const { form, errors, flash, set, reset, flashOk, check } = useFormState(
    { name: '', category: 'Frontend' as SkillCategory },
    (f) => {
      const errs: Record<string, string> = {}
      if (!f.name.trim()) errs.name = 'Le nom de la compétence est requis.'
      return errs
    },
  )

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!check()) return
    addSkill({ name: form.name, category: form.category as SkillCategory })
    reset()
    flashOk()
  }

  const allSkills = data.skills.flatMap((s) =>
    s.items.map((item) => ({ id: item.id, label: item.label, category: s.title })),
  )

  return (
    <div className="space-y-4">
      <Card title="Ajouter une compétence" icon="bolt">
        <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Field label="Nom de la compétence *">
            <input
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              placeholder="Ex : GraphQL"
              className={inputCls}
            />
            <FieldError message={errors.name} />
          </Field>
          <Field label="Catégorie * (front / back…)">
            <select
              value={form.category}
              onChange={(e) => set('category', e.target.value)}
              className={inputCls}
            >
              {SKILL_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </Field>
          <div className="sm:col-span-2 flex items-center justify-between gap-3">
            <SuccessFlash visible={flash} />
            <button
              type="submit"
              className="ml-auto bg-gradient-btn text-on-secondary px-5 py-2 rounded-lg font-headline text-label-caps hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              <Icon name="add" className="text-base" /> Ajouter
            </button>
          </div>
        </form>
      </Card>

      <Card title={`Compétences existantes (${allSkills.length})`} icon="list">
        <ul className="space-y-2">
          {allSkills.map((skill) => (
            <li
              key={skill.id}
              className="flex items-start justify-between gap-3 bg-surface-container/60 border border-white/5 rounded-lg px-3 py-2"
            >
              <div className="min-w-0">
                <p className="text-sm text-on-background font-headline truncate">
                  {skill.label}
                </p>
                <p className="text-xs text-on-surface-variant font-code truncate">
                  {skill.category}
                </p>
              </div>
              <DeleteButton
                label={`Supprimer ${skill.label}`}
                onClick={() => removeSkill(skill.id)}
              />
            </li>
          ))}
          {allSkills.length === 0 && (
            <li className="text-xs text-on-surface-variant italic">
              Aucune compétence. Ajoutez-en une ci-dessus.
            </li>
          )}
        </ul>
      </Card>
    </div>
  )
}

/* --------------------------- Panneau Admin -------------------------- */

type Tab = 'experiences' | 'education' | 'skills'

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: 'experiences', label: 'Expériences', icon: 'work' },
  { id: 'education', label: 'Éducation', icon: 'school' },
  { id: 'skills', label: 'Compétences', icon: 'bolt' },
]

interface AdminScreenProps {
  onLogout: () => void
}

export default function AdminScreen({ onLogout }: AdminScreenProps) {
  const [tab, setTab] = useState<Tab>('experiences')

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex gap-2 flex-wrap">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 rounded-lg font-headline text-label-caps flex items-center gap-1.5 transition-colors border ${
                tab === t.id
                  ? 'bg-secondary-container/40 text-secondary border-secondary/30'
                  : 'bg-surface-container text-on-surface-variant border-white/10 hover:text-on-surface'
              }`}
            >
              <Icon name={t.icon} className="text-sm" filled={tab === t.id} />
              {t.label}
            </button>
          ))}
        </div>
        <button
          onClick={onLogout}
          className="flex items-center gap-1.5 text-xs text-on-surface-variant hover:text-red-400 transition-colors font-code"
        >
          <Icon name="logout" className="text-sm" filled={false} /> Déconnexion
        </button>
      </div>

      {tab === 'experiences' && <ExperienceTab />}
      {tab === 'education' && <EducationTab />}
      {tab === 'skills' && <SkillTab />}
    </div>
  )
}