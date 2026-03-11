import React, { useState } from "react";
import ModalWithForm from "../ModalWithForm/ModalWithForm";

function LoginModal({ onClose, onSwitch, onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login submitted:", { email, password });
    onLoginSuccess(); // notify App that user logged in
  };

  return (
    <ModalWithForm onClose={onClose} title="Login" onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <p className="modal__switch">
        or{" "}
        <button type="button" className="modal__link" onClick={onSwitch}>
          Sign up
        </button>
      </p>
    </ModalWithForm>
  );
}

export default LoginModal;
