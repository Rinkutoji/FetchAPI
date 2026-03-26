import axios from 'axios'
import React, { useState, useEffect } from 'react'

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: #0a0a0a;
    font-family: 'DM Sans', sans-serif;
  }

  .shop-root {
    min-height: 100vh;
    background: #0d0d0d;
    padding: 48px 32px;
  }

  .shop-header {
    text-align: center;
    margin-bottom: 56px;
  }

  .shop-eyebrow {
    font-family: 'DM Sans', sans-serif;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    color: #c9a96e;
    margin-bottom: 12px;
  }

  .shop-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2rem, 5vw, 3.5rem);
    font-weight: 700;
    color: #f0ece4;
    line-height: 1.1;
  }

  .shop-title em {
    font-style: italic;
    color: #c9a96e;
  }

  .shop-divider {
    width: 60px;
    height: 1px;
    background: linear-gradient(90deg, transparent, #c9a96e, transparent);
    margin: 20px auto 0;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 28px;
    max-width: 1200px;
    margin: 0 auto;
  }

  /* ── SKELETON ── */
  .skeleton-card {
    background: #161616;
    border-radius: 2px;
    overflow: hidden;
    border: 1px solid #1e1e1e;
  }

  .skeleton-img {
    height: 280px;
    background: #1a1a1a;
    position: relative;
    overflow: hidden;
  }

  .skeleton-body {
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .skeleton-line {
    border-radius: 2px;
    background: #1e1e1e;
    position: relative;
    overflow: hidden;
  }

  .skeleton-line::after,
  .skeleton-img::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, transparent 0%, rgba(201,169,110,0.06) 50%, transparent 100%);
    animation: shimmer 1.8s infinite;
  }

  @keyframes shimmer {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
  }

  /* ── PRODUCT CARD ── */
  .card {
    background: #111;
    border: 1px solid #1e1e1e;
    border-radius: 2px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    cursor: pointer;
    transition: border-color 0.4s ease, transform 0.4s ease;
    animation: fadeUp 0.5s ease both;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .card:hover {
    border-color: #c9a96e;
    transform: translateY(-4px);
  }

  .card-img-wrap {
    position: relative;
    height: 280px;
    background: #f7f4ef;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .card-img-wrap img {
    height: 100%;
    width: 100%;
    object-fit: contain;
    padding: 24px;
    transition: transform 0.5s ease;
  }

  .card:hover .card-img-wrap img {
    transform: scale(1.06);
  }

  .card-badge {
    position: absolute;
    top: 14px;
    left: 14px;
    background: #0d0d0d;
    color: #c9a96e;
    font-size: 9px;
    font-weight: 500;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    padding: 4px 10px;
    border: 1px solid #c9a96e33;
  }

  .card-body {
    padding: 20px 22px 22px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex: 1;
  }

  .card-category {
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: #555;
  }

  .card-title {
    font-family: 'Playfair Display', serif;
    font-size: 15px;
    font-weight: 400;
    color: #d4cfc6;
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 14px;
    padding-top: 14px;
    border-top: 1px solid #1e1e1e;
  }

  .card-price {
    font-family: 'Playfair Display', serif;
    font-size: 22px;
    font-weight: 700;
    color: #f0ece4;
  }

  .card-price span {
    font-size: 13px;
    font-weight: 400;
    color: #555;
    margin-right: 2px;
  }

  .card-btn {
    background: transparent;
    border: 1px solid #c9a96e;
    color: #c9a96e;
    font-family: 'DM Sans', sans-serif;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    padding: 8px 16px;
    cursor: pointer;
    transition: background 0.25s ease, color 0.25s ease;
  }

  .card-btn:hover {
    background: #c9a96e;
    color: #0d0d0d;
  }

  .error-msg {
    text-align: center;
    color: #e07070;
    padding: 60px 0;
    font-family: 'DM Sans', sans-serif;
    letter-spacing: 0.05em;
  }
`

const categoryLabel = (cat) =>
  cat ? cat.replace(/[''']/g, '').split(' ').slice(0, 2).join(' ') : 'Product'

export default function Heading_loading() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('https://fakestoreapi.com/products')
        setData(res.data)
      } catch (err) {
        setError(err.message)
      } finally {
        setTimeout(() => setLoading(false), 1000)
      }
    }
    fetchData()
  }, [])

  return (
    <>
      <style>{styles}</style>
      <div className="shop-root">
        <header className="shop-header">
          <p className="shop-eyebrow">Curated Collection</p>
          <h1 className="shop-title">The <em>Edit</em></h1>
          <div className="shop-divider" />
        </header>

        {error && <p className="error-msg">Error: {error}</p>}

        <div className="grid">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="skeleton-card">
                  <div className="skeleton-img" />
                  <div className="skeleton-body">
                    <div className="skeleton-line" style={{ height: 10, width: '40%' }} />
                    <div className="skeleton-line" style={{ height: 14, width: '90%' }} />
                    <div className="skeleton-line" style={{ height: 14, width: '70%' }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, paddingTop: 14, borderTop: '1px solid #1e1e1e' }}>
                      <div className="skeleton-line" style={{ height: 22, width: '30%' }} />
                      <div className="skeleton-line" style={{ height: 30, width: '35%' }} />
                    </div>
                  </div>
                </div>
              ))
            : data.map((product, i) => (
                <div
                  key={product.id}
                  className="card"
                  style={{ animationDelay: `${(i % 6) * 60}ms` }}
                >
                  <div className="card-img-wrap">
                    <span className="card-badge">New</span>
                    <img src={product.image} alt={product.title} />
                  </div>
                  <div className="card-body">
                    <p className="card-category">{categoryLabel(product.category)}</p>
                    <h2 className="card-title">{product.title}</h2>
                    <div className="card-footer">
                      <p className="card-price">
                        <span>$</span>{product.price.toFixed(2)}
                      </p>
                      <button className="card-btn">Add to Cart</button>
                    </div>
                  </div>
                </div>
               ))}
        </div>
      </div>
    </>
  )
}