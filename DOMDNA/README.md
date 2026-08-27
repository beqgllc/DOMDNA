# DOMDNA

**DOMDNA** is a Chrome Extension and web platform for analyzing, understanding, extracting, and reconstructing web interfaces.

It transforms a live webpage into structured technical and design intelligence, including its DOM structure, CSS, JavaScript, media, components, responsive behavior, typography, colors, spacing, animations, and other observable design-system characteristics.

DOMDNA can also export authorized webpages into organized, locally usable project files.

> **Understand the interface. Extract its DNA. Reconstruct the page.**

---

## Table of Contents

* [Overview](#overview)
* [Core Capabilities](#core-capabilities)
* [Product Vision](#product-vision)
* [Version Roadmap](#version-roadmap)
* [Current V1 Scope](#current-v1-scope)
* [Export System](#export-system)
* [Export Structure](#export-structure)
* [Usage Limits](#usage-limits)
* [Architecture](#architecture)
* [Repository Structure](#repository-structure)
* [Technology Stack](#technology-stack)
* [Development Principles](#development-principles)
* [Security](#security)
* [Privacy](#privacy)
* [Performance](#performance)
* [Testing](#testing)
* [Development Workflow](#development-workflow)
* [Implementation Order](#implementation-order)
* [Roadmap](#roadmap)
* [Future Code Generation](#future-code-generation)
* [Legal and Ethical Use](#legal-and-ethical-use)
* [Project Status](#project-status)
* [License](#license)

---

# Overview

DOMDNA is designed around the idea that a webpage contains far more information than what a user visually sees.

A typical webpage contains:

* HTML structure
* CSS rules
* JavaScript
* images
* videos
* typography
* colors
* spacing
* layout systems
* responsive rules
* animations
* transitions
* reusable UI structures
* component variations
* interactive behavior

DOMDNA attempts to convert that information into a structured representation that developers, designers, agencies, and technical users can understand and reuse.

The product has two primary dimensions:

### Analyze

Understand how the interface is constructed.

### Export

Create an organized local reconstruction of the observable page.

---

# Core Capabilities

## Page Inspection

DOMDNA analyzes the currently loaded webpage and identifies:

* DOM structure
* semantic elements
* visible elements
* forms
* buttons
* links
* navigation
* cards
* dialogs
* media
* scripts
* stylesheets
* inline styles
* CSS variables
* responsive behavior where observable

---

## Design DNA

DOMDNA extracts a structured design profile containing characteristics such as:

### Colors

* primary colors
* secondary colors
* accent colors
* background colors
* text colors
* border colors
* inferred color roles

### Typography

* font families
* font sizes
* weights
* line heights
* letter spacing
* heading hierarchy
* text roles

### Spacing

* margins
* padding
* gaps
* recurring spacing values
* probable spacing scale

### Geometry

* border radius
* borders
* shadows
* container widths
* element dimensions

### Layout

* flex layouts
* grid layouts
* positioning
* container systems
* alignment patterns
* spacing relationships

### Responsive Behavior

Where observable, DOMDNA can identify:

* breakpoints
* viewport-specific layouts
* stacking behavior
* navigation changes
* responsive typography
* responsive component behavior

---

# Component Intelligence

DOMDNA attempts to identify reusable interface structures.

Examples include:

* buttons
* cards
* navigation
* hero sections
* forms
* inputs
* modals
* dialogs
* tabs
* accordions
* dropdowns
* badges
* avatars
* tables
* footers

Repeated structures can be grouped into component families.

Example:

```text
Button
├── Primary
├── Secondary
├── Outline
├── Disabled
└── Loading
```

The goal is to move beyond raw DOM inspection and identify the underlying interface system.

---

# Export System

DOMDNA can export an authorized webpage into a structured local project.

The default export separates the page into:

* HTML
* CSS
* JavaScript
* images
* videos

The exporter should attempt to preserve the observable functionality of the original page wherever technically possible.

DOMDNA does not assume that every modern web application can be perfectly reconstructed.

Applications that depend on:

* server-side rendering
* proprietary APIs
* authentication
* protected resources
* build-time transformations
* framework runtimes
* server-only behavior
* dynamically generated assets

may not be fully self-contained after export.

DOMDNA should communicate those limitations rather than claiming perfect reconstruction.

---

# Export Structure

A standard V1 export has the following structure:

```text
export/
├── index.html
├── styles.css
├── scripts.js
├── images/
│   ├── image-001.webp
│   ├── image-002.png
│   └── ...
└── videos/
    ├── video-001.mp4
    ├── video-002.webm
    └── ...
```

### HTML

Exported markup is written to:

```text
index.html
```

### CSS

Relevant styles are written to:

```text
styles.css
```

### JavaScript

Relevant client-side JavaScript is written to:

```text
scripts.js
```

### Images

Images are stored under:

```text
/images
```

### Videos

Videos are stored under:

```text
/videos
```

References inside the exported files are rewritten to local relative paths where technically possible.

Example:

```html
<img src="https://example.com/assets/hero.webp">
```

may become:

```html
<img src="./images/image-001.webp">
```

---

# Media Extraction

DOMDNA recognizes image and video resources that are observable from the page.

Potential image sources include:

* `<img src>`
* `<img srcset>`
* `<picture>`
* `<source>`
* CSS `background-image`
* other observable image references

Potential video sources include:

* `<video src>`
* `<video><source>`
* video poster resources
* other observable video references

Media should be:

1. identified
2. classified
3. deduplicated where appropriate
4. assigned deterministic filenames
5. downloaded when permitted
6. stored in the correct directory
7. referenced using local paths

A media file is counted as:

> **1 image = 1 media file**

> **1 video = 1 media file**

---

# Usage Limits

DOMDNA uses separate page and media quotas.

## Free Tier

### Pages

Maximum:

**3 exported pages**

### Media

Maximum:

**6 exported media files**

The page quota and media quota are independent.

For example:

```text
Page 1
3 images

Page 2
2 images

Page 3
1 image
```

Total:

```text
3 pages
6 media files
```

This reaches both free limits exactly.

---

# Paid Tier

Paid users receive:

### Pages

**Unlimited page exports**

### Media

**25 media files per rolling 24-hour period**

The paid media limit uses a rolling 24-hour window rather than a calendar-day reset.

For example, media consumed at:

```text
08:15
14:20
22:05
```

remains part of the user's rolling usage until each individual usage event exits the 24-hour window.

Quota enforcement must be performed server-side where applicable.

Client-side counters are not authoritative.

---

# Premium Selective Export

Future paid functionality allows users to explicitly control what is reconstructed.

Paid export options include:

* components
* buttons
* links
* variations
* animations

Future controls may also include:

* transitions
* hover states
* focus states
* interactive behavior
* responsive behavior

Example:

```text
Export Components

☑ Header
☑ Hero
☑ Cards
☑ Buttons
☐ Footer
☑ Forms

Behavior

☑ Links
☑ Variations
☐ Animations
```

The exporter should only attempt to reconstruct selected features.

---

# Export Modes

Future export functionality is designed around three modes.

## Static

Produces the visual structure with minimal behavior.

```text
HTML
CSS
Media
```

Useful for:

* visual references
* learning
* design analysis
* static prototypes

---

## Interactive

Attempts to preserve observable client-side behavior.

```text
HTML
CSS
JavaScript
Media
```

Useful for:

* developers
* prototypes
* authorized application analysis

---

## Selective

Allows users to control which interface components and behaviors are included.

This becomes a premium feature.

---

# Export Fidelity

DOMDNA should eventually calculate a reconstruction fidelity score.

Example:

```text
EXPORT FIDELITY

HTML        98%
CSS         94%
JavaScript  81%
Media      100%

Overall     91%
```

The score should represent observable reconstruction quality rather than an unsupported guarantee of exact equivalence.

Potential categories:

* HTML fidelity
* CSS fidelity
* JavaScript fidelity
* media fidelity
* responsive fidelity
* component fidelity
* overall reconstruction fidelity

---

# Architecture

DOMDNA is designed as a monorepo with separate application layers and reusable packages.

High-level architecture:

```text
                    DOMDNA
                       │
        ┌──────────────┼──────────────┐
        │              │              │
    Extension         Web          Services
        │              │              │
        └──────────────┼──────────────┘
                       │
                  Shared Packages
                       │
       ┌───────────────┼────────────────┐
       │               │                │
     Parser          DNA             Exporter
       │               │                │
       └───────────────┼────────────────┘
                       │
                   Media/Security
```

The architecture separates application-specific code from reusable domain logic.

---

# Repository Structure

The repository is organized into several major areas.

```text
DOMDNA/
├── apps/
│   ├── extension/
│   ├── web/
│   └── docs/
│
├── packages/
│   ├── shared/
│   ├── schemas/
│   ├── parser/
│   ├── media/
│   ├── components/
│   ├── dna-engine/
│   ├── exporter/
│   ├── usage-engine/
│   ├── security/
│   ├── responsive-engine/
│   ├── comparison-engine/
│   ├── ai-engine/
│   ├── code-generators/
│   └── ui/
│
├── services/
│   ├── analysis-service/
│   ├── export-service/
│   ├── media-service/
│   └── billing-service/
│
├── database/
├── infrastructure/
├── scripts/
├── tests/
├── docs/
└── configuration
```

---

# Application Layers

## `apps/extension`

Contains the Chrome Extension.

Responsibilities include:

* service worker
* content scripts
* popup
* browser communication
* DevTools integration
* extension storage
* permissions
* capture orchestration

---

## `apps/web`

Contains the DOMDNA web application.

Responsibilities include:

* authentication
* dashboard
* projects
* analysis results
* design-system workspace
* exports
* usage
* billing
* account settings

---

## `apps/docs`

Contains project and developer documentation.

---

# Shared Packages

## `packages/parser`

Responsible for parsing:

* HTML
* CSS
* JavaScript
* DOM structures

---

## `packages/media`

Responsible for:

* media discovery
* media classification
* URL resolution
* deduplication
* media downloads
* filename generation

---

## `packages/components`

Responsible for:

* component detection
* classification
* grouping
* component trees
* variants
* interaction analysis

---

## `packages/dna-engine`

Responsible for Design DNA extraction:

* colors
* typography
* spacing
* geometry
* layout
* tokens
* animations

---

## `packages/exporter`

Responsible for transforming captured page information into exportable files.

Pipeline:

```text
Capture
  ↓
Prepare
  ↓
Analyze
  ↓
Transform
  ↓
Build
  ↓
Finalize
  ↓
ZIP
```

---

## `packages/security`

Responsible for:

* secret detection
* credential filtering
* PII filtering
* redaction
* URL sanitization
* export safety

---

## `packages/usage-engine`

Responsible for:

* page limits
* media limits
* rolling usage windows
* subscription entitlements
* quota validation

---

## `packages/schemas`

Contains shared domain schemas and validation contracts.

---

# Technology Stack

The initial architecture is designed around a modern TypeScript ecosystem.

## Frontend

* Next.js
* React
* TypeScript
* Tailwind CSS
* shadcn/ui

## Chrome Extension

* Chrome Extensions Manifest V3
* TypeScript
* React
* Chrome extension APIs

## Browser Automation

* Playwright

## Backend

* Node.js / TypeScript
* Next.js API routes and/or dedicated services

## Database

* PostgreSQL
* Prisma

## Authentication

* Supabase Auth

## Storage

* Supabase Storage

## Background Processing

* Redis
* BullMQ

## Payments

* Stripe

The exact technology used by each package should remain consistent with the repository's current implementation and dependency constraints.

---

# Development Principles

DOMDNA is intended to be developed as production software rather than as a prototype composed of disconnected examples.

## Correctness First

The application must behave correctly before optimization or additional functionality is added.

## Strong Typing

TypeScript should use strict typing.

Avoid:

```ts
any
```

unless there is a legitimate and documented reason.

## DRY

Do not duplicate domain logic.

Common behavior belongs in reusable packages or utilities.

## Separation of Concerns

Examples:

```text
DOM parsing
≠
UI rendering
```

```text
Export logic
≠
Export UI
```

```text
Quota enforcement
≠
Usage display
```

```text
Security filtering
≠
Page analysis
```

## Minimal Dependencies

Before adding a dependency:

1. Check whether the repository already includes an equivalent.
2. Check whether the browser provides the capability natively.
3. Evaluate bundle size.
4. Evaluate maintenance.
5. Evaluate security.
6. Evaluate licensing.

---

# Chrome Extension Architecture

DOMDNA targets Chrome using Manifest V3.

The extension should maintain clear boundaries between:

```text
Service Worker
Content Scripts
Popup
DevTools
Storage
Messaging
```

The service worker should not assume DOM access.

Content scripts should not assume privileged extension APIs.

Communication should use explicit, typed message contracts.

Permissions should remain as narrow as practical.

---

# Security

Security is a first-class architectural concern.

DOMDNA may encounter sensitive information such as:

* authentication tokens
* cookies
* authorization headers
* passwords
* API keys
* session identifiers
* private page content
* personal information

Sensitive data must not be intentionally exported.

Potential sensitive patterns include:

```text
authorization
bearer
cookie
password
api_key
api-key
secret
access_token
refresh_token
jwt
session
credential
```

Sensitive information should be filtered or redacted before it reaches:

* exports
* logs
* persistent storage
* analytics
* external processing

---

# Path Traversal Protection

Export paths must be generated safely.

The exporter must reject or normalize unsafe paths such as:

```text
../../file
../../../etc/passwd
```

User-controlled or page-controlled values must never directly determine an unrestricted filesystem path.

Generated asset names should be sanitized and collision-resistant.

---

# URL and Resource Safety

DOMDNA should safely process:

* relative URLs
* absolute URLs
* protocol-relative URLs
* query strings
* fragments
* URL-encoded paths

The application must not:

* bypass authentication
* circumvent paywalls
* defeat DRM
* access private resources without authorization
* intentionally exfiltrate credentials

---

# Privacy

DOMDNA should prefer local processing wherever practical.

The browser should perform as much lightweight inspection as possible without unnecessary server transmission.

When server processing is required:

* minimize transmitted data
* avoid unnecessary sensitive information
* encrypt data in transit
* restrict retention
* clearly communicate what is being processed

---

# Performance

DOMDNA may operate on pages containing thousands of DOM nodes and substantial amounts of CSS, JavaScript and media.

The system should therefore prefer:

* incremental scanning
* batching
* caching
* memoization
* deduplication
* bounded queues
* lazy processing
* asynchronous work

Avoid repeatedly traversing the complete DOM when incremental observation is sufficient.

Avoid blocking the page's main thread unnecessarily.

---

# Testing

Testing should cover both normal operation and hostile or malformed input.

## Unit Tests

Target:

* parsers
* media classification
* URL resolution
* component detection
* Design DNA calculations
* security filters
* quota logic
* filename generation

## Integration Tests

Target:

* extension messaging
* capture pipelines
* export pipelines
* storage
* usage enforcement

## Browser Tests

Target:

* actual Chrome behavior
* DOM capture
* export workflow
* dynamic pages
* interactive pages

## Export Tests

Test:

* relative assets
* absolute assets
* duplicate assets
* srcset
* picture/source
* video/source
* background images
* special characters
* missing assets
* CSS URLs
* inline CSS
* external stylesheets
* inline JavaScript
* external JavaScript
* nested resources

---

# Development Workflow

The repository should be implemented incrementally.

General workflow:

```text
Inspect
   ↓
Understand
   ↓
Implement
   ↓
Test
   ↓
Type Check
   ↓
Lint
   ↓
Build
   ↓
Review
   ↓
Commit
```

The repository remains the source of truth.

Conversation history must never be treated as authoritative project state.

---

# Implementation Rules

Before modifying any file:

1. Inspect the target file.
2. Inspect related files.
3. Inspect imports and dependents.
4. Inspect relevant types.
5. Inspect package dependencies.
6. Inspect tests.
7. Determine integration impact.
8. Implement the smallest correct change.
9. Validate the result.

Never:

* fabricate APIs
* invent existing functions
* duplicate functionality
* leave placeholder implementations
* use pseudocode in production files
* claim unverified test results

---

# Implementation Order

V1 should generally follow dependency order rather than filesystem order.

Recommended sequence:

```text
1. Shared types and schemas
2. Security primitives
3. DOM capture
4. Media discovery
5. HTML parser
6. CSS parser
7. JavaScript discovery/parser
8. Component detection
9. Design DNA
10. Export transformation
11. Media export
12. ZIP generation
13. Usage engine
14. Extension UI
15. Web dashboard
16. Integration testing
17. Production build
18. Release validation
```

The actual sequence may change based on repository state.

---

# Version Roadmap

## V1 — Core Inspection and Basic Export

Current priority.

Includes:

* Chrome Extension
* current-page inspection
* DOM capture
* HTML extraction
* CSS extraction
* JavaScript extraction
* image discovery
* video discovery
* media classification
* basic component detection
* basic Design DNA
* export pipeline
* ZIP generation
* security/redaction
* usage limits
* basic web dashboard

Free export limits:

```text
3 pages
6 media files
```

---

# V2 — Design Intelligence

Planned capabilities:

* responsive analysis
* design-token extraction
* advanced component grouping
* component variants
* typography intelligence
* animation detection
* CSS variable extraction
* breakpoint detection
* export fidelity scoring
* export preview
* multi-viewport comparison
* expanded Design DNA workspace

---

# V3 — Selective Premium Export

Planned capabilities:

* unlimited paid page exports
* 25 media files per rolling 24 hours
* component selection
* button inclusion/exclusion
* link inclusion/exclusion
* variation selection
* animation inclusion/exclusion
* transition controls
* interactive/static/selective export modes
* persistent export configurations

---

# V4 — Multi-Page Design-System Intelligence

Planned capabilities:

* multi-page projects
* page discovery
* cross-page comparison
* shared component detection
* global design system
* component reuse analysis
* design-system visualization
* historical exports
* version comparison
* agency workspaces
* client projects
* white-label reports

---

# V5 — Interface-to-Code Platform

Long-term capabilities:

* React export
* Next.js export
* Tailwind export
* design-token export
* Figma export
* component-library generation
* Storybook generation
* page-to-component decomposition
* AI-assisted component classification
* AI-assisted design-system reasoning
* code normalization
* cross-framework export

The long-term goal is to evolve DOMDNA from a webpage analyzer into an **interface-to-code platform**.

---

# Future Code Generation

One of the intended long-term outputs is a componentized codebase.

For example:

```text
my-export/
├── src/
│   ├── components/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Header.tsx
│   │   └── Modal.tsx
│   │
│   ├── App.tsx
│   └── styles.css
└── package.json
```

Potential future output formats include:

* HTML/CSS/JS
* React
* Next.js
* Tailwind
* design tokens
* Figma-compatible structures
* Storybook component libraries

The V1 exporter intentionally remains simpler so the foundational extraction pipeline can be validated first.

---

# AI Architecture

AI is an optional intelligence layer rather than the foundation of the extraction system.

Deterministic methods should handle:

* DOM extraction
* HTML parsing
* CSS parsing
* JavaScript discovery
* media detection
* URL resolution
* quota enforcement
* security filtering
* export generation

AI may assist with:

* semantic component classification
* grouping
* page-purpose analysis
* Design DNA explanations
* component interpretation
* future code generation

Deterministic behavior should be preferred when it is more reliable.

---

# Interface Intelligence Vision

The long-term architecture is:

```text
                     WEBPAGE
                        │
                        ▼
                     CAPTURE
                        │
                        ▼
                      PARSE
                        │
           ┌────────────┼────────────┐
           ▼            ▼            ▼
          DOM          CSS           JS
           │            │            │
           └────────────┼────────────┘
                        ▼
                 COMPONENT ENGINE
                        │
                        ▼
                  DESIGN DNA
                        │
           ┌────────────┼────────────┐
           ▼            ▼            ▼
        ASSETS      BEHAVIOR      RESPONSIVE
           │            │            │
           └────────────┼────────────┘
                        ▼
                      EXPORT
                        │
          ┌─────────────┼─────────────┐
          ▼             ▼             ▼
        HTML          REACT        FIGMA
        CSS           NEXT          TOKENS
        JS            TAILWIND      ...
```

---

# Legal and Ethical Use

DOMDNA is intended for authorized analysis and reconstruction of web interfaces.

Users are responsible for ensuring that they have the necessary rights or permissions to export or reproduce webpage content.

DOMDNA should not be used to:

* bypass authentication
* defeat access controls
* steal credentials
* circumvent paywalls
* defeat DRM
* exfiltrate private data
* reproduce confidential applications without authorization
* intentionally compromise third-party systems

The product should clearly distinguish **analysis of observable web behavior** from unauthorized access or circumvention.

---

# Project Status

## Current Stage

**V1 — Development**

### Current V1 objective

Build a production-grade Chrome Extension capable of analyzing the current page and exporting a structured local representation.

Primary output:

```text
index.html
styles.css
scripts.js
images/
videos/
```

### V1 success criteria

A valid V1 release should:

* build successfully
* pass TypeScript validation
* pass linting
* execute correctly in Chrome
* safely inspect supported webpages
* correctly discover media
* generate organized exports
* rewrite local references
* enforce free usage limits
* redact sensitive information
* handle expected failures gracefully
* avoid destructive behavior
* provide reproducible test coverage for high-risk functionality

---

# Engineering Philosophy

DOMDNA is being built around a simple product thesis:

> **A webpage is not merely a visual document. It is a system of structure, design rules, assets, behaviors, and relationships.**

DOMDNA's purpose is to make that system visible.

The immediate product is the analyzer and exporter.

The larger platform is the **interface intelligence engine** behind it.

---

# License

License information will be added before public release.

Until a license is explicitly published in this repository, all rights are reserved.

---

# Maintainers

DOMDNA is currently maintained as an independent software project.

For development and architectural decisions, refer to:

```text
docs/architecture/
docs/product/
docs/development/
```

The repository remains the authoritative source for implementation state and project behavior.
