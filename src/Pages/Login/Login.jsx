import React, { useState } from 'react';
import './Login.css';

// Replace with your actual asset paths
import logo from '../../assets/logo.png';
import background from '../../assets/background_banner.jpg';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {

  const [sign, setSign] = useState("Sign In");
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  // Handles the Sign in function
  function handlesign(e){
    
    e.preventDefault();

    axios.get("http://localhost:5000/user")
      .then((val) => {
        const user = val.data.find((v)=> v.email === values.email && v.password === values.password )
        if (user){
          navigate("/");
        }else{
          alert("Invalid email or password");
        }

        
      })
      .catch((err) => {
        console.log(err);
      })  
  }

    // Handles the Sign up function
    function handlesignup(e) {
    e.preventDefault();
    axios.post("http://localhost:5000/user", values)
      .then(() => {
        setSign("Sign In");
        handleReset()
      })
      .catch((err) => {
        console.log(err);
      })
  }

  // store the data from the inputs
  function handleChange(e) {
    setValues({
      ...values,
      [e.target.name]: e.target.value
    });
  }

  // Handles the Reset function
  function handleReset() {
    setValues({
      name: "",
      email: "",
      password: ""
    });
  }

  

  return (
    <div
      className="login"
      style={{
        backgroundImage: `linear-gradient(
          rgba(0,0,0,0.5),
          rgba(0,0,0,0.5)
        ), url(${background})`
      }}
    >

      {/* Netflix Logo */}

      <img src={logo} alt="Netflix" className="login-logo" />

      {/* Login Form */}

      <div className="login-form">

        <h1>{sign}</h1>

        <form onSubmit={sign === "Sign Up" ? handlesignup : handlesign} onReset={handleReset}>

          {/* Name field only visible during Sign Up */}

          {sign === "Sign Up" && (
            <input type="text" placeholder="Your name" name="name" required value={values.name} onChange={handleChange}/>
          )}

          <input type="email" placeholder="Email" name="email" required value={values.email} onChange={handleChange}/>

          <input type="password" placeholder="Password" name="password" required value={values.password} onChange={handleChange}/>

          <button type="submit">{sign}</button>

          <div className="form-help">

            <div className="remember">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">Remember Me</label>
            </div>

            <span>Need Help?</span>

          </div>

        </form>

        {/* Conditional Rendering for Sign In and Sign Up */}

        <div className="form-switch">

          {sign === "Sign In" ? (

            <p>
              New to Netflix?
              <span onClick={() => setSign("Sign Up")}>Sign Up Now</span>
            </p>

          ) : (

            <p>
              Already have an account?
              <span onClick={() => setSign("Sign In")}>Sign In Now</span>
            </p>

          )}

        </div>

      </div>

    </div>
  );
};

export default Login;