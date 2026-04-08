import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await API.post("/auth/register", { name, email, password });
      alert("Registered successfully");
      navigate("/");
    } catch {
      alert("Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-200 to-blue-300">

      <div className="bg-white/80 backdrop-blur-lg p-8 rounded-xl shadow-xl w-96 transform hover:scale-105 transition">

        <h2 className="text-2xl font-bold mb-6 text-center text-gray-700">
          Create Account 🚀
        </h2>

        <input
          className="border p-3 w-full mb-4 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="border p-3 w-full mb-4 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="border p-3 w-full mb-4 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="bg-green-600 hover:bg-green-700 text-white w-full py-3 rounded transition"
          onClick={handleRegister}
        >
          Register
        </button>

        <p className="mt-4 text-sm text-center text-gray-600">
          Already have an account?{" "}
          <Link to="/" className="text-green-600 font-semibold">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Register;