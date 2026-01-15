import { GoogleGenAI, Type } from "@google/genai";
import { PersonaInput, AnalysisResult, Language } from "../types";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables");
  }
  return new GoogleGenAI({ apiKey });
};

// 1. Generate Textual Analysis (Trends, Opportunities, Google Ads, Market Potential)
export const analyzePersonaMarket = async (persona: PersonaInput, lang: Language): Promise<AnalysisResult> => {
  const ai = getClient();
  
  const systemInstruction = `
    You are 'Go Go Search', an elite market intelligence AI.
    Your objective is to perform a deep, cross-validated analysis of a specific user persona to find profitable market gaps.
    
    CRITICAL LANGUAGE RULE: 
    ALL OUTPUT MUST BE IN ${lang === 'pt-BR' ? 'PORTUGUESE (BRAZIL)' : 'ENGLISH'}.
    Do not output mixed languages. Translate everything, including marketing terms if appropriate for the region.

    CRITICAL REQUIREMENTS:
    1. **Market Potential**: Estimate the REAL estimated audience size (TAM) number for this specific persona in the specific country.
    2. **15+ Opportunities**: Generate exactly 15 distinct product/service opportunities that solve the persona's pain points. 
    3. **50+ Keywords**: In the Google Ads section, generate a total of at least 50 keywords distributed across Ad Groups. Focus on "Exact", "Phrase", and "Broad" match types.
    4. **Copy-Paste Ready**: Ads headlines/descriptions must use maximum character counts allowed by Google.
    5. **Links**: Generate valid-looking search URLs for the product opportunities (e.g. search query links for Amazon/Google).
  `;

  const prompt = `
    PERFORM DEEP ANALYSIS FOR:
    - Demographics: ${persona.age}y/o, ${persona.gender}, ${persona.country}, ${persona.language}.
    - Economic Context: ${persona.average_income}.
    - Psychographics: Interests in ${persona.main_interests}. Pain points: ${persona.main_pain_points}. Deep desires: ${persona.desires}.
    - Behavior: ${persona.buying_behavior}. Tech Level: ${persona.digital_sophistication}.

    REQUIRED OUTPUTS (JSON):
    1. **Persona Profile**: Detailed psychological breakdown.
    2. **Market Potential**: Estimated audience size number, location, market maturity, and opportunity rating.
    3. **Trends**: 5 high-velocity keywords with reasons.
    4. **Opportunities**: 15 distinct product ideas with gap analysis and 'searchLinks' (Amazon/Google search URLs).
    5. **Google Ads**: Complete campaign structure (Headlines (15), Descriptions (4), Keywords (Total >50), Negative Keywords).
    6. **Suppliers**: 3 viable supplier types.
  `;

  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      personaProfile: {
        type: Type.OBJECT,
        properties: {
          psychologicalSummary: { type: Type.STRING },
          economicProfile: { type: Type.STRING },
          buyingTrigger: { type: Type.STRING },
          trustObjection: { type: Type.STRING },
          contentConsumptionStyle: { type: Type.STRING },
          colorPreferenceHex: { type: Type.STRING },
        },
        required: ["psychologicalSummary", "economicProfile", "buyingTrigger", "trustObjection", "contentConsumptionStyle", "colorPreferenceHex"]
      },
      marketPotential: {
        type: Type.OBJECT,
        properties: {
            estimatedAudienceSize: { type: Type.STRING },
            audienceLocation: { type: Type.STRING },
            marketMaturity: { type: Type.STRING, enum: ['Emerging', 'Growing', 'Mature', 'Saturated'] },
            opportunityRating: { type: Type.STRING }
        },
        required: ["estimatedAudienceSize", "audienceLocation", "marketMaturity", "opportunityRating"]
      },
      opportunities: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            type: { type: Type.STRING, enum: ["Physical", "Digital"] },
            confidenceScore: { type: Type.NUMBER },
            estimatedMargin: { type: Type.STRING },
            saturation: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
            competitionOverview: { type: Type.STRING },
            gapAnalysis: { type: Type.STRING },
            searchLinks: { 
                type: Type.ARRAY, 
                items: { type: Type.OBJECT, properties: { label: {type: Type.STRING}, url: {type: Type.STRING} }, required: ["label", "url"] } 
            }
          },
          required: ["title", "description", "type", "confidenceScore", "estimatedMargin", "saturation", "competitionOverview", "gapAnalysis", "searchLinks"]
        }
      },
      trends: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            keyword: { type: Type.STRING },
            metrics: {
              type: Type.OBJECT,
              properties: {
                growth90d: { type: Type.NUMBER },
                growth30d: { type: Type.NUMBER },
                growth7d: { type: Type.NUMBER },
              },
              required: ["growth90d", "growth30d", "growth7d"]
            },
            competitionLevel: { type: Type.NUMBER },
            intent: { type: Type.STRING, enum: ["Informational", "Commercial", "Transactional", "ProblemSolving"] },
            isProblemDriven: { type: Type.BOOLEAN },
            isPurchaseIntent: { type: Type.BOOLEAN },
            reason: { type: Type.STRING }
          },
          required: ["keyword", "metrics", "competitionLevel", "intent", "isProblemDriven", "isPurchaseIntent", "reason"]
        }
      },
      googleAds: {
        type: Type.OBJECT,
        properties: {
          campaignName: { type: Type.STRING },
          campaignObjective: { type: Type.STRING },
          campaignType: { type: Type.STRING },
          biddingStrategy: { type: Type.STRING },
          dailyBudgetSuggestion: { type: Type.STRING },
          negativeKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
          adGroups: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                focus: { type: Type.STRING },
                keywords: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      keyword: { type: Type.STRING },
                      matchType: { type: Type.STRING, enum: ["Exact", "Phrase", "Broad"] },
                      intentExplanation: { type: Type.STRING }
                    },
                    required: ["keyword", "matchType", "intentExplanation"]
                  }
                },
                ads: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      headlines: { type: Type.ARRAY, items: { type: Type.STRING } },
                      descriptions: { type: Type.ARRAY, items: { type: Type.STRING } },
                      path1: { type: Type.STRING },
                      path2: { type: Type.STRING }
                    },
                    required: ["headlines", "descriptions", "path1", "path2"]
                  }
                }
              },
              required: ["name", "focus", "keywords", "ads"]
            }
          },
          extensions: {
            type: Type.OBJECT,
            properties: {
              sitelinks: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { text: { type: Type.STRING }, description: { type: Type.STRING }}, required: ["text", "description"] } },
              callouts: { type: Type.ARRAY, items: { type: Type.STRING } },
              structuredSnippets: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["sitelinks", "callouts", "structuredSnippets"]
          },
          landingPageAdvice: { type: Type.STRING }
        },
        required: ["campaignName", "campaignObjective", "campaignType", "biddingStrategy", "dailyBudgetSuggestion", "negativeKeywords", "adGroups", "extensions", "landingPageAdvice"]
      },
      supplierSuggestions: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            type: { type: Type.STRING },
            feasibility: { type: Type.STRING },
          },
          required: ["name", "type", "feasibility"]
        }
      }
    },
    required: ["personaProfile", "marketPotential", "opportunities", "trends", "googleAds", "supplierSuggestions"]
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        tools: [{ googleSearch: {} }] 
      }
    });

    const text = response.text;
    if (!text) throw new Error("Empty response from Gemini");
    
    return JSON.parse(text) as AnalysisResult;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};

export const generatePersonaAvatar = async (promptText: string): Promise<string> => {
    // Deprecated for now based on strict UI mode, but keeping function for type safety if needed later.
    return ""; 
};