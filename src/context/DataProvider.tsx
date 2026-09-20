import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { DataContext, type DataContextValue } from './dataContext'
import {
  addSkillToSkills,
  loadData,
  makeEducation,
  makeExperience,
  removeSkillItem,
  saveData,
  seedData,
} from '../lib/store'
import type {
  NewEducation,
  NewExperience,
  NewSkill,
} from '../lib/types'

export default function DataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState(loadData)

  // Persist à chaque modification
  useEffect(() => {
    saveData(data)
  }, [data])

  const addExperience = useCallback(
    (input: NewExperience) =>
      setData((d) => ({
        ...d,
        experiences: [makeExperience(input), ...d.experiences],
      })),
    [],
  )

  const addEducation = useCallback(
    (input: NewEducation) =>
      setData((d) => ({
        ...d,
        education: [makeEducation(input), ...d.education],
      })),
    [],
  )

  const addSkill = useCallback(
    (input: NewSkill) =>
      setData((d) => ({ ...d, skills: addSkillToSkills(d.skills, input) })),
    [],
  )

  const removeExperience = useCallback(
    (id: string) =>
      setData((d) => ({
        ...d,
        experiences: d.experiences.filter((e) => e.id !== id),
      })),
    [],
  )

  const removeEducation = useCallback(
    (id: string) =>
      setData((d) => ({
        ...d,
        education: d.education.filter((e) => e.id !== id),
      })),
    [],
  )

  const removeSkill = useCallback(
    (id: string) =>
      setData((d) => ({ ...d, skills: removeSkillItem(d.skills, id) })),
    [],
  )

  const resetData = useCallback(() => {
    setData(seedData())
  }, [])

  const value = useMemo<DataContextValue>(
    () => ({
      data,
      addExperience,
      addEducation,
      addSkill,
      removeExperience,
      removeEducation,
      removeSkill,
      resetData,
    }),
    [
      data,
      addExperience,
      addEducation,
      addSkill,
      removeExperience,
      removeEducation,
      removeSkill,
      resetData,
    ],
  )

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}