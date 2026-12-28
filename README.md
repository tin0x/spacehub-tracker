<h1 align="center">
  <img src="./public/favicon.svg" width="100" alt="SpaceHub Tracker logo" />
  <br />
  SpaceHub-Tracker
</h1>

---

SpaceHub is a web application for tracking space launches and accessing information about astronauts, space agencies, spacecraft, and the latest spaceflight news.

The project follows **Feature-Sliced Design (FSD)** architectural principles and leverages **Next.js App Router** for server-side rendering, efficient data fetching, dynamic routing, and SEO optimization.

The application combines server-side data fetching, client-side interactivity, runtime API validation, and optimized image delivery to provide a responsive and maintainable user experience.

**The project was developed following Git conventions and modern frontend development practices.**

---

## Live Demo

- **Deployed App:** [SpaceHub Tracker](https://spacehub-tracker.vercel.app/)
- **Design Core:** UI/UX concept inspired by [Figma Community](https://www.figma.com/community/file/1517802454717295638/space-launch)
- **Data Sources:** Powered by [Launch Library API](https://lldev.thespacedevs.com/docs) and [Spaceflight News API](https://api.spaceflightnewsapi.net/v4/docs/#/)

---

## Screenshots

<p align="center">
  <img src="./screenshots/screenshot-1.webp" alt="Home page" />
</p>

<p align="center">
  <img src="./screenshots/screenshot-2.webp" alt="Video Player" />
</p>

<p align="center">
  <img src="./screenshots/screenshot-3.webp" alt="List of Astronauts" />
</p>

<p align="center">
  <img src="./screenshots/screenshot-4.webp" alt="Spacecraft Details Page" />
</p>

---

## Key Features & Architectural Highlights

### Complete Application Views

- **Mission Control Hub:** A centralized dashboard featuring upcoming launch information, mission countdowns, detailed launch parameters, and the latest spaceflight news.
- **Unified Entity Directories:** Dedicated directories for launches, spacecraft, astronauts, and space agencies, featuring detailed profiles and structured domain information.
- **Dynamic Detail Pages:** Individual mission, spacecraft, astronaut, and agency pages powered by dynamic route parameters and server-side data fetching.
- **News Aggregation:** A dedicated news section providing access to the latest spaceflight articles and detailed article views.

### Data Management & User Interaction

- **Advanced Filter & Search Engine:** Interactive content filtering with status selection, sorting, pagination, and search functionality optimized with custom debounce hooks.
- **URL-Based Navigation State:** Search parameters synchronize filtering, sorting, and pagination state with the browser URL.
- **Efficient Data Fetching:** Server-side data fetching for initial page rendering combined with RTK Query for client-side data management and caching.
- **Runtime Data Validation:** API responses are validated using Zod schemas and transformed into application-specific data structures through dedicated mapping layers.

### Next.js & Performance

- **Next.js App Router:** File-system-based routing with nested layouts, dynamic route segments, and Server/Client Component separation.
- **Server Components:** Server-side data fetching to deliver pre-rendered page content and reduce unnecessary client-side requests.
- **Dynamic Metadata:** SEO-friendly page titles and descriptions generated through Next.js Metadata API, including `generateMetadata` for dynamic detail pages.
- **Caching & Revalidation:** Server-side request caching and time-based revalidation to reduce unnecessary API requests.
- **Image Optimization:** Next.js Image component and remote image configuration for optimized image delivery and responsive image rendering.
- **Loading & Error States:** Route-level loading interfaces, skeleton placeholders, and error boundaries for improved user experience and loading feedback.

---

## Tech Stack & Dependencies

The codebase relies on a modern, production-oriented React ecosystem powered by Next.js:

- **Core Architecture:** Next.js 16.5 with App Router, React 19 (Strict Mode enabled), and TypeScript ~6.0 for comprehensive static type safety and maintainable application architecture.
- **Server-Side Rendering & Routing:** Next.js App Router providing file-system-based routing, dynamic route segments, nested layouts, Server Components, and server-side rendering.
- **State & Data Management:** Redux Toolkit 2.12 and React Redux 9.3 structured with isolated feature slices. RTK Query handles client-side API requests, automated caching, loading states, and server response transformations through `transformResponse` data mappers.
- **Design System & Styling:** Tailwind CSS v4, built with utility composition utilities (`clsx` + `tailwind-merge`) to guarantee robust, conflict-free dynamic styling across components.
- **Runtime Data Validation:** Zod 4.4.3 for type-safe schema validation, API response parsing, runtime data contracts, and automatic TypeScript type inference.
- **Asynchronous UI & Skeleton States:** `react-loading-skeleton` 3.5 for managing content placeholders and minimizing layout shifts during asynchronous data loading.
- **Loading Indicators:** `react-spinners` 0.17 for visual loading feedback.
- **SVG Component Integration:** `@svgr/webpack` 8.1 configured through Next.js Turbopack rules to transform SVG assets into reusable React components.
- **Linter & Code Hygiene:** ESLint 10 unified with Prettier 3.8 and `prettier-plugin-tailwindcss` to automate class ordering and enforce consistent code formatting.
- **Testing:** Jest 30 for the application testing environment.

---

## Feature-Sliced Design (FSD) Layout

The directory hierarchy follows Feature-Sliced Design architectural principles, ensuring modularity, separation of concerns, and long-term maintainability:

- `app/` - The Next.js application routing and initialization layer. Manages the root layout, global CSS, metadata, application-wide providers, route definitions, and framework-level loading and error boundaries.
- `pages/` - Composite full-view components responsible for page-level composition and orchestration. Combines widgets and other FSD layers into complete application views, including home-page, launches-list-page, spacecrafts-list-page, and detailed entity pages.
- `widgets/` - Complex semantic page modules that combine independent entities and features into unified structural UI sections. Composes core UI frames like header-widget and footer-widget, comprehensive collections like launch-list-widget and article-list-widget, and operational interfaces like content-filter-widget.
- `features/` - Encapsulated user-interactive actions that execute specific business operations. Powers interactions including launch countdowns (launch-timer), search mechanisms (search-by-name), pagination (change-page), and content filtering.
- `entities/` - Distinct domain-specific business models providing unified, reusable UI components and data schemas. Governs individual core space concepts including agency, astronaut, launch, news, and spacecraft, each containing domain-specific types, API definitions, data mappers, and reusable UI components.
- `shared/` - Fully decoupled infrastructure independent of business rules. Exports global API clients (baseSpaceDevsApi.ts, baseNewsApi.ts), fonts, icons, constants, custom utility hooks (Redux, API, UI), and foundational reusable UI components.

---

## Getting Started Locally

1. Clone the project locally:

```bash
git clone https://github.com/tin0x/spacehub-tracker.git
```
2. Navigate to the source directory and install dependencies:

```bash
cd spacehub-tracker
pnpm install
```

3. Start the Next.js development server:

```bash
pnpm dev
```

4. Create an optimized production build:

```bash
pnpm build
```

5. Start the production server:

```bash
pnpm preview
```