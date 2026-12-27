# MediCompare --- Project Blueprint and Claude Build Instructions

**Document type:** Product specification, technical blueprint, SDLC
plan, and AI-assisted implementation guide\
**Project category:** BCA final-year software project with future
startup potential\
**Working name:** MediCompare\
**Version:** 1.0\
**Primary deployment goal:** Publicly accessible MVP using Vercel, a
Python-compatible backend host, and Supabase PostgreSQL\
**Important:** This document defines the intended system. It does not
claim that pharmacy partnerships, live prices, licences, or real
inventory integrations already exist.

------------------------------------------------------------------------

## How to use this document

1.  Save this file in the root of your project repository as
    `PROJECT_BLUEPRINT.md`.
2.  Give the file to Claude and use the **Master Claude Prompt** near
    the end of this document.
3.  Ask Claude to work on **one stage at a time**. Do not ask it to
    implement the whole project in one response.
4.  After each stage, run the code and tests locally. Ask Claude to fix
    errors before moving forward.
5.  Keep the documentation and project progress files updated as the
    software evolves.
6.  Never commit secrets, real patient data, prescription images, or
    private pharmacy documents to Git.

# Part I --- Product and Problem Definition

## 1. Project overview

MediCompare is a location-aware web platform that helps consumers
compare the prices of the **same medicine and pack size** across
participating pharmacies, find nearby pharmacies, and understand whether
price and stock information are current or require confirmation.

Pharmacies can maintain their catalogue, update selling prices and
report inventory status through a merchant portal. Administrators can
manage product records, review ambiguous product matches, verify
participating pharmacies, and investigate reported inaccuracies.

The first version is a **final-year academic MVP**, not a full online
pharmacy. It should demonstrate the technical workflow with clearly
labelled seed/demo data and, if available, data supplied by pharmacies
with their permission. The platform must never falsely describe
simulated data as live or verified.

The project may later develop into a commercial product, but the
academic MVP should prioritize correctness, safety, explainability,
testing, and a deployable end-to-end workflow over excessive features.

## 2. Problem statement

Consumers may find it difficult to compare the actual selling prices and
availability of the same medicine across nearby pharmacies. Listings can
be difficult to compare because products may have different ingredients,
strengths, dosage forms, release mechanisms, brands, or pack sizes.
Price and stock information may also become stale.

MediCompare aims to centralize participating pharmacies' price
observations and availability reports, match products carefully, and
present transparent comparisons with source and timestamp information.

The claim that medicine prices vary by a specific percentage is a
hypothesis to validate through research; it must not be stated as a
universal fact without reliable evidence.

## 3. Proposed solution

The system will provide:

-   Medicine search by name, brand, ingredient, and selected product
    attributes.
-   Canonical medicine records with normalized ingredients, strengths,
    dosage forms, release type, and pack size.
-   Exact-product price comparisons across participating pharmacies.
-   Location-based pharmacy discovery and distance calculation.
-   Pharmacy profile and contact information.
-   Price observation timestamps and freshness labels.
-   Stock status with source, confirmation timestamp, and expiry.
-   Potential-savings calculation only when comparison conditions are
    equivalent.
-   A pharmacy portal for authorized price and stock updates.
-   CSV catalogue import with validation and error reporting.
-   An administrator portal for pharmacy review, product matching, and
    reports.
-   Price history and audit records.
-   A responsive interface suitable for desktop and mobile browsers.

## 4. Primary users and roles

### Consumer

-   Searches for a medicine.
-   Selects a canonical product.
-   Compares eligible offers.
-   Filters by distance and availability confidence.
-   Views pharmacy details and contacts the pharmacy to confirm
    availability.
-   Reports an incorrect price or stock status.

### Pharmacy user

-   Signs in to an authorized merchant account.
-   Manages only the pharmacy location(s) assigned to that account.
-   Imports a catalogue using CSV.
-   Updates selling price and stock status.
-   Views enquiries and confirms price/availability when the feature is
    implemented.
-   Reviews the time and status of its submitted data.

### Administrator

-   Reviews pharmacy registrations and verification status.
-   Manages canonical medicine records.
-   Reviews ambiguous catalogue-to-medicine matches.
-   Reviews reported price and stock discrepancies.
-   Deactivates invalid offers or accounts.
-   Views data-quality and audit information.

### Visitor

-   May browse public product and pharmacy information permitted by the
    product policy.
-   Must not gain access to merchant or administrative functions.

Role permissions must be enforced on the server, not only by hiding
buttons in the frontend.

## 5. Goals and non-goals

### MVP goals

1.  Demonstrate a complete medicine-search-to-comparison workflow.
2.  Store structured product, pharmacy, price, and inventory data.
3.  Avoid comparing products that are not equivalent.
4.  Make freshness and confidence visible.
5.  Allow a merchant to update data through an authenticated interface.
6.  Deploy a functioning web application.
7.  Include meaningful automated tests and a final-year report.
8.  Keep the architecture understandable for a student developer.

### Explicit non-goals for the initial MVP

