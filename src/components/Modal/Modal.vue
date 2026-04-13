<template>
  <Teleport to="body">
    <Transition name="my-modal-fade">
      <div
        v-if="modelValue"
        class="my-modal__wrapper"
        @click="handleWrapperClick"
      >
        <div
          v-if="lockScroll"
          class="my-modal__modal-mask"
        ></div>
        
        <Transition name="my-modal-zoom">
          <div
            v-if="modelValue"
            :class="modalClasses"
            :style="modalStyles"
            @click.stop
          >
            <div class="my-modal__header">
              <div class="my-modal__title">{{ title }}</div>
              <button
                v-if="showClose"
                class="my-modal__close"
                @click="handleClose"
              >
                ✕
              </button>
            </div>
            
            <div class="my-modal__body">
              <slot></slot>
            </div>
            
            <div v-if="$slots.footer" class="my-modal__footer">
              <slot name="footer"></slot>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, watch, onUnmounted } from 'vue'
import type { ModalProps } from './types'

const props = withDefaults(defineProps<ModalProps>(), {
  title: '',
  width: '50%',
  fullscreen: false,
  showClose: true,
  closeOnClickModal: true,
  closeOnPressEscape: true,
  lockScroll: true,
  center: false
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  close: []
  open: []
}>()

const modalClasses = computed(() => {
  return [
    'my-modal',
    {
      'my-modal--fullscreen': props.fullscreen,
      'my-modal--center': props.center
    }
  ]
})

const modalStyles = computed(() => {
  if (props.fullscreen) {
    return {}
  }
  return {
    width: typeof props.width === 'number' ? `${props.width}px` : props.width
  }
})

const handleWrapperClick = (event: MouseEvent) => {
  if (props.closeOnClickModal) {
    handleClose()
  }
}

const handleClose = () => {
  emit('update:modelValue', false)
  emit('close')
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && props.closeOnPressEscape && props.modelValue) {
    handleClose()
  }
}

watch(() => props.modelValue, (val) => {
  if (val) {
    emit('open')
    if (props.lockScroll) {
      document.body.style.overflow = 'hidden'
    }
    window.addEventListener('keydown', handleKeydown)
  } else {
    if (props.lockScroll) {
      document.body.style.overflow = ''
    }
    window.removeEventListener('keydown', handleKeydown)
  }
})

onUnmounted(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
.my-modal__wrapper {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
}

.my-modal__modal-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: -1;
}

.my-modal {
  background-color: var(--my-bg-color);
  border-radius: var(--my-border-radius-base);
  box-shadow: var(--my-box-shadow-dark);
  max-height: calc(100vh - 100px);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.my-modal--fullscreen {
  width: 100vw;
  height: 100vh;
  max-height: 100vh;
  border-radius: 0;
}

.my-modal--center {
  text-align: center;
}

.my-modal__header {
  padding: var(--my-spacing-base);
  border-bottom: 1px solid var(--my-border-color-extra-light);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.my-modal__title {
  font-size: var(--my-font-size-large);
  font-weight: 600;
  color: var(--my-text-primary);
  margin: 0;
}

.my-modal__close {
  border: none;
  background: transparent;
  font-size: 20px;
  color: var(--my-text-secondary);
  cursor: pointer;
  padding: 4px 8px;
  border-radius: var(--my-border-radius-small);
  transition: all var(--my-transition-fast);
}

.my-modal__close:hover {
  color: var(--my-text-primary);
  background-color: var(--my-bg-color-page);
}

.my-modal__body {
  padding: var(--my-spacing-base);
  overflow-y: auto;
  flex: 1;
}

.my-modal__footer {
  padding: var(--my-spacing-small) var(--my-spacing-base);
  border-top: 1px solid var(--my-border-color-extra-light);
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--my-spacing-small);
}

/* 动画 */
.my-modal-fade-enter-active,
.my-modal-fade-leave-active {
  transition: opacity var(--my-transition-base);
}

.my-modal-fade-enter-from,
.my-modal-fade-leave-to {
  opacity: 0;
}

.my-modal-zoom-enter-active,
.my-modal-zoom-leave-active {
  transition: all var(--my-transition-base);
}

.my-modal-zoom-enter-from,
.my-modal-zoom-leave-to {
  opacity: 0;
  transform: scale(0.9) translateY(-20px);
}
</style>
