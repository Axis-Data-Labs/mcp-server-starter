import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerExampleTools } from "./tools/example.js";

// Build the MCP server and register its tools. Both transports (stdio and HTTP)
// call this, so tools are defined in exactly one place.
export function createServer(): McpServer {
  const server = new McpServer({ name: "mcp-server-starter", version: "0.1.0" });

  registerExampleTools(server);
  // Add more tool groups here, one register…Tools(server) call per file.

  return server;
}
