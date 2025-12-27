# Pizza Agents Project

This project demonstrates the automatic conversion of an OpenAPI spec to an MCP Server, and an agentic workflow to consume it.

## Structure
- `openapi_mcp_system/`: Contains the Generator and the Generated Server.
    - `generator.js`: The script that builds the server.
    - `generated-server/`: The resulting MCP server.
- `pizza_agents/`: Contains the AI Agents.
    - `ordering_agent.js`: Connects to Pizza MCP.
    - `scheduling_agent.js`: Connects to Calendar MCP.
    - `orchestrator.js`: Main entry point.

## How to Run

### Prerequisite
Node.js installed.

### 1. Build the Server
(Already done, but to reproduce):
```bash
cd openapi_mcp_system
npm install
npm start
# Then install dependencies for the generated server
cd generated-server
npm install
```

### 2. Run the Agents
```bash
cd pizza_agents
npm install
node orchestrator.js "I want to order a Margherita"
```

## Key Technologies
- **Model Context Protocol (MCP)**: For standardizing tool exposure.
- **Node.js**: Runtime.
- **OpenAPI 3.0**: Source of truth for the API.
