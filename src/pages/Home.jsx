import React from 'react'

export default function Home(){
  return (
    <section className="container">
      <div className="hero">
        <div>
          <h1>Welcome to the Mini Shop</h1>
          <p className="muted">A small demo shopping cart built to practice React concepts from the Odin Project.</p>
          <p className="muted">Use the Shop to add items to your cart and view them on the Cart page.</p>
        </div>
        <div style={{flex:1,textAlign:'center'}}>
          <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=60" alt="shop" style={{height:160,borderRadius:12}} />
        </div>
      </div>
    </section>
  )
}
