# AI Service Integration

This directory contains the AI service integration for Google Generative AI (Gemini).

## Setup

1. Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

2. Create a `.env.local` file in the root of the project:
```env
NEXT_PUBLIC_GOOGLE_AI_API_KEY=your_api_key_here
```

3. Restart your development server after adding the environment variable.

## Usage

### Using the Service Directly

```typescript
import { generateContent, generateJobDescription, enhanceJobContent } from "@/services/aiService";

// Generate generic content
const result = await generateContent({
  prompt: "Write a job description for a software engineer",
  model: "gemini-2.0-flash-exp",
});
2
// Generate job description
const jobDesc = await generateJobDescription({
  title: "Software Engineer",
  location: "San Francisco, CA",
  type: "Full-time",
});

// Enhance a specific field
const enhanced = await enhanceJobContent(
  "jobDescription",
  "We are looking for a developer",
  { jobTitle: "Software Engineer" }
);
```

### Using the React Hook

```typescript
import { useAI } from "@/hooks/useAI";

function MyComponent() {
  const { loading, error, generate, enhanceField } = useAI({
    onSuccess: (response) => {
      console.log("Generated:", response.text);
    },
    onError: (error) => {
      console.error("Error:", error);
    },
  });

  const handleGenerate = async () => {
    const result = await generate("Write a job posting");
    if (result.success) {
      // Use result.text
    }
  };

  return (
    <button onClick={handleGenerate} disabled={loading}>
      {loading ? "Generating..." : "Generate"}
    </button>
  );
}
```

## Available Functions

- `generateContent()` - Generate content with a custom prompt
- `generateJobDescription()` - Generate a complete job description
- `parseJobPosting()` - Extract structured data from job posting text
- `enhanceJobContent()` - Enhance specific fields in job postings

## Models Available

- `gemini-2.0-flash-exp` (default) - Fast, experimental model
- `gemini-1.5-pro` - More capable but slower
- `gemini-1.5-flash` - Balanced option

