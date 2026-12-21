const Input = ({ label, placeholder, type = "text", state, setState }) => {
  return (
    <div className="form-group">
      <label htmlFor="floatingInput">{label}</label>
      <input
        className="form-control"
        id="floatingInput"
        placeholder={placeholder}
        type={type}
        state={state}
        onChange={(e) => setState(e.target.value)}
      />
    </div>
  );
};

export default Input;
