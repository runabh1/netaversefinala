'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Newspaper, ArrowRight, Languages, RefreshCw } from 'lucide-react';
import { analyzeNews } from '@/ai/flows/news-analyzer';
import { NewsAnalysisOutput } from '@/ai/schemas/news-analyzer-schemas';
import { Skeleton } from '@/components/ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';

export default function NewsPortalPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [news, setNews] = useState<NewsAnalysisOutput | null>(null);
  const [language, setLanguage] = useState('English');
  const { toast } = useToast();

  const fetchNews = async (lang: string) => {
    setIsLoading(true);
    setNews(null);
    try {
      const result = await analyzeNews({ language: lang });
      setNews(result);
    } catch (error) {
      console.error('Failed to fetch news:', error);
      toast({
        title: 'Error',
        description: 'Failed to fetch the latest news. Please try again later.',
        variant: 'destructive',
      });
    }
    setIsLoading(false);
  };
  
  useEffect(() => {
    fetchNews(language);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Fetch on initial load with default language

  const handleRefresh = () => {
    toast({
        title: 'Refreshing news...',
        description: `Fetching the latest headlines in ${language}.`
    });
    fetchNews(language);
  };

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang);
    fetchNews(lang);
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold font-headline">AI News Portal</h1>
        <p className="text-muted-foreground">Your daily brief of AI-summarized news from across Assam.</p>
      </header>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className='flex-1'>
               <div className="flex items-center gap-2">
                <CardTitle className="flex items-center gap-2">
                  <Newspaper className="text-primary" />
                  Latest Headlines
                </CardTitle>
                 <Button variant="ghost" size="icon" onClick={handleRefresh} disabled={isLoading}>
                    <RefreshCw className={cn("h-4 w-4", isLoading && "animate-spin")} />
                    <span className="sr-only">Refresh</span>
                 </Button>
               </div>
              <CardDescription className="mt-2">
                AI-powered summaries of the most important news. Click to read the full article.
              </CardDescription>
            </div>
            <div className="w-full sm:w-48">
              <Select onValueChange={handleLanguageChange} value={language} disabled={isLoading}>
                <SelectTrigger>
                  <Languages className="mr-2 h-4 w-4 text-muted-foreground" />
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="English">English</SelectItem>
                  <SelectItem value="Assamese">Assamese</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              {[...Array(4)].map((_, i) => (
                 <div key={i} className="space-y-2">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                    <Skeleton className="h-4 w-1/4" />
                 </div>
              ))}
            </div>
          ) : news && news.articles.length > 0 ? (
            <div className="space-y-6">
              {news.articles.map((article, index) => (
                <div key={index} className="border-b pb-4 last:border-b-0 last:pb-0">
                  <h3 className="font-semibold font-headline text-lg">{article.headline}</h3>
                  <p className="text-sm text-muted-foreground mt-1 mb-2">Source: {article.source}</p>
                  <p className="text-sm leading-relaxed">{article.summary}</p>
                  <Button variant="link" asChild className="p-0 h-auto mt-2">
                    <a href={article.url} target="_blank" rel="noopener noreferrer">
                      Read Full Article <ArrowRight className="ml-1 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-8">
              No news articles could be fetched at this time.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
