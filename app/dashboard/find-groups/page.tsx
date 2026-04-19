"use client"

import { useState, useEffect } from "react"
import { DashboardHeader } from "@/components/dashboard/header"
import { GroupCard } from "@/components/dashboard/group-card"
import { SkeletonCard } from "@/components/dashboard/skeleton-card"
import { EmptyState } from "@/components/dashboard/empty-state"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { studyGroups, subjects, skillLevels, currentUser } from "@/lib/mock-data"
import { Search, SlidersHorizontal, X } from "lucide-react"

export default function FindGroupsPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSubject, setSelectedSubject] = useState<string>("all")
  const [selectedSkillLevel, setSelectedSkillLevel] = useState<string>("all")
  const [selectedLocation, setSelectedLocation] = useState("")
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  // Filter out groups user is already a member of
  const availableGroups = studyGroups.filter(
    group => !group.members.some(member => member.id === currentUser.id)
  )

  const filteredGroups = availableGroups.filter((group) => {
    const matchesSearch = 
      group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      group.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      group.description.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesSubject = selectedSubject === "all" || group.subject === selectedSubject
    const matchesSkillLevel = selectedSkillLevel === "all" || group.skillLevel === selectedSkillLevel
    const matchesLocation = !selectedLocation || 
      group.location.toLowerCase().includes(selectedLocation.toLowerCase())

    return matchesSearch && matchesSubject && matchesSkillLevel && matchesLocation
  })

  const clearFilters = () => {
    setSearchQuery("")
    setSelectedSubject("all")
    setSelectedSkillLevel("all")
    setSelectedLocation("")
  }

  const hasActiveFilters = 
    searchQuery || 
    selectedSubject !== "all" || 
    selectedSkillLevel !== "all" || 
    selectedLocation

  return (
    <div className="min-h-screen">
      <DashboardHeader 
        title="Find Groups"
        description="Discover study groups that match your interests and skill level."
      />

      <div className="p-4 lg:p-8 space-y-6">
        {/* Search and Filters */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search groups by name, subject, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="sm:w-auto"
            >
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              Filters
              {hasActiveFilters && (
                <span className="ml-2 h-2 w-2 rounded-full bg-primary" />
              )}
            </Button>
          </div>

          {/* Expandable Filters */}
          {showFilters && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 p-4 rounded-lg border border-border bg-muted/30">
              <div className="space-y-2">
                <Label>Subject</Label>
                <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                  <SelectTrigger>
                    <SelectValue placeholder="All subjects" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All subjects</SelectItem>
                    {subjects.map((subject) => (
                      <SelectItem key={subject} value={subject}>
                        {subject}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Skill Level</Label>
                <Select value={selectedSkillLevel} onValueChange={setSelectedSkillLevel}>
                  <SelectTrigger>
                    <SelectValue placeholder="All levels" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All levels</SelectItem>
                    {skillLevels.map((level) => (
                      <SelectItem key={level} value={level}>
                        {level}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Location</Label>
                <Input
                  placeholder="Enter location..."
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                />
              </div>

              <div className="flex items-end">
                <Button
                  variant="ghost"
                  onClick={clearFilters}
                  disabled={!hasActiveFilters}
                  className="w-full"
                >
                  <X className="h-4 w-4 mr-2" />
                  Clear Filters
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        {!isLoading && (
          <p className="text-sm text-muted-foreground">
            Showing {filteredGroups.length} group{filteredGroups.length !== 1 ? 's' : ''}
            {hasActiveFilters && ' matching your filters'}
          </p>
        )}

        {/* Groups Grid */}
        {isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : filteredGroups.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGroups.map((group) => (
              <GroupCard key={group.id} group={group} showJoinButton />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Search}
            title="No groups found"
            description="We couldn't find any groups matching your criteria. Try adjusting your filters or create your own group!"
            actionLabel="Create a Group"
            actionHref="/dashboard/create-group"
          />
        )}
      </div>
    </div>
  )
}
