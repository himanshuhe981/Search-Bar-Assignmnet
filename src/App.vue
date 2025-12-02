<template>
  <div class="app-container">
    <header class="app-header">
      <div class="header-content">
        <h1 class="app-title">
          <span class="logo-text">
            <span class="logo-find">find</span>
            <span class="logo-box">box</span>
          </span>
        </h1>
        <button
          @click="toggleDarkMode"
          class="theme-toggle"
          :aria-label="isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'"
          type="button"
        >
          <svg v-if="!isDarkMode" class="theme-icon" width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 1V3M9 15V17M17 9H15M3 9H1M14.657 14.657L13.243 13.243M4.757 4.757L3.343 3.343M14.657 3.343L13.243 4.757M4.757 13.243L3.343 14.657M12.6 9C12.6 11.1882 10.7882 13 8.6 13C6.41177 13 4.6 11.1882 4.6 9C4.6 6.81177 6.41177 5 8.6 5C10.7882 5 12.6 6.81177 12.6 9Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          <svg v-else class="theme-icon" width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 13C11.2091 13 13 11.2091 13 9C13 6.79086 11.2091 5 9 5C6.79086 5 5 6.79086 5 9C5 11.2091 6.79086 13 9 13Z" fill="currentColor"/>
          </svg>
        </button>
      </div>
    </header>

    <main class="app-main">
      <div class="search-container">
        <SearchBar
          v-model="searchQuery"
          @search="handleSearch"
          :is-loading="isLoading"
        />

        <Loader v-if="isLoading && searchQuery" />

        <SearchResultList
          v-if="!isLoading && searchResults.length > 0"
          :results="paginatedResults"
          :expanded-id="expandedId"
          @expand="handleExpand"
          @load-more="loadMoreResults"
          :has-more="hasMoreResults"
          :use-infinite-scroll="useInfiniteScroll"
        />
        
        <!-- Infinite scroll trigger -->
        <div
          v-if="useInfiniteScroll && hasMoreResults && !isLoading && searchResults.length > 0"
          ref="loadMoreTrigger"
          class="infinite-scroll-trigger"
        ></div>

        <transition name="fade">
          <div v-if="!isLoading && searchQuery && searchResults.length === 0" class="empty-state">
            <svg class="empty-icon" width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="32" cy="32" r="20" stroke="currentColor" stroke-width="2" stroke-opacity="0.3"/>
              <path d="M44 44L52 52" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-opacity="0.3"/>
            </svg>
            <p class="empty-message">No results found</p>
            <p class="empty-hint">Try searching for something else</p>
          </div>
        </transition>

        <transition name="fade">
          <div v-if="!isLoading && !searchQuery" class="welcome-state">
            <svg class="welcome-icon" width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="40" cy="40" r="25" stroke="currentColor" stroke-width="2" stroke-opacity="0.2"/>
              <path d="M55 55L65 65" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-opacity="0.2"/>
            </svg>
            <h2 class="welcome-title">
              <span class="logo-text">
                <span class="logo-find">find</span>
                <span class="logo-box">box</span>
              </span>
            </h2>
            <p class="welcome-text">Type to search</p>
          </div>
        </transition>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import SearchBar from './components/SearchBar.vue'
import SearchResultList from './components/SearchResultList.vue'
import Loader from './components/Loader.vue'
import { searchAPI } from './services/api'
import { debounce } from './utils/debounce'

// Main application state
const searchQuery = ref('')
const searchResults = ref([])
const isLoading = ref(false)
const expandedId = ref(null)
const currentPage = ref(1)
const itemsPerPage = 10 // Show 10 results per page for infinite scroll
const isDarkMode = ref(false)
const useInfiniteScroll = ref(true)

// Initialize app on mount
onMounted(() => {
  // Restore saved theme preference
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme === 'dark') {
    isDarkMode.value = true
    document.documentElement.setAttribute('data-theme', 'dark')
  }
  
  // Set up infinite scroll if enabled
  if (useInfiniteScroll.value) {
    setupInfiniteScroll()
  }
})

onUnmounted(() => {
  if (scrollObserver.value) {
    scrollObserver.value.disconnect()
  }
})

const scrollObserver = ref(null)
const loadMoreTrigger = ref(null)

// Get paginated results based on current page
const paginatedResults = computed(() => {
  return searchResults.value.slice(0, currentPage.value * itemsPerPage)
})

// Check if there are more results to load
const hasMoreResults = computed(() => {
  return searchResults.value.length > currentPage.value * itemsPerPage
})

// Load next page of results
const loadMoreResults = () => {
  if (hasMoreResults.value) {
    currentPage.value++
  }
}

