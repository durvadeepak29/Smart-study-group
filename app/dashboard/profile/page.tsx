"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { currentUser, subjects, skillLevels } from "@/lib/mock-data"
import { toast } from "sonner"
import { Loader2, X, Plus, User, Mail, BookOpen, Clock, Award } from "lucide-react"

export default function ProfilePage() {
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: currentUser.name,
    email: currentUser.email,
    skillLevel: currentUser.skillLevel,
    bio: "I'm a passionate learner always looking to expand my knowledge and help others succeed.",
  })
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(currentUser.subjects)
  const [availability, setAvailability] = useState<string[]>(currentUser.availability)
  const [newAvailability, setNewAvailability] = useState("")

  const handleAddSubject = (subject: string) => {
    if (!selectedSubjects.includes(subject)) {
      setSelectedSubjects([...selectedSubjects, subject])
    }
  }

  const handleRemoveSubject = (subject: string) => {
    setSelectedSubjects(selectedSubjects.filter(s => s !== subject))
  }

  const handleAddAvailability = () => {
    if (newAvailability.trim() && !availability.includes(newAvailability.trim())) {
      setAvailability([...availability, newAvailability.trim()])
      setNewAvailability("")
    }
  }

  const handleRemoveAvailability = (slot: string) => {
    setAvailability(availability.filter(a => a !== slot))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))

    setIsLoading(false)
    toast.success("Profile updated successfully!")
  }

  const availableSubjectsToAdd = subjects.filter(s => !selectedSubjects.includes(s))

  return (
    <div className="min-h-screen">
      <DashboardHeader 
        title="Profile"
        description="Manage your account settings and preferences."
      />

      <div className="p-4 lg:p-8 max-w-4xl space-y-8">
        {/* Profile Header */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="relative">
                <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-bold">
                  {formData.name.split(' ').map(n => n[0]).join('')}
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full p-0"
                >
                  <User className="h-4 w-4" />
                  <span className="sr-only">Change avatar</span>
                </Button>
              </div>
              <div className="text-center sm:text-left">
                <h2 className="text-xl font-bold">{formData.name}</h2>
                <p className="text-muted-foreground">{formData.email}</p>
                <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-3">
                  <Badge variant="secondary">
                    <Award className="h-3 w-3 mr-1" />
                    {formData.skillLevel}
                  </Badge>
                  <Badge variant="outline">
                    <BookOpen className="h-3 w-3 mr-1" />
                    {selectedSubjects.length} subjects
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Basic Information
              </CardTitle>
              <CardDescription>
                Update your personal details and how others see you on the platform.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="pl-9"
                    />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  placeholder="Tell others about yourself..."
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  rows={3}
                />
                <p className="text-xs text-muted-foreground">
                  Brief description for your profile.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Subjects of Interest */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Subjects of Interest
              </CardTitle>
              <CardDescription>
                Select the subjects you want to study. This helps us find relevant groups for you.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {selectedSubjects.map((subject) => (
                  <Badge 
                    key={subject} 
                    variant="secondary"
                    className="pl-3 pr-1 py-1.5 gap-1"
                  >
                    {subject}
                    <button
                      type="button"
                      onClick={() => handleRemoveSubject(subject)}
                      className="ml-1 rounded-full p-0.5 hover:bg-muted-foreground/20"
                    >
                      <X className="h-3 w-3" />
                      <span className="sr-only">Remove {subject}</span>
                    </button>
                  </Badge>
                ))}
              </div>
              {availableSubjectsToAdd.length > 0 && (
                <Select onValueChange={handleAddSubject}>
                  <SelectTrigger className="w-full sm:w-[250px]">
                    <SelectValue placeholder="Add a subject..." />
                  </SelectTrigger>
                  <SelectContent>
                    {availableSubjectsToAdd.map((subject) => (
                      <SelectItem key={subject} value={subject}>
                        {subject}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </CardContent>
          </Card>

          {/* Skill Level */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                Skill Level
              </CardTitle>
              <CardDescription>
                Your general skill level helps match you with appropriate study groups.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Select
                value={formData.skillLevel}
                onValueChange={(value) => setFormData({ ...formData, skillLevel: value as typeof currentUser.skillLevel })}
              >
                <SelectTrigger className="w-full sm:w-[250px]">
                  <SelectValue placeholder="Select your skill level" />
                </SelectTrigger>
                <SelectContent>
                  {skillLevels.map((level) => (
                    <SelectItem key={level} value={level}>
                      {level}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Availability */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Availability
              </CardTitle>
              <CardDescription>
                Let others know when you&apos;re available for study sessions.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {availability.map((slot) => (
                  <Badge 
                    key={slot} 
                    variant="outline"
                    className="pl-3 pr-1 py-1.5 gap-1"
                  >
                    {slot}
                    <button
                      type="button"
                      onClick={() => handleRemoveAvailability(slot)}
                      className="ml-1 rounded-full p-0.5 hover:bg-muted-foreground/20"
                    >
                      <X className="h-3 w-3" />
                      <span className="sr-only">Remove {slot}</span>
                    </button>
                  </Badge>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  placeholder="e.g., Monday 6PM-9PM"
                  value={newAvailability}
                  onChange={(e) => setNewAvailability(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      handleAddAvailability()
                    }
                  }}
                  className="flex-1"
                />
                <Button type="button" variant="outline" onClick={handleAddAvailability}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add
                </Button>
              </div>
            </CardContent>
          </Card>

          <Separator />

          {/* Save Button */}
          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline">
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                "Save Changes"
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
