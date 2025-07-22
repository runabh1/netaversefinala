'use client';

import ProblemChecker from '@/components/dashboard/problem-checker';

export default function ProblemCheckerPage() {
  return (
    <div className="space-y-6">
       <header>
        <h1 className="text-3xl font-bold font-headline">Constituency Problem Checker</h1>
        <p className="text-muted-foreground">Analyze news to identify key issues in a selected constituency.</p>
      </header>
      <ProblemChecker />
    </div>
  );
}
