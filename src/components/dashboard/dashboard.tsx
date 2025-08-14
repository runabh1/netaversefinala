

'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Bell, Calendar as CalendarIcon, Plus, PlusCircle } from "lucide-react";
import { SchemeCompletionChart } from "@/components/charts/scheme-completion-chart";
import { ProgressCircle } from "@/components/charts/progress-circle";
import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format } from 'date-fns';
import { getUrgentIssues } from "@/app/dashboard/actions";
import { ProblemCheckerOutput } from "@/ai/flows/problem-checker";
import { Skeleton } from "@/components/ui/skeleton";

const constituencies = ["Jorhat", "Dibrugarh", "Guwahati", "Silchar", "Tezpur"];

type AgendaStatus = "Confirmed" | "Tentative" | "Urgent";

type AgendaItem = {
    date: string; // YYYY-MM-DD
    time: string;
    title: string;
    status: AgendaStatus;
};

const initialAgenda: AgendaItem[] = [
    { date: format(new Date(), 'yyyy-MM-dd'), time: '10:00', title: 'Inauguration', status: 'Confirmed' },
    { date: format(new Date(), 'yyyy-MM-dd'), time: '14:00', title: 'Ward Committee', status: 'Tentative' },
    { date: format(new Date(), 'yyyy-MM-dd'), time: '17:00', title: 'Flood Relief Plan', status: 'Urgent' },
];


const getPriorityColor = (priority: string) => {
    switch (priority) {
        case 'High': return 'bg-red-500';
        case 'Medium': return 'bg-yellow-500';
        case 'Low': return 'bg-green-500';
        default: return 'bg-gray-500';
    }
}

const getStatusColor = (status: AgendaStatus) => {
    switch (status) {
        case 'Confirmed': return 'bg-green-500';
        case 'Tentative': return 'bg-yellow-500';
        case 'Urgent': return 'bg-red-500';
        default: return 'bg-gray-500';
    }
}

