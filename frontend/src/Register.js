import React from "react";
import StudentRegister from "./StudentRegister";

function Register({ onBackToLogin }) {
  return (
    <div>
      <StudentRegister onSuccess={onBackToLogin} />
      <br />
      <button onClick={onBackToLogin}>Back to Login</button>
    </div>
  );
}

export default Register;
