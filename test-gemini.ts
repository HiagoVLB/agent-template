import { GoogleGenerativeAI } from "@google/generative-ai";

export class GeminiClient {
    private genAI: GoogleGenerativeAI;
    constructor(private readonly apiKey: string) { 
        this.genAI = new GoogleGenerativeAI(apiKey);
    }

    async generateJson(params: {
        model: string;
        systemInstruction: string;
        contents: any[];
        generationConfig: any;
    }): Promise<any> {
        const model = this.genAI.getGenerativeModel({ 
            model: params.model,
            systemInstruction: params.systemInstruction
        });

        const result = await model.generateContent({
            contents: params.contents,
            generationConfig: params.generationConfig
        });

        return result.response;
    }
}
