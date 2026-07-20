import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/About.css";


function About(){

  return(

    <>

      <Navbar />


      <section className="about-hero">

        <h1>
          About InventraAI
        </h1>

        <p>
          AI Powered Inventory Loss Prevention System
        </p>

      </section>



      <section className="about-content">


        <div className="about-card">

          <h2>
            What is InventraAI?
          </h2>

          <p>
            InventraAI is an intelligent inventory management
            system that uses Artificial Intelligence to predict
            inventory risks, prevent losses and improve business
            decisions.
          </p>

        </div>



        <div className="about-card">

          <h2>
            Our Mission
          </h2>

          <p>
            Our mission is to help businesses reduce inventory
            losses through AI-powered monitoring, prediction
            and smart recommendations.
          </p>

        </div>



        <div className="about-card">

          <h2>
            Our Vision
          </h2>

          <p>
            To build a smarter future where every business
            can manage inventory efficiently with Artificial
            Intelligence.
          </p>

        </div>


      </section>



      <Footer />


    </>

  )

}


export default About;