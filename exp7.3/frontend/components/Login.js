import { useState } from "react";

function Login({ setUsername }) {
  const [name, setName] = useState("");

  return (
    <div className="text-center mt-5">
      <h2>Enter Chat</h2>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter username"
        className="form-control w-25 mx-auto"
      />

      <button
        className="btn btn-primary mt-3"
        onClick={() => setUsername(name)}
      >
        Enter Chat
      </button>
    </div>
  );
}

export default Login;