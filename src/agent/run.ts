import {streamText , type ModelMessage} from "ai" 
import { SYSTEM_PROMPT } from './system/prompt';
import {executeTool} from "./executetools"
import {Tools} from "./tools/index" 
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { getTracer } from "@lmnr-ai/lmnr";
import type { AgentCallbacks, ToolCallInfo } from "../types.ts";
import { Laminar } from "@lmnr-ai/lmnr";


Laminar.initialize({
    projectApiKey: process.env.LMNR_API_KEY || "",
})

const modelName = "gemini-3.5-flash"; 
const google = createGoogleGenerativeAI({ 
apiKey: process.env.GEMENI_API_KEY || "", 
})
 const model = google(modelName); 
export async function runAgent (
 userMessage: string , 
 conversatioHistory : ModelMessage[], 
callbacks : AgentCallbacks,

): Promise<ModelMessage[]> {
const Messages : ModelMessage[] = [
    {role: "user", content: userMessage ?? process.argv[2]}
]

let fullResponse = ""

while (true) {
    const result = await streamText({ 
      model, 
      messages: Messages, 
    instructions: SYSTEM_PROMPT, 
        tools: Tools,
        telemetry : {
            isEnabled : true, 
          
        }
    })
    let contentText = "" 
    const toolCalls : ToolCallInfo[] = [] 
    for await (const chunk of result.stream) { 
     if (chunk.type === "text-delta") { 
        contentText += chunk.text; 
        callbacks.onToken(chunk.text); 
    }
    else if (chunk.type === "tool-call") {
    const input = "input" in chunk ? chunk.input : {} 
    toolCalls.push({
        toolCallId:  chunk.toolCallId, 
        ToolName:  chunk.toolName ,
        args: input as Record<string, unknown>, 
    })
    callbacks.onToolCallstart(chunk.toolName, input) 
    }
    }
    fullResponse += contentText; 

    const finishReason = await result.finishReason; 
    if(finishReason !== "tool-calls" || toolCalls.length == 0){
        const responseMessages  = (await result.finalStep).response;
        Messages.push(...responseMessages.messages) 
        break;
     }

     const responseMessage  = (await result.finalStep).response; 
     Messages.push(...responseMessage.messages)
     
     
     for (const tc of toolCalls) { 
        const toolResult = await executeTool(tc.ToolName, tc.args)
        callbacks.onToolCallend(tc.ToolName, toolResult) 
        Messages.push(
            {
                role: "tool",
                content: [
                    {
                        type: "tool-result", 
                        toolName: tc.ToolName,
                        toolCallId: tc.toolCallId,
                        output: {type : "text", value: toolResult},

                    }
                ]
            }
        )

         

     }

 

}
callbacks.onComplete(fullResponse) 

return Messages 
}
