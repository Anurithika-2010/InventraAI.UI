import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/Login.css";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/authService";


function Login() {

  const navigate = useNavigate();


  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");



  const handleLogin = async () => {

    try {

      const response = await API.post("/Auth/login", {

        username: username,
        password: password,

      });


      console.log("LOGIN RESPONSE:", response.data);



      localStorage.setItem(
        "token",
        response.data.token
      );


      localStorage.setItem(
        "username",
        response.data.username
      );


      localStorage.setItem(
        "role",
        response.data.role
      );

      localStorage.setItem(
  "employeeId",
  response.data.employeeId
);


      alert(response.data.message);



      // Role Based Navigation

      const role = response.data.role?.toLowerCase();



      if(role === "admin")
      {

        navigate("/dashboard");

      }


      else if(
        role?.includes("manager") ||
        role?.includes("inventory")
      )
      {

        navigate("/manager-dashboard");

      }


      else if(
        role?.includes("sales") ||
        role?.includes("employee")
      )
      {

        navigate("/sales-dashboard");

      }


      else
      {

        alert("Role not found: " + response.data.role);

        navigate("/");

      }



    }

    catch(error)
    {

      console.log(error);

      alert(
        error.response?.data ||
        "Login Failed"
      );

    }

  };



  return (

    <>

      <Navbar />


      <section className="login-section">

        <div className="login-card">


          <h1>
            Login
          </h1>


          <p>
            Access your InventraAI Dashboard
          </p>



          <input

            type="text"

            placeholder="Username"

            value={username}

            onChange={(e)=>setUsername(e.target.value)}

          />



          <input

            type="password"

            placeholder="Password"

            value={password}

            onChange={(e)=>setPassword(e.target.value)}

          />



          <button onClick={handleLogin}>

            Login

          </button>



        </div>


      </section>


      <Footer />

    </>

  );

}


export default Login;