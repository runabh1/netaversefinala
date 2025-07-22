'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'
import { Loader2, Sparkles, AlertTriangle, Smile, Meh, Frown } from 'lucide-react'
import { Progress } from '@/components/ui/progress'

type SentimentResult = {
  score: number;
  label: 'positive' | 'neutral' | 'negative';
  alertTriggered: boolean;
}

export default function SentimentAnalysisPage() {
  const [text, setText] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<SentimentResult | null>(null)
  const { toast } = useToast()

  const handleAnalyze = async () => {
    if (!text.trim()) {
      toast({
        title: 'Text is empty',
        description: 'Please paste some text to analyze.',
        variant: 'destructive',
      })
      return
    }

    setIsLoading(true)
    setResult(null)

    await new Promise(resolve => setTimeout(resolve, 2000))

    // Mocked logic to generate a result
    const score = Math.random() * 2 - 1; // -1 to 1
    let label: SentimentResult['label'];
    if (score > 0.2) label = 'positive';
    else if (score < -0.2) label = 'negative';
    else label = 'neutral';
    
    setResult({
      score,
      label,
      alertTriggered: score < -0.5 || score > 0.7,
    })

    setIsLoading(false)
    toast({
      title: 'Analysis Complete',
      description: 'Sentiment has been calculated.',
    })
  }
  
  const getProgressColor = (label: SentimentResult['label']) => {
    if (label === 'positive') return 'bg-green-500'
    if (label === 'negative') return 'bg-red-500'
    return 'bg-yellow-500'
  }

  const SentimentIcon = ({label}: {label: SentimentResult['label']}) => {
    if (label === 'positive') return <Smile className="h-8 w-8 text-green-500" />
    if (label === 'negative') return <Frown className="h-8 w-8 text-red-500" />
    return <Meh className="h-8 w-8 text-yellow-500" />
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold font-headline">Sentiment Analysis</h1>
        <p className="text-muted-foreground">Analyze Assamese text from social media, news, or WhatsApp chats.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Input Text</CardTitle>
            <CardDescription>Paste the text you want to analyze below.</CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="Paste text here..."
              className="min-h-[200px] font-code"
              value={text}
              onChange={(e) => setText(e.target.value)}
              disabled={isLoading}
            />
            <Button onClick={handleAnalyze} disabled={isLoading} className="mt-4 w-full">
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
              {isLoading ? 'Analyzing...' : 'Analyze Sentiment'}
            </Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Results</CardTitle>
            <CardDescription>The sentiment of the provided text will appear here.</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex items-center justify-center">
            {isLoading ? (
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
            ) : result ? (
              <div className="w-full space-y-4 text-center">
                {result.alertTriggered && (
                    <div className="flex items-center justify-center gap-2 p-3 rounded-md bg-destructive/10 text-destructive">
                        <AlertTriangle className="h-6 w-6" />
                        <p className="font-semibold">High Priority Alert Triggered!</p>
                    </div>
                )}
                <div className="flex items-center justify-center gap-4">
                    <SentimentIcon label={result.label} />
                    <div>
                        <p className="text-2xl font-bold capitalize font-headline">{result.label}</p>
                        <p className="text-muted-foreground">Score: {result.score.toFixed(2)}</p>
                    </div>
                </div>
                <Progress value={(result.score + 1) * 50} className="w-full h-3 [&>div]:bg-primary" />

              </div>
            ) : (
              <p className="text-muted-foreground">Results will be shown here after analysis.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
