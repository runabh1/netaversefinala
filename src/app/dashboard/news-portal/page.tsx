'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Newspaper, ArrowRight } from 'lucide-react';
import { analyzeNews, NewsAnalysisOutput } from '@/ai/flows/news-analyzer';
import { Skeleton } from '@/components/ui/skeleton';

export default function NewsPortalPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [news, setNews] = useState<NewsAnalysisOutput | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const fetchNews = async () => {
      setIsLoading(true);
      try {
        const result = await analyzeNews();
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

    fetchNews();
  }, [toast]);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold font-headline">AI News Portal</h1>
        <p className="text-muted-foreground">Your daily brief of AI-summarized news from across Assam.</p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Newspaper className="text-primary" />
            Latest Headlines
          </CardTitle>
          <CardDescription>
            AI-powered summaries of the most important news. Click to read the full article.
          </CardDescription>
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
