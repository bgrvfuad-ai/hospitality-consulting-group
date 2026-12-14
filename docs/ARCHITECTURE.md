# Hospitality OS Architecture

## Product goal

Hospitality OS is an open-source operations platform for restaurants, hotels, cafes, lounges and catering teams.

## Product surfaces

- Web application: Next.js App Router and TypeScript.
- Mobile application: Expo and React Native (next implementation phase).
- Shared backend: Supabase services and PostgreSQL database (planned; not connected yet).

## Initial development principles

1. Deliver a small working feature before adding more modules.
2. Keep demo data clearly separated from real business data.
3. Never store credentials or API keys in source code.
4. Enforce authentication and role-based access before handling private business data.
5. Add automated tests and documentation with each meaningful feature.

## MVP sequence

1. Responsive web dashboard.
2. Recipe and food-cost calculator.
3. Ingredient and inventory records.
4. Sales and monthly P&L reporting.
5. Operational audit checklists.
6. Authentication, organization and location management.
7. Shared backend integration.
8. Expo mobile application using the same backend.

## Current status

The first web dashboard is a user-interface prototype. It uses no live database, has no authentication and displays no real business metrics.
