# Saras Finance - Search Tool UI

A modern, responsive search tool built with Vue.js 3, featuring real-time search, smooth animations, dark mode, and infinite scroll capabilities.

## 🚀 Features

### Core Requirements
- ✅ **Search Bar Component** - Real-time search with debouncing
- ✅ **Dynamic Search Results** - Results update as you type
- ✅ **Modular Components** - Reusable, well-structured components
- ✅ **Dummy API Integration** - Simulated API calls with Postman Echo pattern
- ✅ **Expandable Results** - Click to reveal detailed information
- ✅ **Smooth Animations** - Fade-in, slide, and expand transitions
- ✅ **Responsive Design** - Works seamlessly on desktop and mobile
- ✅ **Loading States** - Visual feedback during data fetching

### Bonus Features
- 🌙 **Dark Mode Toggle** - Persistent theme preference with smooth transitions
- ♾️ **Infinite Scroll** - Automatic loading as you scroll (with fallback to "Load More" button)
- 🔄 **Debounced Search** - Optimized API calls with 300ms debounce
- ♿ **Accessibility** - Keyboard navigation, ARIA labels, focus management
- 📱 **Mobile Optimized** - Touch-friendly interface with responsive breakpoints

## 📁 Project Structure

```
saras-finance-search-tool/
├── src/
│   ├── components/
│   │   ├── SearchBar.vue          # Search input component
│   │   ├── SearchResultItem.vue   # Individual result item with expand/collapse
│   │   ├── SearchResultList.vue   # Container for result items
│   │   └── Loader.vue             # Loading spinner component
│   ├── services/
│   │   └── api.js                 # API service with mock data generator
│   ├── utils/
│   │   └── debounce.js            # Debounce and throttle utilities
│   ├── App.vue                    # Main application component
│   ├── main.js                    # Application entry point
│   └── style.css                  # Global styles and CSS variables
├── index.html                     # HTML entry point
├── vite.config.js                 # Vite configuration
├── package.json                   # Dependencies and scripts
└── README.md                      # This file
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Steps

1. **Clone or download the repository**
   ```bash
   cd saras-finance-search-tool
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - The app will automatically open at `http://localhost:3000`
   - Or manually navigate to the URL shown in the terminal

5. **Build for production** (optional)
   ```bash
   npm run build
   ```

6. **Preview production build** (optional)
   ```bash
   npm run preview
   ```

## 🎨 Usage

1. **Search**: Type in the search bar to see results appear dynamically
2. **Expand Results**: Click on any result item to see detailed information
3. **Load More**: Scroll down (or click "Load More") to see additional results
4. **Dark Mode**: Click the moon/sun icon in the header to toggle themes
5. **Keyboard Navigation**: Use Tab to navigate, Enter/Space to expand items

## 🏗️ Architecture & Design Decisions

### Component Architecture
- **Modular Design**: Each component has a single responsibility
- **Props & Events**: Clean parent-child communication using Vue's props and emit
- **Composition API**: Modern Vue 3 Composition API for better code organization
- **Reusability**: Components can be easily reused across the application

### State Management
- **Local State**: Using Vue's `ref` and `computed` for component-level state
- **No External Store**: Simple state management without Vuex/Pinia (can be added if needed)
- **Reactive Updates**: Leveraging Vue's reactivity system for automatic UI updates

### Performance Optimizations
- **Debouncing**: 300ms debounce on search input to reduce API calls
- **Computed Properties**: Efficient derived state calculations
- **Lazy Loading**: Pagination with infinite scroll for large result sets
- **Transition Groups**: Optimized list animations using Vue's transition-group

### API Design
- **Mock Service**: Simulated API with realistic delay (500ms)
- **Error Handling**: Try-catch blocks with user-friendly error messages
- **Extensible**: Easy to swap mock API with real API (see `src/services/api.js`)

### Accessibility
- **ARIA Labels**: Proper labeling for screen readers
- **Keyboard Support**: Full keyboard navigation (Tab, Enter, Space)
- **Focus Management**: Visible focus indicators
- **Semantic HTML**: Proper use of HTML5 semantic elements

### Responsive Design
- **Mobile-First**: Designed with mobile devices in mind
- **Breakpoints**: Responsive at 640px (mobile) and 1200px (desktop)
- **Touch-Friendly**: Adequate touch targets (minimum 44x44px)
- **Flexible Layouts**: CSS Grid and Flexbox for responsive layouts

## 🔧 Technical Stack

- **Vue.js 3.4** - Progressive JavaScript framework
- **Vite 5** - Next-generation frontend build tool
- **CSS Variables** - For theme management
- **Intersection Observer API** - For infinite scroll detection
- **LocalStorage** - For theme preference persistence

