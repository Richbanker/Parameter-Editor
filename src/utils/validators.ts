import { Parameter } from '../types/models'

export const validateParameter = (param: Parameter, value: string | number): boolean => {
  if (param.type === 'number') {
    if (typeof value === 'string' && value.trim() === '') return false
    const numericValue = Number(value)
    if (!Number.isFinite(numericValue)) return false
    const { min, max } = param.validation ?? {}
    if (min !== undefined && numericValue < min) return false
    if (max !== undefined && numericValue > max) return false
    return true
  }
  return typeof value === 'string'
}

export const formatParameterValue = (param: Parameter, value: string | number): string | number => {
  if (param.type === 'number') {
    return Number(value)
  }
  return String(value)
} 