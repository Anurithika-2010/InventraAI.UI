import Navbar from "../components/Navbar";
import "../styles/Home.css";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <section className="hero">

        <div className="hero-content">

          <h1>InventraAI</h1>

          <h2>AI Powered Inventory Loss Prevention System</h2>

          <p>
            Prevent inventory loss using Artificial Intelligence,
            real-time monitoring and smart recommendations.
          </p>

          <div className="hero-buttons">
            <Link to="/login">
              <button className="primary-btn">Get Started</button>
            </Link>

            <Link to="/about">
              <button className="secondary-btn">Learn More</button>
            </Link>
          </div>

        </div>

      </section>

      <section className="features">

  <h2>Why Choose InventraAI?</h2>

  <div className="feature-grid">

    <div className="feature-card">
      <h3>📊 Inventory Health Score</h3>
      <p>
        Monitor the overall health of your inventory in real time.
      </p>
    </div>

    <div className="feature-card">
      <h3>🤖 AI Recommendations</h3>
      <p>
        Get smart suggestions to restock products before shortages occur.
      </p>
    </div>

    <div className="feature-card">
      <h3>⚠️ Inventory Loss Detection</h3>
      <p>
        Detect inventory risks early and reduce business losses.
      </p>
    </div>

    <div className="feature-card">
      <h3>🔔 Smart Notifications</h3>
      <p>
        Receive alerts for low stock, important inventory events and updates.
      </p>
    </div>

    <div className="feature-card">
      <h3>👨‍💼 Employee Performance</h3>
      <p>
        Track employee activities and inventory transactions efficiently.
      </p>
    </div>

    <div className="feature-card">
      <h3>🔒 Secure Role Based Access</h3>
      <p>
        Admin, Inventory Manager and Sales Employee have separate permissions.
      </p>
    </div>

  </div>

</section>

<section className="stats">

  <div className="stat-card">

    <h2>10,000+</h2>
    <p>Products Monitored</p>

  </div>


  <div className="stat-card">

    <h2>500+</h2>
    <p>Businesses Connected</p>

  </div>


  <div className="stat-card">

    <h2>99%</h2>
    <p>Loss Detection Accuracy</p>

  </div>


  <div className="stat-card">

    <h2>24/7</h2>
    <p>Smart Monitoring</p>

  </div>

</section>

<section className="workflow">

  <h2>How InventraAI Works?</h2>

  <div className="workflow-container">

    <div className="workflow-card">
      <span>1</span>
      <h3>Stock Data</h3>
      <p>
        Collect inventory details, sales data and product movement.
      </p>
    </div>


    <div className="arrow">
      ↓
    </div>


    <div className="workflow-card">
      <span>2</span>
      <h3>AI Analysis</h3>
      <p>
        Artificial Intelligence analyzes inventory patterns and risks.
      </p>
    </div>


    <div className="arrow">
      ↓
    </div>


    <div className="workflow-card">
      <span>3</span>
      <h3>Risk Detection</h3>
      <p>
        Detect shortage, overstock and possible inventory loss.
      </p>
    </div>


    <div className="arrow">
      ↓
    </div>


    <div className="workflow-card">
      <span>4</span>
      <h3>Smart Recommendation</h3>
      <p>
        Provides AI based suggestions for better inventory decisions.
      </p>
    </div>


    <div className="arrow">
      ↓
    </div>


    <div className="workflow-card">
      <span>5</span>
      <h3>Inventory Safe</h3>
      <p>
        Reduce losses and maintain optimized stock levels.
      </p>
    </div>


  </div>

</section>

<section className="ai-section">

  <div className="ai-image">

    <div className="robot">
      🤖
    </div>

  </div>


  <div className="ai-content">

    <h2>
      Predict Inventory Loss Before It Happens
    </h2>

    <p>
      InventraAI uses Artificial Intelligence to
      analyze inventory patterns, detect possible
      risks and provide smart recommendations
      before losses occur.
    </p>


    <div className="ai-points">

      <div>
        ✔ AI Based Prediction
      </div>

      <div>
        ✔ Real Time Monitoring
      </div>

      <div>
        ✔ Smart Restock Suggestions
      </div>

      <div>
        ✔ Loss Prevention Analytics
      </div>

    </div>


  </div>


</section>

<section className="why-section">

  <h2>Why Choose InventraAI?</h2>


  <div className="comparison">


    <div className="problem-card">

      <h3>❌ Traditional Inventory System</h3>

      <ul>

        <li>Manual stock checking</li>

        <li>Delayed loss detection</li>

        <li>No future prediction</li>

        <li>Overstock and shortage issues</li>

        <li>Time consuming process</li>

      </ul>

    </div>



    <div className="solution-card">

      <h3>✅ InventraAI Solution</h3>

      <ul>

        <li>AI powered prediction</li>

        <li>Real time inventory monitoring</li>

        <li>Smart restock recommendations</li>

        <li>Automated alerts</li>

        <li>Better business decisions</li>

      </ul>

    </div>


  </div>


</section>

<section className="testimonials">

  <h2>What Our Users Say</h2>


  <div className="testimonial-grid">


    <div className="testimonial-card">

      <p>
        "InventraAI helped us reduce inventory
        losses and improve stock management
        with AI predictions."
      </p>

      <h4>
        - Retail Manager
      </h4>

    </div>



    <div className="testimonial-card">

      <p>
        "The smart alerts helped us avoid
        product shortages and maintain
        the right inventory level."
      </p>

      <h4>
        - Business Owner
      </h4>

    </div>



    <div className="testimonial-card">

      <p>
        "Real time monitoring and AI
        recommendations made our decisions
        faster and easier."
      </p>

      <h4>
        - Inventory Manager
      </h4>

    </div>


  </div>


</section>

<section className="cta-section">

  <div className="cta-content">

    <h2>
      Ready to Protect Your Inventory?
    </h2>


    <p>
      Start using AI-powered inventory management
      and prevent losses before they happen.
    </p>


    <Link to="/login">

      <button className="cta-btn">
        Get Started
      </button>

    </Link>


  </div>

</section>

<Footer />
   </>

   
  );
}

export default Home;