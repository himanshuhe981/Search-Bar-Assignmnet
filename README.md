# Vue Search App

A search tool built with Vue.js 3. Features real-time search, smooth animations, and a clean interface.

## Getting Started

### Prerequisites

- Node.js 16 or higher
- npm or yarn

### Installation

1. Clone the repository or extract the project files

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

## Features

- Real-time search with debouncing
- Expandable search results
- Dark mode support
- Infinite scroll
- Responsive design
- Smooth animations and transitions

## Project Structure

```
src/
├── components/        # Vue components
│   ├── SearchBar.vue
│   ├── SearchResultItem.vue
│   ├── SearchResultList.vue
│   └── Loader.vue
├── services/         # API services
│   └── api.js
├── utils/           # Utility functions
│   └── debounce.js
├── App.vue          # Main application component
├── main.js          # Application entry point
└── style.css        # Global styles
```

## API Integration

The app uses Postman Echo to simulate API calls. The service makes actual HTTP requests to Postman Echo and processes the response to generate contextual search results.

To integrate a real API, modify `src/services/api.js` and replace the `callPostmanEcho` function with your API endpoint.

## Component Details

### SearchBar
Handles user input with debouncing. Shows loading state and clear button.

### SearchResultItem
Displays individual search results. Click to expand and see more details.

### SearchResultList
Container component that manages the list of results with animations.

### Loader
Simple loading spinner shown during search operations.

## Customization

### Styling
Global styles and CSS variables are in `src/style.css`. Modify the CSS variables to change the color scheme:

```css
:root {
  --primary-color: #6366f1;
  --bg-color: #ffffff;
  --text-primary: #111827;
  /* ... */
}
```

### Search Behavior
Adjust the debounce delay in `src/App.vue`:
```javascript
const debouncedSearch = debounce(async (query) => {
  // ...
}, 300) // Change 300 to adjust delay
```

## Browser Support

Works in all modern browsers that support ES6+ and Vue 3.

## Performance Considerations

- Debounced search input reduces API calls
- Computed properties for efficient rendering
- Intersection Observer for infinite scroll
- Lazy loading of results

## Scaling for Larger Applications

For production use, consider:

1. **State Management**: Add Vuex or Pinia for complex state
2. **Routing**: Use Vue Router for multiple pages
3. **API Caching**: Implement response caching
4. **Error Handling**: Add error boundaries and retry logic
5. **Testing**: Add unit tests with Vitest and E2E tests
6. **Code Splitting**: Use dynamic imports for route-based splitting
7. **Performance Monitoring**: Add analytics and performance tracking

## License

MIT