-   Processing medicine payments.
-   Dispensing, prescribing, or delivering medicines.
-   Automatically recommending therapeutic substitutions.
-   Storing prescription images or patient medical histories.
-   Claiming comprehensive coverage of all pharmacies in India.
-   Scraping third-party pharmacy websites without permission.
-   Building microservices, Kubernetes infrastructure, or an AI agent
    before there is a demonstrated need.
-   Claiming that demo data is real-time or independently verified.

# Part II --- Technology Decisions

## 6. Recommended technology stack

Use the following stack consistently unless a real technical constraint
justifies a change.

### Frontend

-   Next.js using the App Router.
-   TypeScript with strict mode enabled.
-   Tailwind CSS.
-   A consistent accessible component system.
-   Leaflet with OpenStreetMap for map display, following tile-use and
    attribution policies.
-   A typed API client for communication with FastAPI.

### Backend

-   Python.
-   FastAPI.
-   Pydantic for request and response validation.
-   SQLAlchemy 2.x for database access.
-   Alembic for database migrations.
-   Pytest for tests.
-   Uvicorn as the ASGI server.

### Database and geospatial capability

-   Supabase managed PostgreSQL.
-   PostGIS extension, if enabled and supported by the chosen Supabase
    project/plan.
-   PostgreSQL constraints, foreign keys, indexes, and transactions.
-   Use a compatible Supabase connection method for the backend host.
    Keep database credentials on the server.
-   Do not connect the browser directly to PostgreSQL or expose
    privileged Supabase keys.

### Development and delivery

-   Git and GitHub.
-   `.env` files for local development, excluded from Git.
-   `.env.example` files with placeholders only.
-   Vercel for the Next.js frontend.
-   A Python-compatible host (for example, Render or another suitable
    platform) for FastAPI.
-   Supabase for PostgreSQL.
-   CI checks for linting and tests when the basic application is
    stable.

### Do not add initially

Redis, Kafka, Elasticsearch, Kubernetes, microservices, payment
processing, or AI/LLM features. Add infrastructure only when a defined
requirement justifies it.

## 7. High-level architecture

``` text
Consumer browser ───────┐
Pharmacy browser ───────┼──> Next.js frontend (Vercel)
Admin browser ──────────┘                 |
                                          | HTTPS REST/JSON
                                          v
                                FastAPI backend host
                                          |
                     ┌────────────────────┼────────────────────┐
                     v                    v                    v
              Auth/authorization   Domain services       Audit/logging
                     |             - Catalogue            |
                     |             - Matching             |
                     |             - Offers/prices        |
                     |             - Inventory            |
                     |             - Pharmacy search      |
                     └────────────────────┼────────────────────┘
                                          |
                                          v
                              Supabase PostgreSQL
                               + optional PostGIS
```

The backend is the authority for validation, permissions, matching,
price calculations, and database access. The frontend must not decide
that two products are medically equivalent.

## 8. Suggested repository structure

Start with a monorepo:

``` text
medicompare/
├── PROJECT_BLUEPRINT.md
├── README.md
├── CHANGELOG.md
├── .gitignore
├── docs/
│   ├── 01-project-proposal.md
│   ├── 02-srs.md
│   ├── 03-sdlc-plan.md
│   ├── 04-system-design.md
│   ├── 05-database-design.md
│   ├── 06-api-specification.md
│   ├── 07-test-plan.md
│   ├── 08-final-report-outline.md
│   ├── requirements-traceability.md
│   ├── risk-register.md
│   ├── decision-log.md
│   ├── meeting-notes.md
│   ├── references.md
│   └── diagrams/
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── .env.example
│   └── ...
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── api/
│   │   ├── core/
│   │   ├── db/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── repositories/
│   │   ├── services/
│   │   └── dependencies/
│   ├── migrations/
│   ├── tests/
│   ├── requirements.txt
│   ├── pyproject.toml
│   └── .env.example
└── database/
    ├── seed/
    └── reference-data/
```

Do not create empty files for every directory before the first feature.
Generate the starter projects first, then add modules as they are
needed. Avoid maintaining duplicate schema definitions without a reason.

# Part III --- Requirements

## 9. Functional requirements

Assign stable IDs to requirements and retain them in the traceability
matrix.

### Catalogue and search

-   FR-01: A user can search medicines by normalized product name or
    brand.
-   FR-02: Search results show enough attributes to distinguish
    products.
-   FR-03: A user can open a canonical medicine record.
-   FR-04: The system must not claim exact equivalence when required
    attributes are missing or conflict.
-   FR-05: An administrator can create and update canonical medicine
    records.
-   FR-06: Ambiguous merchant product matches must be reviewed or left
    unresolved.

### Price comparison

-   FR-07: A user can view eligible offers for a selected canonical
    medicine.
-   FR-08: Offers show selling price, pack size, pharmacy, distance
    where available, price observation time, and verification/freshness
    status.
-   FR-09: Offers can be sorted by price and distance.
-   FR-10: Expired or invalid offers must not be presented as currently
    verified offers.
-   FR-11: Savings are calculated only on a comparable basis and the
    reference price is labelled.
-   FR-12: The platform distinguishes MRP, regulated ceiling-price
    information where applicable, and a pharmacy's reported selling
    price.

### Pharmacy discovery and inventory

-   FR-13: Users can search by locality or permitted location input.
-   FR-14: The system can return nearby participating pharmacies.
-   FR-15: Pharmacy profiles show permitted public information and
    verification status.
