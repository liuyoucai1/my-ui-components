# My UI Components

一套基于 Vue3 的轻量级 UI 组件库，灵感来自 Element Plus，提供简洁、美观、易用的组件。

## ✨ 特性

- 🎨 **主题定制** - 基于 CSS 变量的主题系统，支持明暗主题
- 📦 **开箱即用** - 提供常用基础组件，满足日常开发需求
- 🎯 **TypeScript** - 完整的 TypeScript 类型支持
- 🌳 **按需引入** - 支持 tree-shaking，按需加载组件
- 💪 **Vue 3** - 完美支持 Vue 3 Composition API

## 📦 安装

```bash
npm install my-ui-components
```

## 🚀 快速开始

### 全局注册

```typescript
import { createApp } from 'vue'
import App from './App.vue'
import MyUI from 'my-ui-components'
import 'my-ui-components/dist/style.css'

const app = createApp(App)
app.use(MyUI)
app.mount('#app')
```

### 按需引入

```typescript
import { createApp } from 'vue'
import App from './App.vue'
import { Button, Input, Card } from 'my-ui-components'
import 'my-ui-components/dist/style.css'

const app = createApp(App)
app.component(Button.name!, Button)
app.component(Input.name!, Input)
app.component(Card.name!, Card)
app.mount('#app')
```

## 📚 组件文档

### Button 按钮

基础的按钮组件，支持多种样式和状态。

#### 基础用法

```vue
<template>
  <my-button type="primary">主要按钮</my-button>
  <my-button type="success">成功按钮</my-button>
  <my-button type="warning">警告按钮</my-button>
  <my-button type="danger">危险按钮</my-button>
  <my-button type="info">信息按钮</my-button>
</template>
```

#### Attributes

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
|------|------|------|--------|--------|
| type | 类型 | string | primary/success/warning/danger/info/default | default |
| size | 尺寸 | string | large/default/small | default |
| plain | 是否朴素按钮 | boolean | — | false |
| round | 是否圆角按钮 | boolean | — | false |
| circle | 是否圆形按钮 | boolean | — | false |
| disabled | 是否禁用 | boolean | — | false |
| loading | 是否加载中 | boolean | — | false |
| native-type | 原生 type 属性 | string | button/submit/reset | button |

#### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| click | 点击时触发 | (event: MouseEvent) |

---

### Input 输入框

基础的表单输入组件。

#### 基础用法

```vue
<template>
  <my-input v-model="value" placeholder="请输入内容"></my-input>
</template>

<script setup>
import { ref } from 'vue'
const value = ref('')
</script>
```

#### Attributes

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
|------|------|------|--------|--------|
| modelValue | 绑定值 | string/number | — | '' |
| type | 类型 | string | text/password/email/number/tel/url | text |
| placeholder | 输入框占位文本 | string | — | '' |
| disabled | 是否禁用 | boolean | — | false |
| readonly | 是否只读 | boolean | — | false |
| clearable | 是否可清空 | boolean | — | false |
| showPassword | 是否显示切换密码图标 | boolean | — | false |
| maxlength | 最大输入长度 | number | — | — |
| minlength | 最小输入长度 | number | — | — |
| showWordLimit | 是否显示字数统计 | boolean | — | false |
| size | 输入框尺寸 | string | large/default/small | default |

#### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 输入框值变化时触发 | (value: string/number) |
| focus | 输入框获得焦点时触发 | (event: FocusEvent) |
| blur | 输入框失去焦点时触发 | (event: FocusEvent) |
| change | 输入框值改变时触发 | (value: string/number) |
| clear | 点击清空按钮时触发 | — |

---

### Card 卡片

将信息聚合在卡片容器中。

#### 基础用法

```vue
<template>
  <my-card header="卡片标题">
    <p>卡片内容</p>
  </my-card>
</template>
```

#### Attributes

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
|------|------|------|--------|--------|
| header | 卡片标题 | string | — | '' |
| shadow | 阴影显示时机 | string | always/hover/never | hover |
| body-style | 卡片的 body 的自定义样式 | string | — | '' |

#### Slots

| 插槽名 | 说明 |
|--------|------|
| — | 卡片的内容 |
| header | 卡片标题的内容（会覆盖 `header` 属性） |

---

### Modal 对话框

模态对话框，用于显示重要信息或需要用户操作的内容。

#### 基础用法

```vue
<template>
  <my-button type="primary" @click="visible = true">打开对话框</my-button>
  
  <my-modal v-model="visible" title="对话框标题">
    <p>这是对话框的内容</p>
    <template #footer>
      <my-button @click="visible = false">取消</my-button>
      <my-button type="primary" @click="handleConfirm">确定</my-button>
    </template>
  </my-modal>
</template>

<script setup>
import { ref } from 'vue'
const visible = ref(false)
const handleConfirm = () => {
  // 确认逻辑
  visible.value = false
}
</script>
```

#### Attributes

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
|------|------|------|--------|--------|
| modelValue | 是否显示对话框 | boolean | — | false |
| title | 对话框标题 | string | — | '' |
| width | 对话框宽度 | string/number | — | '50%' |
| fullscreen | 是否全屏 | boolean | — | false |
| show-close | 是否显示关闭按钮 | boolean | — | true |
| close-on-click-modal | 点击遮罩层是否关闭 | boolean | — | true |
| close-on-press-escape | 按 ESC 是否关闭 | boolean | — | true |
| lock-scroll | 是否锁定滚动 | boolean | — | true |
| center | 是否居中对齐 | boolean | — | false |

#### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 对话框显示状态改变时触发 | (value: boolean) |
| open | 对话框打开时触发 | — |
| close | 对话框关闭时触发 | — |

#### Slots

| 插槽名 | 说明 |
|--------|------|
| — | 对话框的内容 |
| footer | 对话框的底部内容（通常是按钮） |

---

### Select 选择器

下拉选择器，支持单选和多选。

#### 基础用法

```vue
<template>
  <my-select v-model="value" :options="options" placeholder="请选择"></my-select>
</template>

<script setup>
import { ref } from 'vue'

const value = ref('')
const options = ref([
  { label: '选项1', value: '1' },
  { label: '选项2', value: '2' },
  { label: '选项3', value: '3' }
])
</script>
```

#### Attributes

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
|------|------|------|--------|--------|
| modelValue | 绑定值 | string/number/array | — | — |
| options | 选项数据 | array | — | [] |
| placeholder | 占位文本 | string | — | '请选择' |
| disabled | 是否禁用 | boolean | — | false |
| clearable | 是否可清空 | boolean | — | false |
| multiple | 是否多选 | boolean | — | false |
| size | 选择器尺寸 | string | large/default/small | default |
| filterable | 是否可搜索 | boolean | — | false |

#### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 选中值改变时触发 | (value: string/number/array) |
| change | 选中值改变时触发 | (value: string/number/array) |

## 🎨 主题定制

组件库使用 CSS 变量实现主题定制，你可以通过覆盖这些变量来自定义主题：

```css
:root {
  --my-primary: #your-primary-color;
  --my-success: #your-success-color;
  --my-warning: #your-warning-color;
  --my-danger: #your-danger-color;
  /* ... 更多变量请参考源码 */
}
```

## 📝 许可证

[MIT](LICENSE)
