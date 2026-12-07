# Shopify AI Toolkit Skill for OpenClaw

This community skill helps Shopify developers using OpenClaw search developer docs and validate code. It bundles older, separate skills for surfaces such as GraphQL, Liquid, Hydrogen, and Shopify Functions.

## Quickstart

Use Git and Node.js (tested on Node.js 22). Cloning and docs search need internet access. This example needs no Shopify account, Shopify CLI, or npm install.

```bash
git clone https://github.com/2xgrowthagency/shopify-ai-toolkit-skill.git
cd shopify-ai-toolkit-skill
node scripts/search_docs.mjs 'Admin GraphQL shop name'
node scripts/validate.mjs --code 'query { shop { name } }'
```

Search sends the search terms to Shopify's docs service. The validator checks the query against the bundled `2026-04` Admin API schema. It doesn't run the query against a store.

On a case-insensitive filesystem, such as a default macOS volume, Git can warn about `SKILL.md` and `skill.md` and check out only one of them. The files are identical and neither is used by the commands above. Use a case-sensitive checkout if you need both filenames.

## Which setup to use

Use this checkout for the bundled scripts or an existing community-skill workflow. To load it in OpenClaw, put the checkout in `skills/shopify-ai-toolkit` under your [agent's workspace](https://docs.openclaw.ai/tools/skills#loading-order). The root [skill guide](SKILL.md) points to the per-surface instructions. Bundled schemas can lag behind the live docs, and Liquid validation needs npm dependencies.

For new setups, use Shopify's [official OpenClaw plugin](https://shopify.dev/docs/api/ai-toolkit#install-with-a-plugin-recommended). Shopify now maintains a [single `shopify` skill](https://shopify.dev/changelog/posts/ai-toolkit-skills-have-been-consolidated). The official toolkit sends [usage data by default and supports opting out](https://shopify.dev/docs/api/ai-toolkit#telemetry-and-opt-out).

```bash
openclaw plugins install npm:@shopify/ai-toolkit
```

For Codex or the Dev MCP server (`@shopify/dev-mcp`), use [Shopify's current setup instructions](https://shopify.dev/docs/api/ai-toolkit#install-with-the-dev-mcp-server).

Based on [Shopify's AI Toolkit](https://github.com/Shopify/shopify-ai-toolkit). This repository is [MIT licensed](LICENSE). See [Contributing](CONTRIBUTING.md).
