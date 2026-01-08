export interface Project {
  id: string;
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  topics: string[];
  thumbnail: string;
  html: string;
  css: string;
}

export const projects: Project[] = [
  {
    id: "profile-card",
    title: "Profile Card",
    description: "A sleek user profile card with avatar, name, bio, and social stats.",
    difficulty: "Beginner",
    topics: ["Flexbox", "Border Radius", "Box Shadow"],
    thumbnail: "👤",
    html: `<div class="profile-card">
  <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop" alt="User" class="avatar">
  <h2>John Doe</h2>
  <p class="title">Web Developer</p>
  <p class="bio">Passionate about creating beautiful user experiences with HTML & CSS.</p>
  <div class="stats">
    <div class="stat">
      <span class="number">120</span>
      <span class="label">Posts</span>
    </div>
    <div class="stat">
      <span class="number">5.2K</span>
      <span class="label">Followers</span>
    </div>
    <div class="stat">
      <span class="number">890</span>
      <span class="label">Following</span>
    </div>
  </div>
  <button class="follow-btn">Follow</button>
</div>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  font-family: 'Segoe UI', sans-serif;
}

.profile-card {
  background: white;
  border-radius: 20px;
  padding: 30px;
  text-align: center;
  box-shadow: 0 20px 60px rgba(0,0,0,0.2);
  max-width: 320px;
}

.avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #667eea;
}

h2 {
  margin-top: 15px;
  color: #333;
}

.title {
  color: #667eea;
  font-size: 14px;
  margin-top: 5px;
}

.bio {
  color: #666;
  font-size: 14px;
  margin: 15px 0;
  line-height: 1.5;
}

.stats {
  display: flex;
  justify-content: space-around;
  border-top: 1px solid #eee;
  border-bottom: 1px solid #eee;
  padding: 15px 0;
  margin: 15px 0;
}

.stat {
  display: flex;
  flex-direction: column;
}

.number {
  font-weight: bold;
  color: #333;
}

.label {
  font-size: 12px;
  color: #999;
}

.follow-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 12px 40px;
  border-radius: 25px;
  font-size: 14px;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}

.follow-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(102, 126, 234, 0.4);
}`
  },
  {
    id: "pricing-table",
    title: "Pricing Table",
    description: "Modern pricing cards with hover effects and featured plan highlight.",
    difficulty: "Intermediate",
    topics: ["CSS Grid", "Transforms", "Gradients"],
    thumbnail: "💳",
    html: `<div class="pricing-container">
  <div class="pricing-card">
    <h3>Basic</h3>
    <div class="price"><span>$</span>9<span>/mo</span></div>
    <ul>
      <li>5 Projects</li>
      <li>10GB Storage</li>
      <li>Email Support</li>
    </ul>
    <button>Get Started</button>
  </div>
  
  <div class="pricing-card featured">
    <div class="badge">Popular</div>
    <h3>Pro</h3>
    <div class="price"><span>$</span>29<span>/mo</span></div>
    <ul>
      <li>Unlimited Projects</li>
      <li>100GB Storage</li>
      <li>Priority Support</li>
      <li>Advanced Analytics</li>
    </ul>
    <button>Get Started</button>
  </div>
  
  <div class="pricing-card">
    <h3>Enterprise</h3>
    <div class="price"><span>$</span>99<span>/mo</span></div>
    <ul>
      <li>Everything in Pro</li>
      <li>Unlimited Storage</li>
      <li>24/7 Phone Support</li>
      <li>Custom Integrations</li>
    </ul>
    <button>Contact Sales</button>
  </div>
</div>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f0f4f8;
  font-family: 'Segoe UI', sans-serif;
  padding: 20px;
}

.pricing-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  max-width: 900px;
}

.pricing-card {
  background: white;
  border-radius: 15px;
  padding: 30px;
  text-align: center;
  box-shadow: 0 10px 40px rgba(0,0,0,0.08);
  transition: transform 0.3s;
  position: relative;
}

.pricing-card:hover {
  transform: translateY(-10px);
}

.pricing-card.featured {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  transform: scale(1.05);
}

.pricing-card.featured:hover {
  transform: scale(1.05) translateY(-10px);
}

.badge {
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  background: #ffd700;
  color: #333;
  padding: 5px 20px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: bold;
}

h3 {
  font-size: 20px;
  margin-bottom: 20px;
}

.price {
  font-size: 48px;
  font-weight: bold;
  margin-bottom: 20px;
}

.price span {
  font-size: 18px;
  opacity: 0.7;
}

ul {
  list-style: none;
  margin-bottom: 30px;
}

li {
  padding: 10px 0;
  border-bottom: 1px solid rgba(0,0,0,0.1);
}

.featured li {
  border-color: rgba(255,255,255,0.2);
}

button {
  width: 100%;
  padding: 15px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s;
}

.pricing-card:not(.featured) button {
  background: #667eea;
  color: white;
}

.featured button {
  background: white;
  color: #667eea;
}

button:hover {
  opacity: 0.9;
  transform: scale(1.02);
}`
  },
  {
    id: "animated-button",
    title: "Animated Buttons",
    description: "Collection of creative button hover animations and effects.",
    difficulty: "Beginner",
    topics: ["Transitions", "Pseudo-elements", "Hover Effects"],
    thumbnail: "🔘",
    html: `<div class="button-container">
  <button class="btn btn-slide">
    <span>Slide Effect</span>
  </button>
  
  <button class="btn btn-glow">
    Glow Effect
  </button>
  
  <button class="btn btn-border">
    Border Effect
  </button>
  
  <button class="btn btn-fill">
    Fill Effect
  </button>
</div>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #1a1a2e;
  font-family: 'Segoe UI', sans-serif;
}

.button-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.btn {
  padding: 15px 40px;
  font-size: 16px;
  border: none;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  border-radius: 8px;
  transition: all 0.3s;
}

/* Slide Effect */
.btn-slide {
  background: transparent;
  color: #00d4ff;
  border: 2px solid #00d4ff;
}

.btn-slide span {
  position: relative;
  z-index: 1;
}

.btn-slide::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: #00d4ff;
  transition: left 0.3s;
}

.btn-slide:hover {
  color: #1a1a2e;
}

.btn-slide:hover::before {
  left: 0;
}

/* Glow Effect */
.btn-glow {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  box-shadow: 0 0 20px rgba(102, 126, 234, 0.4);
}

.btn-glow:hover {
  box-shadow: 0 0 40px rgba(102, 126, 234, 0.8);
  transform: scale(1.05);
}

/* Border Effect */
.btn-border {
  background: transparent;
  color: #ff6b6b;
  border: 2px solid #ff6b6b;
}

.btn-border:hover {
  background: #ff6b6b;
  color: white;
  box-shadow: 0 0 30px rgba(255, 107, 107, 0.5);
}

/* Fill Effect */
.btn-fill {
  background: transparent;
  color: #4ecdc4;
  border: 2px solid #4ecdc4;
}

.btn-fill::before {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 0;
  background: #4ecdc4;
  transition: height 0.3s;
  z-index: -1;
}

.btn-fill:hover {
  color: #1a1a2e;
}

.btn-fill:hover::before {
  height: 100%;
}`
  },
  {
    id: "navigation-bar",
    title: "Responsive Navbar",
    description: "A modern navigation bar with logo, links, and hamburger menu.",
    difficulty: "Intermediate",
    topics: ["Flexbox", "Media Queries", "CSS Variables"],
    thumbnail: "🧭",
    html: `<nav class="navbar">
  <div class="logo">Brand</div>
  <ul class="nav-links">
    <li><a href="#" class="active">Home</a></li>
    <li><a href="#">About</a></li>
    <li><a href="#">Services</a></li>
    <li><a href="#">Portfolio</a></li>
    <li><a href="#">Contact</a></li>
  </ul>
  <div class="hamburger">
    <span></span>
    <span></span>
    <span></span>
  </div>
</nav>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', sans-serif;
  background: #f5f5f5;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 50px;
  background: white;
  box-shadow: 0 2px 20px rgba(0,0,0,0.1);
}

.logo {
  font-size: 24px;
  font-weight: bold;
  color: #667eea;
}

.nav-links {
  display: flex;
  list-style: none;
  gap: 30px;
}

.nav-links a {
  text-decoration: none;
  color: #333;
  font-weight: 500;
  position: relative;
  padding: 5px 0;
  transition: color 0.3s;
}

.nav-links a::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: #667eea;
  transition: width 0.3s;
}

.nav-links a:hover,
.nav-links a.active {
  color: #667eea;
}

.nav-links a:hover::after,
.nav-links a.active::after {
  width: 100%;
}

.hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  cursor: pointer;
}

.hamburger span {
  width: 25px;
  height: 3px;
  background: #333;
  border-radius: 3px;
  transition: all 0.3s;
}

@media (max-width: 768px) {
  .nav-links {
    position: absolute;
    top: 70px;
    left: 0;
    right: 0;
    background: white;
    flex-direction: column;
    align-items: center;
    padding: 20px;
    gap: 15px;
    box-shadow: 0 10px 20px rgba(0,0,0,0.1);
  }
  
  .hamburger {
    display: flex;
  }
}`
  },
  {
    id: "testimonial-card",
    title: "Testimonial Card",
    description: "Customer testimonial card with quote, avatar, and rating stars.",
    difficulty: "Beginner",
    topics: ["Flexbox", "Typography", "Pseudo-elements"],
    thumbnail: "💬",
    html: `<div class="testimonial">
  <div class="quote-icon">"</div>
  <p class="quote">This product has completely transformed how I work. The attention to detail and user experience is outstanding. Highly recommended!</p>
  <div class="stars">★★★★★</div>
  <div class="author">
    <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop" alt="Sarah" class="avatar">
    <div class="author-info">
      <h4>Sarah Johnson</h4>
      <p>Marketing Director</p>
    </div>
  </div>
</div>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  font-family: 'Segoe UI', sans-serif;
  padding: 20px;
}

.testimonial {
  background: white;
  border-radius: 20px;
  padding: 40px;
  max-width: 400px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.15);
  position: relative;
}

.quote-icon {
  position: absolute;
  top: 20px;
  left: 30px;
  font-size: 80px;
  color: #667eea;
  opacity: 0.2;
  font-family: Georgia, serif;
  line-height: 1;
}

.quote {
  font-size: 16px;
  line-height: 1.8;
  color: #555;
  margin-bottom: 20px;
  position: relative;
  z-index: 1;
}

.stars {
  color: #ffc107;
  font-size: 20px;
  letter-spacing: 3px;
  margin-bottom: 20px;
}

.author {
  display: flex;
  align-items: center;
  gap: 15px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

.avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
}

.author-info h4 {
  color: #333;
  font-size: 16px;
}

.author-info p {
  color: #667eea;
  font-size: 14px;
}`
  },
  {
    id: "login-form",
    title: "Login Form",
    description: "Clean and modern login form with input styling and validation states.",
    difficulty: "Beginner",
    topics: ["Form Styling", "Input Focus", "Box Shadow"],
    thumbnail: "🔐",
    html: `<div class="login-container">
  <form class="login-form">
    <h2>Welcome Back</h2>
    <p class="subtitle">Sign in to your account</p>
    
    <div class="input-group">
      <input type="email" placeholder="Email" required>
      <span class="icon">📧</span>
    </div>
    
    <div class="input-group">
      <input type="password" placeholder="Password" required>
      <span class="icon">🔒</span>
    </div>
    
    <div class="options">
      <label><input type="checkbox"> Remember me</label>
      <a href="#">Forgot password?</a>
    </div>
    
    <button type="submit">Sign In</button>
    
    <p class="signup">Don't have an account? <a href="#">Sign up</a></p>
  </form>
</div>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  font-family: 'Segoe UI', sans-serif;
}

.login-container {
  background: white;
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
  width: 100%;
  max-width: 380px;
}

h2 {
  color: #333;
  text-align: center;
  margin-bottom: 5px;
}

.subtitle {
  color: #888;
  text-align: center;
  margin-bottom: 30px;
  font-size: 14px;
}

.input-group {
  position: relative;
  margin-bottom: 20px;
}

.input-group input {
  width: 100%;
  padding: 15px 20px;
  padding-left: 50px;
  border: 2px solid #eee;
  border-radius: 10px;
  font-size: 16px;
  transition: all 0.3s;
}

.input-group input:focus {
  border-color: #667eea;
  outline: none;
  box-shadow: 0 0 20px rgba(102, 126, 234, 0.2);
}

.icon {
  position: absolute;
  left: 18px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 18px;
}

.options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  font-size: 14px;
}

.options label {
  color: #666;
  cursor: pointer;
}

.options a {
  color: #667eea;
  text-decoration: none;
}

button {
  width: 100%;
  padding: 15px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 16px;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}

button:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
}

.signup {
  text-align: center;
  margin-top: 20px;
  color: #888;
  font-size: 14px;
}

.signup a {
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
}`
  },
  {
    id: "image-gallery",
    title: "Image Gallery",
    description: "Responsive masonry-style image gallery with hover zoom effect.",
    difficulty: "Intermediate",
    topics: ["CSS Grid", "Object Fit", "Hover Transforms"],
    thumbnail: "🖼️",
    html: `<div class="gallery">
  <div class="gallery-item tall">
    <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400" alt="Mountain">
    <div class="overlay">
      <h3>Mountains</h3>
    </div>
  </div>
  <div class="gallery-item">
    <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400" alt="Beach">
    <div class="overlay">
      <h3>Beach</h3>
    </div>
  </div>
  <div class="gallery-item">
    <img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400" alt="Lake">
    <div class="overlay">
      <h3>Lake</h3>
    </div>
  </div>
  <div class="gallery-item wide">
    <img src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600" alt="Forest">
    <div class="overlay">
      <h3>Forest</h3>
    </div>
  </div>
  <div class="gallery-item">
    <img src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400" alt="Nature">
    <div class="overlay">
      <h3>Nature</h3>
    </div>
  </div>
</div>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  background: #1a1a2e;
  font-family: 'Segoe UI', sans-serif;
  padding: 40px;
}

.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
  max-width: 900px;
  margin: 0 auto;
}

.gallery-item {
  position: relative;
  overflow: hidden;
  border-radius: 15px;
  cursor: pointer;
}

.gallery-item.tall {
  grid-row: span 2;
}

.gallery-item.wide {
  grid-column: span 2;
}

.gallery-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s;
}

.gallery-item:hover img {
  transform: scale(1.1);
}

.overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 50%);
  display: flex;
  align-items: flex-end;
  padding: 20px;
  opacity: 0;
  transition: opacity 0.3s;
}

.gallery-item:hover .overlay {
  opacity: 1;
}

.overlay h3 {
  color: white;
  font-size: 18px;
  transform: translateY(20px);
  transition: transform 0.3s;
}

.gallery-item:hover .overlay h3 {
  transform: translateY(0);
}`
  },
  {
    id: "feature-cards",
    title: "Feature Cards",
    description: "Animated feature cards with icons for product or service showcases.",
    difficulty: "Beginner",
    topics: ["Flexbox", "Transitions", "Icon Styling"],
    thumbnail: "✨",
    html: `<div class="features">
  <div class="feature-card">
    <div class="icon">🚀</div>
    <h3>Fast Performance</h3>
    <p>Lightning-fast load times with optimized code and assets.</p>
  </div>
  
  <div class="feature-card">
    <div class="icon">🎨</div>
    <h3>Beautiful Design</h3>
    <p>Stunning visuals crafted with attention to every detail.</p>
  </div>
  
  <div class="feature-card">
    <div class="icon">📱</div>
    <h3>Fully Responsive</h3>
    <p>Perfect experience on desktop, tablet, and mobile devices.</p>
  </div>
  
  <div class="feature-card">
    <div class="icon">🔒</div>
    <h3>Secure</h3>
    <p>Enterprise-grade security to protect your data.</p>
  </div>
</div>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0f0f1a;
  font-family: 'Segoe UI', sans-serif;
  padding: 40px;
}

.features {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 25px;
  max-width: 700px;
}

.feature-card {
  background: linear-gradient(145deg, #1a1a2e 0%, #16213e 100%);
  border-radius: 20px;
  padding: 35px;
  text-align: center;
  border: 1px solid rgba(255,255,255,0.1);
  transition: all 0.3s;
}

.feature-card:hover {
  transform: translateY(-10px);
  border-color: #667eea;
  box-shadow: 0 20px 40px rgba(102, 126, 234, 0.2);
}

.icon {
  font-size: 50px;
  margin-bottom: 20px;
  display: inline-block;
  transition: transform 0.3s;
}

.feature-card:hover .icon {
  transform: scale(1.2);
}

h3 {
  color: white;
  font-size: 20px;
  margin-bottom: 12px;
}

p {
  color: #8892b0;
  font-size: 14px;
  line-height: 1.6;
}`
  },
  {
    id: "footer-section",
    title: "Website Footer",
    description: "Complete footer with multiple columns, social links, and newsletter signup.",
    difficulty: "Intermediate",
    topics: ["CSS Grid", "Flexbox", "Responsive Layout"],
    thumbnail: "📋",
    html: `<footer class="footer">
  <div class="footer-content">
    <div class="footer-section">
      <h3>Brand</h3>
      <p>Building amazing digital experiences since 2020.</p>
      <div class="social-links">
        <a href="#">𝕏</a>
        <a href="#">📷</a>
        <a href="#">💼</a>
      </div>
    </div>
    
    <div class="footer-section">
      <h4>Quick Links</h4>
      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </div>
    
    <div class="footer-section">
      <h4>Resources</h4>
      <ul>
        <li><a href="#">Blog</a></li>
        <li><a href="#">Tutorials</a></li>
        <li><a href="#">FAQ</a></li>
        <li><a href="#">Support</a></li>
      </ul>
    </div>
    
    <div class="footer-section">
      <h4>Newsletter</h4>
      <p>Stay updated with our latest news.</p>
      <form class="newsletter">
        <input type="email" placeholder="Your email">
        <button type="submit">→</button>
      </form>
    </div>
  </div>
  
  <div class="footer-bottom">
    <p>© 2024 Brand. All rights reserved.</p>
  </div>
</footer>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', sans-serif;
  background: #f5f5f5;
}

.footer {
  background: #1a1a2e;
  color: white;
  padding: 60px 40px 20px;
}

.footer-content {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1.5fr;
  gap: 40px;
  max-width: 1200px;
  margin: 0 auto;
}

.footer-section h3 {
  font-size: 24px;
  color: #667eea;
  margin-bottom: 15px;
}

.footer-section h4 {
  font-size: 18px;
  margin-bottom: 20px;
}

.footer-section p {
  color: #8892b0;
  line-height: 1.6;
  margin-bottom: 20px;
}

.social-links {
  display: flex;
  gap: 15px;
}

.social-links a {
  width: 40px;
  height: 40px;
  background: rgba(255,255,255,0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  transition: all 0.3s;
}

.social-links a:hover {
  background: #667eea;
  transform: translateY(-3px);
}

.footer-section ul {
  list-style: none;
}

.footer-section ul li {
  margin-bottom: 12px;
}

.footer-section ul a {
  color: #8892b0;
  text-decoration: none;
  transition: color 0.3s;
}

.footer-section ul a:hover {
  color: #667eea;
}

.newsletter {
  display: flex;
  gap: 10px;
}

.newsletter input {
  flex: 1;
  padding: 12px 15px;
  border: none;
  border-radius: 8px;
  background: rgba(255,255,255,0.1);
  color: white;
}

.newsletter input::placeholder {
  color: #666;
}

.newsletter button {
  padding: 12px 20px;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.3s;
}

.newsletter button:hover {
  background: #5a6fd6;
}

.footer-bottom {
  text-align: center;
  padding-top: 40px;
  margin-top: 40px;
  border-top: 1px solid rgba(255,255,255,0.1);
  color: #666;
  font-size: 14px;
}`
  },
  {
    id: "loading-spinner",
    title: "Loading Animations",
    description: "Creative CSS-only loading spinners and animations.",
    difficulty: "Intermediate",
    topics: ["Keyframe Animations", "Transforms", "Pseudo-elements"],
    thumbnail: "⏳",
    html: `<div class="loaders">
  <div class="loader spinner"></div>
  <div class="loader dots">
    <span></span>
    <span></span>
    <span></span>
  </div>
  <div class="loader pulse"></div>
  <div class="loader bars">
    <span></span>
    <span></span>
    <span></span>
    <span></span>
  </div>
</div>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #1a1a2e;
  font-family: 'Segoe UI', sans-serif;
}

.loaders {
  display: flex;
  gap: 60px;
  align-items: center;
}

/* Spinner */
.spinner {
  width: 50px;
  height: 50px;
  border: 4px solid rgba(255,255,255,0.1);
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Dots */
.dots {
  display: flex;
  gap: 8px;
}

.dots span {
  width: 12px;
  height: 12px;
  background: #667eea;
  border-radius: 50%;
  animation: bounce 1.4s ease-in-out infinite both;
}

.dots span:nth-child(1) { animation-delay: -0.32s; }
.dots span:nth-child(2) { animation-delay: -0.16s; }

@keyframes bounce {
  0%, 80%, 100% { transform: scale(0); }
  40% { transform: scale(1); }
}

/* Pulse */
.pulse {
  width: 50px;
  height: 50px;
  background: #667eea;
  border-radius: 50%;
  animation: pulse 1.5s ease-in-out infinite;
}

@keyframes pulse {
  0% {
    transform: scale(0.8);
    opacity: 1;
  }
  50% {
    transform: scale(1.2);
    opacity: 0.5;
  }
  100% {
    transform: scale(0.8);
    opacity: 1;
  }
}

/* Bars */
.bars {
  display: flex;
  gap: 4px;
  align-items: center;
  height: 50px;
}

.bars span {
  width: 8px;
  height: 100%;
  background: #667eea;
  border-radius: 4px;
  animation: bars 1.2s ease-in-out infinite;
}

.bars span:nth-child(1) { animation-delay: 0s; }
.bars span:nth-child(2) { animation-delay: 0.1s; }
.bars span:nth-child(3) { animation-delay: 0.2s; }
.bars span:nth-child(4) { animation-delay: 0.3s; }

@keyframes bars {
  0%, 100% { transform: scaleY(0.5); }
  50% { transform: scaleY(1); }
}`
  }
];
