import { create } from "zustand";
import { persist } from "zustand/middleware";

interface User {
  id?: string;
  name?: string;
  email?: string;
  role?: string;
}

interface AuthState {
  token: string | null;
  user: User | null;
  login: (token: string, user: User) => void;
  logout: () => void;
}

const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,

      user: null,

      login: (token, user) => {

  localStorage.setItem("token", token);

  set({
    token,
    user,
  });

},
logout: () => {

  localStorage.removeItem("token");

  set({
    token: null,
    user: null,
  });

},
    }),

    {
      name: "auth-storage",
    },
  ),
);

export default useAuthStore;
