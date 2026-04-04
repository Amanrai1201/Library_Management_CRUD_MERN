import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { BaseURL, userBaseURL } from "../axiosInstance";
import { toast, Toaster } from "react-hot-toast";

const Login = () => {
  const [formData, setFormData] = useState({
    Email: "",
    Password: "",
  });

  const navigate = useNavigate();

  const userAuth = localStorage.getItem("userAuth");
  const authUser = JSON.parse(userAuth);

  useEffect(() => {
    if (authUser?.isLogin) {
      navigate("/");
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  console.log(formData);

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData);
    try {
      // TODO: call login API
      const { data } = await userBaseURL.post("/login", formData);
      const authData = {
        isLogin: true,
        token: data?.token,
      };
      if (data?.success) {
        localStorage.setItem("userAuth", JSON.stringify(authData));
        navigate("/");
      }
      console.log(data);
    } catch (error) {
      console.log(error, "login-error");

      const message =
        error?.response?.data?.message ||
        "Invalid email or password. Please try again.";

      toast.error(message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <Toaster />
      <div className="bg-white shadow-md rounded-lg w-full max-w-md p-8">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Login to your account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              name="Email"
              value={formData.Email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              name="Password"
              value={formData.Password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition"
          >
            Login
          </button>
        </form>

        <p className="text-sm text-center mt-4">
          Don’t have an account?{" "}
          <NavLink
            to="/signup"
            className="text-indigo-600 hover:underline font-medium"
          >
            Signup
          </NavLink>
        </p>
      </div>
    </div>
  );
};

export default Login;
