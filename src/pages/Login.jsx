import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const { loginUser, loginWithGoogle, loginWithGithub } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await loginUser(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded shadow mt-8">
      <h2 className="text-2xl mb-4 font-semibold">Login</h2>
      {error && <div className="text-red-600 mb-3">{error}</div>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          className="p-3 border rounded"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          className="p-3 border rounded"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="bg-blue-600 text-white py-2 rounded">Login</button>
      </form>

      <div className="mt-4 flex gap-2">
        <button
          className="flex-1 bg-red-500 text-white py-2 rounded"
          onClick={() => loginWithGoogle()}
        >
          Continue with Google
        </button>
        <button
          className="flex-1 bg-gray-800 text-white py-2 rounded"
          onClick={() => loginWithGithub()}
        >
          Continue with GitHub
        </button>
      </div>
    </div>
  );
}