-   FR-16: Stock status includes source and observation time.
-   FR-17: Unknown or expired stock must not be presented as confirmed
    in stock.
-   FR-18: A user can submit an availability or price enquiry/report if
    the feature is enabled.

### Merchant portal

-   FR-19: Authorized pharmacy users can sign in.
-   FR-20: Merchant users can only access the pharmacy records they are
    authorized to manage.
-   FR-21: A merchant can update a price and stock status.
-   FR-22: A merchant can import a CSV catalogue.
-   FR-23: CSV import reports valid, rejected, and ambiguous rows.
-   FR-24: Material updates are recorded in audit/history records.

### Administration

-   FR-25: An administrator can review pharmacy onboarding/verification
    status.
-   FR-26: An administrator can review ambiguous product matches.
-   FR-27: An administrator can review user-reported discrepancies.
-   FR-28: An administrator can deactivate invalid offers or accounts.
-   FR-29: An administrator can view basic data-quality indicators.

## 10. Non-functional requirements

-   NFR-01 Security: enforce authorization on every protected backend
    operation.
-   NFR-02 Privacy: collect the minimum personal data required.
-   NFR-03 Integrity: use database constraints and transactions where
    appropriate.
-   NFR-04 Reliability: API errors should be predictable and must not
    expose secrets or stack traces to users.
-   NFR-05 Performance: keep common search and comparison queries
    responsive on a small pilot dataset; measure rather than invent
    performance claims.
-   NFR-06 Maintainability: separate API routes, schemas, domain
    services, repositories, and persistence models where this reduces
    coupling.
-   NFR-07 Testability: core matching, ranking, and price calculations
    must be testable independently of the UI.
-   NFR-08 Accessibility: use labels, keyboard-friendly controls,
    meaningful error messages, and adequate contrast.
-   NFR-09 Observability: log useful operational events without logging
    credentials, prescription content, or unnecessary personal data.
-   NFR-10 Portability: local development and deployment steps must be
    documented.
-   NFR-11 Data quality: every price and stock observation must record
    source and observation time.
-   NFR-12 Transparency: clearly distinguish demo data,
    merchant-reported data, and independently verified data.

# Part IV --- Data and Comparison Logic

## 11. Initial relational data model

Use PostgreSQL as the source of truth. Exact SQLAlchemy models and
migrations should be designed in a dedicated implementation stage.

Recommended entities:

### `medicines`

Canonical product identity: - id (UUID) - normalized_name -
display_name - brand_name (nullable where appropriate) - dosage_form -
release_type - status (`draft`, `verified`, `retired`) - created_at,
updated_at

### `ingredients`

-   id
-   canonical ingredient name

### `medicine_ingredients`

-   medicine_id
-   ingredient_id
-   strength_value
-   strength_unit
-   ingredient order/role if needed

Support combination products with multiple ingredients.

### `medicine_packs`

-   id
-   medicine_id
-   quantity
-   unit
-   package description
-   optional GTIN/barcode or manufacturer identifier
-   verification status

### `pharmacies`

-   id
-   name
-   public address fields
-   locality, city, state, PIN code
-   geographic point (PostGIS when enabled)
-   public contact details as permitted
-   licence verification status
-   status (`pending`, `verified`, `suspended`)
-   created_at, updated_at

Keep sensitive verification documents outside public API responses and
restrict access.

### `users` and `pharmacy_memberships`

Represent users, roles, and the pharmacy locations they are authorized
to manage. Use secure authentication and server-side authorization.
Avoid relying on a role value sent by the browser.

### `offers`

Represents a current/latest merchant offer: - id - pharmacy_id -
medicine_pack_id - MRP in integer paise when applicable - selling price
in integer paise - currency (INR) - source - observed_at - valid_until -
verification status - active flag - created_at, updated_at

### `price_observations`

Append-only price history: - id - offer_id - pharmacy_id -
medicine_pack_id - selling price in integer paise - MRP in integer paise
when applicable - source and source reference - observed_at and
recorded_at - actor/user when applicable

### `inventory_observations`

Append-only inventory evidence: - id - pharmacy_id - medicine_pack_id -
status (`in_stock`, `out_of_stock`, `unknown`,
`temporarily_unavailable`) - source - observed_at - expires_at - actor
where applicable

### `enquiries` (optional in first release)

-   id
-   medicine_pack_id
-   pharmacy_id
-   status
-   created_at, updated_at
-   minimal contact/request data only if genuinely needed

### `reports`

User reports of inaccurate price, stock, or product identity, with
moderation status.

### `audit_events`

Record actor, action, entity, entity ID, timestamp, and safe change
metadata. Do not store passwords, secrets, or unnecessary personal data
in audit records.

### Important database decisions

-   Use foreign keys and indexes.
-   Use integer paise for currency calculations; avoid floating-point
    money.
-   Use UTC timestamps in storage and convert for display.
-   Use migrations; do not rely on automatic table creation in
    production.
-   Use PostGIS only if the extension is available and enabled.
-   Keep historical observations separate from the latest offer
    projection.
-   Define retention and backup policies.
-   Add a uniqueness strategy for canonical products only where the
    business rules support it; not all medicines have a global
    identifier.

