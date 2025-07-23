'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Loader2, Lightbulb, MessageSquareQuote, Twitter, Languages, Wand2 } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { Separator } from '@/components/ui/separator'
import { analyzeOpponentText } from './actions'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

type AnalysisResult = {
  summary: string;
  counterpoints: string;
  draftTweets: string;
}

export default function BirodhiBotPage() {
  const [opponentText, setOpponentText] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [language, setLanguage] = useState('Assamese')
  const { toast } = useToast()

  const handleAnalyze = async () => {
    if (!opponentText.trim()) {
      toast({
        title: 'No text provided',
        description: 'Please enter some text to analyze.',
        variant: 'destructive',
      })
      return
    }

    setIsLoading(true)
    setResult(null)

    try {
        const analysisResult = await analyzeOpponentText({ opponentText, language });
        setResult(analysisResult);
        toast({
            title: 'Analysis Complete',
            description: 'Summary, counterpoints, and draft tweets have been generated.',
        });
    } catch(error) {
        console.error('Analysis error:', error);
        toast({
            title: 'Analysis Failed',
            description: 'An error occurred during analysis.',
            variant: 'destructive',
        });
    }


    setIsLoading(false)
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold font-headline">BirodhiBot™</h1>
        <p className="text-muted-foreground">Analyze your opponent's text and generate instant counter-narratives.</p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Analyze Opponent's Text</CardTitle>
          <CardDescription>Paste your opponent's speech, article, or social media post below.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid w-full gap-1.5">
            <Label htmlFor="opponent-text">Opponent's Text</Label>
            <Textarea
              id="opponent-text"
              placeholder="Enter the text you want to analyze here..."
              className="min-h-[150px]"
              value={opponentText}
              onChange={(e) => setOpponentText(e.target.value)}
              disabled={isLoading}
            />
          </div>
           <div className="grid w-full max-w-sm items-center gap-1.5">
              <Label>Language for Analysis</Label>
              <Select value={language} onValueChange={setLanguage} disabled={isLoading}>
                <SelectTrigger>
                  <Languages className="mr-2 h-4 w-4 text-muted-foreground" />
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Assamese">Assamese</SelectItem>
                  <SelectItem value="English">English</SelectItem>
                  <SelectItem value="Hindi">Hindi</SelectItem>
                </SelectContent>
              </Select>
            </div>
        </CardContent>
         <CardFooter>
          <Button onClick={handleAnalyze} disabled={isLoading || !opponentText.trim()} className="w-full sm:w-auto">
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
            {isLoading ? 'Analyzing...' : 'Analyze Text'}
          </Button>
        </CardFooter>
      </Card>
      
      {result && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Lightbulb className="text-accent" /> Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed">{result.summary}</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><MessageSquareQuote className="text-accent" /> Counterpoints</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{result.counterpoints}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Twitter className="text-accent" /> Draft Tweets</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {result.draftTweets.split('\n\n').filter(t => t.trim()).map((tweet, index) => (
                  <div key={index}>
                    <p className="text-sm font-code whitespace-pre-wrap p-4 bg-muted rounded-md">{tweet}</p>
                    {index < result.draftTweets.split('\n\n').filter(t => t.trim()).length - 1 && <Separator className="my-4"/>}
                  </div>
                ))}
              </div>
            </CardContent>
             <CardFooter>
                <Button variant="ghost" onClick={() => navigator.clipboard.writeText(result.draftTweets)}>Copy Tweets</Button>
            </CardFooter>
          </Card>
        </div>
      )}
    </div>
  )
}
