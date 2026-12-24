# Qubu Platform

> Qubu is a Russian AI/ML platform for machine-learning models, datasets, notebooks, courses, and collaborative research.

**Platform:** https://qubu.ai  
**Repository:** https://github.com/auraecosystem/Qubu  
**Status:** Independent documentation and integration reference maintained under Auraecosystem.

This repository documents the publicly described Qubu platform and its public integration surfaces. It is not the Qubu platform's source code and does not imply official affiliation, ownership, or endorsement by Qubu.

## Platform sections

| Section | URL | Description |
|---|---|---|
| Models | https://qubu.ai/models | ML model catalogue with architectures, evaluation metrics, weights, and inference options. Supports model comparison and semantic search. |
| Datasets | https://qubu.ai/datasets | Structured and unstructured datasets for training and validation, with schema descriptions and previews. |
| Notebooks | https://qubu.ai/notebooks | Interactive Jupyter notebooks with collaborative editing through Yjs and execution through Gradio. |
| Learning | https://qubu.ai/learning | AI/ML courses and learning materials, including video lectures, assignments, and certificates. |
| Journal | https://qubu.ai/journal | Research papers, technical reviews, and platform news. |
| Forum | https://qubu.ai/forum | Discussions, Q&A, and threads about ML, AI, and the Qubu platform. |
| Events | https://qubu.ai/events | AI/ML conferences, meetups, and online broadcasts. |
| AI Solutions | https://qubu.ai/ai-solutions | Ready-made AI business solutions, organised by category and use case. |
| Streams | https://qubu.ai/streams | Live broadcasts and recordings related to AI/ML. |
| Private Clubs | https://qubu.ai/private-clubs | Restricted communities for collaborative research and projects. |

## Glossary

- **Model:** An ML model published on the platform. It includes metadata, quality metrics, architecture details, and inference options.
- **Dataset:** A labelled or unlabelled collection of data for model training or validation. It includes a schema, keywords, and a licence.
- **Notebook:** A Jupyter notebook that supports collaborative editing and cloud execution.
- **Course:** A structured learning programme consisting of modules and assignments, with progress tracking.
- **Journal post:** A research or review publication written in Markdown, with LaTeX support.
- **Forum thread:** A public discussion with nested comments and voting.
- **AI Solution:** A ready-to-use business application powered by AI, documented with use cases and pricing.
- **Event:** An online or in-person conference, meetup, or webinar.
- **Private Club:** A restricted-access community for collaborative research.
- **Embedding:** A vector representation of text or another object, used for semantic search.
- **Inference:** Running a model to generate predictions, through Gradio or an integrated playground.
- **Token:** An internal platform currency used to pay for inference and other paid operations.

## Public API

**Base URL:** `https://qubu.ai/api`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/models` | List models with filtering and pagination. |
| GET | `/models/{id_or_slug}` | Retrieve a specific model's details. |
| GET | `/datasets` | List datasets. |
| GET | `/datasets/{id_or_slug}` | Retrieve a dataset's details. |
| GET | `/notebooks` | List notebooks. |
| GET | `/notebooks/{id_or_slug}` | Retrieve a notebook's details. |
| GET | `/search/global` | Search platform content globally. |
| GET | `/search/suggestions` | Retrieve search suggestions. |
| GET | `/journal` | List journal articles. |
| GET | `/forum` | List forum threads. |
| GET | `/learning` | List courses. |
| GET | `/events` | List events. |
| GET | `/ai-solutions` | List AI solutions. |
| GET | `/similarity` | Find semantically similar entities. |
| POST | `/embeddings` | Generate embeddings. The supplied platform description marks this endpoint as under development and intended to be paid. |
| GET | `/health` | Check platform service health. |

### Restricted API areas

The following endpoint families are identified as closed to external agents:

- `/api/admin/*`
- `/api/auth/*`
- `/api/maintenance-info/*`
- `/api/inference/*`
- `/api/internal/*`

External integrations should use documented public endpoints and the platform's published authentication and authorization rules. Do not attempt to bypass access controls.

## Content formats

- **Markdown:** Primary format for journal articles and model and dataset descriptions.
- **`:::tldr`:** Short-summary block; its renderer is described as under development (Wave 2, §3.3b).
- **`:::faq`:** Frequently asked questions block with FAQPage JSON-LD support; described as under development (§3.3b).
- **LaTeX:** Mathematical formulas within Markdown, rendered using KaTeX.
- **Mermaid:** Diagrams embedded in Markdown content.

## Legal and platform policies

- [Terms of Service](https://qubu.ai/terms)
- **Privacy Policy:** The supplied platform description says the policy is being finalised and the `/privacy` page is under development.

Check Qubu's live legal pages before relying on these statements for compliance decisions.

## Resources for AI agents and developers

- [Short LLM context](https://qubu.ai/llms.txt)
- [OpenAPI 3.1 specification](https://qubu.ai/api/openapi.json)
- [Interactive API documentation](https://qubu.ai/api-docs)
- [MCP server manifest](https://qubu.ai/.well-known/mcp.json)
- [Legacy ChatGPT plugin manifest](https://qubu.ai/.well-known/ai-plugin.json)
- [Sitemap](https://qubu.ai/sitemap.xml)
- [Robots.txt](https://qubu.ai/robots.txt)

## Integration and security notes

1. Treat Qubu as an external platform and API provider; this repository is an Auraecosystem-maintained reference.
2. Keep API keys and bearer tokens in a secret manager or environment variables. Never commit credentials, tokens, cookies, or private configuration files.
3. Use read-only public endpoints by default. Treat paid operations, inference, embeddings, uploads, and publishing as actions requiring explicit authorization and cost review.
4. Do not integrate the restricted endpoint families listed above into external agents.
5. Verify the current OpenAPI specification and MCP manifest before implementing clients; endpoint availability and behaviour may change.
6. Do not assume that a documented feature is currently operational. Distinguish platform documentation from independently verified runtime behaviour.

## Scope

This repository is for English-language documentation, API discovery, and integration engineering around the publicly described Qubu platform. It does not copy Qubu's proprietary implementation, deploy code to qubu.ai, or modify any third-party system.

## Crawler policy (repository reference)

The repository's `robots.txt` defines crawler guidance for the public Qubu site:

- General crawlers and the listed AI/search crawlers may crawl public pages.
- The following paths are disallowed: `/inference/`, `/api/`, `/_next/`, `/admin/`, `/profile/*/settings`, `/gradio/`, and `/auth/`.
- `Bytespider`, `Diffbot`, and `Omgilibot` are disallowed from the entire site.
- The listed AI/search user agents include GPTBot, ClaudeBot, anthropic-ai, Google-Extended, Applebot-Extended, CCBot, OAI-SearchBot, ChatGPT-User, Claude-Web, Claude-User, Claude-SearchBot, PerplexityBot, and Perplexity-User.

**Important:** This is a crawler preference, not an access-control mechanism. Protect private data and sensitive endpoints with server-side authentication and authorization. The policy disallows `/api/`, which also includes the documented OpenAPI path `/api/openapi.json`; crawlers that obey this policy will therefore be asked not to crawl that specification even though it remains listed above as a developer resource. Reconcile that policy on the actual Qubu deployment if the OpenAPI document is intended to be crawlable.

The `robots.txt` file in this repository is a documentation/configuration artifact only. Committing it here does not publish it to `https://qubu.ai/robots.txt` or change Qubu's live crawler policy.
