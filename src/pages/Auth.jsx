import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const [isSignup, setIsSignup] = useState(false);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem("isLoggedIn", "true");
    navigate("/search");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f171e] to-[#001f3f]">
      <div className="bg-[#1b263b] p-10 rounded-2xl shadow-2xl w-[380px] border border-[#00a8e1]/40">
        <h2 className="text-3xl font-bold text-center text-white mb-6">
          {isSignup ? "Create Account" : "Welcome Back"}
        </h2>

        <form onSubmit={handleSubmit}>
          {/* Name - only for Signup */}
          {isSignup && (
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full mb-4 px-4 py-3 rounded-lg bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#00a8e1]"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}

          {/* Email */}
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full mb-4 px-4 py-3 rounded-lg bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#00a8e1]"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Enter your password"
            className="w-full mb-6 px-4 py-3 rounded-lg bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#00a8e1]"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="w-full bg-[#00a8e1] py-3 rounded-lg font-bold text-black hover:bg-[#1fb6ff] transition-all duration-200 shadow-lg"
          >
            {isSignup ? "Sign Up" : "Login"}
          </button>
        </form>

        <p className="mt-6 text-center text-gray-300">
          {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
          <button
            onClick={() => setIsSignup(!isSignup)}
            className="text-[#00a8e1] font-semibold hover:underline"
          >
            {isSignup ? "Login" : "Sign Up"}
          </button>
        </p>
      </div>
    </div>
  );
}
