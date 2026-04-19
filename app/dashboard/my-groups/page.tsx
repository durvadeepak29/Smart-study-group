"use client"

import { useState, useEffect } from "react"
import { DashboardHeader } from "@/components/dashboard/header"
import { GroupCard } from "@/components/dashboard/group-card"
import { SkeletonCard } from "@/components/dashboard/skeleton-card"
import { EmptyState } from "@/components/dashboard/empty-state"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { getUserGroups, currentUser, studyGroups } from "@/lib/mock-data"
import { Users, PlusCircle } from "lucide-react"
import Link from "next/link"

export default function MyGroupsPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [userGroups, setUserGroups] = useState(getUserGroups(currentUser.id))

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  // Groups created by the user
  const createdGroups = studyGroups.filter(group => group.createdBy === currentUser.id)
  
  // Groups the user has joined (but not created)
  const joinedGroups = userGroups.filter(group => group.createdBy !== currentUser.id)

  const handleLeaveGroup = (groupId: string) => {
    setUserGroups(prev => prev.filter(g => g.id !== groupId))
  }

  return (
    <div className="min-h-screen">
      <DashboardHeader 
        title="My Groups"
        description="Manage your study groups and connect with your peers."
      />

      <div className="p-4 lg:p-8 space-y-6">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            You are a member of {userGroups.length} group{userGroups.length !== 1 ? 's' : ''}
          </p>
          <Link href="/dashboard/create-group">
            <Button>
              <PlusCircle className="h-4 w-4 mr-2" />
              Create Group
            </Button>
          </Link>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList>
            <TabsTrigger value="all">All Groups ({userGroups.length})</TabsTrigger>
            <TabsTrigger value="created">Created ({createdGroups.length})</TabsTrigger>
            <TabsTrigger value="joined">Joined ({joinedGroups.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-6">
            {isLoading ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3].map((i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            ) : userGroups.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {userGroups.map((group) => (
                  <GroupCard 
                    key={group.id} 
                    group={group} 
                    showActions 
                    onLeave={() => handleLeaveGroup(group.id)}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={Users}
                title="No groups yet"
                description="You haven't joined any study groups yet. Find groups that match your interests or create your own!"
                actionLabel="Find Groups"
                actionHref="/dashboard/find-groups"
              />
            )}
          </TabsContent>

          <TabsContent value="created" className="mt-6">
            {isLoading ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[1, 2].map((i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            ) : createdGroups.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {createdGroups.map((group) => (
                  <GroupCard 
                    key={group.id} 
                    group={group} 
                    showActions
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={PlusCircle}
                title="No groups created"
                description="You haven't created any study groups yet. Start your own group and invite others to join!"
                actionLabel="Create Group"
                actionHref="/dashboard/create-group"
              />
            )}
          </TabsContent>

          <TabsContent value="joined" className="mt-6">
            {isLoading ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[1, 2].map((i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            ) : joinedGroups.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {joinedGroups.map((group) => (
                  <GroupCard 
                    key={group.id} 
                    group={group} 
                    showActions
                    onLeave={() => handleLeaveGroup(group.id)}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={Users}
                title="No groups joined"
                description="You haven't joined any groups created by others. Explore and find groups that match your interests!"
                actionLabel="Find Groups"
                actionHref="/dashboard/find-groups"
              />
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
