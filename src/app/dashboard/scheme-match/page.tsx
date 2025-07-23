'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Upload, FileJson, Wand2, Download, CheckCircle, XCircle } from 'lucide-react';
import { runSchemeMatch, SchemeMatchInput, SchemeMatchOutput } from './actions';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

const exampleJson = `{
  "schemes": [
    {
      "name": "Youth Startup Grant",
      "rules": [
        { "field": "age", "operator": "<=", "value": 35 },
        { "field": "income", "operator": "<=", "value": 500000 }
      ]
    },
    {
      "name": "Senior Citizen Pension",
      "rules": [
        { "field": "age", "operator": ">=", "value": 60 }
      ]
    },
    {
        "name": "Women Empowerment Fund",
        "rules": [
          { "field": "gender", "operator": "==", "value": "Female" },
          { "field": "income", "operator": "<=", "value": 800000 }
        ]
    }
  ]
}`;

export default function SchemeMatchPage() {
  const [voterCsvFile, setVoterCsvFile] = useState<File | null>(null);
  const [eligibilityJson, setEligibilityJson] = useState(exampleJson);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SchemeMatchOutput | null>(null);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === "text/csv") {
        setVoterCsvFile(file);
    } else {
        toast({
            title: "Invalid File Type",
            description: "Please upload a .csv file.",
            variant: "destructive"
        });
        setVoterCsvFile(null);
    }
  };

  const handleMatch = async () => {
    if (!voterCsvFile) {
        toast({ title: "Voter CSV required", description: "Please upload the voter list.", variant: "destructive" });
        return;
    }
    if (!eligibilityJson.trim()) {
        toast({ title: "Eligibility JSON required", description: "Please provide the scheme rules.", variant: "destructive" });
        return;
    }

    setIsLoading(true);
    setResult(null);

    try {
        const voterCsvData = await voterCsvFile.text();
        const input: SchemeMatchInput = {
            voterCsvData,
            eligibilityJsonData: eligibilityJson,
        };
        const response = await runSchemeMatch(input);
        setResult(response);
        toast({
            title: "Matching Complete",
            description: `Found ${response.matchedVoters.length} eligible matches.`,
        });
    } catch(error: any) {
        console.error("Scheme matching failed:", error);
        toast({
            title: "Matching Failed",
            description: error.message || 'Could not process the request. Check file formats.',
            variant: "destructive",
        })
    }
    setIsLoading(false);
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold font-headline">SchemeMatch</h1>
        <p className="text-muted-foreground">Match voters with eligible schemes and generate application documents.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>1. Upload Voter Data</CardTitle>
            <CardDescription>Upload a CSV file with voter information. Must include columns like 'name', 'age', 'income', etc.</CardDescription>
          </CardHeader>
          <CardContent>
            <Label htmlFor="voter-csv">Voter List (.csv)</Label>
            <div className="flex items-center gap-2 mt-2">
                <Input id="voter-csv" type="file" accept=".csv" onChange={handleFileChange} disabled={isLoading} />
                <Upload className="h-5 w-5 text-muted-foreground" />
            </div>
            {voterCsvFile && <p className="text-sm text-muted-foreground mt-2">Selected: {voterCsvFile.name}</p>}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>2. Define Scheme Rules</CardTitle>
            <CardDescription>Provide the scheme eligibility criteria in JSON format.</CardDescription>
          </CardHeader>
          <CardContent>
             <Label htmlFor="eligibility-json">Eligibility JSON</Label>
            <Textarea
                id="eligibility-json"
                value={eligibilityJson}
                onChange={(e) => setEligibilityJson(e.target.value)}
                className="min-h-[200px] font-code text-xs"
                disabled={isLoading}
            />
          </CardContent>
        </Card>
      </div>
      
      <div className="text-center">
        <Button size="lg" onClick={handleMatch} disabled={isLoading || !voterCsvFile}>
            {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Wand2 className="mr-2 h-5 w-5" />}
            {isLoading ? 'Matching Voters...' : 'Run SchemeMatch'}
        </Button>
      </div>

       {isLoading && (
        <Card>
          <CardHeader>
            <CardTitle>Matching Results</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          </CardContent>
        </Card>
      )}


      {result && (
        <Card>
            <CardHeader>
                <CardTitle>Matching Results</CardTitle>
                <CardDescription>
                    The following voters were found to be eligible for one or more schemes.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Voter Name</TableHead>
                            <TableHead>Voter ID</TableHead>
                            <TableHead>Eligible Scheme</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {result.matchedVoters.length > 0 ? (
                           result.matchedVoters.map((voter) => (
                                <TableRow key={voter.id}>
                                    <TableCell className="font-medium">{voter.name}</TableCell>
                                    <TableCell>{voter.id}</TableCell>
                                    <TableCell>{voter.scheme}</TableCell>
                                    <TableCell>
                                        <Badge variant={voter.status === 'Eligible' ? 'secondary' : 'outline'}>
                                            {voter.status === 'Eligible' ? <CheckCircle className="h-3 w-3 mr-1 text-green-500"/> : <XCircle className="h-3 w-3 mr-1"/>}
                                            {voter.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="outline" size="sm" disabled>
                                            <Download className="mr-2 h-4 w-4" />
                                            PDF
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center h-24">
                                    No eligible voters found based on the provided criteria.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
