import "./main.css";
import { Input } from "../ui";
import { register as registerImg } from "../constants";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearAuthError, registerUser } from "../slice/auth";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error, session, needsEmailConfirmation } = useSelector((state) => state.auth);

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

  const registerHandler = (e) => {
    e.preventDefault();
    setFormError("");

    if (!name.trim() || !email.trim() || password.length < 6) {
      setFormError("Заполните имя, email и пароль (минимум 6 символов).");
      return;
    }

    dispatch(registerUser({ name, email, password }));
  };

  return (
    <div className="register-page">
      <div className="register-wrapper">
        <img src={registerImg} alt="Register" />
        <h1>Register</h1>

        {(formError || error) && <p className="form-error">{formError || error}</p>}
        {needsEmailConfirmation && (
          <p className="form-info">Аккаунт создан. Проверьте почту и подтвердите email.</p>
        )}

        <form onSubmit={registerHandler} noValidate>
          <Input
            label="Username"
            placeholder="Alex Morgan"
            name="username"
            autoComplete="username"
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

          <button type="submit" className="btn btn-primary" disabled={isLoading}>
            {isLoading ? "Loading..." : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;