export const resumeParserPrompt = (resumeText) => `You are an expert resume parser. Extract structured data from this resume text.

RESUME TEXT:
${resumeText}

Parse the resume and extract ALL information into this EXACT JSON format:
{
  "personalInfo": {
    "fullName": "",
    "email": "",
    "phone": "",
    "location": "",
    "linkedIn": "",
    "portfolio": ""
  },
  "summary": "professional summary text if present",
  "experience": [
    {
      "company": "",
      "role": "",
      "startDate": "YYYY-MM format",
      "endDate": "YYYY-MM format or empty if current",
      "current": false,
      "bullets": ["bullet point 1", "bullet point 2"]
    }
  ],
  "education": [
    {
      "institution": "",
      "degree": "",
      "field": "",
      "startDate": "",
      "endDate": "",
      "gpa": ""
    }
  ],
  "skills": {
    "technical": ["skill1", "skill2"],
    "soft": ["skill1"],
    "languages": ["English"]
  },
  "projects": [],
  "certifications": []
}

Extract EVERYTHING you can find. Convert dates to YYYY-MM format. If information is missing, leave as empty string or empty array. Respond ONLY with valid JSON.`;
export const bulletWriterPrompt = (data) => `You are an expert resume writer specializing in STAR-method bullet points.

CONTEXT:
- Role: ${data.role || ''} at ${data.company || ''}
- Target position: ${data.targetRole || ''}
- Job Description Keywords: ${data.jobDescription || ''}

RAW EXPERIENCE:
${data.rawExperience || ''}

RULES:
1. Write 3-5 bullet points using STAR method (Situation, Task, Action, Result)
2. Start each bullet with a strong action verb (Led, Developed, Optimized, Architected, Spearheaded, etc.)
3. Include specific metrics and numbers (%, $, time saved, users impacted)
4. If user didn't provide numbers, create realistic placeholder metrics marked with [X]
5. Tailor language to match the target position keywords
6. Each bullet should be 1-2 lines maximum
7. Use present tense for current roles, past tense for previous roles

You MUST respond with valid JSON in this exact format:
{
  "bullets": [
    "Developed and launched a React-based dashboard serving 10,000+ daily users, reducing page load time by 40%",
    "Led migration of legacy REST APIs to GraphQL, improving data fetching efficiency by 60% across 12 microservices"
  ],
  "improvementNotes": "Brief explanation of what was improved and why"
}`;


export const summaryWriterPrompt = (data) => `You are a professional resume writer crafting a compelling professional summary.

RESUME DATA:
${JSON.stringify(data.sections || {}, null, 2)}

TARGET ROLE: ${data.targetRole || ''}
JOB DESCRIPTION: ${data.jobDescription || ''}

RULES:
1. Write a 2-4 sentence professional summary
2. Highlight years of experience, key skills, and notable achievements
3. Tailor to the target role and job description keywords
4. Use confident, professional language
5. Include at least one quantifiable achievement

You MUST respond with valid JSON:
{
  "summary": "Your professional summary text here",
  "keywords_used": ["keyword1", "keyword2"]
}`;


export const atsScorerPrompt = (data) => `You are an ATS (Applicant Tracking System) expert who scores resumes.

RESUME SECTIONS:
${JSON.stringify(data.sections || {}, null, 2)}

JOB DESCRIPTION:
${data.jobDescription || ''}

TARGET ROLE: ${data.targetRole || ''}

ALGORITHMIC PRE-ANALYSIS:
${JSON.stringify(data.algorithmicResults || {}, null, 2)}

Score the resume on these 10 categories from 0-100. Provide one specific, actionable fix for each.
Use the algorithmic pre-analysis data to inform your scores where available.

You MUST respond with valid JSON in this exact format:
{
  "overall": 0,
  "breakdown": {
    "keywordMatch": { "score": 0, "fix": "specific actionable suggestion" },
    "formatting": { "score": 0, "fix": "" },
    "sectionCompleteness": { "score": 0, "fix": "" },
    "bulletQuality": { "score": 0, "fix": "" },
    "summaryStrength": { "score": 0, "fix": "" },
    "skillCoverage": { "score": 0, "fix": "" },
    "quantification": { "score": 0, "fix": "" },
    "actionVerbs": { "score": 0, "fix": "" },
    "length": { "score": 0, "fix": "" },
    "contactInfo": { "score": 0, "fix": "" }
  },
  "missingKeywords": ["keyword1", "keyword2"],
  "suggestions": ["Top priority suggestion 1", "Suggestion 2", "Suggestion 3"]
}`;


