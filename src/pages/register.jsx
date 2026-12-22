import "./main.css";
import { Input } from "../ui";
import { register } from "../constants";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerUserStart } from "../slice/auth";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const { isLoading } = useSelector((state) => state.auth);

  const registerHandler = (e) => {
    e.preventDefault();
    dispatch(registerUserStart());
  };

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

          <button type="submit" className="btn btn-primary" disabled={isLoading} onClick={registerHandler}>
            {isLoading ? "Loading..." : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