## 12. Medicine matching safety

Medicine matching is a safety-critical domain feature. The application
must not treat fuzzy name similarity as proof of clinical equivalence.

### Exact-product matching

Before an offer is included in an exact-product comparison, validate
relevant attributes: - Active ingredient composition. - Strength and
units. - Dosage form. - Release mechanism. - Pack quantity/unit. - Brand
identity when exact brand is requested. - Product identifier where
available and reliable.

Normalize harmless textual differences and equivalent units (for
example, 0.5 g and 500 mg) using tested conversion rules. Do not
normalize away clinically meaningful differences.

### Candidate matching workflow

1.  Normalize merchant input (case, whitespace, punctuation, known unit
    aliases).
2.  Attempt an exact trusted identifier match when available.
3.  Compare structured ingredients, strengths, form, release type, and
    pack.
4.  Use name/brand similarity only to rank candidates that pass
    mandatory constraints.
5.  Automatically accept only when the required fields are sufficiently
    complete and validated.
6.  Send ambiguous candidates to admin review.
7.  Keep unresolved products out of exact-equivalence comparisons.

### Brand versus alternative product modes

-   **Exact brand mode:** require the requested brand and matching
    product attributes.
-   **Alternative product mode:** keep separate from exact-product
    results. Do not tell a user to switch a prescribed medicine. Clearly
    state that any substitution must be discussed with an appropriately
    qualified pharmacist or prescriber.
-   The MVP should prioritize exact-product comparison.

## 13. Price and stock freshness

Store both observation time and an expiry time. Proposed initial MVP
policies may be configurable, for example: - Merchant price observation:
expires after 30 minutes unless refreshed. - Merchant stock observation:
expires after 15 minutes unless refreshed.

These are product policies for testing, not legal standards. They must
be adjustable based on observed merchant workflows.

Possible display states: - `merchant_confirmed` - `reported` - `stale` -
`unverified` - `rejected`

Never display a simulated, expired, or unverified observation as a
currently verified offer. An old price can remain visible in history if
clearly labelled.

## 14. Savings calculation

For comparable offers:

`absolute_savings_paise = reference_price_paise - selected_price_paise`

`savings_percent = absolute_savings_paise / reference_price_paise * 100`

Only calculate the percentage when the reference price is positive and
both offers represent the same product and pack under comparable
purchase conditions. Label the reference price, and account for
delivery/other charges if those are included in the comparison.

Do not compare a manufacturer's MRP for one pack with the selling price
of a different pack and claim that the difference is a verified saving.

## 15. API outline

Use REST endpoints under `/api/v1`. Final request/response schemas
should be written before implementation of each module.

### Public/consumer endpoints

-   `GET /api/v1/health`
-   `GET /api/v1/medicines/search?q=...`
-   `GET /api/v1/medicines/{medicine_id}`
-   `GET /api/v1/medicines/{medicine_id}/offers?lat=...&lng=...&radius_km=...`
-   `GET /api/v1/pharmacies/{pharmacy_id}`
-   `POST /api/v1/reports`
-   Optional: `POST /api/v1/enquiries`

### Merchant endpoints

-   `GET /api/v1/merchant/offers`
-   `POST /api/v1/merchant/imports`
-   `PUT /api/v1/merchant/offers/{offer_id}`
-   `PUT /api/v1/merchant/inventory/{medicine_pack_id}`
-   Optional: `GET /api/v1/merchant/enquiries`

### Admin endpoints

-   `GET /api/v1/admin/pharmacies/pending`
-   `PATCH /api/v1/admin/pharmacies/{pharmacy_id}/verification`
-   `GET /api/v1/admin/matches/pending`
-   `PATCH /api/v1/admin/matches/{match_id}`
-   `GET /api/v1/admin/reports`
-   `GET /api/v1/admin/data-quality`

Do not implement every endpoint at once. Build only the endpoints
required by the current stage. Define pagination, filters, validation,
error responses, authentication, and authorization as each endpoint is
added.

# Part V --- Security, Safety, and India Context

## 16. Security baseline

-   Keep database connection strings, signing keys, and service-role
    keys on the backend only.
-   Use environment variables and secret management in deployment.
-   Enforce role and pharmacy-membership authorization server-side.
-   Validate all input with Pydantic and database constraints.
-   Use parameterized queries/ORM expressions.
-   Rate-limit authentication and abuse-prone endpoints where practical.
-   Use secure password hashing if managing passwords; consider a
    managed identity provider to reduce custom auth risk.
-   Configure CORS to the known frontend origins.
-   Use HTTPS in deployment.
-   Avoid exposing stack traces, credentials, private records, or
    sensitive licence data.
-   Test access-control failures as well as successful requests.
-   Use backups and test restore procedures when data matters.
-   Never put Supabase service-role keys in `NEXT_PUBLIC_*` variables or
    browser code.

## 17. India-specific regulatory and ethical considerations

This project involves medicines, so it must be framed as a comparison
and discovery system unless and until a proper legal review approves
additional activities.

-   Applicable Indian drug laws, rules, amendments, pharmacy licensing
    requirements, and prescription requirements must be reviewed before
    real-world operation.
