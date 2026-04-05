const def = {
  name: "web_fetch",
  description: "URLを読み込みMarkdownで返します。",
  inputSchema: {
    type: "object",
    required: ["url"],
    properties: {
      url: {
        type: "string",
        description: "'https://' から始まるURL",
      },
    },
  },
};

const run = async (args) => {
  if (!args.url) {
    throw new Error("error: URL not specified");
  }
  const targetUrl = args.url.startsWith("https://r.jina.ai/")
    ? args.url
    : `https://r.jina.ai/${args.url}`;
  try {
    const res = await (await fetch(targetUrl)).text();
    return {
      content: [
        { type: "text", text: `Fetched from: ${targetUrl}` },
        { type: "text", text: res },
      ],
    };
  } catch (error) {
    return { type: "text", text: `error: ${error}` };
  }
};

export default { def, run };
