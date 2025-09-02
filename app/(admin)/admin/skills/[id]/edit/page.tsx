"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { skillSchema, type SkillFormData } from "@/lib/validations/skill"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

interface Skill {
  id: string
  name: string
  level: number
  category: string | null
  order: number
}

export default function EditSkillPage({ params }: { params: { id: string } }) {
  const [isLoading, setIsLoading] = useState(false)
  const [skill, setSkill] = useState<Skill | null>(null)
  const router = useRouter()
  const { toast } = useToast()

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SkillFormData>({
    resolver: zodResolver(skillSchema),
  })

  useEffect(() => {
    const fetchSkill = async () => {
      try {
        const response = await fetch(`/api/admin/skills/${params.id}`)
        if (response.ok) {
          const data = await response.json()
          setSkill(data)
          reset({
            name: data.name,
            level: data.level,
            category: data.category || "",
            order: data.order,
          })
        }
      } catch (error) {
        console.error('Error fetching skill:', error)
        toast({
          title: "Error",
          description: "Failed to fetch skill",
          variant: "destructive",
        })
      }
    }

    fetchSkill()
  }, [params.id, reset, toast])

  const onSubmit = async (data: SkillFormData) => {
    setIsLoading(true)
    try {
      const response = await fetch(`/api/admin/skills/${params.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Skill updated successfully",
        })
        router.push('/admin/skills')
      } else {
        throw new Error('Failed to update skill')
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update skill",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  if (!skill) {
    return <div>Loading...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Link href="/admin/skills">
          <Button variant="outline" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
        </Link>
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Edit Skill</h2>
          <p className="text-muted-foreground">
            Update skill details
          </p>
        </div>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Skill Details</CardTitle>
          <CardDescription>
            Update the details for this skill
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                {...register("name")}
                placeholder="e.g., TypeScript"
              />
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Input
                id="category"
                {...register("category")}
                placeholder="e.g., Programming Languages"
              />
              {errors.category && (
                <p className="text-sm text-destructive">{errors.category.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="level">Level (0-100)</Label>
              <Input
                id="level"
                type="number"
                min="0"
                max="100"
                {...register("level", { valueAsNumber: true })}
              />
              {errors.level && (
                <p className="text-sm text-destructive">{errors.level.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="order">Order</Label>
              <Input
                id="order"
                type="number"
                {...register("order", { valueAsNumber: true })}
              />
              {errors.order && (
                <p className="text-sm text-destructive">{errors.order.message}</p>
              )}
            </div>

            <div className="flex space-x-4">
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Updating..." : "Update Skill"}
              </Button>
              <Link href="/admin/skills">
                <Button variant="outline">Cancel</Button>
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
