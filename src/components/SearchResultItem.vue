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
      <div class="result-header">
        <h3 class="result-title">{{ result.title }}</h3>
        <div class="result-badges">
          <span class="badge badge-category">
            <svg class="badge-icon" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 1L7.5 4.5L11 5.5L8.5 8.5L9 12L6 10L3 12L3.5 8.5L1 5.5L4.5 4.5L6 1Z" fill="currentColor"/>
            </svg>
            {{ result.category || 'General' }}
          </span>
          <span class="badge badge-relevance" :class="`relevance-${result.relevance?.toLowerCase() || 'high'}`">
            <svg class="badge-icon" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="6" cy="6" r="4" fill="currentColor"/>
            </svg>
            {{ result.relevance || 'High' }}
          </span>
        </div>
      </div>
      
      <p class="result-snippet">{{ result.snippet }}</p>
      
      <transition name="expand">
        <div v-if="isExpanded" class="result-details">
          <div class="divider"></div>
          
          <div class="detail-section">
            <div class="section-header">
              <svg class="section-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 4H14M2 8H14M2 12H10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
              </svg>
              <h4 class="detail-label">Description</h4>
            </div>
            <p class="detail-text">{{ result.fullDescription || result.snippet }}</p>
          </div>
          
          <div class="divider"></div>
          
          <div class="detail-section">
            <div class="section-header">
              <svg class="section-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="3" width="12" height="10" rx="1" stroke="currentColor" stroke-width="1.5"/>
                <path d="M5 7H11M5 10H9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
              </svg>
              <h4 class="detail-label">Details</h4>
            </div>
            <div class="metadata-grid">
              <div class="metadata-item">
                <div class="metadata-header">
                  <svg class="metadata-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7 1V13M1 7H13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                  </svg>
                  <span class="metadata-key">Category</span>
                </div>
                <span class="metadata-value">{{ result.category || 'General' }}</span>
              </div>
              <div class="metadata-item">
                <div class="metadata-header">
                  <svg class="metadata-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7 2L9 6L13 7L9 8L7 12L5 8L1 7L5 6L7 2Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                  <span class="metadata-key">Relevance</span>
                </div>
                <span class="metadata-value">{{ result.relevance || 'High' }}</span>
              </div>
              <div class="metadata-item">
                <div class="metadata-header">
                  <svg class="metadata-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="7" cy="7" r="5" stroke="currentColor" stroke-width="1.5"/>
                    <path d="M7 4V7L9 9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                  </svg>
                  <span class="metadata-key">Source</span>
                </div>
                <span class="metadata-value">{{ result.source || 'Search API' }}</span>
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
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 12px;
  cursor: pointer;
  transition: all var(--transition-fast);
  box-shadow: var(--shadow-sm);
  position: relative;
  overflow: hidden;
}

.result-item:hover {
  border-color: var(--text-primary);
  box-shadow: var(--shadow-md);
}

.result-item:focus {
  outline: 2px solid var(--text-primary);
  outline-offset: 2px;
}

.result-item.expanded {
  border-color: var(--text-primary);
  box-shadow: var(--shadow-md);
}

.result-content {
  flex: 1;
}

.result-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 12px;
}

.result-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.5;
  letter-spacing: -0.01em;
  flex: 1;
  margin: 0;
}

.result-badges {
  display: flex;
  gap: 6px;
  flex-shrink: 0;
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.02em;
}

.badge-icon {
  width: 12px;
  height: 12px;
  opacity: 0.7;
}

.badge-category {
  background-color: var(--bg-secondary);
  color: var(--text-secondary);
  border: 1px solid var(--border-color);
}

.badge-relevance {
  border: 1px solid var(--border-color);
}

.badge-relevance.relevance-high {
  background-color: var(--bg-secondary);
  color: var(--text-primary);
}

.badge-relevance.relevance-medium {
  background-color: var(--bg-secondary);
  color: var(--text-secondary);
}

.badge-relevance.relevance-low {
  background-color: var(--bg-secondary);
  color: var(--text-secondary);
  opacity: 0.7;
}

.result-snippet {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.6;
  margin: 0;
  font-weight: 400;
}

.result-details {
  margin-top: 20px;
  padding-top: 20px;
}

.divider {
  height: 1px;
  background-color: var(--border-color);
  margin: 16px 0;
}

.detail-section {
  margin-bottom: 20px;
}

.detail-section:last-child {
  margin-bottom: 0;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.section-icon {
  width: 16px;
  height: 16px;
  color: var(--text-secondary);
  opacity: 0.6;
  flex-shrink: 0;
}

.detail-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0;
}

.detail-text {
  font-size: 14px;
  color: var(--text-primary);
  line-height: 1.7;
  margin: 0;
}

.metadata-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 16px;
}

.metadata-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 12px;
  background-color: var(--bg-secondary);
  border-radius: 6px;
  border: 1px solid var(--border-color);
}

.metadata-header {
  display: flex;
  align-items: center;
  gap: 6px;
}

.metadata-icon {
  width: 14px;
  height: 14px;
  color: var(--text-secondary);
  opacity: 0.6;
  flex-shrink: 0;
}

.metadata-key {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.02em;
}

.metadata-value {
  font-size: 14px;
  color: var(--text-primary);
  font-weight: 500;
  margin-top: 2px;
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
  color: var(--text-primary);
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

  .result-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .result-title {
    font-size: 15px;
    padding-right: 2rem;
  }

  .result-badges {
    margin-top: 8px;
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

