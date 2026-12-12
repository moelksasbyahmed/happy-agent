

export interface EvalData {
    prompt : string; 
    tools : string[];
    systemPrompt? : string; 
    config? : {
        Model?: string; 
        Temperature?: number;
    }
}

export interface EvalTarget{
    expected_tool? : string [];
    forbidden_tool? : string []; 
    category : "golden" |  "secondary" | "negative"

}
export interface singleTurnResult {
    toolCalls : Array < {toolName : string; args :unknown}>; 
    toolnames : string[]; 
    selectedany : boolean; 

}