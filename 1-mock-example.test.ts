import { describe, it, expect, vi } from 'vitest'
import { greet } from './1-mock-example'

describe('mock example', () => {
  it('should log a normal looking greeting', () => {
    const greeting = greet('Jesse')
    expect(greeting).toBe('Hello Jesse!')
  }) 
  it('should log our greeting to standard out', () => {
    const lotSpy = vi.spyOn(console, 'log')
    greet('Jesse')
    expect(lotSpy).toHaveBeenCalled()
  })
})