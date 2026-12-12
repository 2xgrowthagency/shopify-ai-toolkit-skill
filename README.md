# Shopify AI Toolkit Skill for OpenClaw

Community OpenClaw skill and scripts for searching Shopify developer docs and validating code locally.

- **Who it's for:** Developers keeping an existing community-skill workflow or using the bundled scripts. For new setups, Shopify recommends its [official plugin](https://shopify.dev/docs/api/ai-toolkit#install-with-a-plugin-recommended) (`openclaw plugins install npm:@shopify/ai-toolkit` for OpenClaw; `codex plugin add shopify@openai-curated` for Codex), or the [Dev MCP server](https://shopify.dev/docs/api/ai-toolkit#install-with-the-dev-mcp-server) (`@shopify/dev-mcp`) as an alternative for Codex and other MCP clients.
- **Requirements:** Git, Node.js 22+, and internet access for cloning and docs search. GraphQL search and validation need no Shopify account, Shopify CLI, or `npm install`.

## Quickstart

```bash
git clone https://github.com/2xgrowthagency/shopify-ai-toolkit-skill.git
cd shopify-ai-toolkit-skill
node scripts/search_docs.mjs 'Admin GraphQL shop name'
node scripts/validate.mjs --code 'query { shop { name } }'
```

`search_docs.mjs` queries `shopify.dev`; `validate.mjs` checks against the bundled `2026-04` Admin schema offline.

To load this in OpenClaw, put the checkout at `skills/shopify-ai-toolkit` in your [agent workspace](https://docs.openclaw.ai/tools/skills#loading-order) (sub-skills in [SKILL.md](SKILL.md)). On case-insensitive filesystems (default macOS), Git may warn that `SKILL.md` and `skill.md` collide and check out only one; they are identical and unused by the scripts above.

## Good at / Not good at

**Good at**
- Live docs search and offline GraphQL validation (`2026-04` Admin, Storefront, Customer, Partner, Payments Apps, and Functions schemas) with no usage telemetry.
- Running the older per-surface OpenClaw sub-skill layout.

**Not good at**
- Staying current: bundled schemas lag live docs, and Shopify now ships a [single `shopify` skill](https://shopify.dev/changelog/posts/ai-toolkit-skills-have-been-consolidated) in its official plugin (sends [usage data by default, with opt-out](https://shopify.dev/docs/api/ai-toolkit#telemetry-and-opt-out)).
- Zero-dependency Liquid or Hydrogen checks: `scripts/liquid_validate.mjs` and `scripts/hydrogen_validate.mjs` need `npm install`.
- Running queries against a live store.

Based on [Shopify's AI Toolkit](https://github.com/Shopify/shopify-ai-toolkit). [MIT licensed](LICENSE). See [CONTRIBUTING.md](CONTRIBUTING.md).
