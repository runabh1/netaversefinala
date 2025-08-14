'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Search, Activity, LineChart, ShieldAlert, BadgeInfo, BarChart, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { getConstituencyPulseAction } from './actions';
import { ConstituencyPulseOutput } from '@/ai/flows/constituency-pulse';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const constituencies = ["Jorhat", "Dibrugarh", "Guwahati", "Silchar", "Tezpur"];

const SentimentBadge = ({ sentiment }: { sentiment: 'Positive' | 'Negative' | 'Neutral' }) => {
    switch (sentiment) {
        case 'Positive': return <Badge variant="secondary"><TrendingUp className="mr-1 h-3 w-3 text-green-500" /> Positive</Badge>;
        case 'Negative': return <Badge variant="destructive"><TrendingDown className="mr-1 h-3 w-3" /> Negative</Badge>;
        default: return <Badge variant="outline"><Minus className="mr-1 h-3 w-3" /> Neutral</Badge>;
    }
};

const ScoreDisplay = ({ score, label }: { score: number; label: string }) => (
    <div className="flex items-center gap-2 text-sm">
        <span className="font-semibold">{label}:</span>
        <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
                <div key={i} className={`h-2 w-5 rounded-full ${i < score ? 'bg-primary' : 'bg-muted'}`} />
            ))}
        </div>
        <span className="font-bold">{score}/5</span>
    </div>
);


export default function ConstituencyPulsePage() {
  const [constituencyName, setConstituencyName] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ConstituencyPulseOutput | null>(null);
  const { toast } = useToast();

  const handleAnalyze = async () => {
    if (!constituencyName) {
      toast({
        title: 'No constituency selected',
        description: 'Please select a constituency to analyze.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setResult(null);
    toast({
        title: 'Generating Pulse Report...',
        description: `Analyzing the latest news for ${constituencyName}.`
    });

    try {
       const analysisResult = await getConstituencyPulseAction({ constituencyName });
       setResult(analysisResult);
       toast({
        title: 'Analysis Complete',
        description: `Found ${analysisResult.issues.length} key issue(s) for ${constituencyName}.`,
      });
    } catch (error: any) {
      console.error('Failed to get constituency pulse:', error);
      toast({
        title: 'Analysis Failed',
        description: 'Could not retrieve the pulse report. Please try again.',
        variant: 'destructive',
      });
    }
    setIsLoading(false);
  };

  return (
    <div className="space-y-6">
        <header>
            <h1 className="text-3xl font-bold font-headline flex items-center gap-2"><Activity className='text-primary'/> Constituency AI Pulseboard</h1>
            <p className="text-muted-foreground">An AI-powered daily briefing on the key issues in your constituency.</p>
        </header>

        <Card>
            <CardHeader>
                <CardTitle>Select Constituency</CardTitle>
                <CardDescription>Choose a constituency to get the latest AI-generated pulse report.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col sm:flex-row gap-2">
                    <Select onValueChange={setConstituencyName} value={constituencyName}>
                        <SelectTrigger className="w-full sm:w-[300px]">
                            <SelectValue placeholder="Select a constituency" />
                        </SelectTrigger>
                        <SelectContent>
                            {constituencies.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                        </SelectContent>
                    </Select>
                    <Button onClick={handleAnalyze} disabled={isLoading || !constituencyName} className="w-full sm:w-auto">
                        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Search className="mr-2 h-4 w-4" />}
                        Analyze Pulse
                    </Button>
                </div>
            </CardContent>
        </Card>

        {isLoading && (
            <div className="space-y-4">
                 <Skeleton className="h-24 w-full" />
                 <Skeleton className="h-12 w-full" />
                 <Skeleton className="h-12 w-full" />
            </div>
        )}

        {result && (
            <div className="space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Overall Sentiment Summary</CardTitle>
                        <CardDescription>A top-level overview of the public mood in {result.constituency} as of {result.date}.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground italic">"{result.overall_sentiment_summary}"</p>
                    </CardContent>
                </Card>

                {result.issues.length > 0 ? (
                     <Card>
                        <CardHeader>
                            <CardTitle>Detailed Issues Analysis</CardTitle>
                             <CardDescription>Breakdown of key issues identified from the news.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
                                {result.issues.map((issue, index) => (
                                    <AccordionItem key={index} value={`item-${index}`}>
                                        <AccordionTrigger>
                                            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 w-full text-left">
                                                <div className="flex-1 font-semibold">{issue.title}</div>
                                                <div className="flex items-center gap-2">
                                                    <SentimentBadge sentiment={issue.sentiment} />
                                                    <Badge variant="default">{issue.main_issue}</Badge>
                                                </div>
                                            </div>
                                        </AccordionTrigger>
                                        <AccordionContent className="space-y-4">
                                            <p className="text-sm text-muted-foreground">{issue.summary}</p>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                                                <ScoreDisplay score={issue.urgency_score} label="Urgency" />
                                                <ScoreDisplay score={issue.political_risk_score} label="Political Risk" />
                                            </div>
                                            <div className="p-3 bg-secondary/50 rounded-md">
                                                <p className="text-sm font-semibold flex items-center gap-2">
                                                    <BadgeInfo className="h-4 w-4 text-primary" />
                                                    Recommended Action
                                                </p>
                                                <p className="text-sm text-secondary-foreground mt-1">{issue.recommended_action}</p>
                                            </div>
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="text-center py-10 bg-card rounded-lg">
                        <p className="text-muted-foreground">No specific issues found for {constituencyName} in recent news.</p>
                    </div>
                )}
            </div>
        )}
    </div>
  );
}
