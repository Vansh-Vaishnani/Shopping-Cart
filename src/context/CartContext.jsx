import React, { createContext, useContext, useReducer } from 'react'
import PropTypes from 'prop-types'

const CartStateContext = createContext()
const CartDispatchContext = createContext()

function cartReducer(state, action){
  switch(action.type){
    case 'ADD_ITEM':{
      const { item, qty } = action.payload
      const existing = state.find(i=>i.id===item.id)
      if(existing){
        return state.map(i=> i.id===item.id ? {...i, qty: i.qty + qty} : i)
      }
      return [...state, {...item, qty}]
    }
    case 'UPDATE_QTY':{
      const { id, qty } = action.payload
      if(qty <= 0) return state.filter(i=>i.id!==id)
      return state.map(i=> i.id===id ? {...i, qty} : i)
    }
    case 'REMOVE':{
      return state.filter(i=>i.id!==action.payload.id)
    }
    case 'CLEAR': return []
    default: return state
  }
}

export function CartProvider({ children }){
  const [state, dispatch] = useReducer(cartReducer, [])
  return (
    <CartDispatchContext.Provider value={dispatch}>
      <CartStateContext.Provider value={state}>
        {children}
      </CartStateContext.Provider>
    </CartDispatchContext.Provider>
  )
}

CartProvider.propTypes = { children: PropTypes.node }

export function useCart(){
  return useContext(CartStateContext)
}

export function useCartDispatch(){
  return useContext(CartDispatchContext)
}
