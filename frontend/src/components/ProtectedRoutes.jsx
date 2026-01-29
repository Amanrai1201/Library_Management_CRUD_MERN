import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const ProtectedRoutes = ({ children }) => {
  const navigate = useNavigate();

  useEffect(() => {
    const userAuth = localStorage.getItem("userAuth");
    const authUser = JSON.parse(userAuth);

    if (!authUser?.isLogin) {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  return children;
};

export default ProtectedRoutes;
