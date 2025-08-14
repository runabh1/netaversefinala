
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
        <div className="space-y-4 p-2 sm:p-4">
             <Card>
                <CardHeader className="flex flex-row items-center gap-4 p-4">
                    <Avatar className="h-12 w-12">
                        <AvatarImage src="https://placehold.co/100x100.png" alt="Profile" data-ai-hint="politician profile" />
                        <AvatarFallback>MP</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <p className="text-md font-bold font-headline">Demo User</p>
                        <p className="text-xs text-muted-foreground">Guwahati Constituency</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2">
                        <Button size="sm"><Plus className="mr-1 h-4 w-4" /> Scheme</Button>
                        <Button size="sm" variant="secondary"><CalendarIcon className="mr-1 h-4 w-4" /> Meeting</Button>
                    </div>
                </CardHeader>
            </Card>

            {/* Main Content Grid */}
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                 <Card>
                    <CardHeader className="p-4">
                        <CardTitle className="text-xs font-medium text-muted-foreground">Total Schemes</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0 flex items-center gap-4">
                        <ProgressCircle value={75} className="h-16 w-16"/>
                        <div className="flex-1 text-right">
                            <p className="text-2xl font-bold">45</p>
                            <p className="text-xs text-muted-foreground">+5 last month</p>
                        </div>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="p-4">
                        <CardTitle className="text-xs font-medium text-muted-foreground">Dev. Projects</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0 flex items-center gap-4">
                        <ProgressCircle value={60} className="h-16 w-16"/>
                        <div className="flex-1 text-right">
                            <p className="text-2xl font-bold">12</p>
                            <p className="text-xs text-muted-foreground">3 active</p>
                        </div>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="p-4">
                        <CardTitle className="text-xs font-medium text-muted-foreground">Active Issues</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0 flex items-center gap-4">
                        <ProgressCircle value={40} className="h-16 w-16"/>
                        <div className="flex-1 text-right">
                            <p className="text-2xl font-bold">8</p>
                            <p className="text-xs text-muted-foreground">2 critical</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader className="p-4">
                             <CardTitle className="text-sm">Meetings & Calendar</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 pt-0 flex flex-col md:flex-row gap-4">
                           <div className="flex-1">
                             {isClient && <Calendar
                                    mode="single"
                                    selected={selectedDate}
                                    onSelect={setSelectedDate}
                                    className="rounded-md border"
                                />}
                            </div>
                            <div className="space-y-2 text-sm flex-1">
                                <h3 className="font-semibold text-xs mb-2">Today's Agenda:</h3>
                                <div className="flex items-center gap-2 p-2 bg-muted rounded-md text-xs">
                                    <div className="h-2 w-2 rounded-full bg-green-500 shrink-0"></div>
                                    <p className="flex-1">10 AM - Inauguration</p>
                                    <p className="text-muted-foreground">Confirmed</p>
                                </div>
                                <div className="flex items-center gap-2 p-2 bg-muted rounded-md text-xs">
                                   <div className="h-2 w-2 rounded-full bg-yellow-500 shrink-0"></div>
                                    <p className="flex-1">02 PM - Ward Committee</p>
                                    <p className="text-muted-foreground">Tentative</p>
                                </div>
                                 <div className="flex items-center gap-2 p-2 bg-muted rounded-md text-xs">
                                   <div className="h-2 w-2 rounded-full bg-red-500 shrink-0"></div>
                                    <p className="flex-1">05 PM - Flood Relief Plan</p>
                                    <p className="text-muted-foreground">Urgent</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
                <div>
                     <Card>
                        <CardHeader className="p-4">
                            <CardTitle className="text-sm">Top 3 Urgent Issues</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 pt-0 space-y-3">
                            {priorityIssues.map((issue, index) => (
                                <div key={index} className="flex items-start gap-3">
                                    <div className={`mt-1 h-2.5 w-2.5 rounded-full shrink-0 ${getPriorityColor(issue.priority)}`}></div>
                                    <div>
                                        <p className="font-semibold leading-tight text-xs">{issue.title}</p>
                                        <p className="text-xs text-muted-foreground">{issue.priority} Priority</p>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Live Pulse Ticker */}
             <Card className="overflow-hidden">
                <div className="relative flex overflow-x-hidden bg-secondary text-secondary-foreground h-8 items-center">
                    <div className="animate-marquee whitespace-nowrap flex items-center">
                        {pulseItems.map((item, i) => (
                             <span key={i} className="mx-4 text-xs font-medium flex items-center"><Bell className="h-3 w-3 mr-2 text-primary" />{item}</span>
                        ))}
                    </div>
                     <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex items-center">
                        {pulseItems.map((item, i) => (
                           <span key={i} className="mx-4 text-xs font-medium flex items-center"><Bell className="h-3 w-3 mr-2 text-primary" />{item}</span>
                        ))}
                    </div>
                </div>
            </Card>

            {/* Chart Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <Card>
                    <CardHeader className="p-4">
                        <CardTitle className="text-sm">Scheme Completion Rate</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                        <SchemeCompletionChart />
                    </CardContent>
                </Card>
                <Card className="lg:col-span-2">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
                        <div>
                             <CardHeader className="p-4">
                                <CardTitle className="text-sm">Public Sentiment</CardTitle>
                            </CardHeader>
                            <CardContent className="p-0 flex items-center justify-center">
                                <PublicSentimentChart />
                            </CardContent>
                        </div>
                        <div className="flex flex-col justify-center p-4">
                             <CardHeader className="p-0">
                                <CardTitle className="text-sm">Budget Utilization</CardTitle>
                            </CardHeader>
                            <CardContent className="p-0 pt-2 space-y-2">
                                <div className="flex justify-between text-xs font-medium">
                                    <span>₹1.2 Cr / ₹2.0 Cr</span>
                                    <span>60%</span>
                                </div>
                                <Progress value={60} />
                                <p className="text-xs text-muted-foreground text-center pt-1">Annual Development Fund</p>
                            </CardContent>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}

    