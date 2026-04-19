"use client"

import { DashboardHeader } from "@/components/dashboard/header"
import { GroupCard } from "@/components/dashboard/group-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  currentUser, 
  getSuggestedGroups, 
  getUserGroups,
  notifications
} from "@/lib/mock-data"
import { 
  Calendar, 
  Users, 
  BookOpen, 
  TrendingUp, 
  ArrowRight,
  Clock,
  Bell
} from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  const userGroups = getUserGroups(currentUser.id)
  const suggestedGroups = getSuggestedGroups(currentUser.id, currentUser.subjects)
  const unreadNotifications = notifications.filter(n => !n.read)

  // Mock upcoming sessions based on user's groups
  const upcomingSessions = userGroups.slice(0, 3).map((group, index) => ({
    id: group.id,
    groupName: group.name,
    subject: group.subject,
    schedule: group.schedule,
    daysUntil: index + 1,
  }))

  const stats = [
    {
      title: "My Groups",
      value: userGroups.length,
      icon: Users,
      change: "+2 this month",
      href: "/dashboard/my-groups",
    },
    {
      title: "Study Hours",
      value: "24",
      icon: Clock,
      change: "+8 from last week",
      href: "#",
    },
    {
      title: "Subjects",
      value: currentUser.subjects.length,
      icon: BookOpen,
      change: "Active learning",
      href: "/dashboard/profile",
    },
    {
      title: "Group Rank",
      value: "#12",
      icon: TrendingUp,
      change: "Top 10%",
      href: "#",
    },
  ]

  return (
    <div className="min-h-screen">
      <DashboardHeader 
        title={`Welcome back, ${currentUser.name.split(' ')[0]}!`}
        description="Here's what's happening with your study groups today."
      />
      
      <div className="p-4 lg:p-8 space-y-8">
        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.title} className="hover:border-primary/50 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
                  </div>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content - Suggested Groups */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Suggested Groups</h2>
              <Link href="/dashboard/find-groups">
                <Button variant="ghost" size="sm" className="gap-1">
                  View all
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            
            {suggestedGroups.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {suggestedGroups.slice(0, 4).map((group) => (
                  <GroupCard key={group.id} group={group} showJoinButton />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="py-8 text-center">
                  <p className="text-muted-foreground">
                    No suggested groups at the moment. Try updating your subjects in your profile!
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar Content */}
          <div className="space-y-6">
            {/* Upcoming Sessions */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Upcoming Sessions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingSessions.length > 0 ? (
                  upcomingSessions.map((session) => (
                    <div
                      key={session.id}
                      className="flex items-start gap-3 pb-3 border-b border-border last:border-0 last:pb-0"
                    >
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-semibold text-primary">
                          {session.daysUntil}d
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{session.groupName}</p>
                        <p className="text-xs text-muted-foreground truncate">{session.schedule}</p>
                      </div>
                      <Badge variant="outline" className="text-xs flex-shrink-0">
                        {session.subject}
                      </Badge>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No upcoming sessions
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Notifications Panel */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Bell className="h-4 w-4" />
                  Recent Notifications
                  {unreadNotifications.length > 0 && (
                    <Badge variant="secondary" className="ml-auto">
                      {unreadNotifications.length} new
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {notifications.slice(0, 4).map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-3 rounded-lg text-sm ${
                      notification.read ? 'bg-muted/30' : 'bg-primary/5 border border-primary/10'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {!notification.read && (
                        <span className="h-2 w-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="font-medium">{notification.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5 truncate">
                          {notification.message}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link href="/dashboard/create-group" className="block">
                  <Button variant="outline" className="w-full justify-start">
                    <Users className="h-4 w-4 mr-2" />
                    Create a New Group
                  </Button>
                </Link>
                <Link href="/dashboard/find-groups" className="block">
                  <Button variant="outline" className="w-full justify-start">
                    <BookOpen className="h-4 w-4 mr-2" />
                    Browse All Groups
                  </Button>
                </Link>
                <Link href="/dashboard/profile" className="block">
                  <Button variant="outline" className="w-full justify-start">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Update Your Profile
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
