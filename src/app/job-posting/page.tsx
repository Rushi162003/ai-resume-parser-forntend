"use client"

import { Input } from '@/components/ui/input';
import React, { useState, useEffect } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { extractTextFromPDF, matchResumeWithJD } from '@/services/aiService';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useRouter } from 'next/navigation';

const Page = () => {

    const [jobDescription, setJobDescription] = useState("");
    const [jobResume, setJobResume] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [pdfPreviewUrl, setPdfPreviewUrl] = useState<string | null>(null);
    const [matchResult, setMatchResult] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();
    useEffect(() => {
        // Create object URL for PDF preview
        if (jobResume && jobResume.type === 'application/pdf') {
            const url = URL.createObjectURL(jobResume);
            setPdfPreviewUrl(url);

            // Cleanup function to revoke object URL
            return () => {
                URL.revokeObjectURL(url);
            };
        } else {
            setPdfPreviewUrl(null);
        }
    }, [jobResume]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        if (file && file.type === 'application/pdf') {
            setJobResume(file);
            setMatchResult(null);
            setError(null);
        } else {
            alert("Please upload a PDF file");
        }
    };

    const handleSubmit = async () => {
        if (!jobDescription.trim() || !jobResume) {
            setError("Please provide both job description and resume");
            return;
        }

        setLoading(true);
        setError(null);
        setMatchResult(null);

        try {
            // Step 1: Extract text from PDF
            const extractResult = await extractTextFromPDF(jobResume);

            if (!extractResult.success || !extractResult.text) {
                throw new Error(extractResult.error || "Failed to extract text from PDF");
            }

            // Step 2: Match resume with job description
            const matchResponse = await matchResumeWithJD(extractResult.text, jobDescription);

            if (!matchResponse.success) {
                throw new Error(matchResponse.error || "Failed to analyze resume match");
            }

            setMatchResult(matchResponse.text);
            // Store result in sessionStorage for the result page
            sessionStorage.setItem('resumeMatchResult', matchResponse.text);
            router.push('/job-posting/result');
        } catch (err: any) {
            setError(err?.message || "An error occurred while processing your request");
            console.error("Error:", err);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex flex-col gap-4 h-full">
            <div className="flex gap-4 h-full">
                <div className="w-full h-full flex flex-col gap-4 justify-center bg-[hsl(0,0%,90%)] p-5 rounded-lg ">
                    <div className="text-start text-2xl font-bold">
                        <span>Write Job Description</span>
                    </div>
                    {/* <JobPostingForm /> */}
                    <Textarea rows={32} placeholder="Enter job description" className='w-full border-1 border-gray-500 rounded-md' value={jobDescription} onChange={(e) => {
                        setJobDescription(e.target.value);
                        setMatchResult(null);
                        setError(null);
                    }} />
                    <Button type="submit" className='w-[50%]' onClick={handleSubmit} disabled={jobDescription.length === 0 || jobResume === null || loading}>
                        {loading ? 'Analyzing...' : 'Analyze Match'}
                    </Button>
                </div>
                <div className="w-full h-full flex flex-col gap-4 bg-[hsl(0,0%,90%)] p-5 rounded-lg ">
                    <div className="text-start text-2xl font-bold">
                        <span>Upload Resume</span>
                    </div>
                    <Input
                        type="file"
                        accept="application/pdf"
                        className='w-full border-1 border-gray-500 rounded-md'
                        onChange={handleFileChange}
                        disabled={loading}
                    />
                    {pdfPreviewUrl ? (
                        <div className="w-full border border-gray-300 rounded-md h-[600]">
                            <iframe
                                src={`${pdfPreviewUrl}#toolbar=0&navpanes=0&statusbar=0&messages=0&zoom=page-width`}
                                className="w-full h-full border-0 bg-white"
                                title="PDF Preview"
                            />
                        </div>
                    ) : (
                        <div className="flex-1 w-full border border-gray-300 rounded-md flex items-center justify-center text-gray-500 min-h-0">
                            <p>No PDF selected. Please upload a PDF file to preview.</p>
                        </div>
                    )}
                </div>
            </div>

            {error && (
                <Alert variant="destructive" className="bg-red-50 border-red-200">
                    <AlertDescription className="text-red-800">{error}</AlertDescription>
                </Alert>
            )}

            {/* {matchResult && (
                <Link href={`/job-posting/result/${matchResult}`}>
                    <Button>View Result</Button>
                </Link>

            )} */}
        </div>
    )
}

export default Page;