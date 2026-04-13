<template>
  <button
    :class="buttonClasses"
    :disabled="disabled || loading"
    :type="nativeType"
    @click="handleClick"
  >
    <span v-if="loading" class="my-button-loading-icon">
      <svg class="circular" viewBox="0 0 50 50">
        <circle class="path" cx="25" cy="25" r="20" fill="none" stroke-width="5"></circle>
      </svg>
    </span>
    <span v-if="$slots.icon && !loading" class="my-button-icon">
      <slot name="icon"></slot>
    </span>
    <span class="my-button-text">
      <slot></slot>
    </span>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ButtonProps } from './types'

const props = withDefaults(defineProps<ButtonProps>(), {
  type: 'default',
  size: 'default',
  plain: false,
  round: false,
  circle: false,
  disabled: false,
  loading: false,
  nativeType: 'button'
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const buttonClasses = computed(() => {
  return [
    'my-button',
    `my-button--${props.type}`,
    `my-button--${props.size}`,
    {
      'my-button--plain': props.plain,
      'my-button--round': props.round,
      'my-button--circle': props.circle,
      'my-button--disabled': props.disabled,
      'my-button--loading': props.loading
    }
  ]
})

const handleClick = (event: MouseEvent) => {
  if (!props.disabled && !props.loading) {
    emit('click', event)
  }
}
</script>

<style scoped>
.my-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  line-height: 1;
  height: 32px;
  white-space: nowrap;
  cursor: pointer;
  border: 1px solid var(--my-border-color);
  border-radius: var(--my-border-radius-base);
  padding: 8px 15px;
  font-size: var(--my-font-size-base);
  font-weight: 500;
  transition: all var(--my-transition-fast);
  outline: none;
  user-select: none;
}

.my-button:hover,
.my-button:focus {
  opacity: 0.8;
}

.my-button:active {
  opacity: 1;
}

.my-button--default {
  color: var(--my-text-regular);
  background-color: var(--my-bg-color);
  border-color: var(--my-border-color);
}

.my-button--default:hover,
.my-button--default:focus {
  color: var(--my-primary);
  border-color: var(--my-primary);
}

.my-button--primary {
  color: #fff;
  background-color: var(--my-primary);
  border-color: var(--my-primary);
}

.my-button--success {
  color: #fff;
  background-color: var(--my-success);
  border-color: var(--my-success);
}

.my-button--warning {
  color: #fff;
  background-color: var(--my-warning);
  border-color: var(--my-warning);
}

.my-button--danger {
  color: #fff;
  background-color: var(--my-danger);
  border-color: var(--my-danger);
}

.my-button--info {
  color: #fff;
  background-color: var(--my-info);
  border-color: var(--my-info);
}

.my-button--plain {
  background-color: transparent;
}

.my-button--plain.my-button--default {
  color: var(--my-text-regular);
}

.my-button--plain.my-button--primary {
  color: var(--my-primary);
  border-color: var(--my-primary);
}

.my-button--large {
  height: 40px;
  padding: 12px 19px;
  font-size: var(--my-font-size-medium);
  border-radius: calc(var(--my-border-radius-base) + 1px);
}

.my-button--small {
  height: 24px;
  padding: 5px 11px;
  font-size: var(--my-font-size-small);
  border-radius: calc(var(--my-border-radius-base) - 1px);
}

.my-button--round {
  border-radius: 20px;
}

.my-button--circle {
  padding: 8px;
  border-radius: 50%;
}

.my-button--disabled,
.my-button[disabled] {
  cursor: not-allowed;
  opacity: 0.6;
}

.my-button--loading {
  cursor: not-allowed;
  pointer-events: none;
}

.my-button-loading-icon {
  display: inline-flex;
  align-items: center;
  animation: rotating 2s linear infinite;
}

.my-button-icon {
  display: inline-flex;
  align-items: center;
}

.my-button-text {
  display: inline-flex;
  align-items: center;
}

.circular {
  animation: rotating 2s linear infinite;
  width: 16px;
  height: 16px;
}

.path {
  stroke: currentColor;
  stroke-linecap: round;
  animation: dash 1.5s ease-in-out infinite;
}

@keyframes rotating {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

@keyframes dash {
  0% {
    stroke-dasharray: 1, 200;
    stroke-dashoffset: 0;
  }
  50% {
    stroke-dasharray: 90, 150;
    stroke-dashoffset: -40;
  }
  100% {
    stroke-dasharray: 90, 150;
    stroke-dashoffset: -120;
  }
}
</style>
