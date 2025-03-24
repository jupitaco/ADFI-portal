# ADFI Portal

![ADFI Logo](./app/[locale]/logo.png)

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technologies](#technologies)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
- [Internationalization (i18n)](#internationalization-i18n)
- [Data Visualization](#data-visualization)
- [State Management](#state-management)
- [UI Components](#ui-components)
- [Development](#development)
  - [Scripts](#scripts)
  - [Adding New Features](#adding-new-features)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## Overview

The ADFI Portal is a comprehensive web platform that provides data, insights, and resources related to digital financial inclusion across African countries. The portal offers interactive data visualizations, country-specific indicators, case studies, and resources to help stakeholders understand the digital financial inclusion landscape in Africa.

The platform aims to facilitate data-driven decision making, foster knowledge sharing, and support initiatives that advance financial inclusion across the continent.

## Features

- **Interactive Data Visualization**: Explore financial inclusion metrics through interactive maps, charts, and graphs
- **Country Profiles**: Detailed information and indicators for individual African countries
- **Indicator Analysis**: In-depth analysis of various financial inclusion indicators
- **Case Studies**: Real-world examples and success stories from across Africa
- **Multilingual Support**: Content available in English, French, and Portuguese
- **Resource Center**: How-to guides, FAQs, and other educational materials
- **Data Export**: Download data in various formats for further analysis
- **Mobile Responsive Design**: Accessible across devices of all sizes

## Technologies

The ADFI Portal is built using modern web technologies:

- **Framework**: Next.js 14 (React)
- **Language**: TypeScript
- **Styling**: Tailwind CSS, SCSS, CSS Modules
- **State Management**: React Context API
- **Data Fetching**: TanStack React Query, Axios
- **Internationalization**: next-intl
- **Data Visualization**:
  - Nivo
  - Recharts
  - ApexCharts
  - React Simple Maps
  - D3 Scale
- **UI Components**:
  - Radix UI
  - Material UI
  - Custom components
- **Animation**: GSAP, Framer Motion, Animate.css
- **Carousel**: React Slick
- **Utilities**: date-fns, xlsx for data export

## Project Structure

```
├── app/                     # Main application code
│   ├── [locale]/            # Localized routes
│       ├── about/           # About page
│       ├── charts/          # Chart components
│       ├── components/      # Shared UI components
│       ├── context/         # React Context providers
│       ├── country/         # Country profile pages
│       ├── data-overview/   # Data overview pages
│       ├── faqs/            # FAQ pages
│       ├── home/            # Home page components
│       ├── how-to-guide/    # Guide pages
│       ├── indicator/       # Indicator pages
│       ├── metrics/         # Metrics visualization
│       ├── utils/           # Utility functions
│       ├── widgets/         # Widget components
│       ├── app.css          # Global application styles
│       ├── globals.css      # Global CSS
│       └── layout.tsx       # Root layout component
├── components/              # Root-level shared components
├── i18n/                    # Internationalization config
├── lib/                     # Library code and utilities
├── messages/                # Translation messages
├── public/                  # Static assets
├── .env.local               # Environment variables
├── middleware.ts            # Next.js middleware
├── next.config.mjs          # Next.js configuration
├── package.json             # Project dependencies
├── tailwind.config.ts       # Tailwind CSS configuration
└── world_countries.json     # Country data
```

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-organization/adfi-portal.git
   cd adfi-portal
   ```

2. Install dependencies:

   ```bash
   npm install
   # or
   yarn
   ```

3. Run the development server:

   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```
NEXT_PUBLIC_BASE_URL=drupal_api_url
NEXT_PUBLIC_CUSTOM_BASE_URL=custom_api_url
NEXT_PUBLIC_ENV=your_environment_(dev_or_production)
```

## Internationalization (i18n)

The portal supports multiple languages:

- English (en) - Default
- French (fr)
- Portuguese (pt)

Language configuration is managed through `next-intl`. Translation messages are stored in the `messages/` directory. The routing system automatically handles locale-specific URLs.

To add support for a new language:

1. Add the locale to the `locales` array in `i18n/routing.ts`
2. Create corresponding message files in the `messages/` directory
3. Update path patterns in the routing configuration

## Data Visualization

The portal uses several libraries for data visualization:

- **Maps**: React Simple Maps and Nivo Geo for geographic data
- **Charts**: Recharts and ApexCharts for statistical data
- **Custom Visualizations**: GSAP and D3 for advanced interactive visualizations

## State Management

The application uses React Context API for state management:

- **CountryContext**: Manages selected country data and filtering
- **IndicatorContext**: Manages indicator selection and data

For server state and data fetching, TanStack React Query is used to optimize API calls and cache responses.

## UI Components

The UI is built using a combination of:

- **Tailwind CSS**: For responsive, utility-first styling
- **Radix UI**: For accessible, unstyled components
- **Material UI**: For some complex components
- **Custom Components**: Built-in-house for specific needs

## Development

### Scripts

- `npm run dev`: Start the development server
- `npm run build`: Build the application for production
- `npm run start`: Start the production server
- `npm run lint`: Run the linter

### Adding New Features

When adding new features:

1. Follow the existing file structure and naming conventions
2. Add translations for all supported languages
3. Ensure responsive design across devices
4. Write clean, maintainable code with appropriate comments
5. Test thoroughly across browsers and devices

## Deployment

The application is set up for deployment on platforms that support Next.js applications, such as Vercel or Netlify.

To deploy:

1. Set up your environment variables in your hosting platform
2. Connect your repository to the hosting platform
3. Configure build settings (`npm run build` as the build command)
4. Deploy the application

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## Authors

- **Ayo Niyi**
- _Add additional team members here_

© 2024/2025 Africa Digital Financial Inclusion Facility (ADFI). All rights reserved.
