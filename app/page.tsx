"use client"

import type React from "react"

import { useRouter } from "next/navigation"
import { useJobs } from "./context/job-context"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, FileDown, FileUp, Trash2, Eye } from "lucide-react"
import { useState } from "react"

export default function Dashboard() {
  const { jobs, deleteJob, exportToJson, importFromJson } = useJobs()
  const router = useRouter()
  const [isImporting, setIsImporting] = useState(false)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Applied":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300"
      case "Interviewing":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300"
      case "Offer":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
      case "Rejected":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300"
    }
  }

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setIsImporting(true)
      try {
        await importFromJson(file)
      } catch (error) {
        alert("Failed to import file: " + (error as Error).message)
      } finally {
        setIsImporting(false)
        e.target.value = ""
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted animate-fade-in">
      <header className="bg-card shadow-md border-b border-border sticky top-0 z-50 animate-slide-in-down">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-between items-center">
            <div className="space-y-1">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Job Application Tracker
              </h1>
              <p className="text-muted-foreground">Stay organized and track your job search journey</p>
            </div>
            <div className="flex gap-3 flex-wrap justify-end">
              <Button
                onClick={() => router.push("/add")}
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Job
              </Button>
              <Button
                onClick={exportToJson}
                variant="outline"
                className="border-border hover:bg-secondary/10 transition-all duration-300 transform hover:scale-105 bg-transparent"
              >
                <FileDown className="w-4 h-4 mr-2" />
                Export
              </Button>
              <label>
                <Button
                  variant="outline"
                  className="border-border cursor-pointer hover:bg-secondary/10 transition-all duration-300 transform hover:scale-105 bg-transparent"
                  disabled={isImporting}
                >
                  <FileUp className="w-4 h-4 mr-2" />
                  {isImporting ? "Importing..." : "Import"}
                </Button>
                <input type="file" accept=".json" onChange={handleImport} className="hidden" disabled={isImporting} />
              </label>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {jobs.length === 0 ? (
          <Card className="bg-card border-border p-16 text-center animate-scale-in shadow-lg">
            <div className="max-w-md mx-auto space-y-4">
              <div className="text-7xl animate-bounce">📋</div>
              <h2 className="text-3xl font-bold text-foreground">No Applications Yet</h2>
              <p className="text-muted-foreground text-lg">
                Start tracking your job applications by adding your first entry.
              </p>
              <Button
                onClick={() => router.push("/add")}
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 mx-auto"
              >
                Add Your First Job
              </Button>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job, index) => (
              <Card
                key={job.id}
                className="bg-card border-border hover:shadow-xl hover:border-primary/50 transition-all duration-300 transform hover:scale-105 overflow-hidden group animate-slide-in-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1 space-y-1">
                      <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                        {job.companyName}
                      </h3>
                      <p className="text-sm text-muted-foreground">{job.jobTitle}</p>
                    </div>
                    <Badge className={`${getStatusColor(job.status)} ml-2 shrink-0 font-semibold shadow-sm`}>
                      {job.status}
                    </Badge>
                  </div>

                  <div className="space-y-2 mb-4">
                    <p className="text-sm text-muted-foreground">
                      <span className="font-semibold text-foreground">Applied:</span>{" "}
                      {new Date(job.appliedDate).toLocaleDateString()}
                    </p>
                    {job.notes && (
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        <span className="font-semibold text-foreground">Notes:</span> {job.notes}
                      </p>
                    )}
                  </div>

                  <div className="flex gap-2 pt-4 border-t border-border group-hover:bg-secondary/5 -mx-6 -mb-6 px-6 py-4 transition-all duration-300">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.preventDefault()
                        router.push(`/job/${job.id}`)
                      }}
                      className="flex-1 border-border hover:bg-primary/10 hover:text-primary transition-all duration-300"
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.preventDefault()
                        if (confirm("Delete this job application?")) {
                          deleteJob(job.id)
                        }
                      }}
                      className="flex-1 border-red-200 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 dark:border-red-800 dark:text-red-400 transition-all duration-300"
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
