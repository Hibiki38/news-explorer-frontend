import React, { useState } from "react";
import ModalWithForm from "../ModalWithForm/ModalWithForm";

function RegisterModal({ onClose, onSwitch, onRegisterSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Register submitted:", { email, password });

    // Simulate registration success
    onRegisterSuccess(); // Notify App that user is now logged in
  };

  return (
    <ModalWithForm onClose={onClose} title="Register" onSubmit={handleSubmit}>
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
          Sign in
        </button>
      </p>
    </ModalWithForm>
  );
}

export default RegisterModal;
