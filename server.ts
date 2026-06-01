import express from 'express';
import path from 'path';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Custom robust CORS middleware to avoid external dependencies
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

app.use(express.json({ limit: '10mb' }));

// Lazy initializer for Google GenAI client to prevent startup crash if key is missing
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error('GEMINI_API_KEY environment variable is required. Please set it in the Secrets panel.');
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Ensure base API error response helper
function handleAPIError(res: express.Response, error: any, message: string) {
  console.error(`${message}:`, error);
  res.status(500).json({
    success: false,
    error: error instanceof Error ? error.message : String(error)
  });
}

/**
 * 1. AI API Route: Analyze Job Description
 * Extracts target competencies, keywords, profile metadata and seniority requirements.
 */
app.post('/api/analyze-jd', async (req, res) => {
  try {
    const { jdText } = req.body;
    if (!jdText || jdText.trim().length === 0) {
      return res.status(400).json({ success: false, error: 'Job description text is required' });
    }

    const ai = getAIClient();
    const prompt = `You are a Senior Staff Recruiter and ATS Expert.
Analyze the following Job Description (JD) and extract the critical elements needed to optimize a resume.
Provide your response strictly in the structured layout requested.

JOB DESCRIPTION:
"""
${jdText}
"""`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            success: { type: Type.BOOLEAN },
            jobTitle: { type: Type.STRING, description: "Normalized targeted job title" },
            seniorityLevel: { type: Type.STRING, description: "Intern, Junior, Mid-Level, Senior, Lead, Staff, Principal, or Management" },
            extrapolatedTone: { type: Type.STRING, description: "e.g., Bold and modern, deeply technical, enterprise leadership, energetic startup" },
            hardSkills: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Must-have hard skills, tech stacks, or domain expertises"
            },
            softSkills: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Crucial keywords for soft skills, methodologies, or collaborative competencies"
            },
            atsKeywords: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Linguistic keywords standard for ATS scanning inside this job family"
            },
            keyDeliverables: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Key responsibilities or deliverables requested"
            }
          },
          required: ["success", "jobTitle", "seniorityLevel", "extrapolatedTone", "hardSkills", "softSkills", "atsKeywords"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No response text from Gemini");
    }
    const parsed = JSON.parse(resultText);
    res.json(parsed);
  } catch (error) {
    handleAPIError(res, error, 'Error analyzing JD');
  }
});

/**
 * 2. AI API Route: Rephrase Resume Data
 * Rephrases summary, experience section bullets, and project bullets based on JDs.
 */
