"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

export type JobStatus = "Applied" | "Interviewing" | "Offer" | "Rejected"

export interface JobApplication {
  id: string
  companyName: string
  jobTitle: string
  status: JobStatus
  appliedDate: string
  notes: string
}

interface JobContextType {
  jobs: JobApplication[]
  addJob: (job: Omit<JobApplication, "id">) => void
  updateJob: (id: string, job: Partial<JobApplication>) => void
  deleteJob: (id: string) => void
  exportToJson: () => void
  importFromJson: (file: File) => Promise<void>
}

const JobContext = createContext<JobContextType | undefined>(undefined)

export function JobProvider({ children }: { children: React.ReactNode }) {
  const [jobs, setJobs] = useState<JobApplication[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("job_applications")
    if (saved) {
      try {
        setJobs(JSON.parse(saved))
      } catch (error) {
        console.error("Failed to load jobs:", error)
      }
    }
    setIsLoaded(true)
  }, [])

  // Save to localStorage whenever jobs change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("job_applications", JSON.stringify(jobs))
    }
  }, [jobs, isLoaded])

  const addJob = (job: Omit<JobApplication, "id">) => {
    const newJob: JobApplication = {
      ...job,
      id: Date.now().toString(),
    }
    setJobs([...jobs, newJob])
  }

  const updateJob = (id: string, updates: Partial<JobApplication>) => {
    setJobs(jobs.map((job) => (job.id === id ? { ...job, ...updates } : job)))
  }

  const deleteJob = (id: string) => {
    setJobs(jobs.filter((job) => job.id !== id))
  }

  const exportToJson = () => {
    const dataStr = JSON.stringify(jobs, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `job-applications-${new Date().toISOString().split("T")[0]}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const importFromJson = async (file: File) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const imported = JSON.parse(e.target?.result as string)
          if (Array.isArray(imported)) {
            setJobs(imported)
            resolve()
          } else {
            reject(new Error("Invalid file format"))
          }
        } catch (error) {
          reject(error)
        }
      }
      reader.onerror = () => reject(reader.error)
      reader.readAsText(file)
    })
  }

  return (
    <JobContext.Provider value={{ jobs, addJob, updateJob, deleteJob, exportToJson, importFromJson }}>
      {children}
    </JobContext.Provider>
  )
}

export function useJobs() {
  const context = useContext(JobContext)
  if (!context) {
    throw new Error("useJobs must be used within JobProvider")
  }
  return context
}
