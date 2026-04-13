export type InputSize = 'large' | 'default' | 'small'
export type InputType = 'text' | 'password' | 'email' | 'number' | 'tel' | 'url'

export interface InputProps {
  modelValue?: string | number
  type?: InputType
  placeholder?: string
  disabled?: boolean
  readonly?: boolean
  clearable?: boolean
  showPassword?: boolean
  maxlength?: number
  minlength?: number
  showWordLimit?: boolean
  size?: InputSize
  prefixIcon?: string
  suffixIcon?: string
}
