import {
  Navigate,
} from "react-router-dom";

import useAuthStore
from "../context/authStore";

const ProtectedRoutes = ({
  children,
}: any) => {

  const token =
    useAuthStore(
      (state) => state.token
    );

  if (!token) {

    return <Navigate to="/" />;

  }

  return children;

};

export default ProtectedRoutes;