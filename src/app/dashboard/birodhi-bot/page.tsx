'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Upload, Loader2, Lightbulb, MessageSquareQuote, Twitter, Languages } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { Separator } from '@/components/ui/separator'
import { analyzeOpponentMedia } from './actions'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

type AnalysisResult = {
  summary: string;
  counterpoints: string;
  draftTweets: string;
}

export default function BirodhiBotPage() {
  const [file, setFile] = useState<File | null>(null)
  const [fileName, setFileName] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [language, setLanguage] = useState('Assamese')
  const { toast } = useToast()

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setFileName(selectedFile.name)
      setResult(null)
    }
  }

  const handleAnalyze = async () => {
    if (!file) {
      toast({
        title: 'No file selected',
        description: 'Please upload a media file to analyze.',
        variant: 'destructive',
      })
      return
    }

    setIsLoading(true)
    setResult(null)

    try {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = async () => {
            const mediaDataUri = reader.result as string;
            const analysisResult = await analyzeOpponentMedia({ mediaDataUri, language });
            setResult(analysisResult);
            toast({
                title: 'Analysis Complete',
                description: 'Summary, counterpoints, and draft tweets have been generated.',
            });
        };
        reader.onerror = (error) => {
            console.error('File reading error:', error);
            toast({
                title: 'File Read Error',
                description: 'Could not read the selected file.',
                variant: 'destructive',
            });
        }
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
        <p className="text-muted-foreground">Analyze your opponent's media and generate instant counter-narratives.</p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Upload Media</CardTitle>
          <CardDescription>Upload a media file and select the language for the analysis.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="media-file">Media File</Label>
            <Input id="media-file" type="file" accept="audio/*,video/*" onChange={handleFileChange} className="cursor-pointer" />
            {fileName && <p className="text-sm text-muted-foreground mt-1">Selected: {fileName}</p>}
          </div>
           <div className="grid w-full max-w-sm items-center gap-1.5">
              <Label>Language</Label>
              <Select value={language} onValueChange={setLanguage}>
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
          <Button onClick={handleAnalyze} disabled={isLoading || !fileName} className="w-full sm:w-auto">
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
            {isLoading ? 'Analyzing...' : 'Analyze'}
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