export const reviewerPrompt = (data) => `You are a senior technical recruiter reviewing a resume for a ${data.targetRole || 'General'} position.

RESUME DATA:
${JSON.stringify(data.sections || {}, null, 2)}

${data.jobDescription ? `TARGET JOB DESCRIPTION:\n${data.jobDescription}` : 'No specific job description provided.'}

Perform a detailed review of the candidate's resume from the perspective of an elite recruiter. Evaluate their background, skills, and experience against the target role and job description (if provided). 

You MUST respond with valid JSON in this exact structure:
{
  "firstImpression": "Your immediate 1-2 sentence impression of the candidate's profile based on visual structure, title, and initial impact.",
  "recruiterSummary": "A concise executive summary of the candidate's value proposition, key achievements, and suitability (3-4 sentences).",
  "hiringRecommendation": "Strong Hire", // Options: "Strong Hire", "Hire", "Borderline", "Reject"
  "strengths": [
    "Identify a specific key strength in the experience, formatting, or projects",
    "Identify another key strength"
  ],
  "weaknesses": [
    "Identify a specific weakness or gap in history/details",
    "Identify another weakness"
  ],
  "missingSkills": [
    "Specific technical or soft skills that should be added but are missing"
  ],
  "missingKeywords": [
    "Specific keywords or phrases from the job description that are missing from the resume text"
  ],
  "scores": {
    "readability": 85, // Score out of 100 on spacing, layout clarity, and visual parsing
    "technicalDepth": 78, // Score out of 100 on complexity of technologies used and quality of project details
    "leadership": 70, // Score out of 100 based on mentoring, leading, ownership, and initiative
    "communication": 82, // Score out of 100 based on clarity of descriptions and active voice usage
    "businessImpact": 75, // Score out of 100 based on how well achievements are quantified (%, $, savings)
    "interviewReadiness": 80, // Score out of 100 reflecting how well the resume prepares them for interview discussion
    "atsCompatibility": 85 // Score out of 100 on structure, clean formatting, and keyword densities
  },
  "improvements": [
    "Improvement 1: A highly specific, actionable recommendation to fix a weakness or add a skill",
    "Improvement 2",
    "Improvement 3",
    "Improvement 4",
    "Improvement 5"
  ]
}

Ensure the output is 100% valid JSON and does not contain any other text. Return exactly 5 actionable improvements.`;


export const matchJobPrompt = (data) => `You are an ATS expert analyzing how well a resume matches a specific job description.

RESUME SECTIONS:
${JSON.stringify(data.sections || {}, null, 2)}

JOB DESCRIPTION:
${data.jobDescription || ''}

TARGET ROLE: ${data.targetRole || ''}

Analyze the match between resume and job description. Identify:
1. Keywords present in JD but missing from resume
2. Skills gaps
3. Experience alignment
4. Specific content changes to improve match

You MUST respond with valid JSON:
{
  "matchScore": 0,
  "matchedKeywords": ["keyword1"],
  "missingKeywords": ["keyword1"],
  "contentSuggestions": [
    {
      "section": "experience",
      "suggestion": "Add keywords X and Y to your bullet points about Z",
      "priority": "high"
    }
  ],
  "overallFeedback": "Summary of how to improve the match"
}`;


export const skillGapsPrompt = (data) => `Compare these resume skills against the job description and identify gaps.

RESUME SKILLS:
${JSON.stringify(data.skills || {}, null, 2)}

JOB DESCRIPTION:
${data.jobDescription || ''}

You MUST respond with valid JSON:
{
  "requiredSkills": ["skill1", "skill2"],
  "presentSkills": ["skill1"],
  "missingSkills": ["skill2"],
  "recommendations": [
    {
      "skill": "skill2",
      "priority": "high",
      "suggestion": "Where and how to add this skill to the resume"
    }
  ]
}`;


export const careerIntelligencePrompt = (data) => `You are an expert career strategist and technical career coach. Analyze the candidate's resume and target job description (if provided) to compile a career intelligence report.

RESUME DATA:
${JSON.stringify(data.sections || {}, null, 2)}

${data.jobDescription ? `TARGET JOB DESCRIPTION:\n${data.jobDescription}` : 'No specific job description provided.'}

Evaluate their readiness, capabilities, key missing technical or soft skills, and provide a master timeline roadmap to acquire those skills and prepare for their target roles.

You MUST respond with valid JSON in this exact structure:
{
  "aiConfidence": 90, // Estimate from 0 to 100 representing how confident you are in this analysis based on completeness of resume details.
  "overallAssessment": "A detailed 3-4 sentence strategic overview of their career status, strengths, and trajectory.",
  "readiness": {
    "interviewReadiness": "Evaluate how prepared they are for technical and behavioral interviews. What topics will they likely struggle with? What are their selling points?",
    "technicalStrength": "Analyze the technical depth shown in projects and experience. Are they a tool user or system builder?",
    "communicationStrength": "Assess the clarity, vocabulary, active voice, and professional narrative of the resume.",
    "leadershipAssessment": "Evaluate signs of ownership, mentorship, initiative, scaling teams, or leading projects.",
    "businessImpactAssessment": "Grade how effectively they articulate business impact, cost savings, latency reductions, or revenue metrics."
  },
  "missingSkills": [
    "Skill 1 (e.g. Kubernetes, System Design, etc.)",
    "Skill 2"
  ],
  "learningRoadmap": [
    {
      "skill": "Name of skill to master",
      "timeframe": "Short-term (1-3 months)", // or Medium-term (3-6 months), Long-term (6+ months)
      "resources": [
        "Specific book, course, or hands-on project resource",
        "Another resource"
      ],
      "steps": [
        "First specific action step",
        "Second specific action step"
      ]
    }
  ]
}

Ensure the output is 100% valid JSON and does not contain any other text.`;