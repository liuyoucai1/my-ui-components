<template>
  <div :class="cardClasses">
    <div v-if="header || $slots.header" class="my-card__header">
      <slot name="header">{{ header }}</slot>
    </div>
    <div class="my-card__body" :style="bodyStyleObject">
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { CardProps } from './types'

const props = withDefaults(defineProps<CardProps>(), {
  header: '',
  shadow: 'hover',
  bodyStyle: ''
})

const cardClasses = computed(() => {
  return [
    'my-card',
    `my-card--shadow-${props.shadow}`
  ]
})

const bodyStyleObject = computed(() => {
  if (props.bodyStyle) {
    return props.bodyStyle
  }
  return ''
})
</script>

<style scoped>
.my-card {
  background-color: var(--my-bg-color);
  border-radius: var(--my-border-radius-base);
  border: 1px solid var(--my-border-color-extra-light);
  overflow: hidden;
  transition: all var(--my-transition-base);
}

.my-card--shadow-never {
  box-shadow: none;
}

.my-card--shadow-hover:hover {
  box-shadow: var(--my-box-shadow-base);
  border-color: var(--my-border-color-light);
}

.my-card--shadow-always {
  box-shadow: var(--my-box-shadow-base);
}

.my-card__header {
  padding: var(--my-spacing-small) var(--my-spacing-base);
  border-bottom: 1px solid var(--my-border-color-extra-light);
  font-size: var(--my-font-size-medium);
  font-weight: 600;
  color: var(--my-text-primary);
}

.my-card__body {
  padding: var(--my-spacing-base);
}
</style>
