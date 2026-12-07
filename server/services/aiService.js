import { GoogleGenAI } from '@google/genai';

export const analyzeContractWithAI = async (contractText) => {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const prompt = `You are a senior contract lawyer protecting independent freelancers and agencies. 
Analyze the following freelance/service contract and identify risky, unfair, or predatory clauses (such as IP theft before payment, unlimited revisions, net-90 payment delays, one-sided indemnification, non-competes, or unpaid kill fees).

Contract Text:
"""
${contractText.slice(0, 25000)}
"""`;

    const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema: {
                type: 'OBJECT',
                properties: {
                    overallRiskScore: {
                        type: 'INTEGER',
                        description: 'Risk score from 1 (very safe) to 100 (extremely dangerous)'
                    },
                    summary: {
                        type: 'STRING',
                        description: '2-3 sentence executive summary of the contract fairness'
                    },
                    flags: {
                        type: 'ARRAY',
                        items: {
                            type: 'OBJECT',
                            properties: {
                                severity: {
                                    type: 'STRING',
                                    description: 'Must be exactly one of: high, medium, or low'
                                },
                                clauseQuote: {
                                    type: 'STRING',
                                    description: 'Exact quote or summary of the risky clause'
                                },
                                issueExplanation: {
                                    type: 'STRING',
                                    description: 'Why this hurts the freelancer'
                                },
                                suggestedRewrite: {
                                    type: 'STRING',
                                    description: 'Fair, balanced replacement clause'
                                }
                            },
                            required: ['severity', 'clauseQuote', 'issueExplanation', 'suggestedRewrite']
                        }
                    },
                    negotiationEmail: {
                        type: 'STRING',
                        description: 'Polite, professional email to the client requesting these redline changes'
                    }
                },
                required: ['overallRiskScore', 'summary', 'flags', 'negotiationEmail']
            }
        }
    });

    const parsed = JSON.parse(response.text);

    if (Array.isArray(parsed.flags)) {
        parsed.flags = parsed.flags.map((flag) => {
            const cleanSeverity = String(flag.severity || 'medium').toLowerCase().trim();
            return {
                ...flag,
                severity: ['high', 'medium', 'low'].includes(cleanSeverity) ? cleanSeverity : 'medium'
            };
        });
    }

    return parsed;
};