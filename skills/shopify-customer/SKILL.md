---
name: shopify-customer
description: Use for the Customer Accounts API — authentication, customer profiles, addresses, and account management. NOT for Admin API customer management (use shopify-admin). NOT for storefront cart/checkout (use shopify-storefront-graphql).
license: MIT
---

# Shopify Customer Accounts API Skill

Work with Shopify Customer Accounts — authentication, profiles, and addresses.

## What This Skill Covers

- **Customer authentication** — OAuth flows, session management
- **Customer profiles** — access and update customer data
- **Addresses** — manage customer shipping/billing addresses
- **Account management** — login, logout, password reset, registration

## Workflow

### Step 1 — Search the Customer Account API docs
Search for the operation you need. For example, use the `customer` query to read the signed-in customer's profile.

```bash
node skills/shopify-customer/scripts/customer_search_docs.mjs "customer query firstName" \
  --model "${MODEL_NAME:-openai/gpt-5.4}" \
  --client-name openclaw \
  --client-version 1.0
```

### Step 2 — Write and validate the GraphQL operation
Use the search results to write your query or mutation. Pass it to `--code` to validate against the bundled Customer Account API schema offline.

```bash
node skills/shopify-customer/scripts/customer_validate.mjs \
  --code 'query CustomerProfile { customer { id firstName } }' \
  --model "${MODEL_NAME:-openai/gpt-5.4}" \
  --client-name openclaw \
  --client-version 1.0 \
  --artifact-id "$(openssl rand -hex 8)" \
  --revision 1
```

If validation fails, search for the reported field or type, correct the operation and validate again. Retry at most 3 times. If the operation still fails, stop and report the remaining error. Return the operation only after it passes.
