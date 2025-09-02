"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Edit, Trash2, CalendarDays } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface Education {
  id: string
  institution: string
  degree: string
  startDate: string
  endDate: string | null
  description: string | null
  logoUrl: string | null
  order: number
  createdAt: string
  updatedAt: string
}

export default function EducationPage() {
  const [education, setEducation] = useState<Education[]>([])
  const [loading, setLoading] = useState(true)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const { toast } = useToast()

  const fetchEducation = async () => {
    try {
      const response = await fetch('/api/admin/education')
      if (response.ok) {
        const data = await response.json()
        setEducation(data)
      }
    } catch (error) {
      console.error('Error fetching education:', error)
      toast({
        title: "Error",
        description: "Failed to fetch education",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/admin/education/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setEducation(education.filter(edu => edu.id !== id))
        toast({
          title: "Success",
          description: "Education deleted successfully",
        })
      } else {
        throw new Error('Failed to delete')
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete education",
        variant: "destructive",
      })
    } finally {
      setDeleteId(null)
    }
  }

  useEffect(() => {
    fetchEducation()
  }, [])

  if (loading) {
    return <div>Loading education...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Education</h2>
          <p className="text-muted-foreground">
            Manage your educational background
          </p>
        </div>
        <Link href="/admin/education/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Education
          </Button>
        </Link>
      </div>

      <div className="space-y-4">
        {education.map((edu) => (
          <Card key={edu.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-xl">{edu.degree}</CardTitle>
                  <CardDescription className="text-lg font-medium text-blue-600 dark:text-blue-400">
                    {edu.institution}
                  </CardDescription>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <CalendarDays className="h-4 w-4" />
                    <span>
                      {new Date(edu.startDate).getFullYear()} - {
                        edu.endDate 
                          ? new Date(edu.endDate).getFullYear()
                          : 'Present'
                      }
                    </span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Link href={`/admin/education/${edu.id}/edit`}>
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setDeleteId(edu.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            {edu.description && (
              <CardContent>
                <p className="text-gray-600 dark:text-gray-300">{edu.description}</p>
              </CardContent>
            )}
          </Card>
        ))}
      </div>

      {education.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Plus className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No education entries yet</h3>
            <p className="text-muted-foreground text-center mb-4">
              Get started by adding your educational background
            </p>
            <Link href="/admin/education/new">
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Education
              </Button>
            </Link>
          </CardContent>
        </Card>
      )}

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Education</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this education entry? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteId(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => deleteId && handleDelete(deleteId)}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
