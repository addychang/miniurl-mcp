<p align="center">
  <a href="https://miniurl.com/mcp/">
    <img src="https://miniurl.com/logo-mark.svg" width="72" height="72" alt="MiniURL Logo" />
  </a>
</p>

<h1 align="center">MiniURL MCP Server</h1>

<p align="center">
  <strong>Hosted OAuth 2.1 remote Model Context Protocol (MCP) server for branded short links, vector SVG QR codes, custom domains, campaign tags, link health audits, Open Graph metadata, and click analytics.</strong>
</p>

<p align="center">
  <a href="https://miniurl.com/mcp/"><img src="https://img.shields.io/badge/Docs-miniurl.com%2Fmcp-2563eb" alt="MiniURL MCP Docs" /></a>
  <a href="https://registry.modelcontextprotocol.io/v0.1/servers?search=miniurl"><img src="https://img.shields.io/badge/MCP%20Registry-v1.4.0-10b981" alt="Official MCP Registry v1.4.0" /></a>
  <a href="https://glama.ai/mcp/connectors/io.github.addychang/miniurl"><img src="https://img.shields.io/badge/Glama-Healthy%20%C2%B7%2030%20Tools-6366f1" alt="Glama MCP Listing" /></a>
  <a href="https://miniurl.com/pricing/"><img src="https://img.shields.io/badge/Pricing-Free%20%2B%20%245%2Fmo%20Pro-f59e0b" alt="MiniURL Pricing" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-64748b" alt="MIT License" /></a>
</p>

---

**Remote MCP Endpoint (Streamable HTTP):**

```text
https://workers.miniurl.com/mcp
```

No local binary, no Node/Python runtime, and no long-lived API keys required. Connect directly from **Claude Desktop / claude.ai**, **Claude Code**, **Cursor**, **VS Code**, **Codex CLI**, **Gemini CLI**, or the **OpenAI Responses API**.

Try it immediately with zero setup: `shorten_url`, `check_alias`, and `get_link_qr` work out of the box, and full workspace management unlocks via **OAuth 2.1 + PKCE** with scoped, revocable `at_` tokens.

