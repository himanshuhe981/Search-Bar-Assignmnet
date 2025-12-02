<template>
  <div class="search-bar-container">
    <div class="search-bar-wrapper" :class="{ 'is-loading': isLoading, 'has-focus': isFocused }">
      <svg v-if="!isLoading" class="search-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 17C13.4183 17 17 13.4183 17 9C17 4.58172 13.4183 1 9 1C4.58172 1 1 4.58172 1 9C1 13.4183 4.58172 17 9 17Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M19 19L14.65 14.65" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <div v-if="isLoading" class="loading-spinner"></div>
      <input
        ref="inputRef"
        v-model="localQuery"
        @input="handleInput"
        @keydown.enter="handleEnter"
        @focus="isFocused = true"
        @blur="isFocused = false"
        type="text"
        class="search-input"
        placeholder="Search..."
        aria-label="Search input"
        autocomplete="off"
      />
      <button
        v-if="localQuery && !isLoading"
        @click="clearSearch"
        class="clear-button"
        aria-label="Clear search"
        type="button"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  isLoading: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue', 'search'])

// Local state for input
const localQuery = ref(props.modelValue)
const isFocused = ref(false)
const inputRef = ref(null)

// Sync with parent v-model
watch(() => props.modelValue, (newValue) => {
  localQuery.value = newValue
})

// Handle input changes
const handleInput = () => {
  emit('update:modelValue', localQuery.value)
  emit('search', localQuery.value)
}

// Handle Enter key press
const handleEnter = () => {
  emit('search', localQuery.value)
  inputRef.value?.blur()
}

// Clear search input
const clearSearch = () => {
  localQuery.value = ''
  emit('update:modelValue', '')
  emit('search', '')
  inputRef.value?.focus()
}
</script>

<style scoped>
.search-bar-container {
  margin-bottom: 2rem;
}

.search-bar-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  background-color: var(--bg-color);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  padding: 12px 16px;
  transition: all var(--transition-fast);
  box-shadow: var(--shadow-sm);
}

.search-bar-wrapper:hover {
  border-color: var(--text-primary);
  box-shadow: var(--shadow-md);
}

.search-bar-wrapper:focus-within,
.search-bar-wrapper.has-focus {
  border-color: var(--text-primary);
  box-shadow: var(--shadow-md);
  outline: none;
}

.search-bar-wrapper.is-loading {
  border-color: var(--text-primary);
}

.search-icon {
  width: 20px;
  height: 20px;
  margin-right: 12px;
  opacity: 0.5;
  flex-shrink: 0;
  color: var(--text-secondary);
  transition: opacity var(--transition-fast);
}

.search-bar-wrapper.has-focus .search-icon {
  opacity: 0.8;
}

.loading-spinner {
  width: 20px;
  height: 20px;
  margin-right: 12px;
  border: 2px solid var(--border-color);
  border-top-color: var(--primary-color);
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
  flex-shrink: 0;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.search-input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-size: 16px;
  color: var(--text-primary);
  padding: 0;
  font-weight: 400;
  letter-spacing: -0.01em;
}

.search-input:focus {
  outline: none;
}

.search-input::placeholder {
  color: var(--text-secondary);
  opacity: 0.7;
}

.clear-button {
  background: transparent;
  border: none;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 4px;
  margin-left: 8px;
  transition: all var(--transition-fast);
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
}

.clear-button:hover {
  color: var(--text-primary);
  background-color: var(--bg-secondary);
}

.clear-button:active {
  transform: scale(0.95);
}

.clear-button svg {
  width: 16px;
  height: 16px;
}

@media (max-width: 640px) {
  .search-bar-wrapper {
    padding: 0.625rem 0.875rem;
  }

  .search-input {
    font-size: 16px; /* Prevents zoom on iOS */
  }
}
</style>

