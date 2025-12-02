<template>
  <div class="result-list-container">
    <transition-group name="list" tag="div" class="result-list">
      <SearchResultItem
        v-for="result in results"
        :key="result.id"
        :result="result"
        :is-expanded="expandedId === result.id"
        @expand="handleExpand"
      />
    </transition-group>

    <transition name="fade">
      <button
        v-if="hasMore && !useInfiniteScroll"
        @click="loadMore"
        class="load-more-button"
        :aria-label="'Load more results'"
      >
        <span class="load-more-text">Load More Results</span>
        <span class="load-more-icon">↓</span>
      </button>
    </transition>
  </div>
</template>

<script setup>
import SearchResultItem from './SearchResultItem.vue'

const props = defineProps({
  results: {
    type: Array,
    required: true
  },
  expandedId: {
    type: [String, Number],
    default: null
  },
  hasMore: {
    type: Boolean,
    default: false
  },
  useInfiniteScroll: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['expand', 'load-more'])

const handleExpand = (id) => {
  emit('expand', id)
}

const loadMore = () => {
  emit('load-more')
}
</script>

<style scoped>
.result-list-container {
  width: 100%;
}

.result-list {
  display: flex;
  flex-direction: column;
}

/* List animation */
.list-enter-active {
  transition: all var(--transition-base);
}

.list-leave-active {
  transition: all var(--transition-base);
  position: absolute;
  width: 100%;
}

.list-enter-from {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}

.list-enter-to {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.list-leave-from {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.list-leave-to {
  opacity: 0;
  transform: translateY(-20px) scale(0.95);
}

.list-move {
  transition: transform var(--transition-base);
}

.load-more-button {
  width: 100%;
  padding: 1rem;
  margin-top: 1rem;
  background-color: var(--bg-color);
  border: 2px dashed var(--border-color);
  border-radius: 0.75rem;
  color: var(--text-primary);
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.load-more-button:hover {
  border-color: var(--primary-color);
  background-color: var(--bg-secondary);
  transform: translateY(-2px);
}

.load-more-button:active {
  transform: translateY(0);
}

.load-more-text {
  color: var(--text-primary);
}

.load-more-icon {
  font-size: 1.25rem;
  color: var(--primary-color);
}

/* Fade animation */
.fade-enter-active,
.fade-leave-active {
  transition: opacity var(--transition-base);
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

