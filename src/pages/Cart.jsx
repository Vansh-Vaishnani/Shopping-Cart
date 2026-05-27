import React from 'react'
import { useCart, useCartDispatch } from '../context/CartContext'

export default function Cart(){
  const cart = useCart() || []
  const dispatch = useCartDispatch()

  function change(id, qty){
    dispatch({type:'UPDATE_QTY', payload:{id, qty}})
  }

  const totalAmount = cart.reduce((s,i)=> s + (i.price * i.qty), 0)

  if(cart.length===0) return <div className="container"><h2>Your cart is empty</h2></div>

  return (
    <section className="container">
      <h2>Your Cart</h2>
      <div className="cart-list">
        {cart.map(i=> (
          <div className="cart-item" key={i.id}>
            <img src={i.image} alt={i.title} />
            <div style={{flex:1}}>
              <div className="muted">{i.title}</div>
              <div className="muted">${i.price} × {i.qty} = ${(i.price * i.qty).toFixed(2)}</div>
            </div>
            <div style={{display:'flex',alignItems:'center',gap:8}}>
              <button className="ghost" onClick={()=>change(i.id, i.qty-1)} aria-label={`decrease ${i.title}`}>
                -
              </button>
              <div className="qty">{i.qty}</div>
              <button className="ghost" onClick={()=>change(i.id, i.qty+1)} aria-label={`increase ${i.title}`}>
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-total">
        <div>
          <div className="muted">Items: {cart.reduce((s,i)=>s+i.qty,0)}</div>
          <div className="muted">Billing Total</div>
        </div>
        <div className="amount">${totalAmount.toFixed(2)}</div>
      </div>
    </section>
  )
}
