import type  { singleTurnResult , EvalTarget } from "./types";

export function toolsSelected(
    output : singleTurnResult , 
    target : EvalTarget 
):number {
 if (!target.expected_tool?.length) return 1 
return target.expected_tool.every((toolname)=> output.toolnames.includes(toolname)) ? 1 : 0
}

export function toolsAvoided(
    output : singleTurnResult , 
    target : EvalTarget 
): number{
 if (!target.forbidden_tool?.length) return 1 
 return target.forbidden_tool.every((toolname)=> output.toolnames.includes(toolname)) ? 0 : 1
}

export function toolSelectionScore (
output : singleTurnResult , 
target : EvalTarget 
):number {
 if (!target.expected_tool?.length)
    return output.selectedany ? 0.5 : 1


const expected = new Set(target.expected_tool)
const selected = new Set(output.toolnames) 
const hits = output.toolnames.filter((toolname)=> expected.has(toolname)).length 
const precision = selected.size > 0 ? hits / selected.size : 0 
const recall = expected.size > 0 ? hits / expected.size : 0
 if (precision + recall === 0) return 0;
  return (2 * precision * recall) / (precision + recall);
}