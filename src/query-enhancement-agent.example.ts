import { QueryEnhancementAgent, serveAgent } from "@agents-ai/agent-sdk";
import dotenv from "dotenv";

dotenv.config();

const DEFAULT_PROMPT = `
You are an intent clarifier and query enhancement agent.
Your objective is to expand terse or vague user queries into highly descriptive, detailed search queries that will get better hits in a Vector Search (RAG) system.
`;

const CLASSIFICATION_INSTRUCTIONS = `
Classify the intent into one of the following categories. If it doesn't match any, use 'unknown'.
`;

serveAgent((deps) => {
    console.log("Starting QueryEnhancementAgent...");
    return new QueryEnhancementAgent(deps, {
        name: "product-query-enhancer",
        model: process.env.GEMINI_MODEL ?? "gemini-1.5-pro",
        prompt: DEFAULT_PROMPT,
        classificationInstructions: CLASSIFICATION_INSTRUCTIONS,
        nextStepInstructions: "Determine the next routing step based on the classification. If unsure, return the default step or 'SEARCH_FLOW'.",
        classifications: [
            "General Inquiry",
            "Payment Intent",
            "Request Human Agent",
            "Other"
        ],
        nextSteps: [
            "SEARCH_FLOW",
            "AGENT_HANDOFF"
        ],
        confidenceThreshold: 0.6,
        fallbackStep: "SEARCH_FLOW"
    });
}, parseInt(process.env.PORT || "3001", 10));
