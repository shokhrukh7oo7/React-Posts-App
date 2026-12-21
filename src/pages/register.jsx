import "./main.css";
import { Input } from "../ui";
import { register } from "../constants";
import { useState } from "react";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="register-wrapper">
      <img src={register} alt="img" />
      <h1>Register</h1>

      <form>
        <Input label={"Username"} placeholder={"Alex Morgan"} state={name} setState={setName} />
        <Input
          label={"Email address"}
          placeholder={"Alex@gmail.com"}
          type={"email"}
          state={email}
          setState={setEmail}
        />
        <Input label={"Password"} placeholder={"••••••••"} type={"password"} state={password} setState={setPassword} />

        <button type="submit" className="btn btn-primary">
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
