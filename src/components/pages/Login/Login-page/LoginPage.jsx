import React, { useState } from "react";
import "./loginPage.css";

const LoginPage = () => {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const [registerData, setRegisterData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleLoginChange = (e) => {
    const { name, value, type, checked } = e.target;
    setLoginData({
      ...loginData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleRegisterChange = (e) => {
    const { name, value } = e.target;
    setRegisterData({
      ...registerData,
      [name]: value,
    });
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    console.log("Login Data:", loginData);
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();

    if (registerData.password !== registerData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    console.log("Register Data:", registerData);
  };

  return (
    <div className="login-page-wrapper">
      <div className="login-page-container">

        {/* LOGIN */}
        <div className="login-page-card">
          <h2>Login</h2>

          <form onSubmit={handleLoginSubmit}>
            <label>Email Address*</label>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={loginData.email}
              onChange={handleLoginChange}
              required
            />

            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={loginData.password}
              onChange={handleLoginChange}
              required
            />

            <div className="login-page-row">
              <div>
                <input
                  type="checkbox"
                  name="remember"
                  checked={loginData.remember}
                  onChange={handleLoginChange}
                />
                <span> Remember Me</span>
              </div>

              <span className="login-page-forgot">
                Forgotten password?
              </span>
            </div>

            <button type="submit" className="login-page-btn">
              LOGIN
            </button>
          </form>
        </div>

        {/* REGISTER */}
        <div className="login-page-card">
          <h2>Register</h2>

          <form onSubmit={handleRegisterSubmit}>

            <div className="login-page-flex">
              <div>
                <label>First Name</label>
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={registerData.firstName}
                  onChange={handleRegisterChange}
                  required
                />
              </div>

              <div>
                <label>Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={registerData.lastName}
                  onChange={handleRegisterChange}
                  required
                />
              </div>
            </div>

            <label>Email Address*</label>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={registerData.email}
              onChange={handleRegisterChange}
              required
            />

            <div className="login-page-flex">
              <div>
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={registerData.password}
                  onChange={handleRegisterChange}
                  required
                />
              </div>

              <div>
                <label>Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  value={registerData.confirmPassword}
                  onChange={handleRegisterChange}
                  required
                />
              </div>
            </div>

            <button type="submit" className="login-page-btn">
              REGISTER
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;