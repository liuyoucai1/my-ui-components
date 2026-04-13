import type { App, Plugin } from 'vue'
import { Button } from './components/Button'
import { Input } from './components/Input'
import { Card } from './components/Card'
import { Modal } from './components/Modal'
import { Select } from './components/Select'
import '../src/styles/index.css'

// 组件列表
const components = [
  Button,
  Input,
  Card,
  Modal,
  Select
]

// 安装函数
const install = (app: App) => {
  components.forEach(component => {
    app.component(component.name!, component)
  })
}

// 导出为插件
const MyUI: Plugin = {
  install
}

// 导出所有组件
export {
  Button,
  Input,
  Card,
  Modal,
  Select
}

// 导出类型
export type {
  ButtonProps,
  ButtonType,
  ButtonSize
} from './components/Button'

export type {
  InputProps,
  InputSize,
  InputType
} from './components/Input'

export type {
  CardProps
} from './components/Card'

export type {
  ModalProps
} from './components/Modal'

export type {
  SelectProps,
  SelectOption,
  SelectSize
} from './components/Select'

// 默认导出
export default MyUI
