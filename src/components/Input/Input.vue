<template>
  <div :class="wrapperClasses">
    <span v-if="$slots.prefix || prefixIcon" class="my-input__prefix">
      <slot name="prefix"></slot>
      <i v-if="prefixIcon" :class="prefixIcon"></i>
    </span>
    
    <input
      ref="inputRef"
      :type="inputType"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :maxlength="maxlength"
      :minlength="minlength"
      :class="inputClasses"
      @input="handleInput"
      @focus="handleFocus"
      @blur="handleBlur"
      @change="handleChange"
    />
    
    <span v-if="showClear || $slots.suffix || suffixIcon || showWordLimit" class="my-input__suffix">
      <span
        v-if="showClear"
        class="my-input__clear"
        @click="handleClear"
      >
        ✕
      </span>
      <span
        v-if="showPasswordToggle"
        class="my-input__password-toggle"
        @click="togglePassword"
      >
        {{ isPasswordVisible ? '👁️' : '👁️‍🗨️' }}
      </span>
      <slot name="suffix"></slot>
      <i v-if="suffixIcon" :class="suffixIcon"></i>
      <span v-if="showWordLimit" class="my-input__word-limit">
        {{ String(modelValue).length }}/{{ maxlength }}
      </span>
    </span>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { InputProps } from './types'

const props = withDefaults(defineProps<InputProps>(), {
  modelValue: '',
  type: 'text',
  placeholder: '',
  disabled: false,
  readonly: false,
  clearable: false,
  showPassword: false,
  maxlength: undefined,
  minlength: undefined,
  showWordLimit: false,
  size: 'default',
  prefixIcon: '',
  suffixIcon: ''
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
  change: [value: string | number]
  clear: []
}>()

const inputRef = ref<HTMLInputElement | null>(null)
const isFocused = ref(false)
const isPasswordVisible = ref(false)

const inputType = computed(() => {
  if (props.showPassword && isPasswordVisible.value) {
    return 'text'
  }
  return props.type
})

const showClear = computed(() => {
  return props.clearable && !props.disabled && props.modelValue !== ''
})

const showPasswordToggle = computed(() => {
  return props.showPassword && !props.disabled
})

const wrapperClasses = computed(() => {
  return [
    'my-input__wrapper',
    `my-input__wrapper--${props.size}`,
    {
      'my-input__wrapper--focused': isFocused.value,
      'my-input__wrapper--disabled': props.disabled
    }
  ]
})

const inputClasses = computed(() => {
  return [
    'my-input__inner',
    `my-input__inner--${props.size}`
  ]
})

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}

const handleFocus = (event: FocusEvent) => {
  isFocused.value = true
  emit('focus', event)
}

const handleBlur = (event: FocusEvent) => {
  isFocused.value = false
  emit('blur', event)
}

const handleChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('change', target.value)
}

const handleClear = () => {
  emit('update:modelValue', '')
  emit('clear')
}

const togglePassword = () => {
  isPasswordVisible.value = !isPasswordVisible.value
}

const focus = () => {
  inputRef.value?.focus()
}

const blur = () => {
  inputRef.value?.blur()
}

defineExpose({
  focus,
  blur
})
</script>

<style scoped>
.my-input__wrapper {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 8px;
  border: 1px solid var(--my-border-color);
  border-radius: var(--my-border-radius-base);
  background-color: var(--my-bg-color);
  transition: all var(--my-transition-fast);
  width: 100%;
}

.my-input__wrapper--focused {
  border-color: var(--my-primary);
}

.my-input__wrapper--disabled {
  background-color: var(--my-bg-color-page);
  cursor: not-allowed;
}

.my-input__wrapper:hover:not(.my-input__wrapper--disabled) {
  border-color: var(--my-border-color-light);
}

.my-input__wrapper--large {
  padding: 6px 12px;
}

.my-input__wrapper--default {
  padding: 4px 8px;
}

.my-input__wrapper--small {
  padding: 2px 6px;
}

.my-input__inner {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-size: var(--my-font-size-base);
  color: var(--my-text-primary);
  line-height: 1.5;
}

.my-input__inner::placeholder {
  color: var(--my-text-placeholder);
}

.my-input__inner:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.my-input__inner--large {
  font-size: var(--my-font-size-medium);
}

.my-input__inner--default {
  font-size: var(--my-font-size-base);
}

.my-input__inner--small {
  font-size: var(--my-font-size-small);
}

.my-input__prefix,
.my-input__suffix {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--my-text-secondary);
  font-size: var(--my-font-size-base);
}

.my-input__clear,
.my-input__password-toggle {
  cursor: pointer;
  color: var(--my-text-secondary);
  font-size: 14px;
  transition: color var(--my-transition-fast);
}

.my-input__clear:hover,
.my-input__password-toggle:hover {
  color: var(--my-text-regular);
}

.my-input__word-limit {
  font-size: var(--my-font-size-extra-small);
  color: var(--my-text-secondary);
}
</style>
