'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Mic, Loader2, FileDown, Languages, Star, Lock } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

const isSubscribed = false; // Mock subscription status

export default function ManifestoGeneratorPage() {
  const [isRecording, setIsRecording] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [manifestoReady, setManifestoReady] = useState(false)
  const { toast } = useToast()

  const handleRecord = () => {
    setIsRecording(!isRecording)
    setManifestoReady(false)
    if (!isRecording) {
      toast({ title: "Recording started", description: "Speak your vision clearly. Click again to stop."})
    } else {
      toast({ title: "Recording stopped", description: "Voice input captured."})
    }
  }

  const handleGenerate = async () => {
    if (!isSubscribed) {
       toast({
        title: 'Premium Feature Locked',
        description: 'Please upgrade your plan to use the AI Manifesto Generator.',
        variant: 'destructive',
        action: <Button asChild><Link href="/dashboard/settings">Upgrade</Link></Button>
      })
      return
    }

    if(isRecording) {
        toast({ title: 'Please stop recording first', variant: 'destructive'})
        return
    }

    setIsGenerating(true)
    setManifestoReady(false)
    await new Promise(resolve => setTimeout(resolve, 5000))
    setIsGenerating(false)
    setManifestoReady(true)
    toast({ title: 'Manifesto Generated!', description: 'Your 10-page PDF manifesto is ready for download.'})
  }

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold font-headline">AI Manifesto Generator</h1>
          <p className="text-muted-foreground">Generate a 10-page campaign manifesto from your voice.</p>
        </div>
        <Badge variant={isSubscribed ? "default" : "destructive"} className="gap-1.5">
            {isSubscribed ? <Star className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
            {isSubscribed ? 'Premium Active' : 'Premium Feature'}
        </Badge>
      </header>
      
      <div className={`relative ${!isSubscribed ? 'opacity-50 pointer-events-none' : ''}`}>
        {!isSubscribed && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-background/60 backdrop-blur-sm rounded-lg">
                <Lock className="h-12 w-12 text-primary mb-4" />
                <h3 className="font-headline text-xl font-semibold">Feature Locked</h3>
                <p className="text-muted-foreground">Upgrade to a premium plan to access.</p>
                <Button asChild className="mt-4">
                    <Link href="/dashboard/settings">Upgrade Now</Link>
                </Button>
            </div>
        )}
        <Card>
          <CardHeader>
            <CardTitle>Create Your Manifesto</CardTitle>
            <CardDescription>
              Record your core ideas, select a language, and let AI craft your vision.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>1. Voice Input</Label>
              <Button
                variant={isRecording ? 'destructive' : 'outline'}
                size="lg"
                className="w-full"
                onClick={handleRecord}
                disabled={isGenerating}
              >
                <Mic className="mr-2 h-5 w-5" />
                {isRecording ? 'Stop Recording' : 'Start Recording'}
              </Button>
            </div>
            <div className="space-y-2">
              <Label>2. Select Language</Label>
              <Select defaultValue="Assamese" disabled={isGenerating || isRecording}>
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
            <Button size="lg" onClick={handleGenerate} disabled={isRecording || isGenerating}>
              {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              {isGenerating ? 'Generating...' : 'Generate Manifesto'}
            </Button>
            {manifestoReady && (
              <Button variant="secondary" size="lg" asChild>
                <a href="#" download="manifesto.pdf">
                  <FileDown className="mr-2 h-5 w-5" />
                  Download PDF Manifesto
                </a>
              </Button>
            )}
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
