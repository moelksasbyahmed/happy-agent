import { createGoogle } from '@ai-sdk/google'
import {generateText, } from "ai"
import { resolve } from 'node:dns';
import { SYSTEM_PROMPT } from './agent/system/prompt'; 
import {Tools} from "./agent/tools/index"
const google = createGoogle({
    apiKey: process.env.GEMENI_API_KEY || "",
})

const GEMENI_API_KEY = process.env.GEMENI_API_KEY || "";
const LAMINAR_API_KEY = process.env.LAMINAR_API_KEY || "";
const model = google("gemini-3.5-flash",);
const {text , finalStep, toolCalls, toolResults} = await generateText({
    model , 
    providerOptions:{
        google:{
            apiKey: GEMENI_API_KEY,
           
        }
    } , 
    instructions: SYSTEM_PROMPT,
   messages: [
   { role: "user", content: "List all files in the current directory and read the content of a file named 'example.txt'."}
   ],
tools: Tools,

  
})
console.log("Text:", text);
console.log("Tool calls:", JSON.stringify(toolCalls, null, 2));
console.log("Tool results:", JSON.stringify(toolResults, null, 2));