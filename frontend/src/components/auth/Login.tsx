import { loginUser } from "@/api/authApi";
import { useAuth } from "@/hooks/authContext";
import { useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";

export function Login(): React.JSX.Element {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const navigate = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    if (accessToken) {
      navigate("/dashboard");
    }
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = await loginUser({ username, password });

      if (data.access) {
        login(data.access, data.refresh);

        navigate("/dashboard");
      }
    } catch (err: unknown) {
      console.error("Login error:", err);

      const errorMessage =
        err instanceof Error ? err.message : "An unexpected error occurred.";

      alert(`Login failed: ${errorMessage}`);
    }
  };

  return (
    <div className="App">
      <div className="max-w-[400px] mx-auto w-full p-6">
        <h1 className="text-2xl font-bold mb-6">Login</h1>

        <div className="space-y-4">
          {/* Username */}
          <div>
            <label className="block text-sm font-medium mb-2">Username</label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <input
              type="password"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Buttons */}
          <div className="grid grid-cols-2 gap-3 pt-4">
            <button
              onClick={(e) => handleLogin(e)}
              className="cursor-pointer bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 rounded-lg transition"
            >
              Login
            </button>
            <button
              onClick={() => navigate("/register")}
              className="cursor-pointer bg-green-500 hover:bg-green-600 text-white font-medium py-2 rounded-lg transition"
            >
              Register
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