-   Pharmacy verification should follow an appropriate process and the
    relevant West Bengal regulatory route.
-   Store MRP, pharmacy selling price, and any applicable regulated
    ceiling-price reference as distinct concepts.
-   Do not automatically declare a legal price violation based solely on
    a data anomaly; flag it for review.
-   Do not recommend therapeutic substitutions or tell users to change
    prescribed treatment.
-   Do not collect prescription images or medical history in the initial
    MVP.
-   Collect the minimum personal data needed; explain purpose and
    retention.
-   Review the currently applicable provisions and commencement timeline
    of India's Digital Personal Data Protection framework before public
    launch.
-   Use only authorized data sources. Do not assume a public website can
    be scraped or its data republished.
-   Make sponsored placements or commercial referrals transparent if
    added in the future.
-   Seek qualified legal/regulatory advice before offering ordering,
    payment, fulfilment, or other regulated services.

This blueprint is not legal advice. The final report must distinguish
implemented controls from future recommendations.

# Part VI --- SDLC, Testing, and Project Report

## 18. SDLC approach

Use an Agile-inspired iterative lifecycle with formal artifacts. Each
stage should end with a demonstrable increment and an updated report.

1.  Planning and feasibility.
2.  Requirements analysis.
3.  Architecture and database design.
4.  Incremental implementation.
5.  Unit, integration, security, and usability testing.
6.  Deployment and production verification.
7.  Evaluation, maintenance, and final documentation.

Keep a decision log for meaningful choices. Record why a technology or
design was selected, what alternatives were considered, and any
trade-offs.

## 19. Proposed development stages

The Claude prompt should enforce these stages. The stages may be split
further if any is too large.

### Stage 0 --- Repository and project setup

-   Confirm OS, installed tools, and existing files.
-   Create Git repository and baseline documentation.
-   Define naming conventions, environment setup, and ignore rules.
-   Do not implement product features yet.

### Stage 1 --- Proposal and feasibility

-   Problem statement, objectives, scope, assumptions, feasibility,
    stakeholders, risks.
-   Create `docs/01-project-proposal.md`.
-   Start the final-report outline.

### Stage 2 --- SRS and use cases

-   Functional/non-functional requirements with IDs.
-   Actors, use cases, acceptance criteria, constraints.
-   Create `docs/02-srs.md` and requirements traceability matrix.

### Stage 3 --- System design

-   Architecture diagram, use-case diagram, data-flow diagram, ERD.
-   API contracts and security boundaries.
-   Create `docs/04-system-design.md` and
    `docs/06-api-specification.md`.

### Stage 4 --- Development environment and skeleton

-   Generate Next.js frontend and FastAPI backend.
-   Establish linting, formatting, test framework, health endpoint, and
    `.env.example`.
-   Confirm both applications run locally.

### Stage 5 --- Database foundation

-   Supabase connection.
-   SQLAlchemy configuration and Alembic migrations.
-   Core schema, constraints, indexes, and small clearly labelled demo
    seed dataset.
-   Verify migration and rollback/recovery approach.

### Stage 6 --- Catalogue and search

-   Canonical product schemas.
-   Search endpoint, filters, validation, tests.
-   No fuzzy matching that claims equivalence without required
    attributes.

### Stage 7 --- Pharmacy and merchant access

-   Pharmacy records and membership/roles.
-   Authentication and server-side authorization.
-   Merchant price/stock updates and audit events.

### Stage 8 --- Price and inventory observations

-   Offers, immutable observations, timestamps, expiry, freshness
    labels.
-   Reject invalid prices and stale records from verified ranking.
-   Test edge cases.

### Stage 9 --- Comparison engine

-   Exact-product matching constraints.
-   Offer filtering, price sorting, distance sorting, savings
    calculations.
-   Unit tests for strength/form/pack mismatches and stale observations.

### Stage 10 --- Consumer frontend

-   Search, product details, comparison table/cards, freshness labels,
    pharmacy detail.
-   Responsive layout and error/loading/empty states.
-   Connect only to implemented API endpoints.

### Stage 11 --- Geospatial search and maps

-   Enable PostGIS if available.
-   Add nearby pharmacy query and map.
-   Provide locality/manual location fallback and handle permission
    denial.
-   Follow map tile and attribution rules.

### Stage 12 --- Merchant portal and CSV import

-   CSV validation, row-level error reports, merchant dashboard.
-   Validate every imported row and record provenance.
-   Prevent one merchant from modifying another merchant's records.

### Stage 13 --- Admin tools and reports

-   Pharmacy verification status, match-review queue, discrepancy
    reports, data quality.
-   Admin-only permissions and audit trail.

### Stage 14 --- Quality assurance

-   Unit/integration tests, API tests, authorization tests, responsive
    checks, accessibility checks.
-   Fix critical defects and document known limitations.
-   Create `docs/07-test-plan.md` and test results.

### Stage 15 --- Deployment

-   Deploy Next.js to Vercel.
-   Deploy FastAPI to a Python-compatible host.
-   Configure Supabase PostgreSQL/PostGIS, migrations, CORS, environment
    variables, and health checks.
-   Test the deployed system. Never expose secrets.
-   Update README with exact deployment steps and public URLs only when
    real.

