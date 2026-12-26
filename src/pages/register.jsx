import "./main.css";
import { Input } from "../ui";
import { register } from "../constants";
import { useState } from "react";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="register-page">
      <div className="register-wrapper">
        <img src={register} alt="img" />
        <h1>Register</h1>

        <form>
          <Input
            label="Username"
            placeholder="Alex Morgan"
            name="Username"
            autoComplete="Username"
            state={name}
            setState={setName}
          />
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
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
