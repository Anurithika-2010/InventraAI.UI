import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/Contact.css";


function Contact(){

  return(

    <>

      <Navbar />


      <section className="contact-hero">

        <h1>
          Contact InventraAI
        </h1>

        <p>
          Have questions? We are here to help.
        </p>

      </section>



      <section className="contact-section">


        <div className="contact-info">


          <h2>
            Get In Touch
          </h2>


          <p>
            📧 Email:
            support@inventraai.com
          </p>


          <p>
            📞 Phone:
            +91 98765 43210
          </p>


          <p>
            📍 Location:
            India
          </p>


        </div>




        <div className="contact-form">


          <h2>
            Send Message
          </h2>


          <input
            type="text"
            placeholder="Your Name"
          />


          <input
            type="email"
            placeholder="Your Email"
          />


          <textarea
            placeholder="Your Message"
          ></textarea>


          <button>
            Send Message
          </button>


        </div>


      </section>



      <Footer />


    </>

  )

}


export default Contact;