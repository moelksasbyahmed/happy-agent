export interface AgentCallbacks{
    onToken(token:string):void ,
    onComplete(Response:string):void,
    onError(error:Error):void 
    onCancel():void 
    onTimeout():void
    onTokenUsage?(usage :tokenUsageInfo):void
    onToolCallstart(name :string , args :unknown):void
    onToolCallend(name :string , result: string ):void 
    onToolApproval(name :string , arge :unknown):Promise<boolean>

} 
export interface ToolApprovalRequest {
    name :string ,
    args :unknown
    resolve : (approved:boolean)=>void 
}
export interface ToolCallInfo {
    toolCallId :string , 
    ToolName :string ,
    args :Record<string,unknown> ,
}

export interface ModelLimits {
inputLimits :number,
outputLimits :number,
contextWindow :number, 

}


export interface tokenUsageInfo{ 
inputTokens:number, 
outputTokens:number, 
contextWindow :number
treshold :number
percentage :number 
totalTokens :number 

}