// Set up Intersection Observer for infinite scroll
const setupInfiniteScroll = () => {
  scrollObserver.value = new IntersectionObserver(
    (entries) => {
      // Load more when trigger element comes into view
      if (entries[0].isIntersecting && hasMoreResults.value && !isLoading.value) {
        loadMoreResults()
      }
    },
    {
      rootMargin: '100px' // Start loading 100px before reaching bottom
    }
  )
  
  // Watch for trigger element and observe it
  watch(() => loadMoreTrigger.value, (element) => {
    if (element && useInfiniteScroll.value) {
      scrollObserver.value?.observe(element)
    }
  }, { immediate: true })
}

// Toggle between light and dark mode
const toggleDarkMode = () => {
  isDarkMode.value = !isDarkMode.value
  if (isDarkMode.value) {
    document.documentElement.setAttribute('data-theme', 'dark')
    localStorage.setItem('theme', 'dark')
  } else {
    document.documentElement.removeAttribute('data-theme')
    localStorage.setItem('theme', 'light')
  }
}

// Debounced search function - waits 300ms after user stops typing
const debouncedSearch = debounce(async (query) => {
  if (!query.trim()) {
    searchResults.value = []
    currentPage.value = 1
    return
  }

  isLoading.value = true
  try {
    const results = await searchAPI(query)
    searchResults.value = results
    currentPage.value = 1 // Reset to first page
    expandedId.value = null // Collapse any expanded items
  } catch (error) {
    console.error('Search error:', error)
    searchResults.value = []
  } finally {
    isLoading.value = false
  }
}, 300)

// Watch for search query changes and trigger debounced search
watch(searchQuery, (newQuery) => {
  debouncedSearch(newQuery)
})

const handleSearch = (query) => {
  searchQuery.value = query
}

// Toggle expand/collapse for result items
const handleExpand = (id) => {
  expandedId.value = expandedId.value === id ? null : id
}
</script>

<style scoped>
.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-header {
  background-color: var(--bg-color);
  border-bottom: 1px solid var(--border-color);
  padding: 1.5rem 0;
  box-shadow: var(--shadow-sm);
  position: sticky;
  top: 0;
  z-index: 100;
  transition: background-color var(--transition-base), border-color var(--transition-base);
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.app-title {
  margin: 0;
  padding: 0;
}

.logo-text {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
  font-weight: 700;
  letter-spacing: -0.03em;
  font-size: 1.75rem;
}

.logo-find {
  color: var(--text-primary);
  font-weight: 600;
}

.logo-box {
  color: var(--text-primary);
  font-weight: 800;
  position: relative;
}

.logo-box::after {
  content: '';
  position: absolute;
  bottom: 2px;
  left: 0;
  right: 0;
  height: 3px;
  background-color: var(--text-primary);
  opacity: 0.2;
  border-radius: 2px;
}

.theme-toggle {
  background: transparent;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  padding: 8px;
  cursor: pointer;
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
}

.theme-toggle:hover {
  background: var(--bg-secondary);
  border-color: var(--text-primary);
}

.theme-toggle:active {
  transform: scale(0.95);
}

.theme-icon {
  width: 20px;
  height: 20px;
  color: var(--text-primary);
}

.app-main {
  flex: 1;
  padding: 2rem 1.5rem;
}

.search-container {
  max-width: 800px;
  margin: 0 auto;
  width: 100%;
}

.empty-state,
.welcome-state {
  text-align: center;
  padding: 4rem 2rem;
  color: var(--text-secondary);
}

.empty-message {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: var(--text-primary);
}

.empty-hint {
  font-size: 0.95rem;
}

.welcome-icon,
.empty-icon {
  width: 80px;
  height: 80px;
  margin: 0 auto 1.5rem;
  color: var(--text-secondary);
  opacity: 0.4;
}

.empty-icon {
  width: 64px;
  height: 64px;
}

.welcome-title {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: var(--text-primary);
}

.welcome-text {
  font-size: 1rem;
}

@media (max-width: 640px) {
  .app-header {
    padding: 1rem 0;
  }

  .header-content {
    padding: 0 1rem;
  }

  .app-title {
    font-size: 1.5rem;
  }

  .app-main {
    padding: 1.5rem 1rem;
  }

  .welcome-icon {
    width: 60px;
    height: 60px;
  }
  
  .empty-icon {
    width: 48px;
    height: 48px;
  }
}

.infinite-scroll-trigger {
  height: 1px;
  width: 100%;
  margin-top: 2rem;
}

/* Fade animations for empty and welcome states */
.fade-enter-active {
  transition: opacity 0.4s ease-out, transform 0.4s ease-out;
}

.fade-leave-active {
  transition: opacity 0.3s ease-in, transform 0.3s ease-in;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.fade-enter-to {
  opacity: 1;
  transform: translateY(0);
}

.fade-leave-from {
  opacity: 1;
  transform: translateY(0);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>

