import { z } from "zod";
import { tool } from "ai";
import fs from "fs/promises";
export const readFile = tool({
    description: "Reads the content of a file and returns it as a string.",
    inputSchema: z.object({
        path: z.string().describe("The path to the file to read."),
    }),
    execute: async ({ path: filePath }) => {
        try {
            const contents = await fs.readFile(filePath, "utf-8");
            return contents;
        }
        catch (error) {
            const err = error;
            if (err.code === "ENOENT") {
                throw new Error(`File not found: ${filePath}`);
            }
            else {
                throw new Error(`Error reading file: ${err.message}`);
            }
        }
    }
});
export const listFiles = tool({
    description: "Lists all files in a directory and returns their names as an array of strings.",
    inputSchema: z.object({
        directory: z.string().describe("The path to the directory to list files from.").default("."),
    }),
    execute: async ({ directory }) => {
        try {
            const entries = await fs.readdir(directory, { withFileTypes: true });
            const items = entries.map(entry => {
                const type = entry.isDirectory() ? "[DIR]" : "[FILE]";
                return `${type} ${entry.name}`;
            });
            return items.length > 0 ? items.join("/n") : "No files found in the directory.";
        }
        catch (error) {
            const err = error;
            if (err.code === "ENOENT") {
                throw new Error(`Directory not found: ${directory}`);
            }
            else {
                throw new Error(`Error listing files: ${err.message}`);
            }
        }
    }
});
