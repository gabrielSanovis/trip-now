# TripNow - Product Overview

## Product Vision
**TripNow** is a smart, location-aware travel application designed to instantly generate personalized travel itineraries. Aimed at spontaneous travelers or those who want to discover nearby attractions without the hassle of manual planning, the app uses geolocation and AI to curate a complete travel experience with a single tap.

## Target Audience
- Spontaneous travelers and tourists arriving at a new destination.
- Locals looking to explore new areas in their own city.
- Users who find traditional trip planning overwhelming and time-consuming.

## Core Features & Functionality

### 1. Instant AI Itinerary Generation
The core value proposition of TripNow.
- **One-Tap Generation:** Users press a single "Gerar Itinerário" (Generate Itinerary) button on the home screen.
- **Geolocation Integration:** The app securely requests the user's current GPS coordinates (`lat`, `lng`) to provide highly contextual and geographically relevant recommendations.
- **AI Processing:** The coordinates are sent to an AI-powered backend that analyzes the location and builds a custom itinerary on the fly.
- **Detailed Itinerary View:** The resulting itinerary includes:
  - **General Info:** Destination name, best time of year to visit, and estimated duration for the trip.
  - **Places to Visit:** A curated list of activities. Each place card details the name, description, category (e.g., Museum, Park, Restaurant, Beach, Monument), and the estimated time to spend there.
  - **Smart Tips:** Useful, localized advice tailored to the destination (e.g., transport tips, safety advice).

### 2. User Authentication
To provide a personalized and persistent experience, TripNow includes a robust authentication system (powered by Firebase).
- **Account Creation:** Users can quickly register for a new account via the `register` page.
- **Secure Login:** Existing users can securely log in via the `login` page to access their profile and data across different devices.

### 3. Itinerary Management
Users don't lose their generated trips once they close the app or navigate away.
- **Save Itineraries:** After generating an itinerary, users can choose to save it to their profile for future reference using the `save-itinerary` feature.
- **Saved Itineraries Library:** A dedicated `saved-itineraries` screen acts as a personal travel history where users can browse, review, and revisit all their previously saved trips.

## User Journey
1. **Onboarding:** The user opens the app and either logs in or registers an account.
2. **Discovery (Home):** The user lands on the Home screen and taps the primary call-to-action to generate a trip.
3. **Permission:** The app requests location access if not already granted.
4. **Processing:** A loading state is shown while the AI backend processes the location (handling timeouts gracefully).
5. **Consumption:** The user is taken to the Itinerary page, where they can consume the generated travel plan, activity by activity.
6. **Retention:** The user saves the itinerary to their profile and can access it later from the Saved Itineraries library.

## Platform Support
TripNow is built with a cross-platform approach, ensuring a consistent and premium product experience across:
- **Mobile (iOS & Android):** Native app experience with smooth interactions.
- **Web:** Accessible directly via the browser for users who prefer not to download an app.
