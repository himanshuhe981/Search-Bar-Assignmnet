<template>
  <div class="app-container">
    <header class="app-header">
      <div class="header-content">
        <h1 class="app-title">Saras Finance Search</h1>
        <button
          @click="toggleDarkMode"
          class="theme-toggle"
          :aria-label="isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'"
        >
          <span class="theme-icon">{{ isDarkMode ? '☀️' : '🌙' }}</span>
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

        <div v-if="!isLoading && searchQuery && searchResults.length === 0" class="empty-state">
          <p class="empty-message">No results found for "{{ searchQuery }}"</p>
          <p class="empty-hint">Try a different search term</p>
        </div>

        <div v-if="!isLoading && !searchQuery" class="welcome-state">
          <div class="welcome-icon">🔍</div>
          <h2 class="welcome-title">Start searching</h2>
          <p class="welcome-text">Type in the search bar above to find results</p>
        </div>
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

const searchQuery = ref('')
const searchResults = ref([])
const isLoading = ref(false)
const expandedId = ref(null)
const currentPage = ref(1)
const itemsPerPage = 20
const isDarkMode = ref(false)
const useInfiniteScroll = ref(true) // Toggle between infinite scroll and load more button

// Check for saved theme preference
onMounted(() => {
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme === 'dark') {
    isDarkMode.value = true
    document.documentElement.setAttribute('data-theme', 'dark')
  }
  
  // Set up infinite scroll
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

// Pagination logic
const paginatedResults = computed(() => {
  return searchResults.value.slice(0, currentPage.value * itemsPerPage)
})

const hasMoreResults = computed(() => {
  return searchResults.value.length > currentPage.value * itemsPerPage
})

const loadMoreResults = () => {
  if (hasMoreResults.value) {
    currentPage.value++
  }
}

const setupInfiniteScroll = () => {
  // Use Intersection Observer for infinite scroll
  scrollObserver.value = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && hasMoreResults.value && !isLoading.value) {
        loadMoreResults()
      }
    },
    {
      rootMargin: '100px' // Start loading 100px before reaching the bottom
    }
  )
  
  // Observe the load more trigger element
  watch(() => loadMoreTrigger.value, (element) => {
    if (element && useInfiniteScroll.value) {
      scrollObserver.value?.observe(element)
    }
  }, { immediate: true })
}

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

// Debounced search function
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
    currentPage.value = 1
    expandedId.value = null
  } catch (error) {
    console.error('Search error:', error)
    searchResults.value = []
  } finally {
    isLoading.value = false
  }
}, 300)

// Watch for search query changes
watch(searchQuery, (newQuery) => {
  debouncedSearch(newQuery)
})

const handleSearch = (query) => {
  searchQuery.value = query
}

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
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--text-primary);
  background: linear-gradient(135deg, var(--primary-color), #8b5cf6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.theme-toggle {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 0.5rem;
  padding: 0.5rem 1rem;
  cursor: pointer;
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.theme-toggle:hover {
  background: var(--border-color);
  transform: translateY(-1px);
}

.theme-icon {
  font-size: 1.25rem;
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

.welcome-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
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
    font-size: 3rem;
  }
}

.infinite-scroll-trigger {
  height: 1px;
  width: 100%;
  margin-top: 2rem;
}
</style>

