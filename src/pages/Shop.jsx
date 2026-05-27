import React, { useEffect, useState } from 'react'
import { fetchProducts } from '../api/fetchProducts'
import ProductCard from '../components/ProductCard'

export default function Shop(){
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(()=>{
    let mounted = true
    fetchProducts().then(data=>{ if(mounted){ setProducts(data); setLoading(false)} }).catch(e=>{ setError(e); setLoading(false) })
    return ()=> mounted = false
  },[])

  if(loading) return <div className="container">Loading products…</div>
  if(error) return <div className="container">Failed to load products</div>

  return (
    <section className="container">
      <h2>Shop</h2>
      <div className="grid">
        {products.map(p=> <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  )
}