export default function Dashboard() {
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
    const [isClient, setIsClient] = useState(false);
    const [agenda, setAgenda] = useState<AgendaItem[]>(initialAgenda);
    const [isAgendaDialogOpen, setIsAgendaDialogOpen] = useState(false);
    const [isSchemeDialogOpen, setIsSchemeDialogOpen] = useState(false);
    
    const [selectedConstituency, setSelectedConstituency] = useState("Guwahati");
    const [issues, setIssues] = useState<ProblemCheckerOutput | null>(null);
    const [isLoadingIssues, setIsLoadingIssues] = useState(true);

    useEffect(() => {
        setIsClient(true);
    }, []);

    useEffect(() => {
      const fetchIssues = async () => {
        if (!selectedConstituency) return;
        setIsLoadingIssues(true);
        try {
          const result = await getUrgentIssues({ constituency: selectedConstituency, language: 'English' });
          // Sort by severity: High > Medium > Low
          result.problems.sort((a, b) => {
            const severityOrder = { "High": 3, "Medium": 2, "Low": 1 };
            return (severityOrder[b.severity] || 0) - (severityOrder[a.severity] || 0);
          });
          setIssues(result);
        } catch (error) {
          console.error("Failed to fetch issues:", error);
          setIssues({ problems: [] }); // Set to empty on error
        }
        setIsLoadingIssues(false);
      };

      fetchIssues();
    }, [selectedConstituency]);
    
    const handleAddAgenda = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const newAgendaItem: AgendaItem = {
            date: format(selectedDate || new Date(), 'yyyy-MM-dd'),
            time: formData.get('time') as string,
            title: formData.get('title') as string,
            status: formData.get('status') as AgendaStatus,
        };
        setAgenda(prev => [...prev, newAgendaItem].sort((a,b) => a.time.localeCompare(b.time)));
        setIsAgendaDialogOpen(false);
    };

    const handleAddScheme = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        // Handle adding scheme logic here
        setIsSchemeDialogOpen(false);
    };

    const todaysAgenda = agenda
        .filter(item => item.date === format(selectedDate || new Date(), 'yyyy-MM-dd'))
        .sort((a,b) => a.time.localeCompare(b.time));
    
    const topIssues = issues?.problems.slice(0, 3) ?? [];

    return (
        <div className="space-y-4 p-2 sm:p-4">
             {/* Profile Card */}
             <Card>
                <CardHeader className="flex flex-row items-center gap-4 p-4">
                    <Avatar className="h-12 w-12">
                        <AvatarImage src="https://placehold.co/100x100.png" alt="Profile" data-ai-hint="politician profile" />
                        <AvatarFallback>MP</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <p className="text-md font-bold font-headline">Demo User</p>
                        <Select onValueChange={setSelectedConstituency} value={selectedConstituency}>
                            <SelectTrigger className="w-auto border-none p-0 h-auto text-xs text-muted-foreground focus:ring-0">
                                <SelectValue placeholder="Select Constituency" />
                            </SelectTrigger>
                            <SelectContent>
                                {constituencies.map(c => <SelectItem key={c} value={c}>{c} Constituency</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2">
                         <Dialog open={isSchemeDialogOpen} onOpenChange={setIsSchemeDialogOpen}>
                            <DialogTrigger asChild>
                                <Button size="sm" className="px-2"><Plus className="mr-1 h-3 w-3" /> Scheme</Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[425px]">
                                <DialogHeader>
                                    <DialogTitle>Add New Scheme</DialogTitle>
                                    <DialogDescription>
                                        Enter the details for the new scheme.
                                    </DialogDescription>
                                </DialogHeader>
                                <form onSubmit={handleAddScheme}>
                                    <div className="grid gap-4 py-4">
                                        <div className="grid grid-cols-4 items-center gap-4">
                                            <Label htmlFor="scheme-name" className="text-right">Name</Label>
                                            <Input id="scheme-name" name="scheme-name" required className="col-span-3" />
                                        </div>
                                        <div className="grid grid-cols-4 items-center gap-4">
                                            <Label htmlFor="budget" className="text-right">Budget</Label>
                                            <Input id="budget" name="budget" type="number" required className="col-span-3" />
                                        </div>
                                        <div className="grid grid-cols-4 items-center gap-4">
                                            <Label htmlFor="status" className="text-right">Status</Label>
                                            <Select name="status" defaultValue="Pending">
                                                <SelectTrigger className="col-span-3">
                                                    <SelectValue placeholder="Select status" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="Pending">Pending</SelectItem>
                                                    <SelectItem value="In Progress">In Progress</SelectItem>
                                                    <SelectItem value="Completed">Completed</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                    <DialogFooter>
                                        <Button type="submit">Add Scheme</Button>
                                    </DialogFooter>
                                </form>
                            </DialogContent>
                        </Dialog>

                        <Dialog open={isAgendaDialogOpen} onOpenChange={setIsAgendaDialogOpen}>
                            <DialogTrigger asChild>
                                <Button size="sm" variant="secondary" className="px-2"><CalendarIcon className="mr-1 h-3 w-3" /> Meeting</Button>
                            </DialogTrigger>
                             <DialogContent className="sm:max-w-[425px]">
                                <DialogHeader>
                                    <DialogTitle>Add to Agenda</DialogTitle>
                                    <DialogDescription>
                                        Add a new event or meeting for {selectedDate ? format(selectedDate, 'PPP') : 'today'}.
                                    </DialogDescription>
                                </DialogHeader>
                                <form onSubmit={handleAddAgenda}>
                                    <div className="grid gap-4 py-4">
                                        <div className="grid grid-cols-4 items-center gap-4">
                                            <Label htmlFor="time" className="text-right">Time</Label>
                                            <Input id="time" name="time" type="time" required className="col-span-3" />
                                        </div>
                                        <div className="grid grid-cols-4 items-center gap-4">
                                            <Label htmlFor="title" className="text-right">Title</Label>
                                            <Input id="title" name="title" required className="col-span-3" />
                                        </div>
                                        <div className="grid grid-cols-4 items-center gap-4">
                                            <Label htmlFor="status" className="text-right">Status</Label>
                                            <Select name="status" defaultValue="Confirmed">
                                                <SelectTrigger className="col-span-3">
                                                    <SelectValue placeholder="Select status" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="Confirmed">Confirmed</SelectItem>
                                                    <SelectItem value="Tentative">Tentative</SelectItem>
                                                    <SelectItem value="Urgent">Urgent</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                    <DialogFooter>
                                        <Button type="submit">Add Agenda</Button>
                                    </DialogFooter>
                                </form>
                            </DialogContent>
                        </Dialog>
                    </div>
                </CardHeader>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                 <Card className="p-2">
                    <CardHeader className="p-2">
                        <CardTitle className="text-xs font-medium text-muted-foreground">Total Schemes</CardTitle>
                    </CardHeader>
                    <CardContent className="p-2 pt-0 flex items-center gap-2">
                        <ProgressCircle value={75} className="h-8 w-8"/>
                        <div className="flex-1 text-right">
                            <p className="text-lg font-bold">45</p>
                            <p className="text-xs text-muted-foreground">+5 last month</p>
                        </div>
                    </CardContent>
                </Card>
                 <Card className="p-2">
                    <CardHeader className="p-2">
                        <CardTitle className="text-xs font-medium text-muted-foreground">Dev. Projects</CardTitle>
                    </CardHeader>
                    <CardContent className="p-2 pt-0 flex items-center gap-2">
                        <ProgressCircle value={60} className="h-8 w-8"/>
                        <div className="flex-1 text-right">
                            <p className="text-lg font-bold">12</p>
                            <p className="text-xs text-muted-foreground">3 active</p>
                        </div>
                    </CardContent>
                </Card>
                 <Card className="p-2">
                    <CardHeader className="p-2">
                        <CardTitle className="text-xs font-medium text-muted-foreground">Active Issues</CardTitle>
                    </CardHeader>
                    <CardContent className="p-2 pt-0 flex items-center gap-2">
                        <ProgressCircle value={40} className="h-8 w-8"/>
                        <div className="flex-1 text-right">
                            <p className="text-lg font-bold">8</p>
                            <p className="text-xs text-muted-foreground">2 critical</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
             <div className="grid grid-cols-1 lg:grid-cols-5 gap-2">
                <div className="lg:col-span-3">
                    <Card className="p-2">
                        <CardContent className="p-2 flex flex-col md:flex-row gap-2">
                           <div className="flex-1">
                             {isClient && <Calendar
                                    mode="single"
                                    selected={selectedDate}
                                    onSelect={setSelectedDate}
                                    className="rounded-md border"
                                    classNames={{ day: 'h-9 w-9 p-0 font-bold', cell: 'h-9 w-9 text-center p-0 relative', head_cell: 'text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]' }}
                                />}
                            </div>
                            <div className="space-y-2 text-sm flex-1 pt-2 md:pt-0">
                                <div className="flex justify-between items-center mb-1">
                                    <h3 className="font-semibold text-xs">Today's Agenda:</h3>
                                    <Dialog open={isAgendaDialogOpen} onOpenChange={setIsAgendaDialogOpen}>
                                        <DialogTrigger asChild>
                                            <Button variant="ghost" size="icon" className="h-6 w-6">
                                                <PlusCircle className="h-4 w-4" />
                                            </Button>
                                        </DialogTrigger>
                                        <DialogContent className="sm:max-w-[425px]">
                                            <DialogHeader>
                                                <DialogTitle>Add to Agenda</DialogTitle>
                                                <DialogDescription>
                                                    Add a new event or meeting for {selectedDate ? format(selectedDate, 'PPP') : 'today'}.
                                                </DialogDescription>
                                            </DialogHeader>
                                            <form onSubmit={handleAddAgenda}>
                                                <div className="grid gap-4 py-4">
                                                    <div className="grid grid-cols-4 items-center gap-4">
                                                        <Label htmlFor="time" className="text-right">Time</Label>
                                                        <Input id="time" name="time" type="time" required className="col-span-3" />
                                                    </div>
                                                    <div className="grid grid-cols-4 items-center gap-4">
                                                        <Label htmlFor="title" className="text-right">Title</Label>
                                                        <Input id="title" name="title" required className="col-span-3" />
                                                    </div>
                                                    <div className="grid grid-cols-4 items-center gap-4">
                                                        <Label htmlFor="status" className="text-right">Status</Label>
                                                        <Select name="status" defaultValue="Confirmed">
                                                            <SelectTrigger className="col-span-3">
                                                                <SelectValue placeholder="Select status" />
                                                            </SelectTrigger>
                                                            <SelectContent>
                                                                <SelectItem value="Confirmed">Confirmed</SelectItem>
                                                                <SelectItem value="Tentative">Tentative</SelectItem>
                                                                <SelectItem value="Urgent">Urgent</SelectItem>
                                                            </SelectContent>
                                                        </Select>
                                                    </div>
                                                </div>
                                                <DialogFooter>
                                                    <Button type="submit">Add Agenda</Button>
                                                </DialogFooter>
                                            </form>
                                        </DialogContent>
                                    </Dialog>
                                </div>
                                {todaysAgenda.length > 0 ? todaysAgenda.map((item, index) => (
                                <div key={index} className="flex items-center gap-2 p-1.5 bg-muted rounded-md text-xs">
                                    <div className={`h-2 w-2 rounded-full ${getStatusColor(item.status)} shrink-0`}></div>
                                    <p className="font-semibold">{item.time}</p>
                                    <p className="flex-1 truncate">{item.title}</p>
                                    <p className="text-muted-foreground text-xs">{item.status}</p>
                                </div>
                                )) : <p className="text-xs text-muted-foreground text-center pt-8">No agenda for this day.</p>}
                            </div>
                        </CardContent>
                    </Card>
                </div>
                <div className="lg:col-span-2">
                     <Card className="h-full">
                        <CardHeader className="p-2">
                            <CardTitle className="text-sm">Top 3 Urgent Issues</CardTitle>
                        </CardHeader>
                        <CardContent className="p-2 space-y-2">
                            {isLoadingIssues ? (
                                <>
                                    <Skeleton className="h-10 w-full" />
                                    <Skeleton className="h-10 w-full" />
                                    <Skeleton className="h-10 w-full" />
                                </>
                            ) : topIssues.length > 0 ? (
                                topIssues.map((issue, index) => (
                                    <div key={index} className="flex items-start gap-2">
                                        <div className={`mt-1 h-2 w-2 rounded-full shrink-0 ${getPriorityColor(issue.severity)}`}></div>
                                        <div>
                                            <p className="font-semibold leading-tight text-xs">{issue.title}</p>
                                            <p className="text-xs text-muted-foreground">{issue.severity} Priority</p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-xs text-muted-foreground text-center pt-8">No urgent issues found for {selectedConstituency}.</p>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Live Pulse Ticker */}
             <Card className="overflow-hidden">
                <div className="relative flex h-8 items-center overflow-x-hidden bg-secondary text-secondary-foreground">
                    <div className="animate-marquee flex min-w-full shrink-0 items-center justify-around">
                        {todaysAgenda.length > 0 ? (
                            todaysAgenda.map((item, i) => (
                                 <span key={i} className="mx-4 text-xs font-medium flex items-center"><Bell className="h-3 w-3 mr-2 text-primary" />{item.title} at {item.time}</span>
                            ))
                        ) : (
                             <span className="mx-4 text-xs font-medium">No items on agenda for today.</span>
                        )}
                    </div>
                     <div className="animate-marquee2 absolute flex min-w-full shrink-0 items-center justify-around">
                        {todaysAgenda.length > 0 ? (
                            todaysAgenda.map((item, i) => (
                               <span key={i} className="mx-4 text-xs font-medium flex items-center"><Bell className="h-3 w-3 mr-2 text-primary" />{item.title} at {item.time}</span>
                            ))
                        ) : (
                            <span className="mx-4 text-xs font-medium">No items on agenda for today.</span>
                        )}
                    </div>
                </div>
            </Card>

            {/* Chart Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
                <Card className="lg:col-span-2">
                    <CardHeader className="p-2">
                        <CardTitle className="text-sm">Scheme Completion Rate (Monthly)</CardTitle>
                    </CardHeader>
                    <CardContent className="p-2">
                        <SchemeCompletionChart />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