- **Website:** [https://miniurl.com](https://miniurl.com)
- **MCP Guide:** [https://miniurl.com/mcp/](https://miniurl.com/mcp/)
- **MCP Server Card (SEP-2127):** [https://miniurl.com/.well-known/mcp/server-card.json](https://miniurl.com/.well-known/mcp/server-card.json)
- **REST API Docs (OpenAPI 3.1):** [https://miniurl.com/apidocs/](https://miniurl.com/apidocs/)
- **LLM Reference:** [https://miniurl.com/llms.txt](https://miniurl.com/llms.txt)
- **Privacy Policy:** [https://miniurl.com/privacy/](https://miniurl.com/privacy/)

---

## Quick Install

### Claude Code

```bash
claude mcp add --transport http miniurl https://workers.miniurl.com/mcp
```

### Claude Desktop & claude.ai

1. Open **Settings → Connectors → Add custom connector**
2. Enter `https://workers.miniurl.com/mcp`
3. Complete OAuth 2.1 consent (or start immediately with guest `shorten_url` / `get_link_qr`)

### Cursor

Add to `~/.cursor/mcp.json` (or `.cursor/mcp.json` in your project):

```json
{
  "mcpServers": {
    "miniurl": {
      "url": "https://workers.miniurl.com/mcp"
    }
  }
}
```

### VS Code

Add to `.vscode/mcp.json`:

```json
{
  "servers": {
    "miniurl": {
      "type": "http",
      "url": "https://workers.miniurl.com/mcp"
    }
  }
}
```

### Codex CLI

Add to `~/.codex/config.toml`:

```toml
[mcp_servers.miniurl]
url = "https://workers.miniurl.com/mcp"
auth = "oauth"
```

Then authenticate:

```bash
codex mcp login miniurl
```

### Gemini CLI

```bash
gemini mcp add --transport http miniurl https://workers.miniurl.com/mcp
```

### OpenAI Responses API

See [`examples/openai-responses.mjs`](./examples/openai-responses.mjs) for a ready-to-run JavaScript example using `type: "mcp"`.

---

## Capabilities (`v1.4.0`)

MiniURL's remote MCP server implements **Streamable HTTP** across stateless MCP `2026-07-28` and session-based `2025-11-25`, `2025-06-18`, `2025-03-26`, and `2024-11-05`. Every tool declares a human-readable `title`, structured `outputSchema`, and complete MCP annotations (`readOnlyHint`, `destructiveHint`, `idempotentHint`, `openWorldHint`).

### 30 Tools

#### URL Shortening & QR Codes
| Tool | Access | Description |
|---|---|---|
| `shorten_url` | Public / Guest / OAuth | Create a short link with optional custom alias, `title`, `notes`, password, expiration, and `idempotency_key` |
| `check_alias` | Public / Read-Only | Check whether a custom alias is available before creating a link |
| `get_link_qr` | Public / Read-Only | Generate a crisp vector SVG QR code and `data:image/svg+xml` URI for any short URL or alias |
| `bulk_create_links` | Registered (OAuth) | Batch create 1–10 links (Free) or 1–50 links (Pro) with `title`, `notes`, `activated_at`, and `conversion_tracking` |

#### Link Lifecycle, Health & Metadata (Registered / OAuth)
| Tool | Access | Description |
|---|---|---|
| `list_links` | `links:read` | Paginated cursor listing with `search`, `domain`, lifecycle `status`, and `tag_id` filters |
| `get_link` | `links:read` | Fetch full link metadata, optionally scoped by custom domain |
| `update_link` | `links:update` | Update destination URL, title, notes, password, expiration, activation time, or conversion tracking (supports `dry_run`) |
| `update_link_lifecycle` | `links:update` | Reversibly `pause`, `resume`, `archive`, `unarchive`, `trash`, or `restore` 1–100 links |
| `delete_link` | `links:delete` | Permanently delete a domain-scoped link (human approval enforced for agent tokens) |
| `check_links_health` | `links:read` | Probe destination URLs for up to 20 links (or the 15 stalest active links) to detect broken/warning redirects |
| `update_link_opengraph` | `links:update` | Customize Open Graph social preview title, description, and image URL (Pro) |
| `get_link_destination_history` | `links:read` | Inspect historical destination URL edits for a link |

#### Custom Domains (Registered / OAuth)
| Tool | Access | Description |
|---|---|---|
| `list_domains` | `domains:read` | List available default and custom domains |
| `add_domain` | `domains:write` | Request a new custom domain (human approval required for agent tokens) |
| `verify_domain` | `domains:write` | Refresh DNS/HTTPS verification for a custom domain |
| `delete_domain` | `domains:write` | Dry-run impact check and remove a custom domain (human approval required) |

#### Click Analytics (Registered / OAuth)
| Tool | Access | Description |
|---|---|---|
| `get_link_stats` | `analytics:read` | Single-link click analytics (`24H`, `7D`, `30D`, `ALL`) with country, referrer, and device breakdown |
| `get_dashboard_stats` | `analytics:read` | Account-wide clicks, unique visitors, top links, conversion totals, and UTM campaign breakdown |

#### Campaign Tags (Registered / OAuth)
| Tool | Access | Description |
|---|---|---|
| `list_tags` | `tags:read` | List all account tags |
| `create_tag` | `tags:write` | Create a new tag to organize campaign links |
| `delete_tag` | `tags:write` | Delete a tag and detach it from links |
| `tag_link` | `tags:write` | Attach a tag to a short link |
| `untag_link` | `tags:write` | Remove a tag from a short link |
| `get_link_tags` | `tags:read` | List tags currently assigned to a link |

#### Account & Session Bootstrap
| Tool | Access | Description |
|---|---|---|
| `create_guest_token` | Public | Create an explicit guest `gt_` bearer token |
| `clear_authentication` | Public | Clear legacy session guest auth |
| `send_registration_code` | Guest | Send a 6-digit email verification code to claim guest links into a permanent account |
| `verify_registration_code` | Guest | Verify the code and convert guest links without exposing a long-lived API key |
| `get_account_status` | Guest / OAuth | Inspect current plan, link quota, and feature availability |
| `start_pro_upgrade` | `billing:write` | Generate a Stripe checkout link for MiniURL Pro (\$5/month or \$45/year) |

### 3 Prompts (`prompts/list`, `prompts/get`)
- `create-campaign-link` — Guided workflow to check alias availability, create a tagged short link, and generate an SVG QR code
- `audit-broken-links` — Run destination health checks across active links and summarize fixes
- `performance-report` — Produce an executive click & UTM campaign summary from dashboard analytics

### 4 Resources (`resources/list`, `resources/read`)
- `miniurl://docs/quickstart` — Public quick-start reference for agents
- `miniurl://account/status` — Current session/account quota snapshot
- `miniurl://account/domains` — Authenticated list of available custom domains
- `miniurl://account/tags` — Authenticated list of campaign tags

---

## OAuth 2.1 + PKCE Discovery

MiniURL implements standard MCP OAuth 2.1 discovery with Client ID Metadata Documents (CIMD) and Dynamic Client Registration (RFC 7591):

- **Protected Resource Metadata:** `https://workers.miniurl.com/.well-known/oauth-protected-resource`
- **Authorization Server Metadata:** `https://workers.miniurl.com/.well-known/oauth-authorization-server`
- **MCP Server Card:** `https://miniurl.com/.well-known/mcp/server-card.json`
- **Scopes:** `links:create`, `links:read`, `links:update`, `links:delete`, `analytics:read`, `domains:read`, `domains:write`, `billing:write`, `tags:read`, `tags:write`

All agent sessions issue short-lived, least-privilege `at_` tokens with per-agent scopes, destination policies, human approval gates for destructive mutations, audit logs, and instant revocation.

---

## Example Prompts

- *"Shorten `https://miniurl.com/apidocs` using MiniURL and generate a 320px SVG QR code for the short link."*
- *"Check whether alias `spring-launch` is available on MiniURL, create the link with tag `launch-2026`, and return both the short URL and QR code."*
- *"Audit my active MiniURL links for broken destinations and pause any link returning 404."*
- *"Summarize my 30-day MiniURL click analytics and top UTM campaigns."*

---

## Plans & Pricing

- **Free (\$0):** 50 short links/month, vector QR codes, **1 free custom domain**, 5,000 tracked clicks/month, REST API & MCP access.
- **Pro (\$5/month or \$45/year):** Unlimited short links, 3 custom domains, editable destinations without reprinting QR codes, lifetime analytics, smart geo/device/A-B routing, custom Open Graph previews, and conversion tracking.

See full details at [https://miniurl.com/pricing/](https://miniurl.com/pricing/).

---

## Support & Security

- **Website:** [https://miniurl.com](https://miniurl.com)
- **Support:** [contact@miniurl.com](mailto:contact@miniurl.com) / [https://miniurl.com/contact/](https://miniurl.com/contact/)
- **Report Abuse:** [https://miniurl.com/report/](https://miniurl.com/report/)
- **Terms of Service:** [https://miniurl.com/terms/](https://miniurl.com/terms/)
- **Privacy Policy:** [https://miniurl.com/privacy/](https://miniurl.com/privacy/)
