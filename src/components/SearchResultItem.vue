<template>
  <div
    class="result-item"
    :class="{ expanded: isExpanded }"
    @click="toggleExpand"
    role="button"
    :aria-expanded="isExpanded"
    tabindex="0"
    @keydown.enter="toggleExpand"
    @keydown.space.prevent="toggleExpand"
  >
    <div class="result-content">
      <h3 class="result-title">{{ result.title }}</h3>
      <p class="result-snippet">{{ result.snippet }}</p>
      
      <transition name="expand">
        <div v-if="isExpanded" class="result-details">
          <div class="detail-section">
            <h4 class="detail-label">Full Description</h4>
            <p class="detail-text">{{ result.fullDescription || result.snippet }}</p>
          </div>
          <div class="detail-section">
            <h4 class="detail-label">Metadata</h4>
            <div class="metadata-grid">
              <div class="metadata-item">
                <span class="metadata-key">ID:</span>
                <span class="metadata-value">{{ result.id }}</span>
              </div>
              <div class="metadata-item">
                <span class="metadata-key">Category:</span>
                <span class="metadata-value">{{ result.category || 'General' }}</span>
              </div>
              <div class="metadata-item">
                <span class="metadata-key">Relevance:</span>
                <span class="metadata-value">{{ result.relevance || 'High' }}</span>
              </div>
            </div>
          </div>
        </div>
      </transition>
    </div>
    <div class="expand-indicator">
      <svg class="indicator-icon" :class="{ 'is-expanded': isExpanded }" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 6L8 10L12 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  result: {
    type: Object,
    required: true
  },
  isExpanded: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['expand'])

const toggleExpand = () => {
  emit('expand', props.result.id)
}
</script>

<style scoped>
.result-item {
  background-color: var(--bg-color);
  border: 1px solid var(--border-color);
  border-radius: 0.75rem;
  padding: 1.25rem;
  margin-bottom: 1rem;
  cursor: pointer;
  transition: all var(--transition-base);
  box-shadow: var(--shadow-sm);
  position: relative;
  overflow: hidden;
}

.result-item:hover {
  border-color: var(--primary-color);
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.result-item:focus {
  outline: 2px solid var(--primary-color);
  outline-offset: 2px;
}

.result-item.expanded {
  border-color: var(--primary-color);
  box-shadow: var(--shadow-lg);
}

.result-content {
  flex: 1;
}

.result-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
  line-height: 1.4;
}

.result-snippet {
  font-size: 0.95rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 0;
}

.result-details {
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border-color);
}

.detail-section {
  margin-bottom: 1.25rem;
}

.detail-section:last-child {
  margin-bottom: 0;
}

.detail-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 0.75rem;
}

.detail-text {
  font-size: 0.95rem;
  color: var(--text-primary);
  line-height: 1.7;
}

.metadata-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
}

.metadata-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.metadata-key {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.metadata-value {
  font-size: 0.95rem;
  color: var(--text-primary);
  font-weight: 500;
}

.expand-indicator {
  position: absolute;
  top: 1.25rem;
  right: 1.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background-color: var(--bg-secondary);
  transition: transform var(--transition-base);
}


.indicator-icon {
  width: 16px;
  height: 16px;
  color: var(--text-secondary);
  transition: color var(--transition-fast), transform var(--transition-base);
}

.indicator-icon.is-expanded {
  transform: rotate(180deg);
}

.result-item:hover .indicator-icon {
  color: var(--primary-color);
}

/* Expand animation */
.expand-enter-active,
.expand-leave-active {
  transition: all var(--transition-base);
  overflow: hidden;
}

.expand-enter-from {
  opacity: 0;
  max-height: 0;
  transform: translateY(-10px);
}

.expand-enter-to {
  opacity: 1;
  max-height: 1000px;
  transform: translateY(0);
}

.expand-leave-from {
  opacity: 1;
  max-height: 1000px;
  transform: translateY(0);
}

.expand-leave-to {
  opacity: 0;
  max-height: 0;
  transform: translateY(-10px);
}

@media (max-width: 640px) {
  .result-item {
    padding: 1rem;
  }

  .result-title {
    font-size: 1rem;
    padding-right: 2rem;
  }

  .result-snippet {
    font-size: 0.875rem;
  }

  .metadata-grid {
    grid-template-columns: 1fr;
    gap: 0.75rem;
  }

  .expand-indicator {
    top: 1rem;
    right: 1rem;
  }
}
</style>

