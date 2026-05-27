import React from 'react'
import { NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar(){
  const cart = useCart() || []
  const total = cart.reduce((s,i)=>s + i.qty, 0)
  return (
    <header className="navbar">
      <div className="brand">
        <svg className="logo" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="white" d="M6 2l1.5 2h9L20 2h-14zm1 4v14a1 1 0 001 1h10a1 1 0 001-1V6H7z" />
        </svg>
        <div>
          <div className="title">MiniShop</div>
          <div className="subtitle">React Shopping — Odin</div>
        </div>
      </div>
      <nav className="navlinks">
        <NavLink to="/" className={({isActive})=> isActive? 'active' : ''}>Home</NavLink>
        <NavLink to="/shop" className={({isActive})=> isActive? 'active' : ''}>Shop</NavLink>
        <NavLink to="/cart" className={({isActive})=> isActive? 'active' : ''}>
          Cart {total>0 ? <span className="cart-badge">{total}</span> : ''}
        </NavLink>
      </nav>
    </header>
  )
}
