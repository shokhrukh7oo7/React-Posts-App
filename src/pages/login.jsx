import { Input } from "../ui";

import "./main.css";
import { register } from "../constants";
import { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  

  return (
    <div className="register-page">
      <div className="register-wrapper">
        <img src={register} alt="img" />
        <h1>Login</h1>

        <form>
          <Input
            label="Email address"
            placeholder="Alex@gmail.com"
            name="email"
            autoComplete="email"
            type="email"
            state={email}
            setState={setEmail}
          />
          <Input
            label="Password"
            placeholder="••••••••"
            name="password"
            autoComplete="new-password"
            type="password"
            state={password}
            setState={setPassword}
          />

          <button type="submit" className="btn btn-primary">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
