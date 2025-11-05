"use client"

import MarkdownPreview from '@uiw/react-markdown-preview';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function ResultPage() {
    const [matchResult, setMatchResult] = useState<string | null>(null);
    const router = useRouter();

    useEffect(() => {
        // Get result from sessionStorage
        const storedResult = sessionStorage.getItem('resumeMatchResult');
        
        if (storedResult) {
            setMatchResult(storedResult);
        } else {
            // If no result found, redirect back to job posting page
            router.push('/job-posting');
        }
    }, [router]);

    const handleBack = () => {
        router.push('/job-posting');
    };

    if (!matchResult) {
        return (
            <div className="w-full h-full flex items-center justify-center">
                <p>Loading...</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-4 h-full p-4">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Resume Match Analysis</h1>
                <Button onClick={handleBack} variant="outline">
                    Back to Analysis
                </Button>
            </div>
            
            <Card className="w-full bg-white overflow-hidden">
                <CardHeader>
                    <CardTitle className="text-2xl">Match Analysis Results</CardTitle>
                    <CardDescription>AI-powered analysis of how well the resume matches the job description</CardDescription>
                </CardHeader>
                <CardContent className="overflow-y-auto max-h-[calc(100vh-320px)]">
                    <div className="prose prose-sm max-w-none">
                        <MarkdownPreview 
                            source={matchResult}
                            style={{ backgroundColor: 'transparent', color: 'black' }}
                        />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

