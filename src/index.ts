import { createServer } from "./server.js";

// Pick the transport at startup. Run over stdio for local MCP clients
// (Claude Code, Claude Desktop). When PORT is set, run the streamable HTTP
// transport instead (hosting platforms set PORT automatically).
if (process.env.PORT) {
  const { createHTTPServer } = await import("./http.js");
  createHTTPServer();
} else {
  const { StdioServerTransport } = await import(
    "@modelcontextprotocol/sdk/server/stdio.js"
  );
  const transport = new StdioServerTransport();
  await createServer().connect(transport);
}
