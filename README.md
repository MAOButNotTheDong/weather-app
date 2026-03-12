# Frontend Mentor - Weather app solution

This is a solution to the [Weather app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/weather-app-K1FhddVm49). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
    - [The challenge](#the-challenge)
    - [Screenshot](#screenshot)
    - [Links](#links)
- [My process](#my-process)
    - [Built with](#built-with)
    - [What I learned](#what-i-learned)
    - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Search for weather information by entering a location in the search bar
- View current weather conditions including temperature, weather icon, and location details
- See additional weather metrics like "feels like" temperature, humidity percentage, wind speed, and precipitation amounts
- Browse a 7-day weather forecast with daily high/low temperatures and weather icons
- View an hourly forecast showing temperature changes throughout the day
- Switch between different days of the week using the day selector in the hourly forecast section
- Toggle between Imperial and Metric measurement units via the units dropdown
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![](./screenshot.png)

### Links

- Solution URL: [Github](https://github.com/MAOButNotTheDong/weather-app)
- Live Site URL: [Add live site URL here](https://celebrated-fairy-c4ec81.netlify.app/)

## My process

### Built with

- [React 19](https://react.dev/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS v4](https://tailwindcss.com/) - Utility-first CSS
- [Vite](https://vite.dev/) - Build tool
- [React Query (TanStack Query)](https://tanstack.com/query) - Server state management
- [Open-Meteo API](https://open-meteo.com/) - Weather data & geocoding
- Mobile-first workflow
- Flexbox / CSS Grid

### What I learned

This was my first project using React Query, TypeScript, and Tailwind CSS.

- First experience with React Query: learned `skipToken` for conditional queries, `keepPreviousData` for smooth transitions, debounced search, and cache management with `staleTime`
- First time using TypeScript in a React project
- First time with Tailwind CSS: utility-first approach, responsive design with breakpoint prefixes, custom theme configuration
- Building accessible dropdown components with keyboard navigation (arrow keys, Enter, Escape) and click-outside handling
- Working with the Open-Meteo API for geocoding and weather forecasts, handling date/time formatting with `toLocaleDateString` / `toLocaleTimeString`

### AI Collaboration

- Used Claude Code (Claude Opus) as a pair-programming assistant
- Helped with component architecture decisions, debugging React Query caching behavior
- Code was reviewed and adjusted manually throughout the process

## Author

- Frontend Mentor - [@MAOButNotTheDong](https://www.frontendmentor.io/profile/MAOButNotTheDong)
