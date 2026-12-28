# EventHub — Event Discovery Platform

## 1. Project Description

EventHub is a client-side event discovery application developed using Angular 21. It allows users to explore events, filter them by category, view event details, and manage their favorite events.

The application uses TypeScript for its data and application logic, with no backend, database, or external API.

## 2. Technologies Used

- Angular 21
- TypeScript
- HTML
- Less
- Node.js 24.24.0
- npm 11.21.3

## 3. Installation and Execution

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project:

```bash
cd eventhub-zina-ben-othman
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
ng serve
```

Open your browser at:

http://localhost:4200/

## 4. Project Structure

```text
src/app/
├── components/
│   ├── header/
│   └── event-card/
├── models/
│   └── event.ts
├── pages/
│   ├── event-list/
│   ├── event-details/
│   ├── about/
│   └── not-found/
├── services/
│   └── event.ts
├── app.config.ts
├── app.routes.ts
├── app.ts
└── app.html
```

## 5. Main Components

- **Header:** Provides navigation between the Events and About pages.
- **EventList:** Displays events, filters them by category, and manages favorites.
- **EventCard:** Displays individual event information and emits favorite actions.
- **EventDetails:** Displays complete information about a selected event.
- **About:** Presents information about the EventHub platform.
- **NotFound:** Handles unknown routes and invalid pages.

## 6. Implemented Features

- Display of six sample events.
- Three event categories: Technology, Music, and Business.
- Two free events.
- Category filtering using Angular Signals.
- Add and remove favorite events.
- Favorite counter.
- Dynamic event details using route parameters.
- Navigation using Angular Router.
- Lazy loading of the About page using `loadComponent()`.
- Custom 404 page.
- Responsive desktop, tablet, and mobile layouts.
- Angular built-in pipes for date and currency formatting.
- Parent-child communication using `input()` and `output()`.

## 7. Screenshots

### Events Page
![Events Page](screenshots/events-page.png)

### Category Filtering and Favorites
![Filters and Favorites](screenshots/filters-favorites.png)

### Event Details
![Event Details](screenshots/event-details.png)

### About Page
![About Page](screenshots/about-page.png)

## 8. Author

**Zina Ben Othman**  
4DAS_I1 — Esprit  
Academic Year: 2026–2027
