<template>
  <div class="loader-container" role="status" aria-live="polite">
    <div class="loader-spinner">
      <div class="spinner-ring"></div>
      <div class="spinner-ring"></div>
      <div class="spinner-ring"></div>
    </div>
    <p class="loader-text">Searching...</p>
  </div>
</template>

<script setup>
// No props needed for this simple loader component
</script>

<style scoped>
.loader-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 2rem;
  gap: 1rem;
}

.loader-spinner {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  justify-content: center;
}

.spinner-ring {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: var(--primary-color);
  animation: bounce 1.4s ease-in-out infinite both;
}

.spinner-ring:nth-child(1) {
  animation-delay: -0.32s;
}

.spinner-ring:nth-child(2) {
  animation-delay: -0.16s;
}

.spinner-ring:nth-child(3) {
  animation-delay: 0s;
}

@keyframes bounce {
  0%, 80%, 100% {
    transform: scale(0);
    opacity: 0.5;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}

.loader-text {
  color: var(--text-secondary);
  font-size: 0.95rem;
  font-weight: 500;
  margin: 0;
}
</style>

