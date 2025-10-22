#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

// Configuration - USER WILL UPDATE AFTER APPS SCRIPT DEPLOYMENT
const API_URL = "PLACEHOLDER_FOR_APPS_SCRIPT_URL"; // User updates this

// Helper to call Apps Script backend
async function callAPI(action, data = {}) {
  try {
    const requestBody = {
      action: action,
      ...data
    };

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status} ${response.statusText}`);
    }

    const text = await response.text();
    if (!text) {
      throw new Error('Empty response from API');
    }

    return JSON.parse(text);

  } catch (error) {
    throw error;
  }
}

// Create MCP server
const server = new Server(
  {
    name: "content-engine",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Define 3 tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "capture_session",
        description: "Capture a development session to Content Engine. Used after formatting Claude Code logs.",
        inputSchema: {
          type: "object",
          properties: {
            project: {
              type: "string",
              description: "Project name (e.g., 'Revenue Engine', 'Client Website')"
            },
            duration: {
              type: "string",
              description: "Session duration (e.g., '2h 30m')"
            },
            content: {
              type: "string",
              description: "Formatted session content from session-formatter.md template"
            },
            source: {
              type: "string",
              description: "Source of session",
              enum: ["Claude Code", "Claude Chat"]
            },
            comedyScore: {
              type: "number",
              description: "Comedy potential 1-10"
            },
            techScore: {
              type: "number",
              description: "Technical value 1-10"
            },
            bizScore: {
              type: "number",
              description: "Business impact 1-10"
            },
            keyQuotes: {
              type: "string",
              description: "Memorable quotes from session"
            },
            energyArc: {
              type: "string",
              description: "Emotional journey (e.g., 'Confused→Frustrated→Relieved')"
            }
          },
          required: ["project", "content"]
        }
      },
      {
        name: "get_sessions",
        description: "Retrieve sessions from Content Engine. Can filter by status or comedy score.",
        inputSchema: {
          type: "object",
          properties: {
            status: {
              type: "string",
              description: "Filter by status",
              enum: ["New", "Scripted", "Posted"]
            },
            minComedyScore: {
              type: "number",
              description: "Only return sessions with comedy score >= this value"
            }
          }
        }
      },
      {
        name: "update_session",
        description: "Update a session (add scores, script text, mark as posted)",
        inputSchema: {
          type: "object",
          properties: {
            sessionId: {
              type: "string",
              description: "Session ID to update (format: YYYY-MM-DD-HHmm)"
            },
            comedyScore: { type: "number" },
            techScore: { type: "number" },
            bizScore: { type: "number" },
            keyQuotes: { type: "string" },
            energyArc: { type: "string" },
            status: {
              type: "string",
              enum: ["New", "Scripted", "Posted"]
            },
            scriptText: { type: "string" },
            postedDate: { type: "string" },
            platform: { type: "string" }
          },
          required: ["sessionId"]
        }
      }
    ],
  };
});

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    let result;

    switch (name) {
      case "capture_session":
        result = await callAPI("captureSession", args);
        break;

      case "get_sessions":
        result = await callAPI("getSessions", args);
        break;

      case "update_session":
        result = await callAPI("updateSession", args);
        break;

      default:
        throw new Error(`Unknown tool: ${name}`);
    }

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(result, null, 2),
        },
      ],
    };
  } catch (error) {
    return {
      content: [
        {
          type: "text",
          text: `Error: ${error.message}`,
        },
      ],
      isError: true,
    };
  }
});

// Start the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Content Engine MCP Server v1.0.0 running");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
