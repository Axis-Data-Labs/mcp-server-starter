import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

// Two example tools showing the pattern. Delete them and add your own: create a
// file per domain under src/tools/, export a register…Tools(server) function,
// and call it from src/server.ts.
export function registerExampleTools(server: McpServer) {
  server.tool(
    "echo",
    "Echo a message back. Minimal example of a tool with a string input.",
    { message: z.string().describe("The text to echo back") },
    async ({ message }) => ({
      content: [{ type: "text" as const, text: message }],
    }),
  );

  server.tool(
    "add",
    "Add two numbers. Example of a tool with typed, validated inputs.",
    {
      a: z.number().describe("First number"),
      b: z.number().describe("Second number"),
    },
    async ({ a, b }) => ({
      content: [{ type: "text" as const, text: String(a + b) }],
    }),
  );
}
