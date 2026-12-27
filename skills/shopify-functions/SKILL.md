---
name: shopify-functions
description: Use for Shopify Functions — cart validators, discounts (percentage, fixed amount, buy X get Y), delivery customizers, and fulfillment constraints. NOT for Liquid themes (use shopify-liquid) or GraphQL API calls (use shopify-admin).
license: MIT
---

# Shopify Functions Skill

Search Shopify Functions documentation and validate the function's GraphQL input query before returning it.

## Required Workflow

### Step 1 — Search the docs (mandatory)
Search for your function type and the fields you need. This example is for cart and checkout validation.

```bash
node skills/shopify-functions/scripts/functions_search_docs.mjs "cart checkout validation cart line quantity" \
  --model "${MODEL_NAME:-openai/gpt-5.4}" \
  --client-name openclaw \
  --client-version 1.0
```

### Step 2 — Write the input query and function
Use the search results to select the fields your function needs. For example, a cart validator can request the quantity of each cart line.

### Step 3 — Validate the input query before returning (mandatory)
Set `--api` to the exact name for your function type and `--code` to your GraphQL input query. The validator checks the query against the bundled schema offline. Test the TypeScript, Rust or other implementation separately.

```bash
node skills/shopify-functions/scripts/functions_validate.mjs \
  --api functions_cart_checkout_validation \
  --code 'query CartValidationInput { cart { lines { quantity } } }' \
  --model "${MODEL_NAME:-openai/gpt-5.4}" \
  --client-name openclaw \
  --client-version 1.0 \
  --artifact-id "$(openssl rand -hex 8)" \
  --revision 1
```

### Step 4 — If validation fails
1. Read the error
2. Search for correct values
3. Fix the error
4. Re-validate (max 3 retries)

### Step 5 — Return code only after validation passes

## Function Types

| `--api` value | Description |
|---------------|-------------|
| `functions_cart_checkout_validation` | Validate cart before checkout |
| `functions_cart_transform` | Modify cart at checkout |
| `functions_delivery_customization` | Customize delivery options |
| `functions_discount` | Percentage, fixed amount, buy X get Y |
| `functions_fulfillment_constraints` | Control where orders can be fulfilled |

## Environment Variables

```bash
```
