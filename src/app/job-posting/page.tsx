"use client"

import JobPostingForm from './JobPostingForm';
import React from 'react';

const Page = () => {


    return (
        <div className="flex flex-col justify-center items-center h-full">
            <div className="w-1/2 pb-4 text-start text-2xl font-bold">
                <span>Upload Job Posting</span>
            </div>
            <div className="w-1/2 bg-[hsl(0,0%,85%)] p-5 rounded-lg shadow-[inset_0_2px_10px_rgba(0,0,0,0.2)]">
                <JobPostingForm />
            </div>
        </div>
    )
}

export default Page;