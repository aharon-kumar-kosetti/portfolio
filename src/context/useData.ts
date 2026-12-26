import { createContext, useContext } from "react"
type DataContextType = {
  profile: any
  projects: any[]
  experience: any[]
  skills: any
  nav: any[]
  marqueeItems: string[]
  loading: boolean
  refreshData: () => Promise<void>
}

export const DataContext = createContext<DataContextType | undefined>(undefined)

export const useData = () => {
  const context = useContext(DataContext)
  if (context === undefined) {
    throw new Error("useData must be used within a DataProvider")
  }
  return context
}
