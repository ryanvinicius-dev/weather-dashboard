# Weather Forecast Dashboard

A responsive weather application built with Vanilla JavaScript that consumes two REST APIs in sequence (Geocoding + Forecast) to display real-time meteorological data for any city worldwide.

## Features
- *Chained API Requests (async/await):* Converts city names into coordinates before fetching live weather metrics.
- *Error & Loading States:* Handles invalid city names, network errors, and loading feedback cleanly.
- *Zero API Key Exposure:* Uses Open-Meteo open endpoints for secure front-end deployment.

## Tech Stack
- HTML5, CSS3 (Grid & Flexbox), Vanilla JavaScript (ES6+, Fetch API)