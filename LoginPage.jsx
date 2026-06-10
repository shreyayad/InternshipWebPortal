import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import "primereact/resources/themes/lara-light-indigo/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import "primeflex/primeflex.css";

const LoginPage = ({ setIsAuthenticated }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (email === "abcd" && password === "1234") {
      setIsAuthenticated(true);
      navigate("/dashboard");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div
      className="flex justify-center items-center h-screen"
      style={{ color: "Blue", background: "Skyblue" }}
    >
      <div className="shadow-3 p-4 w-80">
        <h2 className="text-center mb-3">Login</h2>
        <div className="mb-3">
          <label className="block mb-1">Email</label>
          <InputText
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full"
            placeholder="Enter your email"
          />
        </div>
        <div className="mb-3">
          <label className="block mb-1">Password</label>
          <InputText
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full"
            placeholder="Enter your password"
          />
        </div>
        <Button label="Login" onClick={handleLogin} className="w-full mt-2" />
      </div>
    </div>
  );
};

export default LoginPage;
