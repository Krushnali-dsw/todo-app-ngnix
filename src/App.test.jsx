import React from 'react'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import userEvent from '@testing-library/user-event'
import App from './App'

test('can add a todo', async () => {
  render(<App />)
  const input = screen.getByLabelText('todo-input')
  await userEvent.type(input, 'Buy milk')
  await userEvent.click(screen.getByRole('button', { name: /add/i }))
  expect(screen.getByText('Buy milk')).toBeInTheDocument()
})
