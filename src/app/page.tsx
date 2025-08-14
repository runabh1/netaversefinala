'use client'
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, Handshake, IndianRupee, MessageCircleHeart, Users, Newspaper, Search, Mic, Edit, Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import ProblemChecker from "@/components/dashboard/problem-checker"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"

const recentActivities = [
  { id: 1, type: "Scheme", description: "New 'Clean Water' initiative launched.", status: "Completed", date: "2 days ago" },
  { id: 4, type: "BirodhiBot", description: "Analyzed opponent's speech from rally.", status: "Completed", date: "5 hours ago" },
  { id: 2, type: "Problem Checker", description: "High-priority issue 'Flooding' detected in Jorhat.", status: "Alert", date: "3 hours ago" },
  { id: 3, type: "Manifesto", description: "Draft manifesto v2 generated.", status: "In Progress", date: "1 day ago" },
  { id: 5, type: "Development", description: "Road construction project approved.", status: "New", date: "6 days ago" },
]

function EditableCard({ title, icon: Icon, initialValue, initialSubtitle, onSave }: { title: string, icon: React.ElementType, initialValue: number, initialSubtitle: string, onSave: (value: number, subtitle: string) => void }) {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(initialValue);
  const [subtitle, setSubtitle] = useState(initialSubtitle);
  const { toast } = useToast();

  const handleSave = () => {
    onSave(value, subtitle);
    setIsEditing(false);
    toast({
      title: "Saved!",
      description: `${title} has been updated.`,
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {isEditing ? (
          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={handleSave}>
            <Save className="h-4 w-4 text-primary" />
          </Button>
        ) : (
          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setIsEditing(true)}>
            <Edit className="h-4 w-4 text-muted-foreground" />
          </Button>
        )}
      </CardHeader>
      <CardContent>
        {isEditing ? (
          <div className="space-y-2">
            <Input
              type="number"
              className="text-2xl font-bold h-9"
              value={value}
              onChange={(e) => setValue(Number(e.target.value))}
            />
            <Input
              type="text"
              className="text-xs"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
            />
          </div>
        ) : (
          <>
            <div className="text-2xl font-bold">{value}</div>
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          </>
        )}
      </CardContent>
    </Card>
  );
}


export default function Dashboard() {
  const [schemesData, setSchemesData] = useState({ value: 45, subtitle: "+5 from last month" });
  const [projectsData, setProjectsData] = useState({ value: 12, subtitle: "3 completed this quarter" });
  
  return (
    <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
      <div className="grid gap-4 md:grid-cols-2 lg:col-span-2 xl:col-span-3">
        <EditableCard
          title="Total Schemes"
          icon={IndianRupee}
          initialValue={schemesData.value}
          initialSubtitle={schemesData.subtitle}
          onSave={(value, subtitle) => setSchemesData({ value, subtitle })}
        />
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
        <EditableCard
          title="Development Projects (Active)"
          icon={Handshake}
          initialValue={projectsData.value}
          initialSubtitle={projectsData.subtitle}
          onSave={(value, subtitle) => setProjectsData({ value, subtitle })}
        />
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
