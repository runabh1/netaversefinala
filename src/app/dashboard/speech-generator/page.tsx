'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Mic, Sparkles, Languages, Clipboard, ClipboardCheck } from 'lucide-react';
import { generateSpeech } from '@/ai/flows/speech-generator';
import { SpeechGeneratorInput, SpeechGeneratorOutput } from '@/ai/schemas/speech-generator-schemas';
import { Skeleton } from '@/components/ui/skeleton';

const constituencies = ["Jorhat", "Dibrugarh", "Guwahati", "Silchar", "Tezpur", "Nagaon", "Tinsukia"];
const tones = ["Inspirational", "Aggressive", "Formal", "Empathetic"];
const languages = ["Assamese", "English"];

export default function SpeechGeneratorPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [formState, setFormState] = useState<Partial<SpeechGeneratorInput>>({
    constituency: '',
    topic: '',
    language: 'Assamese',
    tone: 'Inspirational'
  });
  const [result, setResult] = useState<SpeechGeneratorOutput | null>(null);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (name: keyof SpeechGeneratorInput, value: string) => {
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleGenerate = async () => {
    const { constituency, topic, language, tone } = formState;
    if (!constituency || !topic || !language || !tone) {
      toast({
        title: 'Missing Information',
        description: 'Please fill out all fields to generate the speech.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const response = await generateSpeech(formState as SpeechGeneratorInput);
      setResult(response);
       toast({
        title: 'Speech Generated!',
        description: `Your ${tone.toLowerCase()} speech on "${topic}" is ready.`,
      });
    } catch (error) {
      console.error('Failed to generate speech:', error);
      toast({
        title: 'Generation Failed',
        description: 'Could not generate the speech. Please try again.',
        variant: 'destructive',
      });
    }

    setIsLoading(false);
  };
  
  const handleCopy = () => {
    if (result?.speech) {
      navigator.clipboard.writeText(result.speech);
      setCopied(true);
      toast({ title: 'Copied to clipboard!' });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold font-headline">AI Speech Generator</h1>
        <p className="text-muted-foreground">Craft powerful speeches tailored to any constituency and topic.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Speech Details</CardTitle>
            <CardDescription>Provide the details for the speech you want to generate.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="constituency">Constituency</Label>
                 <Select name="constituency" onValueChange={(value) => handleInputChange('constituency', value)} value={formState.constituency}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select constituency" />
                    </SelectTrigger>
                    <SelectContent>
                        {constituencies.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="topic">Topic / Occasion</Label>
                <Input id="topic" name="topic" placeholder="e.g., Road inauguration" value={formState.topic} onChange={(e) => handleInputChange('topic', e.target.value)} />
              </div>
            </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="language">Language</Label>
                    <Select name="language" onValueChange={(value) => handleInputChange('language', value)} value={formState.language}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                            {languages.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="tone">Tone</Label>
                    <Select name="tone" onValueChange={(value) => handleInputChange('tone', value)} value={formState.tone}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                            {tones.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
            </div>
          </CardContent>
           <CardFooter>
            <Button onClick={handleGenerate} disabled={isLoading} className="w-full">
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
              {isLoading ? 'Generating...' : 'Generate Speech'}
            </Button>
          </CardFooter>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Generated Speech</CardTitle>
            <CardDescription>The AI-generated speech will appear here. Review and edit as needed.</CardDescription>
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
                ) : result?.speech ? (
                    <div className='relative'>
                        <Textarea
                            readOnly
                            value={result.speech}
                            className="min-h-[250px] w-full font-code text-sm bg-muted"
                        />
                         <Button variant="ghost" size="icon" onClick={handleCopy} className="absolute top-2 right-2 h-7 w-7">
                            {copied ? <ClipboardCheck className="h-4 w-4 text-green-500" /> : <Clipboard className="h-4 w-4" />}
                         </Button>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                        <Mic className="h-10 w-10 mb-2"/>
                        <p>Your generated speech will be displayed here.</p>
                    </div>
                )}
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