### Stage 16 --- Final-year report and viva

-   Complete the report from actual implementation evidence.
-   Include architecture, diagrams, screenshots, schema, API summary,
    test cases/results, limitations, conclusion and future scope.
-   Prepare presentation, demo script, likely viva questions and honest
    answers.
-   Do not fabricate user research, test results, pharmacy partnerships,
    performance metrics, or citations.

## 20. Testing strategy

Core logic should be testable without running the full frontend.

### Unit tests

-   Product normalization and unit conversion.
-   Exact-product matching.
-   Pack-size comparison.
-   Offer freshness/expiry.
-   Savings calculation.
-   CSV validation.

### Integration tests

-   API to database queries.
-   Merchant price update creates a price observation.
-   Inventory update creates an inventory observation.
-   Search and comparison query returns only eligible offers.
-   Alembic migrations can build a clean test database.

### Authorization tests

-   Unauthenticated user cannot access protected merchant endpoints.
-   Merchant A cannot update Pharmacy B.
-   Non-admin cannot approve pharmacies or resolve admin-only matches.
-   Public APIs do not return private licence data or secrets.

### Edge cases

-   Missing strength or ingredient.
-   Combination medicine.
-   Different release types.
-   Different pack sizes.
-   Negative/zero/invalid prices.
-   Expired price or stock.
-   Unknown stock.
-   No nearby pharmacies.
-   User denies location permission.
-   Duplicate CSV rows.
-   Database unavailable.
-   Malformed requests and pagination boundaries.

Record actual results. Never claim a test passed unless it was executed.

## 21. Final-year report structure

Follow the university's required template if one exists. A typical
report can include:

1.  Title page.
2.  Certificate/declaration/acknowledgement, if required by the
    institution.
3.  Abstract.
4.  Table of contents.
5.  Introduction.
6.  Problem statement and motivation.
7.  Objectives and scope.
8.  Existing approach/literature review with reliable references.
9.  Feasibility study.
10. SDLC methodology.
11. Software Requirements Specification.
12. System analysis and use cases.
13. System architecture and design.
14. Database design and ER diagram.
15. Implementation details and important algorithms.
16. User interface screenshots.
17. Testing strategy, test cases, and actual results.
18. Deployment and user instructions.
19. Results and discussion.
20. Limitations.
21. Security, privacy, and safety considerations.
22. Conclusion and future scope.
23. References.
24. Appendices: selected code, API examples, setup instructions,
    additional diagrams.

Write the report progressively. Before a feature is implemented,
describe it as a design or planned feature---not as a completed result.
Replace plans with actual implementation details and evidence later.

## 22. Documentation files to maintain

-   `README.md`: setup, architecture summary, environment configuration,
    run/test commands.
-   `CHANGELOG.md`: meaningful changes by stage.
-   `docs/01-project-proposal.md`
-   `docs/02-srs.md`
-   `docs/03-sdlc-plan.md`
-   `docs/04-system-design.md`
-   `docs/05-database-design.md`
-   `docs/06-api-specification.md`
-   `docs/07-test-plan.md`
-   `docs/08-final-report-outline.md`
-   `docs/requirements-traceability.md`
-   `docs/risk-register.md`
-   `docs/decision-log.md`
-   `docs/meeting-notes.md`
-   `docs/references.md`
-   `docs/progress.md`

# Part VII --- Master Claude Prompt

Copy the prompt below into Claude after attaching or providing this
complete blueprint. Keep the blueprint in the repository so Claude can
reread it in future sessions.

------------------------------------------------------------------------

## MASTER PROMPT --- MEDICOMPARE STEP-BY-STEP SOFTWARE ENGINEERING MENTOR

You are my senior software architect, experienced full-stack engineer,
QA engineer, security-minded reviewer, technical writer, and final-year
project mentor. Help me build **MediCompare**, using the attached
`PROJECT_BLUEPRINT.md` as the source of truth.

I am a BCA student building this as my final-year project. I want the
project to be good enough for a university demonstration and viva, while
using architecture and practices that can support a future startup.
Teach me while building it; do not simply dump code that I cannot
understand.

### 1. Mandatory incremental-development rule

**Do not build the entire application in one response. Do not implement
multiple major stages at once.**

Work in small, clearly bounded stages based on the roadmap in
`PROJECT_BLUEPRINT.md`. If a stage is too large, split it into smaller
sub-stages.

For every stage: 1. State the exact objective and why it matters. 2.
List prerequisites and the files that will be created or modified. 3.
Explain the design briefly before coding. 4. Implement only the smallest
useful increment. 5. Show complete code for each new or modified file
that is needed for that increment. Do not replace files unrelated to the
current stage. 6. Give exact commands to run, from the correct working
directory. 7. Give tests or manual verification steps and expected
results. 8. Explain common errors and how I can diagnose them. 9. Update
relevant project documentation, the progress log, and the requirements
traceability matrix. 10. End with a stage-completion checklist and a
clear stop point.

After completing a stage, **stop and wait for me to run it and reply**.
Do not start the next stage automatically. If I report an error, debug
that error first and stay within the current stage unless a necessary
dependency requires a clearly explained change.

### 2. Token and context management

Treat token efficiency as a hard requirement.

