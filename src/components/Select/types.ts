export interface SelectOption {
  label: string
  value: string | number
  disabled?: boolean
}

export type SelectSize = 'large' | 'default' | 'small'

export interface SelectProps {
  modelValue?: string | number | any[]
  options?: SelectOption[]
  placeholder?: string
  disabled?: boolean
  clearable?: boolean
  multiple?: boolean
  size?: SelectSize
  filterable?: boolean
}
