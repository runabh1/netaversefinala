'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Loader2, FileDown, Languages, FileText } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { generateManifesto, GenerateManifestoInput, GenerateManifestoOutput } from '@/ai/flows/manifesto-generator'
import { Skeleton } from '@/components/ui/skeleton'

export default function ManifestoGeneratorPage() {
  const [manifestoText, setManifestoText] = useState('')
  const [language, setLanguage] = useState('Assamese')
  const [isGenerating, setIsGenerating] = useState(false)
  const [result, setResult] = useState<GenerateManifestoOutput | null>(null)
  const { toast } = useToast()

  const handleGenerate = async () => {
    if (!manifestoText.trim()) {
      toast({
        title: 'Input required',
        description: 'Please enter your manifesto ideas before generating.',
        variant: 'destructive',
      })
      return
    }

    setIsGenerating(true)
    setResult(null)
    
    try {
        const input: GenerateManifestoInput = {
            manifestoText,
            language: language as 'Assamese' | 'English',
        };
        const response = await generateManifesto(input);
        setResult(response);
        toast({
            title: 'Manifesto Generated!',
            description: 'Your manifesto text is ready for download.',
        });
    } catch (error) {
        console.error("Manifesto generation failed:", error);
        toast({
            title: 'Generation Failed',
            description: 'Could not generate the manifesto. Please try again.',
            variant: 'destructive',
        })
    }


    setIsGenerating(false)
  }
  
  const handleDownload = () => {
    if (!result?.fullManifestoText) return;
    const blob = new Blob([result.fullManifestoText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'manifesto.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <header>
        <div>
          <h1 className="text-3xl font-bold font-headline">AI Manifesto Generator</h1>
          <p className="text-muted-foreground">Generate a campaign manifesto from your written ideas.</p>
        </div>
      </header>
      
      <div>
        <Card>
          <CardHeader>
            <CardTitle>Create Your Manifesto</CardTitle>
            <CardDescription>
              Write down your core ideas, select a language, and let AI craft your vision.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="manifesto-text">1. Your Ideas & Vision</Label>
              <Textarea
                id="manifesto-text"
                placeholder="Enter your key points, vision for the future, and campaign promises here..."
                className="min-h-[150px]"
                value={manifestoText}
                onChange={(e) => setManifestoText(e.target.value)}
                disabled={isGenerating}
              />
            </div>
            <div className="space-y-2">
              <Label>2. Select Language</Label>
              <Select 
                value={language} 
                onValueChange={setLanguage}
                disabled={isGenerating}>
                <SelectTrigger className="w-full">
                   <Languages className="mr-2 h-4 w-4 text-muted-foreground" />
                  <SelectValue placeholder="Select a language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Assamese">Assamese</SelectItem>
                  <SelectItem value="English">English</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
          <CardFooter className="flex-col items-stretch space-y-4">
            <Button size="lg" onClick={handleGenerate} disabled={isGenerating}>
              {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FileText className="mr-2 h-5 w-5"/>}
              {isGenerating ? 'Generating...' : 'Generate Manifesto'}
            </Button>
            {isGenerating && (
                <div className="space-y-2 p-4 text-center">
                    <p className="text-sm text-muted-foreground">AI is drafting your manifesto... this may take a moment.</p>
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                </div>
            )}
            {result?.fullManifestoText && (
              <Button variant="secondary" size="lg" onClick={handleDownload}>
                  <FileDown className="mr-2 h-5 w-5" />
                  Download Manifesto (.txt)
              </Button>
            )}
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
