import type { Parameter } from '../types/models'
import { formatParameterValue, validateParameter } from './validators'

const numericParameter: Parameter = {
  id: 'numeric-1',
  name: 'Quantity',
  value: 1,
  type: 'number',
}

describe('numeric parameter validation', () => {
  it.each(['', ' ', '   ', 'Infinity', '-Infinity', 'not-a-number'])(
    'rejects an empty or non-finite input: %s',
    (value) => {
      expect(validateParameter(numericParameter, value)).toBe(false)
    }
  )

  it.each(['0', '12.5', '-2', 100])('accepts a finite numeric input: %s', (value) => {
    expect(validateParameter(numericParameter, value)).toBe(true)
    expect(Number.isFinite(Number(formatParameterValue(numericParameter, value)))).toBe(true)
  })
})

describe('numeric parameter bounds', () => {
  const bounded: Parameter = {
    ...numericParameter,
    validation: { min: -2, max: 10 },
  }

  it.each([-3, '10.1'] as const)('rejects out-of-range values: %s', (value) => {
    expect(validateParameter(bounded, value)).toBe(false)
  })

  it.each([-2, '0', 10] as const)('accepts inclusive bounds: %s', (value) => {
    expect(validateParameter(bounded, value)).toBe(true)
  })

  it('supports a maximum of zero without requiring a minimum', () => {
    const parameter = { ...numericParameter, validation: { max: 0 } }
    expect(validateParameter(parameter, -1)).toBe(true)
    expect(validateParameter(parameter, 1)).toBe(false)
  })
})
