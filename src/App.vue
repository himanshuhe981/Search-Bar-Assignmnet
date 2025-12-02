<template>
  <div class="app-container">
    <header class="app-header">
      <div class="header-content">
        <h1 class="app-title">Search</h1>
        <button
          @click="toggleDarkMode"
          class="theme-toggle"
          :aria-label="isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'"
          type="button"
        >
          <svg v-if="!isDarkMode" class="theme-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.293 13.293C16.3785 14.2075 15.2208 14.7759 14 15C14.005 14.837 14.005 13.673 14 12.51C15.205 11.305 15.205 9.695 14 8.49C14.005 7.327 14.005 6.163 14 5C15.2208 5.22412 16.3785 5.79253 17.293 6.707C18.2075 7.62147 18.7759 8.77918 19 10C18.7759 11.2208 18.2075 12.3785 17.293 13.293Z" fill="currentColor"/>
            <path d="M7 9C7 10.6569 8.34315 12 10 12C11.6569 12 13 10.6569 13 9C13 7.34315 11.6569 6 10 6C8.34315 6 7 7.34315 7 9Z" fill="currentColor"/>
            <path d="M10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2ZM10 16C6.68629 16 4 13.3137 4 10C4 6.68629 6.68629 4 10 4C13.3137 4 16 6.68629 16 10C16 13.3137 13.3137 16 10 16Z" fill="currentColor"/>
          </svg>
          <svg v-else class="theme-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 3V1M10 19V17M17 10H19M1 10H3M15.657 15.657L16.828 16.828M3.172 3.172L4.343 4.343M15.657 4.343L16.828 3.172M3.172 16.828L4.343 15.657M14 10C14 12.2091 12.2091 14 10 14C7.79086 14 6 12.2091 6 10C6 7.79086 7.79086 6 10 6C12.2091 6 14 7.79086 14 10Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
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

        <div v-if="!isLoading && searchQuery && searchResults.length === 0" class="empty-state">
          <svg class="empty-icon" width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="32" cy="32" r="20" stroke="currentColor" stroke-width="2" stroke-opacity="0.3"/>
            <path d="M44 44L52 52" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-opacity="0.3"/>
          </svg>
          <p class="empty-message">No results found</p>
          <p class="empty-hint">Try searching for something else</p>
        </div>

        <div v-if="!isLoading && !searchQuery" class="welcome-state">
          <svg class="welcome-icon" width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="40" cy="40" r="25" stroke="currentColor" stroke-width="2" stroke-opacity="0.2"/>
            <path d="M55 55L65 65" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-opacity="0.2"/>
          </svg>
          <h2 class="welcome-title">Search</h2>
          <p class="welcome-text">Type to search</p>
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
const useInfiniteScroll = ref(true)

onMounted(() => {
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme === 'dark') {
    isDarkMode.value = true
    document.documentElement.setAttribute('data-theme', 'dark')
  }
  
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
  scrollObserver.value = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && hasMoreResults.value && !isLoading.value) {
        loadMoreResults()
      }
    },
    {
      rootMargin: '100px'
    }
  )
  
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
</style>

