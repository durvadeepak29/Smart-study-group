"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Users, Calendar, MapPin, Clock } from "lucide-react"
import type { StudyGroup } from "@/lib/mock-data"
import { toast } from "sonner"

interface GroupCardProps {
  group: StudyGroup
  showJoinButton?: boolean
  showActions?: boolean
  onJoin?: () => void
  onLeave?: () => void
}

export function GroupCard({ 
  group, 
  showJoinButton = false, 
  showActions = false,
  onJoin,
  onLeave 
}: GroupCardProps) {
  const handleJoin = () => {
    if (onJoin) {
      onJoin()
    }
    toast.success(`Request sent to join "${group.name}"`)
  }

  const handleLeave = () => {
    if (onLeave) {
      onLeave()
    }
    toast.success(`You have left "${group.name}"`)
  }

  const skillLevelColors = {
    Beginner: "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20",
    Intermediate: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20",
    Advanced: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
  }

  return (
    <Card className="group hover:border-primary/50 transition-all duration-200 hover:shadow-lg hover:shadow-primary/5">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-semibold text-lg leading-tight group-hover:text-primary transition-colors">
              {group.name}
            </h3>
            <p className="text-sm text-muted-foreground">{group.subject}</p>
          </div>
          <Badge variant="outline" className={skillLevelColors[group.skillLevel]}>
            {group.skillLevel}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {group.description}
        </p>
        
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>{group.currentMembers}/{group.maxMembers} members</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span className="truncate">{group.schedule}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span className="truncate">{group.location}</span>
          </div>
        </div>

        {/* Member avatars */}
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            {group.members.slice(0, 4).map((member, i) => (
              <div
                key={member.id}
                className="h-7 w-7 rounded-full border-2 border-background bg-muted flex items-center justify-center text-[10px] font-medium"
                title={member.name}
              >
                {member.name.split(' ').map(n => n[0]).join('')}
              </div>
            ))}
            {group.members.length > 4 && (
              <div className="h-7 w-7 rounded-full border-2 border-background bg-muted flex items-center justify-center text-[10px] font-medium">
                +{group.members.length - 4}
              </div>
            )}
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-0">
        {showJoinButton && group.currentMembers < group.maxMembers && (
          <Button onClick={handleJoin} className="w-full">
            Join Group
          </Button>
        )}
        {showJoinButton && group.currentMembers >= group.maxMembers && (
          <Button disabled className="w-full" variant="outline">
            Group Full
          </Button>
        )}
        {showActions && (
          <div className="flex gap-2 w-full">
            <Link href={`/dashboard/chat/${group.id}`} className="flex-1">
              <Button className="w-full">Open Chat</Button>
            </Link>
            <Button variant="outline" onClick={handleLeave}>
              Leave
            </Button>
          </div>
        )}
      </CardFooter>
    </Card>
  )
}
