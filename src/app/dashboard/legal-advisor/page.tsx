
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Scale, Languages, Wand2, Clipboard, ClipboardCheck } from 'lucide-react';
import { getLegalAdvice } from './actions';
import { LegalAdvisorInput, LegalAdvisorOutput } from '@/ai/schemas/legal-advisor-schemas';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';

export default function LegalAdvisorPage() {
  const [query, setQuery] = useState('');
  const [language, setLanguage] = useState('English');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<LegalAdvisorOutput | null>(null);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleGetAdvice = async () => {
    if (!query.trim()) {
      toast({
        title: 'No query provided',
        description: 'Please enter a question or topic for advice.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const adviceResult = await getLegalAdvice({ query, language } as LegalAdvisorInput);
      setResult(adviceResult);
      toast({
        title: 'Advice Generated',
        description: 'Your legal and political guidance is ready.',
      });
    } catch (error) {
      console.error('Advice generation error:', error);
      toast({
        title: 'Generation Failed',
        description: 'An error occurred while generating advice. Please try again.',
        variant: 'destructive',
      });
    }

    setIsLoading(false);
  };
  
  const handleCopy = () => {
    if (result?.advice) {
      navigator.clipboard.writeText(result.advice);
      setCopied(true);
      toast({ title: 'Copied to clipboard!' });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
          <Scale className="text-primary" />
          Legal & Political Advisor
        </h1>
        <p className="text-muted-foreground">Your AI guide for legal compliance and political strategy.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Ask for Guidance</CardTitle>
            <CardDescription>Enter your question about laws, policies, campaign strategies, or speeches.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="query-text">Your Question</Label>
              <Textarea
                id="query-text"
                placeholder="e.g., 'Explain the key points of the latest MSME subsidy scheme.' or 'Is it permissible to make this statement during a campaign speech...?'"
                className="min-h-[150px]"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <Label>Language for Response</Label>
              <Select value={language} onValueChange={setLanguage} disabled={isLoading}>
                <SelectTrigger>
                  <Languages className="mr-2 h-4 w-4 text-muted-foreground" />
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="English">English</SelectItem>
                  <SelectItem value="Hindi">Hindi</SelectItem>
                  <SelectItem value="Assamese">Assamese</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={handleGetAdvice} disabled={isLoading || !query.trim()} className="w-full">
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
              {isLoading ? 'Generating...' : 'Get Advice'}
            </Button>
          </CardFooter>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Generated Advice</CardTitle>
            <CardDescription>The AI-generated guidance will appear here. Always verify critical advice with a human expert.</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex items-center justify-center">
            <div className="w-full h-full relative">
              {isLoading ? (
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-4/6" />
                  <Skeleton className="h-4 w-full" />
                </div>
              ) : result?.advice ? (
                <div className="relative">
                  <Textarea
                    readOnly
                    value={result.advice}
                    className="min-h-[280px] w-full font-code text-sm bg-muted whitespace-pre-wrap"
                  />
                  <Button variant="ghost" size="icon" onClick={handleCopy} className="absolute top-2 right-2 h-7 w-7">
                    {copied ? <ClipboardCheck className="h-4 w-4 text-green-500" /> : <Clipboard className="h-4 w-4" />}
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                  <Scale className="h-10 w-10 mb-2" />
                  <p>Your generated advice will be displayed here.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
