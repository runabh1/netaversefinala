
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, Bell, Calendar as CalendarIcon, Plus } from "lucide-react";
import { SchemeCompletionChart } from "@/components/charts/scheme-completion-chart";
import { PublicSentimentChart } from "@/components/charts/public-sentiment-chart";
import { ProgressCircle } from "@/components/charts/progress-circle";
import { useState, useEffect } from "react";


const priorityIssues = [
    { title: "Road Repair Pending – Ward 8", priority: "High" },
    { title: "Water Shortage – Sector 12", priority: "Medium" },
    { title: "Streetlight Malfunction on Main St.", priority: "Low" },
];

const getPriorityColor = (priority: string) => {
    switch (priority) {
        case 'High': return 'bg-red-500';
        case 'Medium': return 'bg-yellow-500';
        case 'Low': return 'bg-green-500';
        default: return 'bg-gray-500';
    }
}

const pulseItems = [
    "School inauguration on Monday",
    "Flood relief distribution completed",
    "Market prices up 2%",
    "New health camp announced for Sector 5",
    "Town hall meeting scheduled for Friday"
];

export default function Dashboard() {
    const [selectedDate, setSelectedDate] = useState<Date | undefined>();
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
        setSelectedDate(new Date());
    }, []);

    return (
        <div className="space-y-6">
            {/* Top Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Side */}
                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-sm font-medium text-muted-foreground">Total Schemes</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center justify-center">
                            <ProgressCircle value={75} />
                            <p className="text-2xl font-bold mt-2">45</p>
                            <p className="text-xs text-muted-foreground">+5 from last month</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-sm font-medium text-muted-foreground">Development Projects</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center justify-center">
                            <ProgressCircle value={60} />
                            <p className="text-2xl font-bold mt-2">12</p>
                             <p className="text-xs text-muted-foreground">3 active</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-sm font-medium text-muted-foreground">Active Issues</CardTitle>
                        </CardHeader>
                         <CardContent className="flex flex-col items-center justify-center">
                            <ProgressCircle value={40} />
                            <p className="text-2xl font-bold mt-2">8</p>
                             <p className="text-xs text-muted-foreground">2 critical</p>
                        </CardContent>
                    </Card>
                </div>
                {/* Right Side */}
                <Card className="flex flex-col justify-between">
                    <CardHeader className="flex flex-row items-start gap-4">
                        <Avatar className="h-12 w-12">
                            <AvatarImage src="https://placehold.co/100x100.png" alt="Profile" data-ai-hint="politician profile" />
                            <AvatarFallback>MP</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="text-lg font-bold">Demo User</p>
                            <p className="text-sm text-muted-foreground">Guwahati Constituency</p>
                        </div>
                    </CardHeader>
                    <CardContent>
                         <p className="text-sm font-medium text-center">Your Constituency Command Center</p>
                        <div className="flex gap-2 mt-4">
                            <Button className="w-full"><Plus className="mr-2 h-4 w-4" /> Add Scheme</Button>
                            <Button variant="secondary" className="w-full"><CalendarIcon className="mr-2 h-4 w-4" /> Schedule Meeting</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Middle Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Meetings & Calendar</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {isClient && <Calendar
                            mode="single"
                            selected={selectedDate}
                            onSelect={setSelectedDate}
                            className="rounded-md border p-0"
                            classNames={{
                                day_selected: "bg-primary text-primary-foreground hover:bg-primary/90",
                                day_today: "bg-accent text-accent-foreground"
                            }}
                        />}
                         <div className="mt-4 space-y-2 text-sm">
                            <h3 className="font-semibold">Today's Agenda:</h3>
                            <div className="flex items-center gap-2 p-2 bg-muted rounded-md">
                                <div className="h-2 w-2 rounded-full bg-green-500 shrink-0"></div>
                                <p className="flex-1">10:00 AM - Inauguration Event</p>
                                <p className="text-muted-foreground">Confirmed</p>
                            </div>
                            <div className="flex items-center gap-2 p-2 bg-muted rounded-md">
                               <div className="h-2 w-2 rounded-full bg-yellow-500 shrink-0"></div>
                                <p className="flex-1">02:00 PM - Meeting with Ward Committee</p>
                                <p className="text-muted-foreground">Tentative</p>
                            </div>
                             <div className="flex items-center gap-2 p-2 bg-muted rounded-md">
                               <div className="h-2 w-2 rounded-full bg-red-500 shrink-0"></div>
                                <p className="flex-1">05:00 PM - Discuss Flood Relief Plan</p>
                                <p className="text-muted-foreground">Urgent</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Top 3 Urgent Issues</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {priorityIssues.map((issue, index) => (
                            <div key={index} className="flex items-start gap-3">
                                <div className={`mt-1.5 h-3 w-3 rounded-full shrink-0 ${getPriorityColor(issue.priority)}`}></div>
                                <div>
                                    <p className="font-semibold leading-tight">{issue.title}</p>
                                    <p className="text-xs text-muted-foreground">{issue.priority} Priority</p>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>

            {/* Bottom Section */}
            <Card className="overflow-hidden">
                <div className="relative flex overflow-x-hidden bg-secondary text-secondary-foreground h-12 items-center">
                    <div className="animate-marquee whitespace-nowrap flex items-center">
                        {pulseItems.map((item, i) => (
                             <span key={i} className="mx-6 text-sm font-medium flex items-center"><Bell className="h-4 w-4 mr-2 text-primary" />{item}</span>
                        ))}
                    </div>
                     <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex items-center">
                        {pulseItems.map((item, i) => (
                           <span key={i} className="mx-6 text-sm font-medium flex items-center"><Bell className="h-4 w-4 mr-2 text-primary" />{item}</span>
                        ))}
                    </div>
                </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Scheme Completion Rate</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <SchemeCompletionChart />
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Public Sentiment</CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center justify-center">
                        <PublicSentimentChart />
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Budget Utilization</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                         <div className="flex justify-between text-sm font-medium">
                            <span>₹1.2 Cr / ₹2.0 Cr</span>
                            <span>60%</span>
                        </div>
                        <Progress value={60} />
                         <p className="text-xs text-muted-foreground text-center pt-2">Annual Development Fund</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

// Add animation to tailwind config
// tailwind.config.ts
/*
 extend: {
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        marquee2: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0%)' },
        },
      },
      animation: {
        marquee: 'marquee 25s linear infinite',
        marquee2: 'marquee2 25s linear infinite',
      },
*/
