import type { Token, User } from "@/types/authTypes";
import axios from "axios";
import { API_ROUTES } from "@/api/endpoints";

const API_BASE_URL = import.meta.env.VITE_API_ENDPOINT;

export const loginUser = async (user: User) => {
  const response = await axios.post(`${API_BASE_URL}${API_ROUTES.AUTH.LOGIN}`, {
    username: user.username,
    password: user.password,
  });
  return response.data; // This is { access, refresh }
};

export const registerUser = async (user: User): Promise<User | Token> => {
  try {
    const response = await axios.post<Token>(
      `${API_BASE_URL}${API_ROUTES.AUTH.REGISTER}`,
      {
        username: user.username,
        password: user.password,
      },
    );

    const { access, refresh } = response.data;

    localStorage.setItem("accessToken", access);
    localStorage.setItem("refreshToken", refresh);

    return response.data;
  } catch (err: unknown) {
    // 1. Log the error for debugging
    console.error("Error during registration:", err);

    // 2. Re-throw the original error
    // This allows the calling component to catch it and show a toast/alert
    throw err;
  }
};
