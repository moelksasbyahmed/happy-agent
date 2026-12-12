import { Tools } from "./tools";

export type ToolName = keyof typeof Tools;

export async function executeTool( name:string , args: Record<string, any>):Promise<string>{
    const tool = Tools [name as ToolName];
 if (!tool) {
    return `Tool "${name}" not found.`

 }
 const execute = tool.execute 
 if (!execute) {
    return `Tool "${name} must be excuted ny the provider`
 }
  
  const result = await execute(args as any, {
    toolCallId: "",
    messages: [],
    context: {},
  });



return String(result);

}
