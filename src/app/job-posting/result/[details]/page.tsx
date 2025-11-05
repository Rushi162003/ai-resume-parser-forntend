"use client"
import MarkdownPreview from '@uiw/react-markdown-preview';

export default function ResultPage({ params }: { params: { matchResult: string } }) {
    const { matchResult } = params;
    return (
        <div className="w-full h-full flex flex-col gap-4 bg-[hsl(0,0%,90%)] p-5 rounded-lg ">
            <MarkdownPreview source={matchResult} />
        </div>
    )
}
