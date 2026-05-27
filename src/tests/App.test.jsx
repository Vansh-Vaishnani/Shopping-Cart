import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import { vi, test, expect } from 'vitest'
import userEvent from '@testing-library/user-event'
import App from '../App'
import { CartProvider } from '../context/CartContext'
import { MemoryRouter } from 'react-router-dom'

global.fetch = vi.fn(() => Promise.resolve({ ok:true, json: () => Promise.resolve([
  { id: 1, title:'Test Product', price:9.99, image: 'https://via.placeholder.com/150' }
]) }))

test('adds product to cart and updates count', async () =>{
  render(
    <CartProvider>
      <MemoryRouter initialEntries={["/shop"]}>
        <App />
      </MemoryRouter>
    </CartProvider>
  )

  await waitFor(()=> expect(screen.getByText('Test Product')).toBeInTheDocument())
  const add = screen.getByText('Add To Cart')
  await userEvent.click(add)
  // navigate to cart (link specifically)
  const cartLink = screen.getByRole('link', { name: /Cart/ })
  await userEvent.click(cartLink)
  expect(screen.getByText(/Your Cart/)).toBeInTheDocument()
  expect(screen.getByText(/Test Product/)).toBeInTheDocument()
})
