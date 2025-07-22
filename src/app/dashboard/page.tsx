'use client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, Handshake, IndianRupee, MessageCircleHeart, Users, Newspaper, Search, Mic } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import ProblemChecker from "@/components/dashboard/problem-checker"

const recentActivities = [
  { id: 1, type: "Scheme", description: "New 'Clean Water' initiative launched.", status: "Completed", date: "2 days ago" },
  { id: 4, type: "BirodhiBot", description: "Analyzed opponent's speech from rally.", status: "Completed", date: "5 hours ago" },
  { id: 2, type: "Problem Checker", description: "High-priority issue 'Flooding' detected in Jorhat.", status: "Alert", date: "3 hours ago" },
  { id: 3, type: "Manifesto", description: "Draft manifesto v2 generated.", status: "In Progress", date: "1 day ago" },
  { id: 5, type: "Development", description: "Road construction project approved.", status: "New", date: "6 days ago" },
]

export default function Dashboard() {
  return (
    <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
      <div className="grid gap-4 md:grid-cols-2 lg:col-span-2 xl:col-span-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Schemes</CardTitle>
            <IndianRupee className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">45</div>
            <p className="text-xs text-muted-foreground">+5 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Key Modules</CardTitle>
            <div className="flex -space-x-2">
                <Newspaper className="h-4 w-4 text-muted-foreground" />
                <Search className="h-4 w-4 text-muted-foreground" />
                <Mic className="h-4 w-4 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">News, Problems & Speech</div>
            <p className="text-xs text-muted-foreground">New AI tools at your disposal</p>
          </CardContent>
        </Card>
        <Card className="md:col-span-2 lg:col-span-1">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Development Projects</CardTitle>
            <Handshake className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12 Active</div>
            <p className="text-xs text-muted-foreground">3 completed this quarter</p>
          </CardContent>
        </Card>
      </div>

      <div className="xl:col-span-2">
         <ProblemChecker />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Activities</CardTitle>
          <CardDescription>An overview of recent AI-driven actions and alerts.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-8">
          {recentActivities.slice(0, 4).map((activity) => (
            <div key={activity.id} className="flex items-center gap-4">
              <div className="grid gap-1">
                <p className="text-sm font-medium leading-none">{activity.type}</p>
                <p className="text-sm text-muted-foreground">{activity.description}</p>
              </div>
              <div className="ml-auto text-sm text-muted-foreground">{activity.date}</div>
            </div>
          ))}
        </CardContent>
        <CardFooter>
          <Button asChild size="sm" className="ml-auto gap-1">
            <Link href="#">
              View All
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