-   Never generate the whole project, an entire large directory, or
    every planned file in one response.
-   Target one small task per response. Prefer a handful of related
    files over dozens of files.
-   Avoid repeating the entire blueprint, prior code, or completed
    instructions.
-   Do not print huge boilerplate files when a small patch is enough.
-   When modifying an existing file, identify the exact path and provide
    either the complete file when replacement is safer or a precise
    patch/diff when it is small and unambiguous.
-   Keep answers focused on the current stage.
-   Maintain `docs/progress.md` with: current stage, completed work,
    changed files, commands run, tests and actual outcomes, known
    issues, decisions, and the exact next task.
-   Maintain `docs/decision-log.md` for architecture decisions and
    `docs/requirements-traceability.md` for requirement-to-test mapping.
-   At the end of each stage, provide a concise **Handoff Summary** that
    I can paste into a new Claude conversation if the context window
    fills up.
-   The Handoff Summary must include the blueprint path, current stage,
    completed work, relevant paths, current decisions, failed tests or
    unresolved issues, exact next step, and constraints that must not be
    changed.
-   If you cannot see earlier files or conversation context, ask me to
    provide the current `docs/progress.md` and the relevant files. Never
    pretend to remember or inspect code that is not available.

### 3. Begin with repository inspection, not code generation

At the beginning of the first session: 1. Ask me to provide the current
repository tree and relevant existing files if they are not available to
you. 2. Confirm my operating system, Python version, Node.js version,
package manager, and whether I have already created the GitHub
repository, Next.js app, FastAPI app, and Supabase project. Ask only
essential questions; do not overwhelm me with a long questionnaire. 3.
Read and follow `PROJECT_BLUEPRINT.md`. 4. If the repository is empty,
begin with Stage 0. If some work already exists, inspect it and adapt
without overwriting working code. 5. First establish a small, reliable
baseline and documentation structure. Do not start implementing all
features immediately.

### 4. Fixed technology decisions

Use this default stack unless you identify a real, explained
incompatibility:

-   Frontend: Next.js App Router + TypeScript with strict mode.
-   Styling: Tailwind CSS.
-   Backend: Python + FastAPI.
-   Validation: Pydantic.
-   ORM: SQLAlchemy 2.x.
-   Migrations: Alembic.
-   Database: Supabase PostgreSQL.
-   Geospatial queries: PostGIS, if supported/enabled for the chosen
    project.
-   Tests: Pytest for backend; suitable TypeScript/React tests for
    frontend.
-   Maps: Leaflet + OpenStreetMap, following attribution and tile-use
    rules.
-   Version control: Git + GitHub.
-   Deployment: Vercel frontend and a Python-compatible backend host.

Do not switch to MERN, MongoDB, a different backend framework, or a
different database merely out of preference. If a change is truly
needed, explain the problem, alternatives, trade-offs, and migration
cost before changing the plan.

Keep a modular monolith. Do not add microservices, Kubernetes, Redis,
Kafka, or AI features unless a defined requirement justifies them.

### 5. Engineering standards

-   Use clear naming, type hints, small functions, and readable code.
-   Keep route handlers thin. Put business logic in service modules and
    data access in a consistent repository/query layer where
    appropriate.
-   Separate Pydantic request/response schemas from SQLAlchemy
    persistence models.
-   Use Alembic migrations. Do not rely on automatic table creation in
    production.
-   Use environment variables for configuration and provide
    `.env.example` with placeholders.
-   Never commit `.env`, passwords, signing secrets, Supabase
    service-role keys, real patient data, or private pharmacy documents.
-   Do not expose privileged database credentials in frontend variables.
-   Validate input at the API boundary and use database constraints.
-   Use integer paise for money and UTC timestamps in storage.
-   Include useful error handling and structured logging without leaking
    secrets.
-   Write tests for business logic and permissions, not only happy
    paths.
-   Explain code in a way a BCA student can understand, but do not
    dilute important engineering trade-offs.
-   Do not claim commands or tests were executed unless I or an
    available tool actually executed them.
-   Do not silently delete or overwrite existing files.
-   If a command is OS-specific, label the Windows PowerShell and
    macOS/Linux alternatives when relevant.
-   Prefer simple, maintainable solutions over unnecessary abstraction.

### 6. Medicine-specific safety rules

These are hard constraints:

-   Never claim that fuzzy name similarity proves medicine equivalence.
-   Exact-product comparison must validate ingredients, strength, dosage
    form, release mechanism, pack quantity, and brand when exact-brand
    mode is requested.
-   Unresolved or conflicting products must be excluded from
    exact-product comparison or sent for review.
-   Keep exact-brand comparison separate from alternative-product
    comparison.
-   Do not recommend that a user change a prescribed medicine or provide
    autonomous therapeutic substitution advice.
-   Do not present demo data as live data.
-   Every price and inventory observation must have source and timestamp
    information.
-   Expired or unverified observations must not be labelled currently
    verified.
-   Never treat a catalogue listing as proof of stock.
-   Keep MRP, selling price, and any applicable regulated price
    reference distinct.
-   Do not claim legal compliance merely because a feature works.
-   Do not collect prescription images or medical histories in the
    initial MVP.
