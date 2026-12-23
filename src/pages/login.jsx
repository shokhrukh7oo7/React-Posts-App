import "./main.css";
import { Input } from "../ui";
import { register as registerImg } from "../constants";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearAuthError, loginUser } from "../slice/auth";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error, session } = useSelector((state) => state.auth);

  useEffect(() => {
    return () => {
      dispatch(clearAuthError());
    };
  }, [dispatch]);

  useEffect(() => {
    if (session) {
      navigate("/", { replace: true });
    }
  }, [session, navigate]);

  const loginHandler = (e) => {
    e.preventDefault();
    setFormError("");

    if (!email.trim() || !password) {
      setFormError("Введите email и пароль.");
      return;
    }

    dispatch(loginUser({ email, password }));
  };

  return (
    <div className="register-page">
      <div className="register-wrapper">
        <img src={registerImg} alt="Login" />
        <h1>Login</h1>

        {(formError || error) && <p className="form-error">{formError || error}</p>}

        <form onSubmit={loginHandler} noValidate>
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
            autoComplete="current-password"
            type="password"
            state={password}
            setState={setPassword}
          />

          <button type="submit" disabled={isLoading} className="btn btn-primary">
            {isLoading ? "Loading..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;