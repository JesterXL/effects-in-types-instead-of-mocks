import { describe, it, expect } from 'vitest'
import { greet } from './2-effect-example'

describe('effect example', () => {
  it('should log a normal looking greeting', () => {
    const [greeting] = greet('Jesse')
    expect(greeting).toBe('Hello Jesse!')
  }) 
  it('should log our greeting to standard out', () => {
    const [, logMessage ] = greet('Jesse')
    expect(logMessage).toBe('Hello Jesse!')
  })
})