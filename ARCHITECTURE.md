# TripNow Architecture Document

This document outlines the architectural decisions, patterns, and principles adopted in the **TripNow** application. The project is built with **React Native + Expo** and follows modern frontend architecture practices to ensure scalability, maintainability, and clear separation of concerns.

## 1. Architectural Philosophy

### Feature-Sliced Design (FSD)
TripNow strictly adheres to the [Feature-Sliced Design](https://feature-sliced.design/) methodology. This approach organizes the codebase into distinct layers, where higher layers can import from lower layers, but never the reverse.

**Dependency Rule:** `app → pages → widgets → features → entities → shared`

*   **app:** Global initialization, routing setup, and app-wide providers (Theme, Query, SafeArea).
*   **pages:** Compositional layer where widgets and features are assembled into full routable screens.
*   **widgets:** Self-contained UI blocks that deliver a complete use case (e.g., `itinerary-widget`).
*   **features:** User-facing actions and business logic that add direct value (e.g., `generate-itinerary`).
*   **entities:** Core business models and domain logic (e.g., `itinerary`, `location`, `user`).
*   **shared:** Reusable infrastructure, UI primitives, hooks, API clients, and theme configuration.

## 2. Design Patterns

### Container / View Pattern
To decouple logic from presentation, all complex components are split into two distinct files:

*   **`*.container.tsx`**: Responsible for state management, hooks (e.g., `useQuery`, `useMutation`), side effects, and event handling. It passes data down via props.
*   **`*.view.tsx`**: A pure, stateless presentation layer. It only concerns itself with rendering UI based on the props received and has no direct knowledge of global state or services.

### Clean Architecture in the API Layer
Data fetching and domain mapping are rigorously separated within the `entities` layer to prevent backend changes from bleeding into the UI.

1.  **API Layer (`*.api.ts`)**: Handles pure HTTP requests (using the `shared/api/client.ts`), request payloads, and raw DTO responses.
2.  **Transform Layer (`transform.ts`)**: Maps raw backend DTOs into application-specific Domain Models.
3.  **Service / Hook Layer**: Orchestrates the API call, applies the transformation, and exposes the clean Domain Model to the features/UI.

*Rule: The application UI never consumes raw DTOs directly.*

## 3. Core Technologies & Infrastructure

*   **Framework:** React Native via Expo (SDK 55), supporting iOS, Android, and Web platforms.
*   **Routing:** React Navigation (v7) handles screen transitions and deep linking.
*   **State Management & Data Fetching:** TanStack Query (v5) is used for all asynchronous state, caching, and background synchronization.
*   **Environment Configuration:** Handled via Expo's `app.json` (`extra` fields) and consumed safely through `src/shared/config/env.ts`.

## 4. Design System & Theming

A custom, token-based Design System is implemented in `src/shared/theme/`, supporting dynamic theme switching (Light, Dark, System).

*   **Tokens:** Defined for colors, typography, spacing, borders, and shadows.
*   **Components:** Primitive UI components (`Button`, `Card`, `Typography`) are built purely on top of these tokens.
*   **Usage:** Components consume styles via the `useTheme()` hook, ensuring consistency and immediate reactivity to theme changes without relying on external UI libraries.

## 5. Error Handling & Resilience

The app implements a robust error handling strategy, especially around external integrations (e.g., Location APIs, backend AI generation).

*   **API Client:** A custom fetch wrapper enforces a strict 15-second timeout to prevent indefinite hanging during operations.
*   **User Feedback:** HTTP status codes (e.g., `429 Rate Limit`, `502 Bad Gateway`, `408 Timeout`) and hardware errors (e.g., denied location permissions) are caught at the feature level and translated into contextual, user-friendly messages.
