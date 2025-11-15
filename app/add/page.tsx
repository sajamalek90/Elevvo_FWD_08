"use client"

import type React from "react"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { useJobs, type JobStatus } from "../context/job-context"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft } from "lucide-react"

const statusOptions: JobStatus[] = ["Applied", "Interviewing", "Offer", "Rejected"]

export default function AddJobPage() {
  const router = useRouter()
  const { addJob } = useJobs()
  const [formData, setFormData] = useState({
    companyName: "",
    jobTitle: "",
    status: "Applied" as JobStatus,
    appliedDate: new Date().toISOString().split("T")[0],
    notes: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.companyName.trim() || !formData.jobTitle.trim()) {
      alert("Please fill in all required fields")
      return
    }

    setIsSubmitting(true)
    try {
      addJob(formData)
      router.push("/")
    } catch (error) {
      alert("Failed to add job: " + (error as Error).message)
    } finally {
      setIsSubmitting(false)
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
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Add Job Application
          </h1>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card className="bg-card border-border shadow-lg animate-scale-in">
          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Company Name */}
              <div className="space-y-3">
                <Label htmlFor="companyName" className="text-foreground font-semibold">
                  Company Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="companyName"
                  placeholder="e.g., Google, Microsoft, etc."
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  className="border-border bg-background/50 focus:bg-background transition-colors duration-200 focus:ring-2 focus:ring-primary/50"
                  required
                />
              </div>

              {/* Job Title */}
              <div className="space-y-3">
                <Label htmlFor="jobTitle" className="text-foreground font-semibold">
                  Job Title <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="jobTitle"
                  placeholder="e.g., Senior Software Engineer"
                  value={formData.jobTitle}
                  onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                  className="border-border bg-background/50 focus:bg-background transition-colors duration-200 focus:ring-2 focus:ring-primary/50"
                  required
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
                  className="w-full px-4 py-2.5 border border-border rounded-lg bg-background/50 focus:bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-200"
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
                  required
                />
              </div>

              {/* Notes */}
              <div className="space-y-3">
                <Label htmlFor="notes" className="text-foreground font-semibold">
                  Notes
                </Label>
                <Textarea
                  id="notes"
                  placeholder="Add any additional notes or details..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="border-border bg-background/50 focus:bg-background transition-colors duration-200 focus:ring-2 focus:ring-primary/50 resize-none"
                  rows={5}
                />
              </div>

              {/* Submit Button */}
              <div className="flex gap-3 pt-6 border-t border-border">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                  className="flex-1 border-border hover:bg-secondary/10 transition-all duration-300 transform hover:scale-105"
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Adding..." : "Add Job Application"}
                </Button>
              </div>
            </form>
          </div>
        </Card>
      </main>
    </div>
  )
}
