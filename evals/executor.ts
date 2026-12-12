import { generateText, LoadAPIKeyError, stepCountIs, type ModelMessage, type ToolSet } from "ai";
import {createGoogle, createGoogleGenerativeAI,} from "@ai-sdk/google" 
import { SYSTEM_PROMPT } from "../src/agent/system/prompt.ts";
import type { EvalData, singleTurnResult } from "./types.ts";
import { buildMessages } from "./utils.ts";
import { create } from "node:domain";

const google = createGoogleGenerativeAI({
    apiKey: process.env.GEMENI_API_KEY || "",
})
export async function singleturnExecutor(
    data : EvalData, 
    availableTools : ToolSet, 
): Promise<singleTurnResult> {
    const messages = buildMessages(data); 
    const tools : ToolSet = {}
    for (const toolname of data.tools){
        if(availableTools[toolname]){
            tools[toolname]=availableTools[toolname]
        }
    }
    
    const model = google( data.config?.Model || "gemini-3.5-flash",);
    const result = await generateText({
        model,
        messages: messages,
        instructions : data.systemPrompt ?? SYSTEM_PROMPT,
        tools: tools,
        stopWhen : stepCountIs(1),
        temperature: data.config?.Temperature ?? undefined, 
       
        
    })
    console.log("Result:", result.toolCalls.map((tc)=> ({toolName: tc.toolName, args: "args" in tc ? tc.args :{}})))
    const toolscalls = (result.toolCalls ?? []).map((tc)=> ({
     toolName: tc.toolName, 
    args: "args" in tc ? tc.args :{}
    }))



    const toolNames  = toolscalls.map((tc)=> tc.toolName) 
    return {
       toolCalls: toolscalls,
        toolnames: toolNames,
        selectedany: toolNames.length > 0
    }

}