app.post('/api/rephrase', async (req, res) => {
  try {
    const { resumeData, jdData, originalJD, interestSetting, options } = req.body;
    // jdData is the outcome of analyze-jd. originalJD is the raw input.
    if (!resumeData) {
      return res.status(400).json({ success: false, error: 'Resume data is required' });
    }

    const ai = getAIClient();
    const isAtsFriendly = !!options?.isAtsFriendly;
    const toneAndStyleInput = interestSetting || 'Professional and technical';

    const prompt = `You are an elite SDE3 and Resume Optimizer.
Rephrase the candidate's resume content to strongly align with the targeted job of: ${jdData?.jobTitle || 'Target Role'} (${jdData?.seniorityLevel || 'Target Seniority'} level).
Make the resume content fully compatible with enterprise systems (like Workday Portal tracking engines).

CRITICAL CONSTRAINTS & COMPLIANCE RULES:
1. NEVER hallucinate facts, metrics, degree outcomes, or credentials that are not supplied in the original text.
2. If some bullets have metrics (e.g. "improved speed by 20%"), KEEP those numbers intact or reframe them more impactfully. Do not make up brand new metrics.
3. Optimize bullets using the STAR (Situation, Task, Action, Result) dynamic structure. Bold relevant keywords gently if appropriate, or keep clean.
4. Align paragraphs to the professional interest and tone setting: "${toneAndStyleInput}".
5. If ATS-friendly option is true (${isAtsFriendly}), prioritize standard, clear noun-leads and action words, ensuring common parsing engines correctly register skills.

UNPARSED JOB DESCRIPTION OUTLINE:
"""
${originalJD || 'No unparsed JD provided'}
"""

EXTRACTED TARGET DETAILS:
- Seniority: ${jdData?.seniorityLevel || 'Generic'}
- Key Hard Skills: ${(jdData?.hardSkills || []).join(', ')}
- Critical ATS Keywords: ${(jdData?.atsKeywords || []).join(', ')}

ORIGINAL RESUME DATA FOR REPHRASING:
- Original Executive Summary: "${resumeData.summary || ''}"
- Work Experience positions with nested bullets to rephrase (preserve work experience IDs exactly).
- Projects with nested bullets to rephrase (preserve project IDs exactly).

${JSON.stringify({
  summary: resumeData.summary || "",
  experience: (resumeData.experience || []).map((exp: any) => ({
    id: exp.id,
    jobTitle: exp.jobTitle,
    companyName: exp.companyName,
    bullets: exp.bullets || []
  })),
  projects: (resumeData.projects || []).map((proj: any) => ({
    id: proj.id,
    projectName: proj.projectName,
    bullets: proj.bullets || []
  }))
})}

Format the response strictly with the JSON schema requested.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: {
              type: Type.OBJECT,
              properties: {
                original: { type: Type.STRING },
                rephrased: { type: Type.STRING, description: "A high-impact summary optimized for the role" }
              },
              required: ["original", "rephrased"]
            },
            experience: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING, description: "Unique ID of the work experience match" },
                  jobTitle: { type: Type.STRING },
                  companyName: { type: Type.STRING },
                  bullets: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        original: { type: Type.STRING },
                        rephrased: { type: Type.STRING, description: "Strong STAR bullet optimization aligning to keyword matches" }
                      },
                      required: ["original", "rephrased"]
                    }
                  }
                },
                required: ["id", "bullets"]
              }
            },
            projects: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING, description: "Unique ID of the project match" },
                  projectName: { type: Type.STRING },
                  bullets: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        original: { type: Type.STRING },
                        rephrased: { type: Type.STRING, description: "Expanded target-aligned bullet point" }
                      },
                      required: ["original", "rephrased"]
                    }
                  }
                },
                required: ["id", "bullets"]
              }
            }
          },
          required: ["summary", "experience", "projects"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("Empty response from AI");
    const parsedResponse = JSON.parse(text);
    res.json({ success: true, data: parsedResponse });
  } catch (error) {
    handleAPIError(res, error, 'Error rephrasing resume');
  }
});

/**
 * 3. AI API Route: LinkedIn Profile Extractor + Gap Analysis
 * Takes a pasted LinkedIn profile page/draft text OR simulated file dump and extracts items.
 * Then runs a gap assessment with recommended additions (skills, credentials, experience).
 */
app.post('/api/linkedin-parse', async (req, res) => {
  try {
    const { profileText, currentResumeData } = req.body;
    if (!profileText || profileText.trim().length === 0) {
      return res.status(400).json({ success: false, error: 'LinkedIn profile description or text is required' });
    }

    const ai = getAIClient();
    const prompt = `You are an expert AI parser. Parse the following unformatted, copied text from a LinkedIn Profile.
Identify and structure:
- Certifications Mentioned: (Name, issuer, date/credential details if any)
- Education: (School, degree, field of study, dates)
- Positions: (Company name, title, date ranges, descriptions)
- Skills Listed
- Recommendation Summaries: (Any testimonial feedback, recommendations received, or implied testimonials. From recommendations text, extract the core qualitative skills mentioned by recommender)

TEXT:
"""
${profileText}
"""`;

    const parseResponse = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            positions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  jobTitle: { type: Type.STRING },
                  companyName: { type: Type.STRING },
                  dateRange: { type: Type.STRING },
                  description: { type: Type.STRING }
                },
                required: ["jobTitle", "companyName"]
              }
            },
            education: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  schoolName: { type: Type.STRING },
                  degree: { type: Type.STRING },
                  fieldOfStudy: { type: Type.STRING },
                  dateRange: { type: Type.STRING }
                },
                required: ["schoolName"]
              }
            },
            certifications: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  issuer: { type: Type.STRING },
                  date: { type: Type.STRING }
                },
                required: ["name", "issuer"]
              }
            },
            skills: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            impliedSkillsFromRecommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  recommenderName: { type: Type.STRING },
                  relationship: { type: Type.STRING },
                  quotedSkill: { type: Type.STRING, description: "A skill/quality cited explicitly in recommendation feedback" },
                  summarySnippet: { type: Type.STRING, description: "Quote or sentence emphasizing this skill" }
                },
                required: ["quotedSkill"]
              }
            }
          },
          required: ["positions", "education", "certifications", "skills", "impliedSkillsFromRecommendations"]
        }
      }
    });

    const parsedText = parseResponse.text;
    if (!parsedText) throw new Error("Empty LinkedIn parsing output from AI");
    const extractedLinkedIn = JSON.parse(parsedText);

    // Now, run an automated GAP ANALYSIS between the newly extracted LinkedIn profile data and the current resume data.
    const gapPrompt = `You are a Resume Comparator and Skill Tally Engine.
Analyze the differences between the LinkedIn profile we just extracted and the current resume data.
Find:
1. Certifications listed on LinkedIn but completely MISSING on the resume.
2. Skills list differences (missing from resume side).
3. Experience items or dates that differ (highlighting conflicts).
4. Qualitative testimonials (recommendations) that describe excellent strengths that can be highlighted in summary or projects.

CURRENT RESUME DATA:
${JSON.stringify({
  experience: (currentResumeData?.experience || []).map((e: any) => ({ jobTitle: e.jobTitle, companyName: e.companyName })),
  skills: (currentResumeData?.skills || []).flatMap((c: any) => c.skills || []),
  certifications: (currentResumeData?.certifications || []).map((c: any) => c.name)
})}

EXTRACTED LINKEDIN PROFILE DATA:
${JSON.stringify({
  positions: extractedLinkedIn.positions,
  skills: extractedLinkedIn.skills,
  certifications: extractedLinkedIn.certifications
})}

Identify precisely which elements from the LinkedIn data should be suggested as ADDITIONS, which elements represent MERGES (same thing but maybe with slightly different details), and which representing CONFLICTS.
Format the output strictly as the requested JSON.`;

    const gapResponse = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: gapPrompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            proposedCertificationsToAdd: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  issuer: { type: Type.STRING },
                  date: { type: Type.STRING },
                  reason: { type: Type.STRING }
                },
                required: ["name", "issuer"]
              }
            },
            proposedSkillsToAdd: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            positionConflicts: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  jobTitle: { type: Type.STRING },
                  companyName: { type: Type.STRING },
                  resumeVersion: { type: Type.STRING },
                  linkedInVersion: { type: Type.STRING },
                  conflictReason: { type: Type.STRING }
                },
                required: ["jobTitle", "companyName", "conflictReason"]
              }
            }
          },
          required: ["proposedCertificationsToAdd", "proposedSkillsToAdd", "positionConflicts"]
        }
      }
    });

    const gapText = gapResponse.text;
    if (!gapText) throw new Error("Empty Gap Analysis output from AI");
    const parsedGaps = JSON.parse(gapText);

    res.json({
      success: true,
      extracted: extractedLinkedIn,
      gaps: parsedGaps
    });

  } catch (error) {
    handleAPIError(res, error, 'Error analyzing LinkedIn data');
  }
});

// Configure Vite middleware or production build output
const initializeViteAndListen = async () => {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    console.log('Vite development middleware integrated.');
  } else {
    // Serve production static files from /dist
    const distPath = path.resolve('dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
    console.log('Serving production static build.');
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server started successfully. Accessible externally on port ${PORT}`);
  });
};

initializeViteAndListen().catch((err) => {
  console.error('Failed to initialize server:', err);
});
