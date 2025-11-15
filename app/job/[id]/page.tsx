"use client"

import { useRouter, useParams } from "next/navigation"
import { useState, useMemo } from "react"
import { useJobs, type JobStatus } from "../../context/job-context"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Edit2, Save, X, Trash2 } from "lucide-react"

const statusOptions: JobStatus[] = ["Applied", "Interviewing", "Offer", "Rejected"]

export default function JobDetailsPage() {
  const router = useRouter()
  const params = useParams()
  const { jobs, updateJob, deleteJob } = useJobs()
  const jobId = params.id as string

  const job = useMemo(() => jobs.find((j) => j.id === jobId), [jobs, jobId])

  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState(
    job || { companyName: "", jobTitle: "", status: "Applied" as JobStatus, appliedDate: "", notes: "" },
  )
  const [isSaving, setIsSaving] = useState(false)

  if (!job) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center animate-fade-in">
        <Card className="bg-card border-border p-12 text-center max-w-md shadow-lg animate-scale-in">
          <div className="text-7xl mb-4">❌</div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Job Not Found</h2>
          <p className="text-muted-foreground mb-6">The job application you're looking for doesn't exist.</p>
          <Button
            onClick={() => router.push("/")}
            className="bg-primary hover:bg-primary/90 text-primary-foreground w-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Back to Dashboard
          </Button>
        </Card>
      </div>
    )
  }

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

  const handleSave = async () => {
    if (!formData.companyName.trim() || !formData.jobTitle.trim()) {
      alert("Please fill in all required fields")
      return
    }

    setIsSaving(true)
    try {
      updateJob(jobId, formData)
      setIsEditing(false)
    } catch (error) {
      alert("Failed to update job: " + (error as Error).message)
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this job application?")) {
      deleteJob(jobId)
      router.push("/")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted animate-fade-in">
      <header className="bg-card shadow-md border-b border-border animate-slide-in-down">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <button
            onClick={() => router.back()}
            className="flex items-center text-primary hover:text-primary/80 mb-6 transition-colors duration-300 group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back
          </button>
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Job Details
              </h1>
            </div>
            <div className="flex gap-2 flex-wrap justify-end">
              {isEditing ? (
                <>
                  <Button
                    onClick={() => {
                      setFormData(job)
                      setIsEditing(false)
                    }}
                    variant="outline"
                    className="border-border hover:bg-secondary/10 transition-all duration-300 transform hover:scale-105"
                    disabled={isSaving}
                  >
                    <X className="w-4 h-4 mr-2" />
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSave}
                    className="bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    disabled={isSaving}
                  >
                    <Save className="w-4 h-4 mr-2" />
                    {isSaving ? "Saving..." : "Save"}
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    onClick={() => setIsEditing(true)}
                    variant="outline"
                    className="border-border hover:bg-primary/10 hover:text-primary transition-all duration-300 transform hover:scale-105"
                  >
                    <Edit2 className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                  <Button
                    onClick={handleDelete}
                    className="bg-red-600 hover:bg-red-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {isEditing ? (
          <Card className="bg-card border-border shadow-lg animate-scale-in">
            <div className="p-8">
              <form className="space-y-6">
                {/* Company Name */}
                <div className="space-y-3">
                  <Label htmlFor="companyName" className="text-foreground font-semibold">
                    Company Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="companyName"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    className="border-border bg-background/50 focus:bg-background transition-colors duration-200 focus:ring-2 focus:ring-primary/50"
                    disabled={isSaving}
                  />
                </div>

                {/* Job Title */}
                <div className="space-y-3">
                  <Label htmlFor="jobTitle" className="text-foreground font-semibold">
                    Job Title <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="jobTitle"
                    value={formData.jobTitle}
                    onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                    className="border-border bg-background/50 focus:bg-background transition-colors duration-200 focus:ring-2 focus:ring-primary/50"
                    disabled={isSaving}
                  />
                </div>

                {/* Status */}
                <div className="space-y-3">
                  <Label htmlFor="status" className="text-foreground font-semibold">
                    Status <span className="text-destructive">*</span>
                  </Label>
                  <select
                    id="status"
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as JobStatus })}
                    className="w-full px-4 py-2.5 border border-border rounded-lg bg-background/50 focus:bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-200 disabled:opacity-50"
                    disabled={isSaving}
                  >
                    {statusOptions.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Applied Date */}
                <div className="space-y-3">
                  <Label htmlFor="appliedDate" className="text-foreground font-semibold">
                    Applied Date <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="appliedDate"
                    type="date"
                    value={formData.appliedDate}
                    onChange={(e) => setFormData({ ...formData, appliedDate: e.target.value })}
                    className="border-border bg-background/50 focus:bg-background transition-colors duration-200 focus:ring-2 focus:ring-primary/50"
                    disabled={isSaving}
                  />
                </div>

                {/* Notes */}
                <div className="space-y-3">
                  <Label htmlFor="notes" className="text-foreground font-semibold">
                    Notes
                  </Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="border-border bg-background/50 focus:bg-background transition-colors duration-200 focus:ring-2 focus:ring-primary/50 resize-none"
                    rows={5}
                    disabled={isSaving}
                  />
                </div>
              </form>
            </div>
          </Card>
        ) : (
          <Card className="bg-card border-border shadow-lg animate-scale-in">
            <div className="p-8">
              <div className="space-y-8">
                {/* Company & Job Title */}
                <div>
                  <p className="text-muted-foreground text-sm font-semibold uppercase tracking-wider mb-3 opacity-75">
                    Company
                  </p>
                  <h2 className="text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-6">
                    {job.companyName}
                  </h2>
                  <div className="flex items-center gap-4 flex-wrap">
                    <p className="text-xl text-foreground font-semibold">{job.jobTitle}</p>
                    <Badge className={`${getStatusColor(job.status)} font-semibold shadow-md`}>{job.status}</Badge>
                  </div>
                </div>

                <div className="border-t border-border pt-8">
                  {/* Applied Date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
                    <div>
                      <p className="text-muted-foreground text-sm font-semibold uppercase tracking-wider mb-3 opacity-75">
                        Applied Date
                      </p>
                      <p className="text-xl text-foreground font-semibold">
                        {new Date(job.appliedDate).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>

                  {/* Notes */}
                  {job.notes && (
                    <div>
                      <p className="text-muted-foreground text-sm font-semibold uppercase tracking-wider mb-3 opacity-75">
                        Notes
                      </p>
                      <p className="text-foreground whitespace-pre-wrap leading-relaxed">{job.notes}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Card>
        )}
      </main>
    </div>
  )
}
