const def = {
  name: "twitter_fetch",
  description: "x.com（旧Twitter）のツイートの内容をJSONで返します",
  inputSchema: {
    type: "object",
    required: ["url"],
    properties: {
      url: {
        type: "string",
        description:
          "'https://x.com' または 'https://twitter.com' から始まるURL",
      },
    },
  },
};

const run = async (args) => {
  if (!args.url) {
    throw new Error("error: URL not specified");
  }
  const [, rest] = args.url.split(".com/");
  try {
    const targetUrl = `https://r.jina.ai/https://api.fxtwitter.com/${rest}`;
    const res = await (await fetch(targetUrl)).text();
    /** @type {import("./types").FixTweetAPI} */
    const json = JSON.parse(res.split("Markdown Content:")[1]);
    return {
      content: [
        { type: "text", text: `Fetched from: ${targetUrl}` },
        { type: "text", text: JSON.stringify(json.tweet) },
      ],
    };
  } catch (error) {
    return { type: "text", text: `error: ${error}` };
  }
};

export default { def, run };
