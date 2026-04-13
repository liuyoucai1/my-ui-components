<template>
  <div :class="selectClasses" @click.stop="toggleDropdown">
    <div class="my-select__input">
      <template v-if="multiple">
        <span v-for="item in selectedItems" :key="item.value" class="my-select__tag">
          {{ item.label }}
          <span v-if="clearable && !disabled" @click.stop="handleRemoveTag(item)">✕</span>
        </span>
        <span v-if="selectedItems.length === 0" class="my-select__placeholder">
          {{ placeholder }}
        </span>
      </template>
      <template v-else>
        <span v-if="selectedItem" class="my-select__selected">{{ selectedItem.label }}</span>
        <span v-else class="my-select__placeholder">{{ placeholder }}</span>
      </template>
      
      <span v-if="showClear" class="my-select__clear" @click.stop="handleClear">✕</span>
      <span class="my-select__arrow" :class="{ 'my-select__arrow--reverse': dropdownVisible }">▼</span>
    </div>
    
    <Transition name="my-select-dropdown">
      <div v-if="dropdownVisible" class="my-select__dropdown" @click.stop>
        <div v-if="filterable" class="my-select__filter">
          <input
            v-model="filterText"
            type="text"
            :placeholder="placeholder"
            class="my-select__filter-input"
            @input="handleFilter"
          />
        </div>
        <ul class="my-select__options">
          <li
            v-for="option in filteredOptions"
            :key="option.value"
            :class="getOptionClasses(option)"
            @click="handleSelect(option)"
          >
            {{ option.label }}
          </li>
          <li v-if="filteredOptions.length === 0" class="my-select__empty">
            无匹配选项
          </li>
        </ul>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import type { SelectProps, SelectOption } from './types'

const props = withDefaults(defineProps<SelectProps>(), {
  modelValue: undefined,
  options: () => [],
  placeholder: '请选择',
  disabled: false,
  clearable: false,
  multiple: false,
  size: 'default',
  filterable: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number | any[]]
  change: [value: string | number | any[]]
}>()

const dropdownVisible = ref(false)
const filterText = ref('')

const selectClasses = computed(() => {
  return [
    'my-select',
    `my-select--${props.size}`,
    {
      'my-select--disabled': props.disabled,
      'my-select--focused': dropdownVisible.value
    }
  ]
})

const selectedItems = computed(() => {
  if (!props.multiple || !Array.isArray(props.modelValue)) {
    return []
  }
  return props.options.filter(opt => props.modelValue.includes(opt.value))
})

const selectedItem = computed(() => {
  if (props.multiple || Array.isArray(props.modelValue)) {
    return null
  }
  return props.options.find(opt => opt.value === props.modelValue) || null
})

const showClear = computed(() => {
  return props.clearable && !props.disabled && (
    props.multiple
      ? Array.isArray(props.modelValue) && props.modelValue.length > 0
      : props.modelValue !== undefined && props.modelValue !== ''
  )
})

const filteredOptions = computed(() => {
  if (!filterText.value) {
    return props.options
  }
  return props.options.filter(opt =>
    opt.label.toLowerCase().includes(filterText.value.toLowerCase())
  )
})

const getOptionClasses = (option: SelectOption) => {
  const isSelected = props.multiple
    ? Array.isArray(props.modelValue) && props.modelValue.includes(option.value)
    : props.modelValue === option.value
  
  return {
    'my-select__option': true,
    'my-select__option--selected': isSelected,
    'my-select__option--disabled': option.disabled
  }
}

const toggleDropdown = () => {
  if (props.disabled) return
  dropdownVisible.value = !dropdownVisible.value
}

const handleSelect = (option: SelectOption) => {
  if (option.disabled) return
  
  if (props.multiple) {
    const currentValues = Array.isArray(props.modelValue) ? props.modelValue : []
    const index = currentValues.indexOf(option.value)
    if (index > -1) {
      currentValues.splice(index, 1)
    } else {
      currentValues.push(option.value)
    }
    emit('update:modelValue', [...currentValues])
    emit('change', [...currentValues])
  } else {
    emit('update:modelValue', option.value)
    emit('change', option.value)
    dropdownVisible.value = false
  }
}

