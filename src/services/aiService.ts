"use client"

import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize the AI client
const getGenAI = () => {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_AI_API_KEY;
  
  if (!apiKey) {
    throw new Error("NEXT_PUBLIC_GOOGLE_AI_API_KEY is not set in environment variables");
  }
  
  return new GoogleGenerativeAI(apiKey);
};

export interface GenerateContentOptions {
  model?: string;
  prompt: string;
  temperature?: number;
  maxTokens?: number;
}

export interface AIResponse {
  text: string;
  success: boolean;
  error?: string;
}

/**
 * Check if error is a rate limit error (429)
 */
function isRateLimitError(error: any): boolean {
  const errorMessage = error?.message || "";
  const statusCode = error?.status || error?.statusCode || error?.response?.status;
  
  return (
    statusCode === 429 ||
    errorMessage.includes("429") ||
    errorMessage.includes("Resource exhausted") ||
    errorMessage.includes("rate limit") ||
    errorMessage.includes("quota")
  );
}

/**
 * Retry function with exponential backoff
 */
async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  initialDelay: number = 2000
): Promise<T> {
  let lastError: any;
  
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error: any) {
      lastError = error;
      
      // Only retry on rate limit errors
      if (!isRateLimitError(error) || attempt === maxRetries) {
        throw error;
      }
      
      // Calculate delay with exponential backoff: 1s, 2s, 4s
      const delay = initialDelay * Math.pow(2, attempt);
      
      console.log(`Rate limit hit. Retrying in ${delay}ms... (Attempt ${attempt + 1}/${maxRetries + 1})`);
      
      // Wait before retrying
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
  
  throw lastError;
}

/**
 * Format user-friendly error message
 */
function formatErrorMessage(error: any): string {
  if (isRateLimitError(error)) {
    return "API rate limit exceeded. The service is currently busy. Please wait a few moments and try again. If this persists, you may have reached your daily quota limit.";
  }
  
  const errorMessage = error?.message || "An unknown error occurred";
  
  if (errorMessage.includes("API key")) {
    return "Invalid API key. Please check your Google AI API key configuration.";
  }
  
  if (errorMessage.includes("network") || errorMessage.includes("fetch")) {
    return "Network error. Please check your internet connection and try again.";
  }
  
  return errorMessage;
}

/**
 * Generate content using Google Generative AI with retry logic
 */
export async function generateContent({
  model = "gemini-2.0-flash-exp",
  prompt,
  temperature = 0.7
  // maxTokens = 1024,/*  */
}: GenerateContentOptions): Promise<AIResponse> {
  try {
    const result = await retryWithBackoff(async () => {
      const genAI = getGenAI();
      const aiModel = genAI.getGenerativeModel({ 
        model,
        generationConfig: {
          temperature
        },
      });

      const result = await aiModel.generateContent(prompt);
      return result;
    });

    const response = await result.response;
    const text = response.text();

    return {
      text,
      success: true,
    };
  } catch (error: any) {
    console.error("Error generating content:", error);
    return {
      text: "",
      success: false,
      error: formatErrorMessage(error),
    };
  }
}

/**
 * Generate job description or enhance job posting content
 */
// export async function generateJobDescription(jobDetails: {
//   title?: string;
//   location?: string;
//   type?: string;
//   requirements?: string;
//   responsibilities?: string;
// }): Promise<AIResponse> {
//   const prompt = `Create a professional job description for the following position:

// Job Title: ${jobDetails.title || "Not specified"}
// Location: ${jobDetails.location || "Not specified"}
// Type: ${jobDetails.type || "Not specified"}
// Requirements: ${jobDetails.requirements || "Not specified"}
// Responsibilities: ${jobDetails.responsibilities || "Not specified"}

// Please generate a comprehensive, professional job description that includes:
// 1. A compelling job summary
// 2. Key responsibilities
// 3. Required qualifications
// 4. Preferred qualifications
// 5. Benefits and perks

// Format the response in a clear, professional manner suitable for a job posting.`;

