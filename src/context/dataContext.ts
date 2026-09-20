import { createContext, useContext } from 'react'
import type {
  AppData,
  NewEducation,
  NewExperience,
  NewSkill,
} from '../lib/types'

export interface DataContextValue {
  data: AppData
  addExperience: (input: NewExperience) => void
  addEducation: (input: NewEducation) => void
  addSkill: (input: NewSkill) => void
  removeExperience: (id: string) => void
  removeEducation: (id: string) => void
  removeSkill: (id: string) => void
  resetData: () => void
}

export const DataContext = createContext<DataContextValue | null>(null)

export function useData(): DataContextValue {
  const ctx = useContext(DataContext)
  if (!ctx) {
    throw new Error('useData doit être utilisé dans un <DataProvider>')
  }
  return ctx
}