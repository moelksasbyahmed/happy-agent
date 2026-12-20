import { createGoogle, createGoogleGenerativeAI } from '@ai-sdk/google'
import {generateText, streamText, type ModelMessage } from "ai"
import { resolve } from 'node:dns';
import { SYSTEM_PROMPT } from './agent/system/prompt'; 
import {Tools} from "./agent/tools/index"
import { runAgent } from './agent/run';
import {  type AgentCallbacks } from './types';
const google = createGoogleGenerativeAI({
    apiKey: process.env.GEMENI_API_KEY || "",
})
const History : ModelMessage[]= [] 
const Messages = await runAgent(
   process.argv[2] ?? "What files are in the current directory? Then read the package.json file.",
   History,
   {
    onToken: (token) => process.stdout.write(token),
    onToolCallstart: (name, args) => {
      console.log(`\n[Tool] ${name}`, JSON.stringify(args));
    },
    onToolCallend: (name, result) => {
      console.log(`[Result] ${name}: ${result.slice(0, 100)}...`);
    },
    onComplete: () => console.log("\n[Done]"),
    onToolApproval: async () => true, 
    onError: (error) => console.error("[Error]", error),
    onCancel: () => console.log("[Cancelled]"),
    onTimeout: () => console.log("[Timeout]"),
  },
   
   
);


for (const message of Messages) {

    console.log (`[${message.role}] \t \t${JSON.stringify(message.content)}`)
    console.log("\n")
}