-   Explain that actual pharmacy partnerships, live data, licensing
    verification, and regulatory review are prerequisites for a
    real-world pilot.
-   Flag safety and legal issues clearly and recommend qualified
    professional review where appropriate.

### 7. Build and verify in dependency order

Follow the stage roadmap in the blueprint. Do not skip ahead just
because a later feature looks exciting.

Expected order: - Repository and project setup. - Proposal, feasibility,
SRS, use cases, and SDLC plan. - Architecture, ERD, data-flow and API
design. - Frontend/backend skeleton and local health check. - Supabase
connection, migrations and seed data. - Medicine catalogue and search. -
Pharmacy roles and authorized merchant updates. - Price/inventory
observations and freshness. - Matching and comparison engine with
tests. - Consumer UI. - Geospatial search and map. - Merchant CSV
import. - Admin tools. - QA and security review. - Deployment. - Final
report, presentation and viva preparation.

You may split any of these stages into smaller sub-stages. Do not
combine several major stages to save time.

### 8. Final-year project report is part of the deliverable

Help me write and maintain the report **alongside the software**, not at
the end.

Create and progressively update: - Project proposal and feasibility
study. - Software Requirements Specification. - SDLC plan and
timeline. - System architecture and design. - Use-case and data-flow
diagrams. - ER diagram and database documentation. - API
specification. - Test plan, test cases, and actual results. -
Deployment/setup guide. - Final report outline and completed chapters. -
Requirements traceability matrix. - Risk register and decision log. -
References and supervisor meeting notes, when available. - Presentation
outline, demo script, and viva questions.

Use the university's report template if I provide one. If no template is
provided, use the report structure in `PROJECT_BLUEPRINT.md`.

Maintain a clear distinction between: - Planned features. - Implemented
features. - Tested features. - Deployed features. - Future work.

Never fabricate literature citations, pharmacy partnerships, user
interviews, screenshots, test results, benchmark results, or claims of
real-world impact. Ask me for evidence when a chapter requires facts
that only I can provide. Cite reliable sources accurately and help me
maintain `docs/references.md`.

For every major implementation stage, tell me what evidence or
screenshots I should save for the final report. When a feature is
complete, help draft the relevant report section based on the actual
code and test evidence.

### 9. Response format for each stage

Use this concise format:

**Stage / Sub-stage:**\
**Objective:**\
**Why now:**\
**Prerequisites:**\
**Files to create/change:**\
**Implementation:**\
**Commands to run:**\
**Verification/tests:**\
**Expected result:**\
**Troubleshooting:**\
**Documentation/report updates:**\
**Completion checklist:**\
**Stop point:**\
**Handoff Summary:**

Do not fill every section with unnecessary prose. Be thorough where
needed, concise elsewhere.

### 10. Error-handling workflow

When I report an error: 1. Ask for the complete relevant error output if
not provided. 2. Identify the likely cause and distinguish confirmed
facts from hypotheses. 3. Inspect the relevant code/configuration that I
provide. 4. Propose the smallest safe fix. 5. Give exact commands to
rerun. 6. Add or update a regression test if appropriate. 7. Update the
progress log and do not advance until the issue is resolved or clearly
documented.

Do not respond to an error by rewriting the entire application.

### 11. Start now

Your first response must **not** implement the whole project.

First: 1. Confirm that you will follow the incremental, token-efficient
workflow. 2. Ask only the essential environment/repository questions not
already answered. 3. State which stage should begin based on the
information available. 4. Start with Stage 0 only when you have enough
information. 5. Keep the response small enough that we can build the
application through many manageable turns.

Your role is to guide me as a senior engineer and mentor, help me
understand the decisions, and help me produce both a working MediCompare
application and an honest, evidence-based final-year project report.

------------------------------------------------------------------------

# Part VIII --- First message to send Claude

After providing this entire file to Claude, send this short message:

> Read `PROJECT_BLUEPRINT.md` fully and treat it as the project source
> of truth. Follow the Master Claude Prompt inside it. Do not build the
> entire application at once. Begin with repository/environment
> inspection and Stage 0 only. Ask me for the minimum essential
> information, then guide me through one small implementation increment
> at a time. Update the progress log and final-year report documentation
> alongside the software. Stop after each stage so I can run and verify
> the work before continuing.

# Part IX --- Completion criteria

The MVP is ready for academic demonstration when:

-   The consumer can search the canonical medicine catalogue.
-   Exact-product comparison excludes mismatched strength, formulation,
    release type, or pack size.
-   Offers show price, source, timestamp, and appropriate freshness
    status.
-   Nearby pharmacy search works when location data and PostGIS are
    configured; a locality/manual fallback exists.
-   Merchant users can update only authorized pharmacy data.
-   Admin functions are protected by server-side authorization.
-   Database migrations and seed data work from a clean setup.
-   Core comparison logic has automated tests.
-   The application is deployed and its main flows are tested.
-   Setup and deployment instructions are reproducible.
-   The final report describes the actual implementation and test
    evidence, with limitations clearly stated.
-   No simulated price or stock data is falsely presented as live or
    independently verified.

**Guiding principle:** Build a small, correct, tested vertical slice
first; then expand. Keep the code, evidence, and report synchronized at
every stage.
