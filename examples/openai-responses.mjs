import OpenAI from "openai";

const openai = new OpenAI();

const response = await openai.responses.create({
  model: "gpt-5",
  input: "Shorten https://miniurl.com/apidocs using MiniURL and generate a 320px SVG QR code.",
  tools: [
    {
      type: "mcp",
      server_label: "miniurl",
      server_description: "Use MiniURL to create short links, generate SVG QR codes, and manage link analytics.",
      server_url: "https://workers.miniurl.com/mcp",
      allowed_tools: ["shorten_url", "check_alias", "get_link_qr"],
      require_approval: "never"
    }
  ]
});

console.log(response.output_text);
