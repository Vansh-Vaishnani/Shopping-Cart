import React, { useState } from 'react'
import PropTypes from 'prop-types'
import { useCartDispatch } from '../context/CartContext'

export default function ProductCard({ product }){
  const [qty, setQty] = useState(1)
  const dispatch = useCartDispatch()

  function add(){
    dispatch({type:'ADD_ITEM', payload:{item:product, qty: Number(qty)}})
    setQty(1)
  }

  return (
    <div className="card">
      <div className="product-img"><img src={product.image} alt={product.title} /></div>
      <h4 className="muted" title={product.title}>{product.title}</h4>
      <div style={{marginTop:'auto'}}>
        <div className="muted">${product.price}</div>
        <div className="controls">
          <button className="ghost" onClick={()=>setQty(q=>Math.max(1, Number(q)-1))} aria-label={`decrease ${product.title}`}>-</button>
          <input className="qty" value={qty} onChange={e=>setQty(e.target.value.replace(/[^0-9]/g,''))} />
          <button className="ghost" onClick={()=>setQty(q=>Number(q)+1)} aria-label={`increase ${product.title}`}>+</button>
        </div>
        <div style={{marginTop:8}}>
          <button className="btn" onClick={add} style={{width:'100%'}}>Add To Cart</button>
        </div>
      </div>
    </div>
  )
}

ProductCard.propTypes = { product: PropTypes.object.isRequired }
