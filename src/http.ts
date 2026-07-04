import http from "node:http";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { createServer } from "./server.js";

const authToken = process.env.MCP_AUTH_TOKEN;
const port = parseInt(process.env.PORT ?? "3000");

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Authorization, Content-Type, mcp-session-id",
};

export function createHTTPServer(): void {
  const httpServer = http.createServer(async (req, res) => {
    // Preflight requests never require auth.
    if (req.method === "OPTIONS") {
      res.writeHead(204, CORS_HEADERS);
      res.end();
      return;
    }

    for (const [k, v] of Object.entries(CORS_HEADERS)) res.setHeader(k, v);

    // Optional bearer-token auth: accept the token via Authorization header or
    // a `?token=` query param (some hosted clients can only pass a query param).
    if (authToken) {
      const urlObj = new URL(req.url ?? "/", "http://localhost");
      const queryToken = urlObj.searchParams.get("token");
      const headerToken = req.headers.authorization?.replace("Bearer ", "");
      if (queryToken !== authToken && headerToken !== authToken) {
        res.writeHead(401, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Unauthorized" }));
        return;
      }
    }

    if (req.url !== "/mcp" && !req.url?.startsWith("/mcp?")) {
      res.writeHead(404);
      res.end();
      return;
    }

    const chunks: Buffer[] = [];
    for await (const chunk of req) chunks.push(chunk as Buffer);
    const body = chunks.length
      ? JSON.parse(Buffer.concat(chunks).toString())
      : undefined;

    // A fresh server + transport per request keeps this stateless and simple.
    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
    });
    const server = createServer();
    await server.connect(transport);
    await transport.handleRequest(req, res, body);
  });

  httpServer.listen(port, () => {
    process.stderr.write(`MCP HTTP server listening on port ${port}\n`);
  });
}
