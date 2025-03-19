# ADFI Portal - Technical Guide

This document highlights and explains some of the more complex aspects of the ADFI Portal codebase.

## Table of Contents

- [Next.js App Router with Internationalization](#nextjs-app-router-with-internationalization)
- [React Context and State Management](#react-context-and-state-management)
- [Data Fetching with React Query](#data-fetching-with-react-query)
- [Dynamic Routing and Folder Structure](#dynamic-routing-and-folder-structure)
- [Data Visualization Implementation](#data-visualization-implementation)
- [Working with Multiple CSS Methodologies](#working-with-multiple-css-methodologies)
- [Performance Considerations](#performance-considerations)

## Next.js App Router with Internationalization

### The `[locale]` Directory Structure

One of the first things you'll notice is the `app/[locale]` directory. This is using Next.js App Router's dynamic route segments:

```
app/
  [locale]/
    page.tsx
    layout.tsx
    components/
    ...
```

The square brackets in `[locale]` indicate a dynamic segment where:

- The URL path will capture this value (e.g., `/en/about`, `/fr/about`)
- The captured value is passed as a parameter to the layout and page components

### How Internationalization Works

We use `next-intl` for internationalization, which is integrated with Next.js routing:

1. **Middleware Configuration**: The `middleware.ts` file intercepts requests and handles locale detection and redirection
2. **Locale Routing**: The `i18n/routing.ts` file defines:

   - Supported locales (`en`, `fr`, `pt`)
   - Path name mappings for each locale
   - Default locale fallback logic

3. **Messages**: Translation strings are stored in the `messages/` directory, organized by locale

4. **Client-Side Usage**: Inside components, use the `NextIntlClientProvider` and hooks:

```tsx
// Example of accessing translations in a component
import { useTranslations } from "next-intl";

function MyComponent() {
  const t = useTranslations("Common");
  return <h1>{t("title")}</h1>;
}
```

> **Important**: Always wrap components that need translations with `NextIntlClientProvider` or use the appropriate hooks.

## Data Fetching with React Query

The project uses TanStack React Query (formerly known as React Query) for data fetching, caching, and state management.

### ReactQueryProvider

The entire application is wrapped in a `ReactQueryProvider` in the root layout. This sets up global configuration for React Query.

### How to Use React Query

```tsx
import { useQuery, useMutation } from "@tanstack/react-query";

// Fetching data example
function CountryData({ countryId }) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["country", countryId],
    queryFn: () => fetchCountryData(countryId),
  });

  if (isLoading) return <Loading />;
  if (error) return <Error />;

  return <DisplayData data={data} />;
}
```

### Important React Query Concepts

1. **Query Keys**: Used for caching and deduplication. Structure them consistently:

   ```js
   ["country"][("country", countryId)][("indicator", indicatorId, { filters })]; // For a list of countries // For a specific country // With additional parameters
   ```

2. **Stale Time vs. Cache Time**:

   - `staleTime`: How long data remains "fresh" before refetching
   - `cacheTime`: How long inactive data remains in cache before garbage collection

3. **Prefetching**: For performance optimization, you can prefetch data:
   ```js
   queryClient.prefetchQuery(["country", nextCountryId], () =>
     fetchCountryData(nextCountryId)
   );
   ```

## Dynamic Routing and Folder Structure

Next.js App Router uses a file-system based router where:

### Key Route Files

- `page.tsx`: Defines a UI that is unique to a route
- `layout.tsx`: Defines a shared UI for a segment and its children
- `loading.tsx`: Loading UI for a segment
- `error.tsx`: Error UI for a segment

### Dynamic Routes

- `[locale]`: Matches language parameters (e.g., `en`, `fr`)
- `country/[slug]`: Matches country slugs (e.g., `country/kenya`)
- `indicator/[slug]`: Matches indicator slugs (e.g., `indicator/mobile-money`)

### Navigating Between Routes

Use the internationalized `Link` component from `next-intl/navigation`:

```tsx
import { Link } from "@/i18n/routing";

// Correct way to link to a route with the current locale maintained
<Link href="/country/kenya">Kenya</Link>;
```

## Data Visualization Implementation

The project uses multiple visualization libraries that each have their own paradigms:

### Nivo for Geographical Data

Nivo provides React components for choropleth maps:

```tsx
import { ResponsiveChoropleth } from "@nivo/geo";

// The data format is critical - make sure to match the expected structure
const data = [
  { id: "KEN", value: 0.56 },
  { id: "GHA", value: 0.72 },
  // ...
];

<ResponsiveChoropleth
  data={data}
  features={countriesFeatures} // GeoJSON features
  colors="blues"
  domain={[0, 1]}
  // ... other props
/>;
```

> **Note**: Nivo expects country IDs to match the GeoJSON feature IDs exactly. Use ISO 3 country codes.

### Recharts for Statistical Visualizations

For line/bar charts and other statistical visualizations:

```tsx
import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

<LineChart width={500} height={300} data={timeSeriesData}>
  <XAxis dataKey="year" />
  <YAxis />
  <Tooltip />
  <Line type="monotone" dataKey="value" stroke="#8884d8" />
</LineChart>;
```

### D3 Integration

For more complex visualizations, we use D3.js directly:

1. Always use `useRef` to get a reference to the DOM element
2. Use `useEffect` for D3 rendering code
3. Clean up event listeners and elements in the effect's return function

```tsx
import { useRef, useEffect } from "react";
import * as d3 from "d3";

function CustomVisualization({ data }) {
  const svgRef = useRef(null);

  useEffect(() => {
    if (!data || !svgRef.current) return;

    const svg = d3.select(svgRef.current);
    // D3 code here...

    return () => {
      // Cleanup code
    };
  }, [data]);

  return <svg ref={svgRef} width={600} height={400} />;
}
```

## Performance Considerations

### Rendering Optimizations

1. **Memoization**: Use React's memoization hooks to prevent unnecessary re-renders:

   ```tsx
   const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);
   const memoizedCallback = useCallback(() => {
     doSomething(a, b);
   }, [a, b]);
   ```

2. **Code Splitting**: Next.js supports automatic code splitting, but you can also use dynamic imports for components:

   ```tsx
   const DynamicChart = dynamic(() => import("../components/Chart"), {
     loading: () => <p>Loading chart...</p>,
     ssr: false, // For components that don't need SSR
   });
   ```

3. **Virtualization**: For long lists or tables, consider using virtualization:

   ```tsx
   import { useVirtualizer } from "@tanstack/react-virtual";

   // Implementation in component...
   ```

### Data Loading Strategies

1. **Parallel Queries**: Load related data in parallel with React Query:

   ```tsx
   const countryQuery = useQuery(["country", id], getCountry);
   const indicatorsQuery = useQuery(["indicators", id], getIndicators);

   if (countryQuery.isLoading || indicatorsQuery.isLoading) {
     return <Loading />;
   }
   ```

2. **Background Refetching**: Update data in the background without disrupting the UI:
   ```tsx
   useQuery(["data"], fetchData, {
     refetchOnWindowFocus: true,
     staleTime: 5 * 60 * 1000, // 5 minutes
   });
   ```

---

This guide covers the more complex aspects of the ADFI Portal. As you work with the codebase, you'll develop a deeper understanding of these concepts. Don't hesitate to reach out to team members if you need further clarification.
