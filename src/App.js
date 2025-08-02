// Updated version without Tailwind CSS
import React from "react";

const bottles = [
  {
    name: "Riva Pure Steel",
    description: "Premium stainless steel bottle with temperature control.",
    image: "/images/bottle1.jpg",
  },
  {
    name: "Riva Eco Glass",
    description: "Elegant glass bottle with bamboo lid, eco-friendly.",
    image: "/images/bottle2.jpg",
  },
  {
    name: "Riva Active Hydration",
    description: "BPA-free sports bottle, perfect for outdoor adventures.",
    image: "/images/bottle3.jpg",
  },
];

const reviews = [
  {
    name: "G Karthik Reddy",
    rating: 5,
    comment: "Absolutely love the Riva Pure Steel! Keeps my water cold all day.",
  },
  {
    name: "Koti Reddy",
    rating: 4,
    comment: "Great build and stylish look. Highly recommend!",
  },
];

export default function App() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', lineHeight: 1.6 }}>
      <header style={{ backgroundColor: '#ffffff', padding: '20px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h1 style={{ color: '#1E3A8A', fontSize: '28px' }}>Riva Bottles</h1>
        <nav style={{ marginTop: '10px' }}>
          <a href="#products" style={{ marginRight: '15px' }}>Products</a>
          <a href="#about" style={{ marginRight: '15px' }}>About</a>
          <a href="#reviews" style={{ marginRight: '15px' }}>Reviews</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section style={{ textAlign: 'center', padding: '60px 20px', background: '#f0f9ff' }}>
        <h2 style={{ fontSize: '32px', color: '#1E3A8A' }}>Premium Water Bottles for Every Lifestyle</h2>
        <p style={{ fontSize: '18px', color: '#4B5563' }}>Stay hydrated in style with Riva.</p>
      </section>

      <section id="products" style={{ padding: '40px 20px' }}>
        <h3 style={{ fontSize: '24px', marginBottom: '20px' }}>Our Bottles</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
          {bottles.map((bottle, index) => (
            <div key={index} style={{ flex: '1 1 30%', background: '#fff', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
              <img src={bottle.image} alt={bottle.name} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
              <div style={{ padding: '16px' }}>
                <h4 style={{ fontSize: '20px', marginBottom: '8px' }}>{bottle.name}</h4>
                <p style={{ color: '#4B5563' }}>{bottle.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="about" style={{ padding: '40px 20px', backgroundColor: '#ffffff' }}>
        <h3 style={{ fontSize: '24px', marginBottom: '16px' }}>About Riva</h3>
        <p style={{ maxWidth: '700px' }}>
          Riva is dedicated to crafting elegant, functional, and eco-conscious water bottles.
          Designed with the modern lifestyle in mind, our products merge performance and aesthetics seamlessly.
        </p>
      </section>

      <section id="reviews" style={{ padding: '40px 20px', backgroundColor: '#f0f9ff' }}>
        <h3 style={{ fontSize: '24px', marginBottom: '20px' }}>Customer Reviews</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {reviews.map((review, index) => (
            <div key={index} style={{ background: '#ffffff', padding: '20px', borderRadius: '10px', boxShadow: '0 1px 5px rgba(0,0,0,0.1)' }}>
              <div style={{ marginBottom: '10px', color: '#FBBF24' }}>{'★'.repeat(review.rating)}</div>
              <p style={{ fontStyle: 'italic' }}>"{review.comment}"</p>
              <p style={{ textAlign: 'right', marginTop: '8px', fontWeight: 'bold' }}>- {review.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" style={{ padding: '40px 20px', backgroundColor: '#ffffff' }}>
        <h3 style={{ fontSize: '24px', marginBottom: '16px' }}>Contact Us</h3>
        <p>Email us at <a href="mailto:info@rivabottles.com">tammavamsikrishnareddy4512@gmail.com</a></p>
      </section>

      <footer style={{ textAlign: 'center', padding: '16px', backgroundColor: '#f3f4f6', color: '#6B7280' }}>
        © 2025 Riva Bottles. All rights reserved.
      </footer>
    </div>
  );
}
