
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Search, AlertCircle, ArrowRight, TrendingUp, TrendingDown, Minus, Languages } from 'lucide-react';
import { checkProblems, ProblemCheckerOutput } from '@/ai/flows/problem-checker';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const constituencies = ["Jorhat", "Dibrugarh", "Guwahati", "Silchar", "Tezpur"];

const SeverityIcon = ({ severity }: { severity: 'Low' | 'Medium' | 'High' }) => {
    switch (severity) {
        case 'High':
            return <TrendingUp className="h-4 w-4 text-destructive" />;
        case 'Medium':
            return <Minus className="h-4 w-4 text-yellow-500" />;
        case 'Low':
            return <TrendingDown className="h-4 w-4 text-green-500" />;
        default:
            return null;
    }
};

export default function ProblemChecker() {
  const [constituency, setConstituency] = useState<string>('');
  const [language, setLanguage] = useState<string>('English');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ProblemCheckerOutput | null>(null);
  const { toast } = useToast();

  const handleAnalyze = async () => {
    if (!constituency) {
      toast({
        title: 'No constituency selected',
        description: 'Please select a constituency to analyze.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
       const analysisResult = await checkProblems({ constituency, language });
       setResult(analysisResult);
       toast({
        title: 'Analysis Complete',
        description: `Found ${analysisResult.problems.length} key issue(s) in ${constituency}.`,
      });
    } catch (error: any) {
      console.error('Failed to check problems:', error);
      const errorMessage = error.message || '';
      if (errorMessage.includes('503') || errorMessage.includes('overloaded')) {
           toast({
            title: 'AI Service Unavailable',
            description: 'The AI model is currently overloaded or unavailable. Please try again in a few moments.',
            variant: 'destructive',
        });
      } else if (errorMessage.includes('deadline')) {
        toast({
            title: 'Request Timed Out',
            description: 'The analysis took too long to respond. Please try again.',
            variant: 'destructive',
        });
      } else {
        toast({
            title: 'Analysis Failed',
            description: 'Could not retrieve problem analysis. Please try again.',
            variant: 'destructive',
        });
      }
    }

    setIsLoading(false);
  };

  return (
    <Card className="xl:col-span-2">
        <CardHeader>
          <CardTitle>Constituency Problem Checker</CardTitle>
          <CardDescription>Select a constituency to analyze ongoing issues based on news reports.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex flex-col sm:flex-row gap-2 mb-6">
                <Select onValueChange={setConstituency} value={constituency}>
                    <SelectTrigger className="sm:w-1/3">
                        <SelectValue placeholder="Select a constituency" />
                    </SelectTrigger>
                    <SelectContent>
                        {constituencies.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                </Select>
                 <Select onValueChange={setLanguage} value={language}>
                    <SelectTrigger className="sm:w-1/3">
                        <Languages className="mr-2 h-4 w-4 text-muted-foreground" />
                        <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="English">English</SelectItem>
                        <SelectItem value="Assamese">Assamese</SelectItem>
                    </SelectContent>
                </Select>
                <Button onClick={handleAnalyze} disabled={isLoading || !constituency} className="sm:w-auto w-full">
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Search className="mr-2 h-4 w-4" />}
                    Analyze
                </Button>
            </div>

            <div className="space-y-4">
                {isLoading ? (
                    <div className="space-y-4">
                        {[...Array(2)].map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
                    </div>
                ) : result ? (
                    result.problems.length > 0 ? (
                        <Accordion type="single" collapsible className="w-full">
                            {result.problems.map((problem, index) => (
                                <AccordionItem key={index} value={`item-${index}`}>
                                    <AccordionTrigger>
                                        <div className='flex items-center gap-2'>
                                            <Badge variant={problem.severity === 'High' ? 'destructive' : problem.severity === 'Medium' ? 'secondary' : 'default'} className="capitalize">
                                                <SeverityIcon severity={problem.severity}/>
                                                <span className='ml-1'>{problem.severity}</span>
                                            </Badge>
                                            <span className='text-left'>{problem.title}</span>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent>
                                        <p className="text-sm text-muted-foreground mb-4">{problem.description}</p>
                                        <div className='space-y-2'>
                                            <h4 className='font-semibold text-xs'>Sources:</h4>
                                            {problem.sources.map((url, i) => (
                                                 <Button key={i} variant="link" asChild className="p-0 h-auto text-xs font-normal block truncate">
                                                    <a href={url} target="_blank" rel="noopener noreferrer">
                                                        {url} <ArrowRight className="ml-1 h-3 w-3 inline" />
                                                    </a>
                                                </Button>
                                            ))}
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    ) : (
                         <div className="text-center py-10">
                            <p className="text-muted-foreground">No specific problems found for {constituency} in recent news.</p>
                        </div>
                    )
                ) : (
                    <div className="text-center py-10">
                        <p className="text-muted-foreground">Analysis results will be shown here.</p>
                    </div>
                )}
            </div>
        </CardContent>
    </Card>
  );
}
