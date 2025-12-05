import React, { useState, useEffect } from 'react';
// import {
//   FaBars, FaTimes, FaRocket, FaMobileAlt, FaCog,
//   FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn,
//   FaMapMarkerAlt, FaPhoneAlt, FaEnvelope
// } from 'react-icons/fa';



    function App() {
      const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
      const [scrolled, setScrolled] = useState(false);
      const [activeTestimonial, setActiveTestimonial] = useState(0);

      const testimonials = [
        {
          text: "Luxico has completely transformed our online presence. The platform is incredibly easy to use and the results speak for themselves. Our traffic has increased by 300% since we switched!",
          author: "Sarah Johnson",
          role: "CEO, TechSolutions",
          image: "https://randomuser.me/api/portraits/women/32.jpg"
        },
        {
          text: "I've tried many website builders before, but none come close to Luxico. The level of customization and the quality of templates is unmatched. Highly recommended!",
          author: "Michael Chen",
          role: "Founder, DesignStudio",
          image: "https://randomuser.me/api/portraits/men/45.jpg"
        },
        {
          text: "The customer support team at Luxico is phenomenal. They helped us migrate our entire site seamlessly and were available 24/7 to answer our questions.",
          author: "Emma Rodriguez",
          role: "Marketing Director, GlobalCorp",
          image: "https://randomuser.me/api/portraits/women/68.jpg"
        }
      ];

      useEffect(() => {
        const handleScroll = () => {
          if (window.scrollY > 100) {
            setScrolled(true);
          } else {
            setScrolled(false);
          }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
      }, []);

      useEffect(() => {
        const interval = setInterval(() => {
          setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(interval);
      }, [testimonials.length]);

      const handleTestimonialChange = (index) => {
        setActiveTestimonial(index);
      };

      const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
          window.scrollTo({
            top: element.offsetTop - 80,
            behavior: 'smooth'
          });
        }
        setMobileMenuOpen(false);
      };

      return (
        <div className="App">
          {/* Header */}
          <header className={`header ${scrolled ? 'scrolled' : ''}`}>
            <div className="container header-container">
              <a href="#" className="logo">Luxico</a>
              <nav className={`navbar ${mobileMenuOpen ? 'active' : ''}`}>
                <ul>
                  <li><a href="#home" onClick={() => scrollToSection('home')}>Home</a></li>
                  <li><a href="#features" onClick={() => scrollToSection('features')}>Features</a></li>
                  <li><a href="#testimonials" onClick={() => scrollToSection('testimonials')}>Testimonials</a></li>
                  <li><a href="#contact" onClick={() => scrollToSection('contact')}>Contact</a></li>
                  <li><a href="#" className="btn btn-outline">Sign Up</a></li>
                </ul>
              </nav>
              <div
                className="mobile-menu"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <FaTimes /> : <FaBars />}
              </div>
            </div>
          </header>

          {/* Hero Section */}
          <section className="hero" id="home">
            <div className="container">
              <div className="hero-content">
                <h1>Build Your Dream Website With Ease</h1>
                <p>Luxico is the perfect solution for your online presence. Beautiful designs, powerful features, and easy customization.</p>
                <div className="hero-btns">
                  <a href="#" className="btn btn-primary">Get Started</a>
                  <a href="#" className="btn btn-outline">Learn More</a>
                </div>
              </div>
              <div className="hero-image">
                <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" alt="Hero" />
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section className="section" id="features">
            <div className="container">
              <div className="section-title">
                <h2>Amazing Features</h2>
                <p>Discover the powerful features that make Luxico stand out from the competition</p>
              </div>
              <div className="features-grid">
                <div className="feature-card">
                  <div className="feature-icon">
                    <FaRocket />
                  </div>
                  <h3>Lightning Fast</h3>
                  <p>Optimized for speed and performance to ensure your site loads in milliseconds.</p>
                </div>
                <div className="feature-card">
                  <div className="feature-icon">
                    <FaMobileAlt />
                  </div>
                  <h3>Responsive Design</h3>
                  <p>Looks perfect on all devices from desktop to mobile phones.</p>
                </div>
                <div className="feature-card">
                  <div className="feature-icon">
                    <FaCog />
                  </div>
                  <h3>Easy Customization</h3>
                  <p>Change colors, fonts and layouts with our intuitive interface.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Testimonials Section */}
          <section className="section testimonials" id="testimonials">
            <div className="container">
              <div className="section-title">
                <h2>What Our Clients Say</h2>
                <p>Hear from our satisfied customers around the world</p>
              </div>
              <div className="testimonials-slider">
                {testimonials.map((testimonial, index) => (
                  <div
                    key={index}
                    className={`testimonial ${index === activeTestimonial ? 'active' : ''}`}
                  >
                    <p className="testimonial-text">"{testimonial.text}"</p>
                    <div className="testimonial-author">
                      <div className="author-img">
                        <img src={testimonial.image} alt={testimonial.author} />
                      </div>
                      <div className="author-info">
                        <h4>{testimonial.author}</h4>
                        <p>{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="slider-controls">
                  {testimonials.map((_, index) => (
                    <div
                      key={index}
                      className={`slider-dot ${index === activeTestimonial ? 'active' : ''}`}
                      onClick={() => handleTestimonialChange(index)}
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="section cta" id="cta">
            <div className="container">
              <h2>Ready to Transform Your Online Presence?</h2>
              <p>Join thousands of satisfied customers who have already made the switch to Luxico.</p>
              <a href="#" className="btn">Get Started Today</a>
            </div>
          </section>

          {/* Footer */}
          <footer id="contact">
            <div className="container">
              <div className="footer-grid">
                <div className="footer-col footer-about">
                  <h3>Luxico</h3>
                  <p>Building beautiful, high-performance websites for businesses of all sizes since 2015.</p>
                  <div className="social-links">
                    <a href="#"><FaFacebookF /></a>
                    <a href="#"><FaTwitter /></a>
                    <a href="#"><FaInstagram /></a>
                    <a href="#"><FaLinkedinIn /></a>
                  </div>
                </div>
                <div className="footer-col footer-links">
                  <h3>Quick Links</h3>
                  <ul>
                    <li><a href="#home" onClick={() => scrollToSection('home')}>Home</a></li>
                    <li><a href="#features" onClick={() => scrollToSection('features')}>Features</a></li>
                    <li><a href="#testimonials" onClick={() => scrollToSection('testimonials')}>Testimonials</a></li>
                    <li><a href="#contact" onClick={() => scrollToSection('contact')}>Contact</a></li>
                    <li><a href="#">Pricing</a></li>
                  </ul>
                </div>
                <div className="footer-col footer-contact">
                  <h3>Contact Us</h3>
                  <p><FaMapMarkerAlt /> 123 Business Ave, Suite 500, San Francisco, CA 94107</p>
                  <p><FaPhoneAlt /> +1 (555) 123-4567</p>
                  <p><FaEnvelope /> info@luxico.com</p>
                </div>
              </div>
              <div className="footer-bottom">
                <p>&copy; 2023 Luxico. All Rights Reserved. | <a href="#">Privacy Policy</a> | <a href="#">Terms of Service</a></p>
              </div>
            </div>
          </footer>
        </div>
        
      );
    }




export default App