//   return generateContent({
//     prompt,
//     model: "gemini-2.0-flash-exp",
//     temperature: 0.7,
//     maxTokens: 2048,
//   });
// }

/**
 * Parse and extract job information from a job posting text
 */
export async function parseJobPosting(jobPostingText: string): Promise<AIResponse> {
  const prompt = `Extract and structure the following job posting information into JSON format with these fields:
- jobTitle
- jobDescription
- jobLocation
- jobType
- jobCategory
- jobSalary
- jobExperience
- jobEducation
- jobSkills
- jobRequirements
- jobResponsibilities
- jobQualifications

Job Posting Text:
${jobPostingText}

Please return only valid JSON without markdown formatting.`;

  return generateContent({
    prompt,
    model: "gemini-2.0-flash-exp",
    temperature: 0.3,
    maxTokens: 2048,
  });
}

/**
 * Enhance job posting content with AI suggestions
 */
export async function enhanceJobContent(
  field: string,
  currentValue: string,
  context?: Record<string, string>
): Promise<AIResponse> {
  const prompt = `You are a professional job posting writer. Enhance the following ${field} field for a job posting:

Current ${field}: ${currentValue || "Not provided"}

Context about the job:
${context ? Object.entries(context).map(([key, value]) => `${key}: ${value}`).join('\n') : 'No additional context'}

Please provide an improved, professional version of the ${field}. Make it:
- Clear and concise
- Engaging and professional
- Specific and informative
- Suitable for attracting qualified candidates

Return only the enhanced content without explanations.`;

  return generateContent({
    prompt,
    model: "gemini-2.0-flash-exp",
    temperature: 0.6
  });
}

/**
 * Match resume with job description and provide detailed analysis
 */
export async function matchResumeWithJD(
  resumeText: string,
  jobDescription: string
): Promise<AIResponse> {
  const prompt = `Analyze how well the following resume matches the job description. Provide a comprehensive analysis including:

1. **Overall Match Score**: A percentage score (0-100%) indicating how well the resume matches the job requirements.

2. **Key Strengths**: List the main strengths and matching qualifications, skills, and experiences.

3. **Key Gaps**: List the missing qualifications, skills, or experiences that the job requires but are not present in the resume.

4. **Skills Match**: Detail which required skills are present and which are missing, with proficiency levels if mentioned in the resume.

5. **Experience Match**: Compare the required experience with the candidate's experience.

6. **Education Match**: Compare the required education with the candidate's education.

7. **Recommendations**: Provide actionable recommendations for the candidate to improve their resume for this specific role.

Please format your response in a clear, structured manner that is easy to read and understand.

**Job Description:**
${jobDescription}

**Resume Content:**
${resumeText}

Please provide a detailed analysis with the sections mentioned above.`;

  return generateContent({
    prompt,
    model: "gemini-2.0-flash-exp",
    temperature: 0.4,
  });
}

/**
 * Extract text from PDF file using Gemini's vision capabilities with retry logic
 */
export async function extractTextFromPDF(pdfFile: File): Promise<AIResponse> {
  try {
    // Convert PDF to base64 once (before retries)
    const base64 = await fileToBase64(pdfFile);
    const mimeType = pdfFile.type || "application/pdf";
    const base64Data = base64.split(',')[1]; // Remove data:application/pdf;base64, prefix
    
    const result = await retryWithBackoff(async () => {
      const genAI = getGenAI();
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });
      
      // Use Gemini's vision capability to extract text
      const result = await model.generateContent([
        {
          inlineData: {
            data: base64Data,
            mimeType,
          },
        },
        {
          text: "Extract all text content from this PDF resume. Return only the raw text content without any formatting or explanations. Include all sections: personal information, education, work experience, skills, certifications, projects, and any other relevant information.",
        },
      ]);
      
      return result;
    });
    
    const response = await result.response;
    const text = response.text();
    
    return {
      text,
      success: true,
    };
  } catch (error: any) {
    console.error("Error extracting text from PDF:", error);
    return {
      text: "",
      success: false,
      error: formatErrorMessage(error),
    };
  }
}

/**
 * Helper function to convert File to base64
 */
function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
}

