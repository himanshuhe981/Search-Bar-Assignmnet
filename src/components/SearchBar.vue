<template>
  <div class="search-bar-container">
    <div class="search-bar-wrapper">
      <div class="search-icon">🔍</div>
      <input
        ref="inputRef"
        v-model="localQuery"
        @input="handleInput"
        @keydown.enter="handleEnter"
        @focus="isFocused = true"
        @blur="isFocused = false"
        type="text"
        class="search-input"
        placeholder="Search for anything..."
        :aria-label="'Search input'"
        autocomplete="off"
      />
      <button
        v-if="localQuery"
        @click="clearSearch"
        class="clear-button"
        aria-label="Clear search"
      >
        ✕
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

const localQuery = ref(props.modelValue)
const isFocused = ref(false)
const inputRef = ref(null)

watch(() => props.modelValue, (newValue) => {
  localQuery.value = newValue
})

const handleInput = () => {
  emit('update:modelValue', localQuery.value)
  emit('search', localQuery.value)
}

const handleEnter = () => {
  emit('search', localQuery.value)
  inputRef.value?.blur()
}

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
  border: 2px solid var(--border-color);
  border-radius: 0.75rem;
  padding: 0.75rem 1rem;
  transition: all var(--transition-fast);
  box-shadow: var(--shadow-sm);
}

.search-bar-wrapper:focus-within {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

.search-icon {
  font-size: 1.25rem;
  margin-right: 0.75rem;
  opacity: 0.6;
  flex-shrink: 0;
}

.search-input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-size: 1rem;
  color: var(--text-primary);
  padding: 0;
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
  padding: 0.25rem;
  margin-left: 0.5rem;
  font-size: 1.25rem;
  line-height: 1;
  transition: color var(--transition-fast);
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

@media (max-width: 640px) {
  .search-bar-wrapper {
    padding: 0.625rem 0.875rem;
  }

  .search-input {
    font-size: 16px; /* Prevents zoom on iOS */
  }
}
</style>

