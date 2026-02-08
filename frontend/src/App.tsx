import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import "./App.css";
import { Login } from "@/components/auth/Login";
import { Register } from "@/components/auth/Register";
import { AuthProvider } from "@/context/AuthContext";
import { Dashboard } from "@/components/dashboard/Dashboard";

function App(): React.JSX.Element {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Default path redirects to login */}
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
