import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { productsAPI, categoriesAPI } from '../services/api';
import '../styles/Home.css';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          productsAPI.getAll(),
          categoriesAPI.getAll()
        ]);
        const productsData = productsRes.data.data || productsRes.data;
        let categoriesData = categoriesRes.data.data || categoriesRes.data;
        
        // Add AI-generated images to categories if they don't have them
        if (Array.isArray(categoriesData)) {
          const categoryImages = {
            'Burgers': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop&q=80',
            'Sides': 'https://images.unsplash.com/photo-1584621694145-e0193d1e6d77?w=400&h=300&fit=crop&q=80',
            'Drinks': 'https://images.unsplash.com/photo-1505252585461-04db1267ae5b?w=400&h=300&fit=crop&q=80',
            'Desserts': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop&q=80'
          };
          
          categoriesData = categoriesData.map(cat => ({
            ...cat,
            image_url: cat.image_url || categoryImages[cat.name] || 'https://via.placeholder.com/400x300'
          }));
        }
        
        setFeaturedProducts(Array.isArray(productsData) ? productsData.slice(0, 4) : []);
        setCategories(categoriesData);
      } catch (error) {
        console.error('Error fetching data:', error);
        setFeaturedProducts([]);
        setCategories([]);
      }
      setLoading(false);
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="loading-container"><div className="spinner"></div></div>;
  }

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to BurgerShop</h1>
          <p className="hero-subtitle">Delicious burgers, sides, drinks, and desserts delivered to your door!</p>
          <Link to="/products" className="btn-hero">Order Now</Link>
        </div>
        <div className="hero-image">
          <img 
            src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80" 
            alt="Delicious burger"
            loading="lazy"
          />
          <div className="image-overlay"></div>
        </div>
      </section>

      <section className="categories-section">
        <h2 className="section-title">Browse by Category</h2>
        <div className="categories-grid">
          {categories.map((category) => (
            <Link 
              key={category.id} 
              to={`/products?category=${category.slug}`}
              className="category-card"
            >
              <img 
                src={category.image_url || 'https://via.placeholder.com/300x200'} 
                alt={category.name}
              />
              <h3>{category.name}</h3>
              <p>{category.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="featured-section">
        <h2 className="section-title">Featured Products</h2>
        <div className="products-grid">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="view-all-container">
          <Link to="/products" className="btn-view-all">View All Products</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