## 📈 Scaling & Performance Improvements

### For Larger Applications

1. **State Management**
   - **Vuex/Pinia**: Implement centralized state management for complex applications
   - **Module Pattern**: Organize state by feature domains
   - **Caching**: Cache search results to reduce API calls

2. **Code Splitting**
   - **Route-based Splitting**: Use Vue Router with lazy-loaded routes
   - **Component Lazy Loading**: Dynamic imports for heavy components
   - **Tree Shaking**: Remove unused code in production builds

3. **API Optimization**
   - **Request Cancellation**: Cancel pending requests when new search is initiated
   - **Response Caching**: Cache API responses with TTL
   - **Pagination**: Server-side pagination for large datasets
   - **GraphQL**: Consider GraphQL for flexible data fetching

4. **Performance Monitoring**
   - **Web Vitals**: Track Core Web Vitals (LCP, FID, CLS)
   - **Error Tracking**: Integrate Sentry or similar for error monitoring
   - **Analytics**: Track user interactions and search patterns

5. **Testing**
   - **Unit Tests**: Vitest or Jest for component testing
   - **E2E Tests**: Cypress or Playwright for integration tests
   - **Visual Regression**: Percy or Chromatic for UI testing

6. **Build Optimization**
   - **Code Minification**: Already handled by Vite
   - **Asset Optimization**: Image compression, lazy loading
   - **CDN**: Serve static assets from CDN
   - **Service Workers**: Implement caching strategies

7. **Accessibility Enhancements**
   - **Screen Reader Testing**: Regular testing with NVDA/JAWS
   - **WCAG Compliance**: Ensure AA/AAA compliance
   - **Focus Management**: Improved focus trapping in modals

8. **Internationalization**
   - **Vue I18n**: Add multi-language support
   - **RTL Support**: Right-to-left language support
   - **Locale-specific Formatting**: Date, number, currency formatting

9. **Real-time Features**
   - **WebSockets**: For live search suggestions
   - **Server-Sent Events**: For real-time updates
   - **Optimistic Updates**: Immediate UI updates before API confirmation

10. **Security**
    - **Input Sanitization**: Sanitize user inputs
    - **XSS Prevention**: Proper escaping of user-generated content
    - **Rate Limiting**: Prevent API abuse
    - **CSP Headers**: Content Security Policy implementation

### Performance Metrics to Monitor

- **Time to First Contentful Paint (FCP)**: < 1.8s
- **Largest Contentful Paint (LCP)**: < 2.5s
- **First Input Delay (FID)**: < 100ms
- **Cumulative Layout Shift (CLS)**: < 0.1
- **Search Response Time**: < 500ms (with debouncing)

## 🔌 Integrating Real APIs

To integrate a real API (e.g., Unsplash, OpenAI), modify `src/services/api.js`:

```javascript
// Example: Unsplash API integration
export const searchUnsplashAPI = async (query) => {
  const API_KEY = 'YOUR_API_KEY'
  const response = await fetch(
    `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=20`,
    {
      headers: {
        'Authorization': `Client-ID ${API_KEY}`
      }
    }
  )
  
  if (!response.ok) {
    throw new Error('API request failed')
  }
  
  const data = await response.json()
  return data.results.map((item, index) => ({
    id: item.id,
    title: item.description || `Image ${index + 1}`,
    snippet: item.alt_description || 'No description available',
    // ... map other fields
  }))
}
```

Then update `App.vue` to use the real API:
```javascript
import { searchUnsplashAPI } from './services/api'
// Replace searchAPI with searchUnsplashAPI in debouncedSearch
```

## 🐛 Troubleshooting

### Common Issues

1. **Port already in use**
   - Change port in `vite.config.js` or use `npm run dev -- --port 3001`

2. **Dependencies not installing**
   - Clear cache: `npm cache clean --force`
   - Delete `node_modules` and `package-lock.json`, then reinstall

3. **Dark mode not persisting**
   - Check browser localStorage permissions
   - Clear browser cache and try again

## 📝 Development Notes

### Code Style
- **ESLint**: Consider adding ESLint for code consistency
- **Prettier**: Add Prettier for code formatting
- **Conventional Commits**: Use conventional commit messages

### Git Workflow
- **Feature Branches**: Create branches for new features
- **Meaningful Commits**: Write clear commit messages
- **Pull Requests**: Review code before merging

## 📄 License

This project is created for the Saras Finance Frontend Developer Assignment.

## 👤 Author

Built with ❤️ using Vue.js 3

---

**Note**: This is a demonstration project showcasing Vue.js best practices, component architecture, and modern web development techniques.

