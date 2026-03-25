import React from 'react';
import '../styles/About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <div className="about-hero">
        <h1>About Burger Deluxe</h1>
        <p>Crafting the perfect burger experience since 2025</p>
      </div>

      {/* Story Section */}
      <div className="about-container">
        <section className="about-section story-section">
          <div className="section-content">
            <h2>🍔 Our Story</h2>
            <p>
              Founded in 2025, Burger Deluxe started with a simple mission: to serve the most delicious, 
              high-quality burgers made from premium ingredients. What began as a small passion project 
              has grown into a beloved destination for burger enthusiasts.
            </p>
            <p>
              Every burger we create is a testament to our commitment to excellence. From hand-selected 
              premium beef to freshly baked artisan buns, we never compromise on quality. Our secret? 
              Love, dedication, and a sprinkle of culinary magic in every bite!
            </p>
          </div>
          <div className="section-image">
            <div className="image-placeholder">
              <span className="emoji-large">🍔</span>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="about-section mission-section">
          <div className="section-image">
            <div className="image-placeholder">
              <span className="emoji-large">🎯</span>
            </div>
          </div>
          <div className="section-content">
            <h2>🎯 Our Mission</h2>
            <p>
              To revolutionize the burger experience by combining traditional cooking methods with 
              innovative flavors and the freshest local ingredients. We believe every meal should be 
              memorable, satisfying, and made with heart.
            </p>
            <div className="mission-points">
              <div className="mission-point">
                <i className="fas fa-check-circle"></i>
                <span>100% Fresh, Never Frozen Ingredients</span>
              </div>
              <div className="mission-point">
                <i className="fas fa-check-circle"></i>
                <span>Sustainable & Locally Sourced</span>
              </div>
              <div className="mission-point">
                <i className="fas fa-check-circle"></i>
                <span>Handcrafted with Love & Passion</span>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="values-section">
          <h2>✨ Our Core Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">
                <i className="fas fa-heart"></i>
              </div>
              <h3>Quality First</h3>
              <p>Premium ingredients, expertly prepared. We never cut corners when it comes to taste.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <i className="fas fa-leaf"></i>
              </div>
              <h3>Sustainability</h3>
              <p>Committed to eco-friendly practices and supporting local farmers and suppliers.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <i className="fas fa-users"></i>
              </div>
              <h3>Community</h3>
              <p>Building connections one burger at a time. You're not just a customer, you're family.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <i className="fas fa-lightbulb"></i>
              </div>
              <h3>Innovation</h3>
              <p>Constantly creating new flavors and experiences while honoring classic traditions.</p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="team-section">
          <h2>👨‍🍳 Meet Our Team</h2>
          <p className="team-intro">
            Behind every great burger is an even greater team. Our passionate chefs and staff 
            work tirelessly to bring you the best dining experience.
          </p>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-avatar">
                <span className="emoji-avatar">👨‍🍳</span>
              </div>
              <h3>Chef Michael</h3>
              <p className="member-role">Head Chef</p>
              <p className="member-bio">15+ years crafting culinary masterpieces</p>
            </div>
            <div className="team-member">
              <div className="member-avatar">
                <span className="emoji-avatar">👩‍💼</span>
              </div>
              <h3>Sarah Johnson</h3>
              <p className="member-role">Restaurant Manager</p>
              <p className="member-bio">Ensuring every visit is exceptional</p>
            </div>
            <div className="team-member">
              <div className="member-avatar">
                <span className="emoji-avatar">👨‍🍳</span>
              </div>
              <h3>David Lee</h3>
              <p className="member-role">Sous Chef</p>
              <p className="member-bio">Innovation meets tradition</p>
            </div>
            <div className="team-member">
              <div className="member-avatar">
                <span className="emoji-avatar">👩‍🍳</span>
              </div>
              <h3>Emma Wilson</h3>
              <p className="member-role">Pastry Chef</p>
              <p className="member-bio">Sweet endings to every meal</p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <h2>Ready to Experience the Difference?</h2>
          <p>Join thousands of satisfied customers who've made Burger Deluxe their go-to destination.</p>
          <div className="cta-buttons">
            <a href="/products" className="btn btn-primary">Explore Menu</a>
            <a href="/contact" className="btn btn-secondary">Contact Us</a>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