const handleRemoveTag = (option: SelectOption) => {
  if (Array.isArray(props.modelValue)) {
    const newValues = props.modelValue.filter(v => v !== option.value)
    emit('update:modelValue', newValues)
    emit('change', newValues)
  }
}

const handleClear = () => {
  if (props.multiple) {
    emit('update:modelValue', [])
    emit('change', [])
  } else {
    emit('update:modelValue', '')
    emit('change', '')
  }
}

const handleFilter = () => {
  // 过滤逻辑已在 computed 中处理
}

const handleClickOutside = (event: MouseEvent) => {
  const target = event.target as HTMLElement
  if (!target.closest('.my-select')) {
    dropdownVisible.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
.my-select {
  position: relative;
  display: inline-block;
  width: 100%;
  cursor: pointer;
}

.my-select__input {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border: 1px solid var(--my-border-color);
  border-radius: var(--my-border-radius-base);
  background-color: var(--my-bg-color);
  min-height: 32px;
  transition: all var(--my-transition-fast);
  flex-wrap: wrap;
}

.my-select--focused .my-select__input {
  border-color: var(--my-primary);
}

.my-select--disabled .my-select__input {
  background-color: var(--my-bg-color-page);
  cursor: not-allowed;
}

.my-select__placeholder,
.my-select__selected {
  flex: 1;
  color: var(--my-text-primary);
  font-size: var(--my-font-size-base);
}

.my-select__placeholder {
  color: var(--my-text-placeholder);
}

.my-select__tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  background-color: var(--my-bg-color-page);
  border-radius: var(--my-border-radius-small);
  font-size: var(--my-font-size-small);
  color: var(--my-text-regular);
}

.my-select__tag span {
  cursor: pointer;
  font-size: 12px;
}

.my-select__clear,
.my-select__arrow {
  color: var(--my-text-secondary);
  font-size: 12px;
  transition: transform var(--my-transition-fast);
}

.my-select__clear {
  cursor: pointer;
}

.my-select__clear:hover {
  color: var(--my-text-regular);
}

.my-select__arrow--reverse {
  transform: rotate(180deg);
}

.my-select__dropdown {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  right: 0;
  background-color: var(--my-bg-color);
  border: 1px solid var(--my-border-color-light);
  border-radius: var(--my-border-radius-base);
  box-shadow: var(--my-box-shadow-light);
  max-height: 250px;
  overflow-y: auto;
  z-index: 1000;
}

.my-select__filter {
  padding: 8px;
  border-bottom: 1px solid var(--my-border-color-extra-light);
}

.my-select__filter-input {
  width: 100%;
  padding: 6px 8px;
  border: 1px solid var(--my-border-color);
  border-radius: var(--my-border-radius-small);
  font-size: var(--my-font-size-base);
  outline: none;
}

.my-select__filter-input:focus {
  border-color: var(--my-primary);
}

.my-select__options {
  list-style: none;
  margin: 0;
  padding: 4px 0;
}

.my-select__option {
  padding: 8px 12px;
  cursor: pointer;
  transition: background-color var(--my-transition-fast);
  color: var(--my-text-primary);
  font-size: var(--my-font-size-base);
}

.my-select__option:hover:not(.my-select__option--disabled) {
  background-color: var(--my-bg-color-page);
}

.my-select__option--selected {
  color: var(--my-primary);
  font-weight: 500;
}

.my-select__option--disabled {
  color: var(--my-text-placeholder);
  cursor: not-allowed;
}

.my-select__empty {
  padding: 20px;
  text-align: center;
  color: var(--my-text-secondary);
  font-size: var(--my-font-size-small);
}

/* 动画 */
.my-select-dropdown-enter-active,
.my-select-dropdown-leave-active {
  transition: all var(--my-transition-fast);
}

.my-select-dropdown-enter-from,
.my-select-dropdown-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

.my-select--large .my-select__input {
  min-height: 40px;
  padding: 8px 16px;
}

.my-select--small .my-select__input {
  min-height: 24px;
  padding: 4px 8px;
}
</style>
