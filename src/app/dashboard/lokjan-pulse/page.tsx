'use client';

import { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2, AlertTriangle, Facebook, MessageCircle, Newspaper, HeartPulse, RefreshCw } from 'lucide-react';
import { analyzeSentimentAction } from './actions';
import { Post, LokJanPulseOutput } from '@/ai/schemas/lokjan-pulse-schemas';
import { Badge } from '@/components/ui/badge';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { ChartConfig, ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

// MOCKED DATA - In a real app, this would be fetched from a database/API
const initialPosts: Post[] = [
  { id: 1, source: "Facebook", author: "Ranjit Das", content: "The new road is a huge relief for our daily commute! Excellent work by the authorities.", timestamp: "2 hours ago", },
  { id: 2, source: "WhatsApp", author: "Local Group", content: "Water logging in our area is worse than ever after the rain. When will the municipality fix the drains?", timestamp: "5 hours ago", },
  { id: 3, source: "News", author: "Guwahati Times", content: "The government has announced a new scheme for local artisans, aiming to boost the handicraft industry.", timestamp: "1 day ago", },
  { id: 4, source: "Facebook", author: "Ankita Sharma", content: "Another power cut... this is unacceptable during exam season.", timestamp: "1 day ago", },
  { id: 5, source: "WhatsApp", author: "Friends Circle", content: "Has anyone noticed the garbage problem near the market? It's getting out of hand.", timestamp: "2 days ago", },
];


const chartConfig = {
  Positive: { label: "Positive", color: "hsl(var(--chart-2))" },
  Negative: { label: "Negative", color: "hsl(var(--destructive))" },
  Neutral: { label: "Neutral", color: "hsl(var(--muted-foreground))" },
} satisfies ChartConfig;


const SourceIcon = ({ source }: { source: 'Facebook' | 'WhatsApp' | 'News' }) => {
    switch (source) {
        case 'Facebook': return <Facebook className="h-4 w-4 text-blue-600" />;
        case 'WhatsApp': return <MessageCircle className="h-4 w-4 text-green-500" />;
        case 'News': return <Newspaper className="h-4 w-4 text-gray-700" />;
    }
}

export default function LokJanPulsePage() {
  const [isLoading, setIsLoading] = useState(true);
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [analysisResult, setAnalysisResult] = useState<LokJanPulseOutput | null>(null);
  const { toast } = useToast();
  
  const handleAnalyze = async (showToast = true) => {
    setIsLoading(true);

    if (showToast) {
        toast({
          title: 'Analyzing Public Pulse...',
          description: 'AI is processing the latest data from all sources.',
        });
    }

    try {
      const result = await analyzeSentimentAction({ posts });
      setAnalysisResult(result);
      if (showToast) {
        toast({
          title: 'Analysis Complete!',
          description: `Sentiment processed for ${result.posts.length} items.`,
        });
      }
    } catch (error) {
      console.error('Failed to analyze sentiment:', error);
      toast({
        title: 'Error',
        description: 'Failed to analyze public sentiment. Please try again.',
        variant: 'destructive',
      });
    }
    setIsLoading(false);
  };
  
  useEffect(() => {
    handleAnalyze(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sentimentChartData = useMemo(() => analysisResult?.sentimentData || [], [analysisResult]);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold font-headline flex items-center gap-2"><HeartPulse className='text-primary'/> LokJan Pulse</h1>
        <p className="text-muted-foreground">Real-time sentiment analysis from social media and news.</p>
      </header>
      
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
           <Card>
            <CardHeader>
              <CardTitle>Public Sentiment Overview</CardTitle>
              <CardDescription>A real-time snapshot of public sentiment across different platforms.</CardDescription>
            </CardHeader>
            <CardContent>
               {isLoading && !analysisResult ? (
                   <Skeleton className="h-[250px] w-full" />
               ) : (
                <ChartContainer config={chartConfig} className="min-h-[250px] w-full">
                    <BarChart accessibilityLayer data={sentimentChartData}>
                        <XAxis
                        dataKey="name"
                        stroke="#888888"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        />
                        <YAxis
                        stroke="#888888"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(value) => `${value}`}
                        />
                        <Tooltip
                            cursor={{ fill: 'hsla(var(--muted))' }}
                            content={<ChartTooltipContent />}
                        />
                        <Bar dataKey="value" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ChartContainer>
               )}
            </CardContent>
          </Card>

           <Card>
            <CardHeader>
                 <div className="flex items-center justify-between">
                    <div>
                        <CardTitle>Live Feed</CardTitle>
                        <CardDescription>Simulated data from FB, WhatsApp, and News.</CardDescription>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => handleAnalyze()} disabled={isLoading}>
                       <RefreshCw className={cn("mr-2 h-4 w-4", isLoading && "animate-spin")} />
                       Refresh
                    </Button>
                </div>
            </CardHeader>
            <CardContent className="space-y-4 max-h-[400px] overflow-y-auto">
                 {isLoading && (!analysisResult || analysisResult.posts.length === 0) ? (
                    <div className='space-y-4'>
                        {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-16 w-full" />)}
                    </div>
                ) : (analysisResult?.posts || []).map(post => (
                    <div key={post.id} className="flex gap-4 p-3 border rounded-lg">
                        <SourceIcon source={post.source} />
                        <div className="flex-1">
                            <div className="flex justify-between items-start">
                                <p className="font-semibold text-sm">{post.author}</p>
                                <p className="text-xs text-muted-foreground">{post.timestamp}</p>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">{post.content}</p>
                            {post.sentiment && (
                                <Badge variant={post.sentiment === 'Negative' ? 'destructive' : post.sentiment === 'Positive' ? 'secondary' : 'outline'} className="mt-2 text-xs">
                                    {post.sentiment}
                                </Badge>
                            )}
                        </div>
                    </div>
                ))}
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="text-destructive" />
                Triggered Alerts
              </CardTitle>
              <CardDescription>Alerts are triggered if anger sentiment is high.</CardDescription>
            </CardHeader>
            <CardContent>
                {isLoading && !analysisResult ? (
                     <div className='space-y-4'>
                        <Skeleton className="h-10 w-full" />
                    </div>
                ) : analysisResult?.alerts && analysisResult.alerts.length > 0 ? (
                    <ul className="space-y-3">
                        {analysisResult.alerts.map((alert, index) => (
                        <li key={index} className="flex items-start gap-3 p-3 bg-destructive/10 border border-destructive/20 rounded-md">
                            <AlertTriangle className="h-5 w-5 text-destructive mt-1 shrink-0" />
                            <p className="text-sm text-destructive-foreground font-medium">{alert}</p>
                        </li>
                        ))}
                    </ul>
                ) : (
                    <div className="text-center text-muted-foreground py-8">
                        <p>No active alerts.</p>
                    </div>
                )}
            </CardContent>
             <CardFooter>
                 <p className='text-xs text-muted-foreground'>System triggers alerts if anger > 40% for 2+ days (simulated).</p>
             </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
