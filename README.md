# Blog Analytics Platform

Frontend blog exploration platform built with React and Tailwind CSS. It consumes external APIs to display paginated blog feeds, category and tag-based filtering, and detailed blog pages with related posts.

This project highlights practical frontend engineering skills recruiters look for: component architecture, client-side routing, async API integration, state management with Context API, and responsive UI design.

## Table of Contents

- [Overview](#overview)
- [Implemented Features](#implemented-features)
- [Skills Demonstrated](#skills-demonstrated)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Usage](#usage)
- [Current Limitations](#current-limitations)
- [Future Enhancements](#future-enhancements)
- [Contributing](#contributing)

## Overview

The app fetches blog data from a public API and provides a clean reading experience across desktop and mobile.

Users can:
- Browse all posts with pagination
- Filter posts by category
- Filter posts by tag
- Open a single blog detail page
- Explore related blogs from the detail page

## Implemented Features

- Dynamic blog feed with loading state handling
- Route-based navigation for home, category, tag, and blog detail pages
- Query parameter based pagination (`?page=`)
- Context-driven global state for posts, loading, and current page
- Back navigation for category, tag, and blog detail views
- Responsive layout with Tailwind CSS utility classes

## Skills Demonstrated

- React functional components and hooks (`useState`, `useEffect`, `useContext`)
- Context API for shared application state
- React Router for nested routing and dynamic paths
- Axios for asynchronous data fetching
- API query composition for filter and pagination behavior
- Clean component separation between pages, reusable components, and config

## Tech Stack

### Frontend
- React 19
- React Router DOM 7
- Tailwind CSS 3
- Axios

### Tooling
- Create React App
- PostCSS + Autoprefixer
- React Testing Library + Jest DOM
- GitHub Actions (CI)

## Project Structure

```
blog-analytics-platform2/
├── .github/
│   └── workflows/
│       └── ci.yml                # Build and test workflow
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── Components/               # Reusable UI pieces
│   ├── Context/                  # Global state provider
│   ├── Pages/                    # Route-level pages
│   ├── config/
│   │   └── api.js                # API endpoints from env
│   ├── App.js
│   ├── App.test.js
│   ├── index.css
│   └── index.js
├── CONTRIBUTING.md
├── QUICKSTART.md
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── README.md
```

## Installation

### Prerequisites
- Node.js 18+
- npm

### Setup

```bash
git clone https://github.com/yourusername/blog-analytics-platform2.git
cd blog-analytics-platform2
npm install
npm start
```

The app runs at `http://localhost:3000`.

## Usage

```bash
npm start        # Start local development server
npm test         # Run test suite
npm run build    # Create production build
```

## Current Limitations

- This repository is frontend-only (no custom backend in this project).
- Analytics dashboard features are not yet implemented in the current codebase.
- Error UI for failed API calls can be improved.

## Future Enhancements

- Add robust API error and empty-state handling
- Add search and multi-filter support
- Add authentication and user-specific saved posts
- Add a custom backend for authoring and analytics metrics
- Add E2E test coverage for route and pagination flows

## Author and Contact

**Manas Gulati**
- GitHub: [@ManasGulati](https://github.com/ManasGulati)
- LinkedIn: [linkedin.com/in/manasgulatiryu](https://linkedin.com/in/manasgulatiryu)
- Email: manasgulati222@gmail.com

## Contributing

Contributions are welcome. Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.
