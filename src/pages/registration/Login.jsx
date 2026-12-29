
import Layout from "../../components/layout/Layout";
import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import myContext from "../../context/myContext";
import toast from "react-hot-toast";
import { signInWithEmailAndPassword, sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../../firebase/FirebaseConfig";
import Loader from "../../components/loader/Loader";
import { fetchProfile } from "../../protectedRoute/AuthGuard";

const Login = () => {
  const { loading, setLoading } = useContext(myContext);
  const navigate = useNavigate();

  const [userLogin, setUserLogin] = useState({ email: "", password: "" });
  const [resetEmail, setResetEmail] = useState("");
  const [showReset, setShowReset] = useState(false);

  const userLoginFunction = async () => {
    if (!userLogin.email || !userLogin.password) {
      toast.error("All fields are required");
      return;
    }

    setLoading(true);
    try {
      const users = await signInWithEmailAndPassword(auth, userLogin.email, userLogin.password);
      const user = await fetchProfile(users.user.uid);
      if (!user) throw new Error("Profile not found");
      localStorage.setItem("users", JSON.stringify(user));
      setUserLogin({ email: "", password: "" });
      toast.success("Login successful");
      setLoading(false);
      user.role === "admin" ? navigate("/admin-dashboard") : navigate("/user-dashboard");
    } catch (error) {
      console.error(error);
      toast.error("Login Failed");
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!resetEmail) {
      toast.error("Enter your email address first");
      return;
    }
    try {
      await sendPasswordResetEmail(auth, resetEmail.trim());
      toast.success("Password reset email sent. Check your inbox.");
      setResetEmail("");
      setShowReset(false);
    } catch (error) {
      console.error(error);
      toast.error("Could not send the reset email. Check the email address and try again.");
    }
  };

  return (
    <Layout><div className="flex justify-center items-center min-h-[70vh] bg-paper px-4 py-10">
      {loading && <Loader />}

      <div className="w-full max-w-md p-8 bg-white border border-gray-200 rounded-2xl shadow-xl">
        <h2 className="text-center text-3xl font-bold text-ink mb-2">{showReset ? "Reset password" : "Login"}</h2>
        <p className="text-center text-sm text-gray-600 mb-8">{showReset ? "Enter the email you used for your user or admin account. We will send you a link to set a new password." : "Use your user or admin account."}</p>

        {!showReset ? (
          <>
            <input
              type="email"
              placeholder="Email Address"
              value={userLogin.email}
              onChange={(e) => setUserLogin({ ...userLogin, email: e.target.value })}
              className="w-full mb-4 px-4 py-2 rounded-xl border border-gray-200 bg-white/50 outline-none text-ink placeholder-gray-400"
            />
            <input
              type="password"
              placeholder="Password"
              value={userLogin.password}
              onChange={(e) => setUserLogin({ ...userLogin, password: e.target.value })}
              className="w-full mb-6 px-4 py-2 rounded-xl border border-gray-200 bg-white/50 outline-none text-ink placeholder-gray-400"
            />

            <button
              onClick={userLoginFunction}
              className="w-full mb-4 py-3 bg-accent hover:bg-[#D19400] text-ink rounded-xl font-bold transition-all"
            >
              Login
            </button>

            <div className="text-center mb-4">
              <span className="text-gray-800">Don't have an account? </span>
              <Link to="/signup" className="text-[#8A5F00] font-bold hover:underline">
                Signup
              </Link>
            </div>

            <div className="text-center">
              <button
                onClick={() => { setResetEmail(userLogin.email); setShowReset(true); }}
                className="text-[#8A5F00] font-bold hover:underline"
              >
                Forgot Password?
              </button>
            </div>
          </>
        ) : (
          <>
            <input
              type="email"
              placeholder="Enter your email"
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
              className="w-full mb-4 px-4 py-2 rounded-xl border border-gray-200 bg-white/50 outline-none text-ink placeholder-gray-400"
            />
            <button
              onClick={handleForgotPassword}
              className="w-full mb-4 py-3 bg-accent hover:bg-[#D19400] text-ink rounded-xl font-bold transition-all"
            >
              Send Reset Email
            </button>
            <div className="text-center">
              <button
                onClick={() => setShowReset(false)}
                className="text-[#8A5F00] font-bold hover:underline"
              >
                Back to Login
              </button>
            </div>
          </>
        )}
      </div>
    </div></Layout>
  );
};
export default Login;
