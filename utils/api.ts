import { TokenData, AnalysisReport } from '../types';
import { formatLargeNumber, formatPercentage } from './formatters';

const API_KEY = ""; // Note: API Key was empty in original code
const TEXT_MODEL_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${API_KEY}`;
const TTS_MODEL_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`;

const fetchWithRetry = async (url: string, options: RequestInit, retries = 3): Promise<Response> => {
    for (let i = 0; i < retries; i++) {
        try {
            return await fetch(url, options);
        } catch (error) {
            if (i === retries - 1) throw error;
            const delay = Math.pow(2, i) * 1000 + Math.random() * 1000;
            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }
    throw new Error('Fetch failed after all retries.');
};

export const generateAnalysis = async (token: TokenData): Promise<AnalysisReport> => {
    const systemPrompt = `You are a world-class crypto analyst specializing in memecoin discovery and sentiment analysis. Analyze the following token's publicly available information. Provide a concise, single-paragraph summary focused on the current market sentiment, recent activity, and potential risk/reward. The user is asking about the token "${token.name} (${token.symbol})". Your response must be in JSON format.`;

    const userQuery = `Current metrics for ${token.name} (${token.symbol}): Market Cap $${formatLargeNumber(token.marketCap)}, 24h Volume $${formatLargeNumber(token.volume24h)}, 1h change ${formatPercentage(token.change1h)}, 24h change ${formatPercentage(token.change24h)}, launched ${token.timeSinceLaunch} ago. Social Score ${token.socialScore}/10, Whale Score ${token.whaleScore}/10. Please use real-time web search results to provide context, focusing on recent news or social trends.`;

    const payload = {
        contents: [{ parts: [{ text: userQuery }] }],
        tools: [{ "google_search": {} }],
        systemInstruction: { parts: [{ text: systemPrompt }] },
        generationConfig: {
            responseMimeType: "application/json",
            responseSchema: {
                type: "OBJECT",
                properties: {
                    sentiment: { type: "STRING", description: "Overall sentiment: Bullish, Bearish, or Neutral." },
                    keyFindings: { type: "STRING", description: "A single paragraph summary of the market and social findings." }
                },
                propertyOrdering: ["sentiment", "keyFindings"]
            }
        }
    };

    try {
        const response = await fetchWithRetry(TEXT_MODEL_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const result = await response.json();
        const candidate = result.candidates?.[0];
        const text = candidate?.content?.parts?.[0]?.text;

        if (text) {
            const parsedJson = JSON.parse(text);
            let sources = [];
            const groundingMetadata = candidate.groundingMetadata;
            if (groundingMetadata && groundingMetadata.groundingAttributions) {
                sources = groundingMetadata.groundingAttributions
                    .map((attribution: any) => ({
                        uri: attribution.web?.uri || '#',
                        title: attribution.web?.title || 'External Source',
                    }))
                    .filter((source: any) => source.uri && source.title);
            }

            return { ...parsedJson, sources };
        }
        throw new Error('Analysis generation failed.');
    } catch (e) {
        console.error("Gemini API Analysis Error:", e);
        return { sentiment: 'Error', keyFindings: 'Could not generate analysis report due to a network or API error.', sources: [] };
    }
};

export const textToSpeech = async (text: string): Promise<string> => {
    const payload = {
        contents: [{ parts: [{ text: text }] }],
        generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: {
                voiceConfig: {
                    prebuiltVoiceConfig: { voiceName: "Kore" }
                }
            }
        },
        model: "gemini-2.5-flash-preview-tts"
    };

    try {
        const response = await fetchWithRetry(TTS_MODEL_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const result = await response.json();
        const part = result?.candidates?.[0]?.content?.parts?.[0];
        const audioData = part?.inlineData?.data;
        const mimeType = part?.inlineData?.mimeType;

        if (audioData && mimeType && mimeType.startsWith("audio/")) {
            const pcmData = base64ToArrayBuffer(audioData);
            const sampleRate = 24000;
            const pcm16 = new Int16Array(pcmData);
            const wavBlob = pcmToWav(pcm16, sampleRate);
            return URL.createObjectURL(wavBlob);
        }
        throw new Error('TTS audio generation failed.');
    } catch (e) {
        console.error("Gemini TTS API Error:", e);
        return '';
    }
};

const base64ToArrayBuffer = (base64: string): ArrayBuffer => {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes.buffer;
};

const pcmToWav = (pcm16: Int16Array, sampleRate: number): Blob => {
    const numChannels = 1;
    const bytesPerSample = 2;
    const blockAlign = numChannels * bytesPerSample;
    const byteRate = sampleRate * blockAlign;
    const dataSize = pcm16.byteLength;
    const buffer = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buffer);

    /* RIFF header */
    writeString(view, 0, 'RIFF');
    view.setUint32(4, 36 + dataSize, true);
    writeString(view, 8, 'WAVE');

    /* fmt sub-chunk */
    writeString(view, 12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, byteRate, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, bytesPerSample * 8, true);

    /* data sub-chunk */
    writeString(view, 36, 'data');
    view.setUint32(40, dataSize, true);

    // Write PCM data
    let offset = 44;
    for (let i = 0; i < pcm16.length; i++) {
        view.setInt16(offset, pcm16[i], true);
        offset += 2;
    }

    return new Blob([view], { type: 'audio/wav' });
};

const writeString = (view: DataView, offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
        view.setUint8(offset + i, str.charCodeAt(i));
    }
};
