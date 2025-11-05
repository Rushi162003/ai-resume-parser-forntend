"use client"

import { useState } from "react";
import { generateContent, enhanceJobContent, generateJobDescription, parseJobPosting, AIResponse } from "@/services/aiService";

export interface UseAIOptions {
  onSuccess?: (response: AIResponse) => void;
  onError?: (error: string) => void;
}

export function useAI(options?: UseAIOptions) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleResponse = (response: AIResponse) => {
    setLoading(false);
    if (response.success) {
      setError(null);
      options?.onSuccess?.(response);
    } else {
      const errorMsg = response.error || "An error occurred";
      setError(errorMsg);
      options?.onError?.(errorMsg);
    }
    return response;
  };

  const generate = async (prompt: string) => {
    setLoading(true);
    setError(null);
    const response = await generateContent({ prompt });
    return handleResponse(response);
  };

  const enhanceField = async (field: string, currentValue: string, context?: Record<string, string>) => {
    setLoading(true);
    setError(null);
    const response = await enhanceJobContent(field, currentValue, context);
    return handleResponse(response);
  };

  const generateDescription = async (jobDetails: {
    title?: string;
    location?: string;
    type?: string;
    requirements?: string;
    responsibilities?: string;
  }) => {
    setLoading(true);
    setError(null);
    const response = await generateJobDescription(jobDetails);
    return handleResponse(response);
  };

  const parsePosting = async (jobPostingText: string) => {
    setLoading(true);
    setError(null);
    const response = await parseJobPosting(jobPostingText);
    return handleResponse(response);
  };

  return {
    loading,
    error,
    generate,
    enhanceField,
    generateDescription,
    parsePosting,
  };
}

