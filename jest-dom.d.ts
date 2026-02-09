// jest-dom.d.ts
import '@testing-library/jest-dom'

declare global {
  namespace jest {
    interface Matchers<R> {
      toBeInTheDocument(): R
      toHaveClass(...classNames: string[]): R
      toBeVisible(): R
      toBeEmpty(): R
      toBeDisabled(): R
      toBeEnabled(): R
      toHaveAttribute(attr: string, value?: string | RegExp): R
      toHaveTextContent(text: string | RegExp): R
      toHaveValue(value?: string | string[] | number | null): R
    }
  }
}