# MCP Server Starter

A minimal Model Context Protocol server with two transports over one definition.

## Layout
- `src/index.ts` chooses the transport: stdio when `PORT` is unset, streamable HTTP when it is set.
- `src/server.ts` builds the `McpServer` and registers tool groups.
- `src/tools/` holds tools, one file per domain, each exporting a `register…Tools(server)` function.
- `src/http.ts` serves the HTTP transport with optional bearer-token auth (`MCP_AUTH_TOKEN`).

## Add a tool
Create `src/tools/<name>.ts`, export `register<Name>Tools(server)`, and call it from `src/server.ts`. Register with `server.tool(name, description, zodSchema, handler)`.

## Run
- Local (stdio): `npm run dev`
- HTTP: `PORT=3000 npm start`
