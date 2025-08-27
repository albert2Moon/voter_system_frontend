import { useState } from "react";
import type {ChangeEvent, FormEvent} from "react";
import { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import api from '../utils/api';

// Define the type for the form data
interface AuthFormData {
  username: string;
  password: string;
  role: "user" | "admin";
}

// Define the type for login response
interface LoginResponse {
  token: string;
}

export default function AuthForm() {
  const [isLogin, setIsLogin] = useState<boolean>(true);
  const [formData, setFormData] = useState<AuthFormData>({
    username: "",
    password: "",
    role: "user",
  });
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const endpoint = isLogin ? "/api/auth/login" : "/api/auth/register";
      const res = await api.post<LoginResponse>(endpoint, formData);

      if (isLogin) {
        localStorage.setItem("token", res.data.token);
        navigate("/polls");
      } else {
        alert("Registration successful! Please login.");
        setIsLogin(true);
      }
    } catch (error) {
      const err = error as AxiosError<{ error?: string }>;
      alert(err.response?.data?.error || "An error occurred");
    }
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">
        {isLogin ? "Login" : "Register"}
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-sm font-medium">Username</label>
          <input
          placeholder="username"
            type="text"
            name="username"
            className="w-full p-2 border rounded"
            value={formData.username}
            onChange={handleChange}
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium">Password</label>
          <input
            type="password"
            name="password"
            placeholder="password"
            className="w-full p-2 border rounded"
            value={formData.password}
            onChange={handleChange}
          />
        </div>
        {!isLogin && (
          <div className="mb-4">
            <label className="block text-sm font-medium">Role</label>
            <select
              name="role"
              className="w-full p-2 border rounded"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>
        )}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded"
        >
          {isLogin ? "Login" : "Register"}
        </button>
      </form>
      <button
        className="mt-4 text-blue-500"
        onClick={() => setIsLogin(!isLogin)}
      >
        Switch to {isLogin ? "Register" : "Login"}
      </button>
    </div>
  );
}
