import { useId } from "react";

const Input = ({ label, placeholder, type = "text", state, setState, name, autoComplete }) => {
  const inputId = useId();
  return (
    <div className="form-group">
      <label htmlFor={inputId}>{label}</label>
      <input
        className="form-control"
        id={inputId}
        name={name}
        autoComplete={autoComplete}
        placeholder={placeholder}
        type={type}
        value={state}
        onChange={(e) => setState(e.target.value)}
      />
    </div>
  );
};

export default Input;
