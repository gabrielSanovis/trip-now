# Contributing to TripNow

We're excited you want to contribute to TripNow! To ensure a smooth process and maintain codebase quality, please follow these guidelines and best practices.

## 1. Getting Started

1. **Fork and Clone:** Fork the repository and clone it to your local machine.
2. **Install Dependencies:** Run `npm install` using Node.js (>= 18).
3. **Environment Variables:** Ensure your `app.json` contains the correct `API_BASE_URL` (usually `http://localhost:3000` for local development).
4. **Run Locally:** Use `npm start` and run on your preferred platform (`npm run android`, `npm run ios`, or `npm run web`).

## 2. Architectural Guidelines

TripNow uses **Feature-Sliced Design (FSD)**. It is critical that all new code respects the dependency rule:
**`app → pages → widgets → features → entities → shared`**
*Higher layers can import from lower layers, but lower layers CANNOT import from higher layers.*

### Development Rules:
*   **Container / View Pattern:** Always split components with state or logic into a `*.container.tsx` (logic/hooks) and a `*.view.tsx` (pure presentation).
*   **Clean API Layer:** UI and feature layers must **never** consume backend DTOs directly. Use a `transform.ts` function in the `entities` layer to map DTOs to Domain Models.
*   **Styling:** Do not use inline styles or external CSS frameworks unless necessary. Use our Design System tokens via the `useTheme()` hook.

## 3. Naming Conventions

Please adhere to the following naming conventions to keep the codebase consistent:

| Type | Convention | Example |
|---|---|---|
| **Folders & Files** | `kebab-case` | `generate-itinerary/`, `use-theme.ts` |
| **Functions & Variables**| `camelCase` | `handleGenerate`, `getTrips` |
| **React Components** | `PascalCase` | `ItineraryWidgetView`, `AppText` |
| **Types & Interfaces** | `PascalCase` | `Itinerary`, `PlaceCategory` |
| **Hooks** | `camelCase` (prefix `use`) | `useGenerateItinerary` |
| **Services** | Suffix `.service.ts` | `generate-itinerary.service.ts` |
| **Style Helpers** | Prefix `build` | `buildSizeStyles` |

## 4. Branching & Commit Guidelines

*   **Branch Naming:** Use descriptive branch names based on the work type:
    *   `feature/my-new-feature`
    *   `fix/bug-description`
    *   `refactor/what-is-refactored`
*   **Commit Messages:** Write clear, concise commit messages. Prefix them with the type of change (e.g., `feat:`, `fix:`, `docs:`, `chore:`).

## 5. Pull Requests

1. **Local Checks:** Ensure the app builds and runs successfully locally on at least one platform.
2. **PR Description:** Describe your changes clearly in the PR description, linking to any relevant issues or tickets.
3. **Visual Changes:** If your PR introduces or modifies UI, please include **screenshots or screen recordings** to expedite the review process.
4. **Code Review:** Request a review and address feedback. Remember that architectural guidelines (especially FSD boundaries) will be strictly reviewed.

Thank you for helping improve TripNow!
