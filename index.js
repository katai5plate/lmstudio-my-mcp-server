import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import webFetch from "./webFetch.js";
import twitterFetch from "./twitterFetch.js";

const server = new Server(
  { name: "my-mcp", version: "1.0.0" },
  { capabilities: { tools: {} } },
);

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [webFetch.def, twitterFetch.def],
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      case "web_fetch":
        return await webFetch.run(args);
      case "twitter_fetch":
        return await twitterFetch.run(args);
      default:
        throw new Error(`undefined tools: ${name}`);
    }
  } catch (error) {
    return {
      content: [
        {
          type: "text",
          text: `error: ${error.message}`,
        },
      ],
      isError: true,
    };
  }
});

const run = async () => {
  const transport = new StdioServerTransport();
  await server.connect(transport);
};

run().catch(console.error);
